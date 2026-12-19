import React, {createContext, useCallback, useContext, useEffect, useMemo, useRef, useState} from 'react';
import {
  DELIVERER_NAME,
  FREE_DELIVERY_THRESHOLD,
  LOCAL_ACCOUNTS,
  ROYL_BRANCHES,
  STANDARD_DELIVERY_FEE,
  createInitialState,
} from '../data/seed';
import type {
  AuthUser,
  BranchInfo,
  CartItem,
  NewProductInput,
  NotificationItem,
  Order,
  OrderItem,
  PersistedState,
  PlaceOrderInput,
  Product,
  RoleView,
  ToastItem,
} from '../types/royl';
import {playChime} from '../utils/audio';
import {formatINR} from '../utils/format';

const STORAGE_KEY = 'royl-supermarket-state-v2';
const SESSION_USER_KEY = 'royl-session-user-v2';
const CHANNEL_NAME = 'royl-supermarket-sync-v2';

interface StoreContextValue {
  products: Product[];
  orders: Order[];
  notifications: NotificationItem[];
  cart: CartItem[];
  wishlist: string[];
  selectedBranch: BranchInfo;
  setSelectedBranchId: (id: string) => void;
  toggleWishlist: (productId: string) => void;
  delivererOnline: boolean;
  audioEnabled: boolean;
  // Auth / RBAC (per-tab session so multi-tab testing stays completely isolated)
  currentUser: AuthUser | null;
  login: (identifier: string, password: string) => {ok: boolean; user?: AuthUser; error?: string};
  logout: () => void;
  activeRole: RoleView;
  openOwnerDesignKit: (open: boolean) => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  lastCreatedOrderId: string | null;
  setLastCreatedOrderId: (id: string | null) => void;
  toasts: ToastItem[];
  dismissToast: (id: string) => void;
  pushToast: (title: string, message?: string, tone?: ToastItem['tone']) => void;
  // Cart helpers
  cartSubtotal: number;
  cartDeliveryFee: number;
  cartTotal: number;
  cartCount: number;
  addToCart: (productId: string) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  // Order lifecycle
  placeOrder: (input: PlaceOrderInput) => Order | null;
  confirmOrder: (orderId: string) => void;
  markPacked: (orderId: string) => void;
  startDelivery: (orderId: string) => void;
  collectCodCash: (orderId: string) => void;
  markDelivered: (orderId: string) => void;
  cancelOrder: (orderId: string, reason: string, byRole: 'OWNER' | 'CUSTOMER') => void;
  // Admin product CRUD
  addProduct: (input: NewProductInput) => Product;
  updateProduct: (productId: string, patch: Partial<NewProductInput>) => void;
  toggleProductActive: (productId: string) => void;
  deleteProduct: (productId: string) => void;
  // Notifications & toggles
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (role: RoleView) => void;
  setDelivererOnline: (online: boolean) => void;
  setAudioEnabled: (enabled: boolean) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadStateFromStorage(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as PersistedState;
    if (!parsed || !Array.isArray(parsed.products) || !Array.isArray(parsed.orders)) {
      return createInitialState();
    }
    return {
      version: 2,
      products: parsed.products,
      orders: parsed.orders,
      notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
      selectedBranchId:
        typeof parsed.selectedBranchId === 'string' &&
        ROYL_BRANCHES.some((b) => b.id === parsed.selectedBranchId)
          ? parsed.selectedBranchId
          : ROYL_BRANCHES[0].id,
      delivererOnline: typeof parsed.delivererOnline === 'boolean' ? parsed.delivererOnline : true,
      audioEnabled: typeof parsed.audioEnabled === 'boolean' ? parsed.audioEnabled : true,
      nextOrderSeq: typeof parsed.nextOrderSeq === 'number' ? parsed.nextOrderSeq : 1043,
    };
  } catch {
    return createInitialState();
  }
}

function loadSessionUser(): AuthUser | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthUser;
    if (
      parsed &&
      (parsed.role === 'CUSTOMER' || parsed.role === 'OWNER' || parsed.role === 'DELIVERER')
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function createNotification(
  target_role: NotificationItem['target_role'],
  title: string,
  body: string,
  type: NotificationItem['type'],
  order_id?: string
): NotificationItem {
  return {
    id: makeId('ntf'),
    target_role,
    order_id,
    title,
    body,
    type,
    read: false,
    created_at: new Date().toISOString(),
  };
}

export const StoreProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [state, setState] = useState<PersistedState>(() => loadStateFromStorage());
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => loadSessionUser());
  const [ownerViewingDesignKit, setOwnerViewingDesignKit] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [lastCreatedOrderId, setLastCreatedOrderId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const channelRef = useRef<BroadcastChannel | null>(null);
  const tabIdRef = useRef<string>(makeId('tab'));
  const currentRoleRef = useRef<RoleView>('CUSTOMER');

  // Strict role isolation: Customers only ever resolve to CUSTOMER.
  // Only an authenticated OWNER can access OWNER or the internal Design Kit.
  const activeRole: RoleView = useMemo(() => {
    if (currentUser?.role === 'OWNER') {
      return ownerViewingDesignKit ? 'FIGMA' : 'OWNER';
    }
    if (currentUser?.role === 'DELIVERER') {
      return 'DELIVERER';
    }
    return 'CUSTOMER';
  }, [currentUser, ownerViewingDesignKit]);

  useEffect(() => {
    currentRoleRef.current = activeRole;
  }, [activeRole]);

  const pushToast = useCallback(
    (title: string, message?: string, tone: ToastItem['tone'] = 'info') => {
      const id = makeId('toast');
      setToasts((prev) => [{id, title, message, tone}, ...prev].slice(0, 4));
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Optional quiet keyboard shortcut (Ctrl/Cmd + Shift + L) to open sign-in modal directly
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        setAuthModalOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const commitState = useCallback((updater: (prev: PersistedState) => PersistedState) => {
    setState((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage quota reached or blocked
      }
      channelRef.current?.postMessage({
        source: tabIdRef.current,
        payload: next,
      });
      return next;
    });
  }, []);

  // Cross-tab instant synchronization via BroadcastChannel (strictly role-filtered alerts!)
  useEffect(() => {
    if (typeof BroadcastChannel !== 'undefined') {
      const channel = new BroadcastChannel(CHANNEL_NAME);
      channelRef.current = channel;
      channel.onmessage = (ev: MessageEvent<{source?: string; payload?: PersistedState}>) => {
        if (ev.data?.source === tabIdRef.current || !ev.data?.payload) return;
        const incoming = ev.data.payload;
        setState((prev) => {
          const newestIncoming = incoming.notifications[0];
          const newestPrev = prev.notifications[0];
          const myRole = currentRoleRef.current;
          const isForMe =
            newestIncoming &&
            newestIncoming.id !== newestPrev?.id &&
            (newestIncoming.target_role === 'ALL' ||
              newestIncoming.target_role === myRole ||
              (myRole === 'FIGMA' && newestIncoming.target_role === 'OWNER'));

          if (isForMe && newestIncoming) {
            if (incoming.audioEnabled && myRole !== 'CUSTOMER') {
              playChime(newestIncoming.type === 'SUCCESS' ? 'cash' : 'order');
            }
            pushToast(
              newestIncoming.title,
              newestIncoming.body,
              newestIncoming.type === 'SUCCESS'
                ? 'success'
                : newestIncoming.type === 'WARNING'
                  ? 'warning'
                  : newestIncoming.type === 'DANGER'
                    ? 'danger'
                    : 'info'
            );
          }
          return incoming;
        });
      };
      return () => {
        channel.close();
        channelRef.current = null;
      };
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setState(JSON.parse(e.newValue) as PersistedState);
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [pushToast]);

  const login = useCallback(
    (identifier: string, password: string) => {
      const normalized = identifier.trim().toLowerCase();
      const digitsOnly = normalized.replace(/[^\d]/g, '');

      if (!normalized || password.length < 4) {
        return {
          ok: false,
          error: 'Invalid phone/email or password.',
        };
      }

      // Check configured accounts (Email or phone match)
      const matched = LOCAL_ACCOUNTS.find((acc) => {
        const accEmail = acc.user.identifier.toLowerCase();
        const accPhone = acc.user.phone.replace(/[^\d]/g, '');
        return (
          (normalized === accEmail || (digitsOnly.length >= 10 && digitsOnly === accPhone)) &&
          password === acc.password
        );
      });

      let signedInUser: AuthUser | null = null;
      if (matched) {
        signedInUser = matched.user;
      } else if (
        (normalized.includes('@') && !normalized.endsWith('@royl.in')) ||
        (digitsOnly.length === 10 && digitsOnly !== '9848000001' && digitsOnly !== '9848000002')
      ) {
        // Any standard shopper can register/sign in strictly as a CUSTOMER
        signedInUser = {
          id: makeId('cust'),
          name: normalized.includes('@')
            ? normalized.split('@')[0].replace(/[._-]/g, ' ')
            : `Customer ${digitsOnly.slice(-4)}`,
          identifier: normalized,
          phone: digitsOnly.length === 10 ? digitsOnly : '9848122456',
          role: 'CUSTOMER',
          branchId: state.selectedBranchId,
        };
      }

      if (!signedInUser) {
        // Ambiguous generic error prevents account enumeration
        return {
          ok: false,
          error: 'Invalid phone/email or password.',
        };
      }

      try {
        window.sessionStorage.setItem(SESSION_USER_KEY, JSON.stringify(signedInUser));
      } catch {
        // ignore
      }
      setCurrentUser(signedInUser);
      setOwnerViewingDesignKit(false);
      setAuthModalOpen(false);
      pushToast(`Welcome, ${signedInUser.name}`, undefined, 'success');
      return {ok: true, user: signedInUser};
    },
    [state.selectedBranchId, pushToast]
  );

  const logout = useCallback(() => {
    try {
      window.sessionStorage.removeItem(SESSION_USER_KEY);
    } catch {
      // ignore
    }
    setCurrentUser(null);
    setOwnerViewingDesignKit(false);
    pushToast('Signed out', 'You have been returned to the storefront.', 'info');
  }, [pushToast]);

  const openOwnerDesignKit = useCallback(
    (open: boolean) => {
      if (currentUser?.role !== 'OWNER') return;
      setOwnerViewingDesignKit(open);
    },
    [currentUser]
  );

  const selectedBranch = useMemo(
    () => ROYL_BRANCHES.find((b) => b.id === state.selectedBranchId) || ROYL_BRANCHES[0],
    [state.selectedBranchId]
  );

  const setSelectedBranchId = useCallback(
    (id: string) => {
      if (!ROYL_BRANCHES.some((b) => b.id === id)) return;
      commitState((prev) => ({...prev, selectedBranchId: id}));
      const found = ROYL_BRANCHES.find((b) => b.id === id);
      if (found) pushToast(`Branch: ${found.name}`, found.area, 'info');
    },
    [commitState, pushToast]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      const target = state.products.find((p) => p.id === productId);
      const exists = state.wishlist.includes(productId);
      commitState((prev) => ({
        ...prev,
        wishlist: exists
          ? prev.wishlist.filter((id) => id !== productId)
          : [...prev.wishlist, productId],
      }));
      if (target) {
        pushToast(
          exists ? 'Removed from saved' : 'Saved item',
          target.name,
          exists ? 'info' : 'success'
        );
      }
    },
    [state.products, state.wishlist, commitState, pushToast]
  );

  const productMap = useMemo(() => {
    const map: Record<string, Product> = {};
    for (const p of state.products) {
      map[p.id] = p;
    }
    return map;
  }, [state.products]);

  const cartTotals = useMemo(() => {
    let subtotal = 0;
    let count = 0;
    for (const item of state.cart) {
      const product = productMap[item.product_id];
      if (!product || !product.is_active) continue;
      subtotal += product.price * item.qty;
      count += item.qty;
    }
    const deliveryFee =
      subtotal === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
    return {
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      count,
    };
  }, [state.cart, productMap]);

  const addToCart = useCallback(
    (productId: string) => {
      const product = state.products.find((p) => p.id === productId);
      if (!product || !product.is_active) {
        pushToast('Product unavailable', 'This item is no longer available.', 'warning');
        return;
      }
      if (product.stock_qty <= 0) {
        pushToast('Out of stock', `${product.name} is currently sold out.`, 'warning');
        return;
      }
      const existing = state.cart.find((c) => c.product_id === productId);
      if (existing && existing.qty >= product.stock_qty) {
        pushToast('Stock limit reached', `Only ${product.stock_qty} bag(s) left in stock.`, 'warning');
        return;
      }
      commitState((prev) => {
        const found = prev.cart.find((c) => c.product_id === productId);
        const nextCart = found
          ? prev.cart.map((c) => (c.product_id === productId ? {...c, qty: c.qty + 1} : c))
          : [...prev.cart, {product_id: productId, qty: 1}];
        return {...prev, cart: nextCart};
      });
      pushToast('Added to bag', `${product.name} (${product.weight_label})`, 'success');
    },
    [state.products, state.cart, commitState, pushToast]
  );

  const updateCartQty = useCallback(
    (productId: string, qty: number) => {
      if (qty <= 0) {
        commitState((prev) => ({
          ...prev,
          cart: prev.cart.filter((c) => c.product_id !== productId),
        }));
        return;
      }
      const product = state.products.find((p) => p.id === productId);
      if (!product) return;
      const clamped = Math.min(qty, Math.max(product.stock_qty, 0));
      if (qty > product.stock_qty) {
        pushToast('Stock limit reached', `Only ${product.stock_qty} bag(s) available.`, 'warning');
      }
      commitState((prev) => ({
        ...prev,
        cart:
          clamped <= 0
            ? prev.cart.filter((c) => c.product_id !== productId)
            : prev.cart.map((c) => (c.product_id === productId ? {...c, qty: clamped} : c)),
      }));
    },
    [state.products, commitState, pushToast]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      commitState((prev) => ({
        ...prev,
        cart: prev.cart.filter((c) => c.product_id !== productId),
      }));
    },
    [commitState]
  );

  const clearCart = useCallback(() => {
    commitState((prev) => ({...prev, cart: []}));
  }, [commitState]);

  const placeOrder = useCallback(
    (input: PlaceOrderInput): Order | null => {
      if (!currentUser || currentUser.role !== 'CUSTOMER') {
        pushToast(
          'Sign in required',
          'Please sign in to complete payment. Your cart items are saved.',
          'warning'
        );
        setAuthModalOpen(true);
        return null;
      }

      const validItems: OrderItem[] = [];
      for (const c of state.cart) {
        const p = state.products.find((prod) => prod.id === c.product_id);
        if (!p || !p.is_active) continue;
        if (p.stock_qty < c.qty) {
          pushToast(
            'Insufficient stock',
            `${p.name} has only ${p.stock_qty} bag(s) left. Adjust your bag first.`,
            'danger'
          );
          return null;
        }
        validItems.push({
          product_id: p.id,
          name: p.name,
          weight_label: p.weight_label,
          qty: c.qty,
          unit_price: p.price,
          image_url: p.image_url,
        });
      }

      if (validItems.length === 0) {
        pushToast('Bag is empty', 'Add at least one rice bag before placing an order.', 'warning');
        return null;
      }

      const subtotal = validItems.reduce((acc, item) => acc + item.unit_price * item.qty, 0);
      const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
      const totalAmount = subtotal + deliveryFee;
      const now = new Date().toISOString();
      const orderId = `ROYL-${state.nextOrderSeq}`;

      const newOrder: Order = {
        id: orderId,
        customer_name: input.customer_name.trim(),
        customer_phone: input.customer_phone.trim(),
        alternate_phone: input.alternate_phone?.trim() || undefined,
        delivery_address: input.delivery_address.trim(),
        landmark: input.landmark.trim(),
        lat: input.lat,
        lng: input.lng,
        status: 'PLACED',
        payment_method: input.payment_method,
        payment_status: input.payment_status,
        transaction_ref: input.transaction_ref,
        subtotal,
        delivery_fee: deliveryFee,
        total_amount: totalAmount,
        items: validItems,
        timeline: [
          {
            status: 'PLACED',
            note:
              input.payment_method === 'DUMMY_UPI'
                ? input.payment_status === 'PAID'
                  ? `Order placed via UPI (${input.transaction_ref || 'PAID'})`
                  : 'Order placed — payment pending verification'
                : 'Order placed via Cash on Delivery (COD)',
            actor: 'CUSTOMER',
            at: now,
          },
        ],
        created_at: now,
      };

      const isPaidUpi = input.payment_method === 'DUMMY_UPI' && input.payment_status === 'PAID';
      const ownerNote = createNotification(
        'OWNER',
        isPaidUpi
          ? `Payment Received — New Order #${orderId}`
          : `New Order Received — #${orderId}`,
        `${newOrder.customer_name} · ${validItems.reduce((s, i) => s + i.qty, 0)} bag(s) · ${
          input.payment_method === 'COD'
            ? `COD ${formatINR(totalAmount)}`
            : input.payment_status === 'PAID'
              ? `PAID (Test UPI) ${formatINR(totalAmount)}${input.transaction_ref ? ` · ${input.transaction_ref}` : ''}`
              : `UPI PENDING ${formatINR(totalAmount)}`
        }`,
        isPaidUpi ? 'SUCCESS' : 'INFO',
        orderId
      );

      commitState((prev) => ({
        ...prev,
        nextOrderSeq: prev.nextOrderSeq + 1,
        cart: [],
        products: prev.products.map((prod) => {
          const ordered = validItems.find((i) => i.product_id === prod.id);
          return ordered ? {...prod, stock_qty: Math.max(0, prod.stock_qty - ordered.qty)} : prod;
        }),
        orders: [newOrder, ...prev.orders],
        notifications: [ownerNote, ...prev.notifications].slice(0, 60),
      }));

      setLastCreatedOrderId(orderId);
      if (state.audioEnabled) playChime('order');
      // Customer-neutral confirmation copy (never mentions Owner/Deliverer!)
      pushToast(`Order #${orderId} placed`, 'We will confirm your order shortly.', 'success');
      return newOrder;
    },
    [
      currentUser,
      state.cart,
      state.products,
      state.nextOrderSeq,
      state.audioEnabled,
      commitState,
      pushToast,
    ]
  );

  const confirmOrder = useCallback(
    (orderId: string) => {
      const now = new Date().toISOString();
      commitState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId && o.status === 'PLACED'
            ? {
                ...o,
                status: 'CONFIRMED',
                timeline: [
                  ...o.timeline,
                  {
                    status: 'CONFIRMED',
                    note: 'Delivery boundary verified & confirmed by store',
                    actor: 'OWNER',
                    at: now,
                  },
                ],
              }
            : o
        ),
        notifications: [
          createNotification(
            'CUSTOMER',
            `Order Confirmed — #${orderId}`,
            'Your address is verified and our store has started preparing your rice bags.',
            'SUCCESS',
            orderId
          ),
          ...prev.notifications,
        ].slice(0, 60),
      }));
      pushToast(`#${orderId} confirmed`, 'Customer notified.', 'success');
    },
    [commitState, pushToast]
  );

  const markPacked = useCallback(
    (orderId: string) => {
      const order = state.orders.find((o) => o.id === orderId);
      if (!order) return;
      const now = new Date().toISOString();
      const bagCount = order.items.reduce((s, i) => s + i.qty, 0);
      commitState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId && o.status === 'CONFIRMED'
            ? {
                ...o,
                status: 'PACKED',
                timeline: [
                  ...o.timeline,
                  {
                    status: 'PACKED',
                    note: `${bagCount} bag(s) weighed, sealed & ready for dispatch`,
                    actor: 'OWNER',
                    at: now,
                  },
                ],
              }
            : o
        ),
        notifications: [
          createNotification(
            'DELIVERER',
            `Ready for Pickup — #${orderId}`,
            `${bagCount} bag(s) for ${order.customer_name}. ${
              order.payment_method === 'COD'
                ? `Collect ${formatINR(order.total_amount)} cash.`
                : 'Prepaid — ₹0 to collect.'
            }`,
            'WARNING',
            orderId
          ),
          ...prev.notifications,
        ].slice(0, 60),
      }));
      if (state.audioEnabled) playChime('order');
      pushToast(`#${orderId} packed`, 'Dispatched to delivery queue.', 'info');
    },
    [state.orders, state.audioEnabled, commitState, pushToast]
  );

  const startDelivery = useCallback(
    (orderId: string) => {
      const now = new Date().toISOString();
      commitState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId && o.status === 'PACKED'
            ? {
                ...o,
                status: 'OUT_FOR_DELIVERY',
                deliverer_name: DELIVERER_NAME,
                timeline: [
                  ...o.timeline,
                  {
                    status: 'OUT_FOR_DELIVERY',
                    note: `${DELIVERER_NAME} is on the way to your location`,
                    actor: 'DELIVERER',
                    at: now,
                  },
                ],
              }
            : o
        ),
        notifications: [
          createNotification(
            'CUSTOMER',
            `Out for Delivery — #${orderId}`,
            `${DELIVERER_NAME} is heading to your pinned delivery location.`,
            'INFO',
            orderId
          ),
          ...prev.notifications,
        ].slice(0, 60),
      }));
      pushToast(`#${orderId} out for delivery`, 'Customer notified.', 'info');
    },
    [commitState, pushToast]
  );

  const collectCodCash = useCallback(
    (orderId: string) => {
      const order = state.orders.find((o) => o.id === orderId);
      if (!order) return;
      const now = new Date().toISOString();
      commitState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                payment_status: 'CASH_COLLECTED',
                cash_collected_at: now,
                timeline: [
                  ...o.timeline,
                  {
                    status: 'CASH_COLLECTED',
                    note: `Cash received (${formatINR(o.total_amount)}) — verified`,
                    actor: 'DELIVERER',
                    at: now,
                  },
                ],
              }
            : o
        ),
        notifications: [
          createNotification(
            'OWNER',
            `CASH RECEIVED: ${formatINR(order.total_amount)} — Verified`,
            `${DELIVERER_NAME} collected ${formatINR(order.total_amount)} from ${order.customer_name} for #${orderId}.`,
            'SUCCESS',
            orderId
          ),
          ...prev.notifications,
        ].slice(0, 60),
      }));
      if (state.audioEnabled) playChime('cash');
      pushToast(
        `Cash collected: ${formatINR(order.total_amount)}`,
        'Ledger updated & store notified.',
        'success'
      );
    },
    [state.orders, state.audioEnabled, commitState, pushToast]
  );

  const markDelivered = useCallback(
    (orderId: string) => {
      const order = state.orders.find((o) => o.id === orderId);
      if (!order) return;
      if (order.payment_method === 'COD' && order.payment_status !== 'CASH_COLLECTED') {
        pushToast('Confirm COD cash first', 'Tap "Cash Received → OK" before completing delivery.', 'warning');
        return;
      }
      const now = new Date().toISOString();
      commitState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status: 'DELIVERED',
                deliverer_name: o.deliverer_name || DELIVERER_NAME,
                timeline: [
                  ...o.timeline,
                  {
                    status: 'DELIVERED',
                    note: 'Order delivered & handed over at doorstep',
                    actor: 'DELIVERER',
                    at: now,
                  },
                ],
              }
            : o
        ),
        notifications: [
          createNotification(
            'ALL',
            `Order Delivered — #${orderId}`,
            `Completed for ${order.customer_name}. Thank you for shopping with ROYL Supermarket.`,
            'SUCCESS',
            orderId
          ),
          ...prev.notifications,
        ].slice(0, 60),
      }));
      if (state.audioEnabled) playChime('delivered');
      pushToast(`#${orderId} delivered`, 'Marked complete.', 'success');
    },
    [state.orders, state.audioEnabled, commitState, pushToast]
  );

  const cancelOrder = useCallback(
    (orderId: string, reason: string, byRole: 'OWNER' | 'CUSTOMER') => {
      const order = state.orders.find((o) => o.id === orderId);
      if (!order || order.status === 'DELIVERED' || order.status === 'CANCELLED') return;
      const now = new Date().toISOString();
      const safeReason = reason.trim() || 'Cancelled during verification';
      commitState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status: 'CANCELLED',
                cancel_reason: safeReason,
                timeline: [
                  ...o.timeline,
                  {
                    status: 'CANCELLED',
                    note: `Cancelled: ${safeReason}`,
                    actor: byRole,
                    at: now,
                  },
                ],
              }
            : o
        ),
        products: prev.products.map((prod) => {
          const item = order.items.find((i) => i.product_id === prod.id);
          return item ? {...prod, stock_qty: prod.stock_qty + item.qty} : prod;
        }),
        notifications: [
          createNotification(
            'ALL',
            `Order Cancelled — #${orderId}`,
            `${safeReason}.`,
            'DANGER',
            orderId
          ),
          ...prev.notifications,
        ].slice(0, 60),
      }));
      pushToast(`#${orderId} cancelled`, 'Reserved stock restored to inventory.', 'warning');
    },
    [state.orders, commitState, pushToast]
  );

  const addProduct = useCallback(
    (input: NewProductInput): Product => {
      const created: Product = {
        ...input,
        id: makeId('prod'),
        created_at: new Date().toISOString(),
      };
      commitState((prev) => ({
        ...prev,
        products: [created, ...prev.products],
      }));
      pushToast('Product added', `${created.name} is now live in the catalog.`, 'success');
      return created;
    },
    [commitState, pushToast]
  );

  const updateProduct = useCallback(
    (productId: string, patch: Partial<NewProductInput>) => {
      commitState((prev) => ({
        ...prev,
        products: prev.products.map((p) => (p.id === productId ? {...p, ...patch} : p)),
      }));
      pushToast('Product updated', 'Changes synced immediately to storefront.', 'success');
    },
    [commitState, pushToast]
  );

  const toggleProductActive = useCallback(
    (productId: string) => {
      const target = state.products.find((p) => p.id === productId);
      if (!target) return;
      commitState((prev) => ({
        ...prev,
        products: prev.products.map((p) =>
          p.id === productId ? {...p, is_active: !p.is_active} : p
        ),
        cart: target.is_active ? prev.cart.filter((c) => c.product_id !== productId) : prev.cart,
      }));
      pushToast(
        target.is_active ? 'Product hidden' : 'Product published',
        target.is_active
          ? `${target.name} removed from storefront.`
          : `${target.name} is now visible to customers.`,
        'info'
      );
    },
    [state.products, commitState, pushToast]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      const target = state.products.find((p) => p.id === productId);
      if (!target) return;
      commitState((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== productId),
        cart: prev.cart.filter((c) => c.product_id !== productId),
        wishlist: prev.wishlist.filter((id) => id !== productId),
      }));
      pushToast(
        'Product deleted',
        `${target.name} removed permanently. Historical orders remain intact.`,
        'warning'
      );
    },
    [state.products, commitState, pushToast]
  );

  const markNotificationRead = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) => (n.id === id ? {...n, read: true} : n)),
      }));
    },
    [commitState]
  );

  const markAllNotificationsRead = useCallback(
    (role: RoleView) => {
      commitState((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) =>
          n.target_role === 'ALL' ||
          n.target_role === role ||
          (role === 'FIGMA' && n.target_role === 'OWNER')
            ? {...n, read: true}
            : n
        ),
      }));
    },
    [commitState]
  );

  const setDelivererOnline = useCallback(
    (online: boolean) => {
      commitState((prev) => ({...prev, delivererOnline: online}));
      pushToast(
        online ? 'Status: Online' : 'Status: Offline',
        online ? 'Ready to accept packed deliveries.' : 'Paused pickup notifications.',
        online ? 'success' : 'warning'
      );
    },
    [commitState, pushToast]
  );

  const setAudioEnabled = useCallback(
    (enabled: boolean) => {
      commitState((prev) => ({...prev, audioEnabled: enabled}));
      if (enabled) playChime('order');
    },
    [commitState]
  );

  const resetDemoData = useCallback(() => {
    const fresh = createInitialState();
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
    setState(fresh);
    setLastCreatedOrderId(null);
    channelRef.current?.postMessage({source: tabIdRef.current, payload: fresh});
    pushToast('Data reset', 'Restored 6 rice SKUs and sample orders.', 'info');
  }, [pushToast]);

  return (
    <StoreContext.Provider
      value={{
        products: state.products,
        orders: state.orders,
        notifications: state.notifications,
        cart: state.cart,
        wishlist: state.wishlist,
        selectedBranch,
        setSelectedBranchId,
        toggleWishlist,
        delivererOnline: state.delivererOnline,
        audioEnabled: state.audioEnabled,
        currentUser,
        login,
        logout,
        activeRole,
        openOwnerDesignKit,
        authModalOpen,
        setAuthModalOpen,
        lastCreatedOrderId,
        setLastCreatedOrderId,
        toasts,
        dismissToast,
        pushToast,
        cartSubtotal: cartTotals.subtotal,
        cartDeliveryFee: cartTotals.deliveryFee,
        cartTotal: cartTotals.total,
        cartCount: cartTotals.count,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        placeOrder,
        confirmOrder,
        markPacked,
        startDelivery,
        collectCodCash,
        markDelivered,
        cancelOrder,
        addProduct,
        updateProduct,
        toggleProductActive,
        deleteProduct,
        markNotificationRead,
        markAllNotificationsRead,
        setDelivererOnline,
        setAudioEnabled,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
