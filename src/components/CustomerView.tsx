import React, {useMemo, useState, useEffect} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCopy,
  Clock,
  Download,
  ExternalLink,
  Heart,
  Home,
  IndianRupee,
  LocateFixed,
  LogOut,
  MapPin,
  MessageCircle,
  Minus,
  Package,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  SlidersHorizontal,
  Tag,
  Trash2,
  Truck,
  User,
  X,
  XCircle,
} from 'lucide-react';
import {
  FREE_DELIVERY_THRESHOLD,
  NELLORE_PIN_PRESETS,
  STANDARD_DELIVERY_FEE,
  STORE_NAME,
  STORE_PHONE,
  STORE_TAGLINE,
  STORE_TELUGU_NAME,
  STORE_WHATSAPP,
} from '../data/seed';
import {useStore} from '../context/StoreContext';
import {usePWAInstall} from '../hooks/usePWAInstall';
import type {OrderStatus, PaymentMethod} from '../types/royl';
import {
  buildGoogleMapsDirectionsUrl,
  buildWhatsAppUrl,
  copyTextSafe,
  formatDateTime,
  formatINR,
} from '../utils/format';
import {BrandMark} from './BrandMark';
import {DeliveryMap} from './DeliveryMap';
import {DummyUpiModal} from './DummyUpiModal';
import {ProductImage} from './ProductImage';
import {OrderStatusBadge, PaymentSummaryText} from './StatusLabel';

type CustomerSubView = 'SHOP' | 'OFFERS' | 'CHECKOUT' | 'TRACK';
type WeightFilter = 'ALL' | '25KG' | '10KG' | '5KG' | 'SAVED';
type SortOption = 'DEFAULT' | 'PRICE_ASC' | 'PRICE_DESC' | 'WEIGHT_DESC';

const STEP_SEQUENCE: Array<{key: OrderStatus; title: string; subtitle: string}> = [
  {key: 'PLACED', title: 'Order Placed', subtitle: 'Received at Balaji Nagar store'},
  {key: 'CONFIRMED', title: 'Confirmed', subtitle: 'Address verified & preparing bags'},
  {key: 'PACKED', title: 'Packed', subtitle: 'Weighed, sealed & ready for dispatch'},
  {key: 'OUT_FOR_DELIVERY', title: 'Out for Delivery', subtitle: 'On the way to your pinned location'},
  {key: 'DELIVERED', title: 'Delivered', subtitle: 'Handed over at your doorstep'},
];

interface CustomerViewProps {
  quotaExceeded: boolean;
  onOpenNotifications: () => void;
  unreadCount: number;
}

export const CustomerView: React.FC<CustomerViewProps> = ({
  quotaExceeded,
  onOpenNotifications,
  unreadCount,
}) => {
  const {
    products,
    orders,
    notifications,
    cart,
    wishlist,
    toggleWishlist,
    selectedBranch,
    currentUser,
    authModalOpen,
    logout,
    setAuthModalOpen,
    cartSubtotal,
    cartDeliveryFee,
    cartTotal,
    cartCount,
    addToCart,
    updateCartQty,
    removeFromCart,
    placeOrder,
    lastCreatedOrderId,
    setLastCreatedOrderId,
    pushToast,
  } = useStore();
  const {isInstallable, isInstalled, install} = usePWAInstall();

  const [subView, setSubView] = useState<CustomerSubView>('SHOP');
  const [weightFilter, setWeightFilter] = useState<WeightFilter>('ALL');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('DEFAULT');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [storeSheetOpen, setStoreSheetOpen] = useState(false);
  const [accountSheetOpen, setAccountSheetOpen] = useState(false);
  const [trackedOrderId, setTrackedOrderId] = useState<string | null>(lastCreatedOrderId);

  // Checkout form state
  const [customerName, setCustomerName] = useState(currentUser?.name || 'Suresh Reddy');
  const [customerPhone, setCustomerPhone] = useState(currentUser?.phone || '98481 22456');
  const [altPhone, setAltPhone] = useState('');
  const [address, setAddress] = useState(NELLORE_PIN_PRESETS[0].address);
  const [landmark, setLandmark] = useState(NELLORE_PIN_PRESETS[0].landmark);
  const [coords, setCoords] = useState({
    lat: NELLORE_PIN_PRESETS[0].lat,
    lng: NELLORE_PIN_PRESETS[0].lng,
  });
  const [locating, setLocating] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('DUMMY_UPI');
  const [upiModalOpen, setUpiModalOpen] = useState(false);
  const [pendingPaymentAfterLogin, setPendingPaymentAfterLogin] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser?.role === 'CUSTOMER') {
      setCustomerName(currentUser.name);
      setCustomerPhone(currentUser.phone);
    } else if (!currentUser) {
      setUpiModalOpen(false);
      if (!authModalOpen && pendingPaymentAfterLogin) {
        setPendingPaymentAfterLogin(false);
      }
    }
  }, [currentUser, authModalOpen, pendingPaymentAfterLogin]);

  const activeProducts = useMemo(() => products.filter((p) => p.is_active), [products]);

  const savedActiveCount = useMemo(
    () => activeProducts.filter((p) => wishlist.includes(p.id)).length,
    [activeProducts, wishlist]
  );

  const filteredProducts = useMemo(() => {
    const rawQ = search.trim().toLowerCase();
    const tokens = rawQ.split(/\s+/).filter(Boolean);
    const compactQ = rawQ.replace(/\s+/g, '');

    const list = activeProducts.filter((p) => {
      if (inStockOnly && p.stock_qty <= 0) return false;
      if (weightFilter === '5KG' && p.weight_kg !== 5) return false;
      if (weightFilter === '10KG' && p.weight_kg !== 10) return false;
      if (weightFilter === '25KG' && p.weight_kg !== 25) return false;
      if (weightFilter === 'SAVED' && !wishlist.includes(p.id)) return false;
      if (tokens.length === 0) return true;

      const haystack = `${p.name} ${p.category} ${p.weight_label} ${p.weight_kg}kg ${p.weight_kg} kg ${p.telugu_name || ''} ${p.description}`.toLowerCase();
      const compactHaystack = haystack.replace(/\s+/g, '');
      return (
        tokens.every(
          (t) => haystack.includes(t) || compactHaystack.includes(t.replace(/\s+/g, ''))
        ) || compactHaystack.includes(compactQ)
      );
    });

    if (sortBy === 'PRICE_ASC') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'PRICE_DESC') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'WEIGHT_DESC') return [...list].sort((a, b) => b.weight_kg - a.weight_kg);
    return list;
  }, [activeProducts, weightFilter, search, wishlist, inStockOnly, sortBy]);

  const valuePacks = useMemo(
    () => activeProducts.filter((p) => p.weight_kg >= 25),
    [activeProducts]
  );

  const cartEntries = useMemo(() => {
    return cart
      .map((item) => {
        const product = products.find((p) => p.id === item.product_id && p.is_active);
        return product ? {product, qty: item.qty} : null;
      })
      .filter((x): x is {product: (typeof products)[number]; qty: number} => x !== null);
  }, [cart, products]);

  const getQty = (productId: string) =>
    cart.find((c) => c.product_id === productId)?.qty ?? 0;

  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);
  const freeProgress = Math.min(100, (cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const currentTrackedOrder = useMemo(() => {
    const chosenId = trackedOrderId || lastCreatedOrderId;
    if (chosenId) {
      const match = orders.find((o) => o.id === chosenId);
      if (match) return match;
    }
    return orders[0] || null;
  }, [trackedOrderId, lastCreatedOrderId, orders]);

  const customerAlerts = useMemo(() => {
    if (!currentTrackedOrder) return [];
    return notifications.filter(
      (n) =>
        (n.target_role === 'CUSTOMER' || n.target_role === 'ALL') &&
        (!n.order_id || n.order_id === currentTrackedOrder.id)
    );
  }, [notifications, currentTrackedOrder]);

  const mapsUrl = buildGoogleMapsDirectionsUrl(selectedBranch.lat, selectedBranch.lng);

  const hasFilters = weightFilter !== 'ALL' || inStockOnly || sortBy !== 'DEFAULT';

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      pushToast('GPS unavailable', 'Use a Nellore area pin or tap directly on the map.', 'warning');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        });
        setLocating(false);
        pushToast('Location captured', 'Verify your pin on the map or tap to adjust.', 'success');
      },
      () => {
        setLocating(false);
        setCoords({lat: selectedBranch.lat + 0.004, lng: selectedBranch.lng - 0.004});
        pushToast(
          'Location access blocked',
          'Pinned near Balaji Nagar. Tap anywhere on the map to adjust.',
          'info'
        );
      },
      {enableHighAccuracy: true, timeout: 7000}
    );
  };

  const validateCheckout = (): boolean => {
    if (cartEntries.length === 0) {
      setFormError('Your bag is empty. Add at least one rice bag to continue.');
      return false;
    }
    if (!customerName.trim()) {
      setFormError('Please enter the recipient full name.');
      return false;
    }
    if (customerPhone.replace(/[^\d]/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return false;
    }
    if (!address.trim()) {
      setFormError('Please enter flat / house number and street address.');
      return false;
    }
    setFormError(null);
    return true;
  };

  const finalizeOrder = (
    method: PaymentMethod,
    status: 'PENDING' | 'PAID',
    transactionRef?: string
  ) => {
    const order = placeOrder({
      customer_name: customerName,
      customer_phone: customerPhone,
      alternate_phone: altPhone,
      delivery_address: address,
      landmark: landmark || 'Pinned location',
      lat: coords.lat,
      lng: coords.lng,
      payment_method: method,
      payment_status: status,
      transaction_ref: transactionRef,
    });
    if (order) {
      setPaymentError(null);
      setTrackedOrderId(order.id);
      setLastCreatedOrderId(order.id);
      setSubView('TRACK');
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  // Resume payment automatically after a customer signs in from checkout
  useEffect(() => {
    if (!pendingPaymentAfterLogin || !currentUser) return;
    setPendingPaymentAfterLogin(false);

    if (currentUser.role !== 'CUSTOMER' || cart.length === 0) return;

    setSubView('CHECKOUT');
    setFormError(null);
    setPaymentError(null);

    if (!address.trim()) {
      setFormError('Please enter your delivery street address to continue.');
      return;
    }

    if (paymentMethod === 'DUMMY_UPI') {
      setUpiModalOpen(true);
    } else {
      const order = placeOrder({
        customer_name: currentUser.name,
        customer_phone: currentUser.phone,
        alternate_phone: altPhone,
        delivery_address: address,
        landmark: landmark || 'Pinned location',
        lat: coords.lat,
        lng: coords.lng,
        payment_method: 'COD',
        payment_status: 'PENDING',
      });
      if (order) {
        setTrackedOrderId(order.id);
        setLastCreatedOrderId(order.id);
        setSubView('TRACK');
        window.scrollTo({top: 0, behavior: 'smooth'});
      }
    }
  }, [
    pendingPaymentAfterLogin,
    currentUser,
    cart.length,
    paymentMethod,
    address,
    altPhone,
    landmark,
    coords.lat,
    coords.lng,
    placeOrder,
    setLastCreatedOrderId,
  ]);

  const handlePlaceOrderClick = () => {
    if (cart.length === 0) {
      setFormError('Your cart is empty. Add at least one rice bag to continue.');
      return;
    }
    if (!currentUser || currentUser.role !== 'CUSTOMER') {
      setPendingPaymentAfterLogin(true);
      pushToast(
        'Sign in required',
        'Please sign in to complete payment. Your cart items are saved.',
        'info'
      );
      setAuthModalOpen(true);
      return;
    }
    if (!validateCheckout()) return;
    setPaymentError(null);
    if (paymentMethod === 'DUMMY_UPI') {
      setUpiModalOpen(true);
    } else {
      finalizeOrder('COD', 'PENDING');
    }
  };

  const copyPhone = async (phone: string) => {
    const ok = await copyTextSafe(phone);
    pushToast(ok ? 'Phone copied' : 'Copy failed', phone, ok ? 'success' : 'warning');
  };

  const renderProductCard = (product: (typeof activeProducts)[number]) => {
    const qty = getQty(product.id);
    const isSaved = wishlist.includes(product.id);
    const outOfStock = product.stock_qty <= 0;
    const lowStock = product.stock_qty > 0 && product.stock_qty <= 5;
    const isBestseller = product.id === 'prod-sona-raw-25';
    const perKg = Math.round(product.price / Math.max(1, product.weight_kg));

    return (
      <article
        key={product.id}
        className={`royl-card royl-card-hover rounded-2xl p-2.5 flex flex-col ${
          outOfStock ? 'opacity-70' : ''
        }`}
      >
        <div className="relative rounded-xl overflow-hidden bg-[#F8F9FA]">
          <ProductImage
            src={product.image_url}
            alt={`${product.name} ${product.weight_label}`}
            aspectClassName="aspect-[4/3]"
          />

          <span
            className={`absolute top-1.5 left-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold shadow-xs ${
              isBestseller
                ? 'bg-[#F9B233] text-[#1A2332]'
                : 'bg-white/95 text-[#0A4D92]'
            }`}
          >
            {isBestseller ? 'Bestseller' : `${product.weight_kg} kg`}
          </span>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={
              isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`
            }
            className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-white/95 border border-[#E2E8F0] flex items-center justify-center active:scale-95 transition-transform"
          >
            <Heart
              className={`w-3.5 h-3.5 ${isSaved ? 'text-[#F57C00]' : 'text-[#64748B]'}`}
              fill={isSaved ? '#F57C00' : 'none'}
            />
          </button>
        </div>

        <div className="pt-2.5 flex-1 flex flex-col">
          <h3 className="text-[13px] font-bold text-[#1A2332] leading-snug line-clamp-2 min-h-[34px]">
            {product.name}
          </h3>

          <p className="mt-0.5 text-[11px] text-[#64748B] truncate tabular-nums">
            {product.weight_label} ·{' '}
            <span
              className={
                outOfStock
                  ? 'text-[#DC2626] font-semibold'
                  : lowStock
                    ? 'text-[#F57C00] font-semibold'
                    : 'text-[#64748B]'
              }
            >
              {outOfStock ? 'Out of stock' : `${product.stock_qty} left`}
            </span>
          </p>

          <span className="mt-1.5 self-start inline-flex items-center gap-1 rounded-full bg-[#E6F4F4] text-[#0D7377] px-2 py-0.5 text-[10px] font-semibold">
            <ShieldCheck className="w-3 h-3 shrink-0" />
            Verified Fresh
          </span>

          <div className="mt-auto pt-2.5 flex items-end justify-between gap-1.5">
            <div className="leading-tight">
              <p className="text-[15px] font-bold text-[#1A2332] tabular-nums">
                {formatINR(product.price)}
              </p>
              <p className="text-[10px] text-[#64748B] tabular-nums">₹{perKg}/kg</p>
            </div>

            {qty === 0 ? (
              <button
                type="button"
                disabled={outOfStock}
                onClick={() => addToCart(product.id)}
                className="h-8 px-3 rounded-full bg-[#F57C00] hover:bg-[#D96B00] disabled:bg-[#E2E8F0] disabled:text-[#94A3B8] disabled:cursor-not-allowed text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
              >
                {outOfStock ? 'Sold' : '+ Add'}
              </button>
            ) : (
              <div className="inline-flex items-center h-8 rounded-full bg-[#0A4D92] text-white overflow-hidden shadow-xs shrink-0">
                <button
                  type="button"
                  onClick={() => updateCartQty(product.id, qty - 1)}
                  className="w-7 h-full flex items-center justify-center hover:bg-[#07396D] transition-colors"
                  aria-label={`Decrease quantity of ${product.name}`}
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="min-w-[18px] text-center text-xs font-bold tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  disabled={qty >= product.stock_qty}
                  onClick={() => updateCartQty(product.id, qty + 1)}
                  className="w-7 h-full flex items-center justify-center hover:bg-[#07396D] disabled:opacity-40 transition-colors"
                  aria-label={`Increase quantity of ${product.name}`}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="max-w-[430px] mx-auto bg-[#F8F9FA] min-h-screen md:shadow-[0_0_40px_rgba(26,35,50,0.08)] md:border-x md:border-[#E2E8F0] flex flex-col relative">
      {/* === 1. STICKY WHITE TOP HEADER BAR === */}
      <header className="sticky top-0 z-40 h-14 bg-white border-b border-[#E2E8F0] px-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setStoreSheetOpen(true)}
          className="flex items-center gap-2.5 min-w-0 text-left focus:outline-none"
          aria-label="Balaji Nagar delivery details"
        >
          <span className="w-8 h-8 rounded-full bg-[#EBF3FA] text-[#0A4D92] inline-flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4" />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="flex items-center gap-1 text-[13.5px] font-bold text-[#1A2332] truncate">
              <span className="truncate">Balaji Nagar, Nellore</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
            </p>
            <p className="text-[10.5px] text-[#64748B] truncate">
              ROYL Supermarket · {STORE_TAGLINE}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenNotifications}
            className="relative w-9 h-9 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] inline-flex items-center justify-center text-[#1A2332] hover:bg-[#EBF3FA] transition-colors"
            aria-label={`Order updates (${unreadCount} unread)`}
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F57C00] ring-2 ring-white" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setSubView('CHECKOUT');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="relative w-9 h-9 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] inline-flex items-center justify-center text-[#1A2332] hover:bg-[#EBF3FA] transition-colors"
            aria-label={`Open cart (${cartCount} items)`}
          >
            <ShoppingCart className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F57C00] text-white text-[10px] font-bold flex items-center justify-center tabular-nums ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* === 2. MAIN MOBILE-FIRST CONTENT === */}
      <div className="flex-1 px-4 pt-3 pb-28 space-y-3.5">
        {/* ==================== HOME (CLEAN RICE-ONLY STOREFRONT) ==================== */}
        {subView === 'SHOP' && (
          <>
            {/* Rounded Pill Search Bar + Filter Toggle */}
            <div className="space-y-2.5">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const el = document.activeElement as HTMLElement | null;
                  el?.blur?.();
                  document
                    .getElementById('rice-grid')
                    ?.scrollIntoView({behavior: 'smooth', block: 'nearest'});
                }}
                className="relative flex items-center"
              >
                <Search className="w-4 h-4 text-[#64748B] absolute left-4 pointer-events-none" />
                <input
                  type="text"
                  enterKeyHint="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search rice bags (25kg, 10kg, Basmati)..."
                  aria-label="Search rice bags"
                  className="w-full h-11 pl-10 pr-20 rounded-full bg-white border border-[#E2E8F0] shadow-[0_2px_10px_rgba(26,35,50,0.04)] text-sm text-[#1A2332] placeholder:text-[#64748B] focus:border-[#0A4D92] focus:outline-none transition-colors"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="absolute right-11 p-1 text-[#64748B] hover:text-[#1A2332]"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setFilterOpen((o) => !o)}
                  aria-label="Toggle filter and sort"
                  className={`absolute right-1.5 w-8 h-8 rounded-full inline-flex items-center justify-center transition-colors ${
                    filterOpen || hasFilters
                      ? 'bg-[#0A4D92] text-white'
                      : 'text-[#64748B] hover:bg-[#F8F9FA]'
                  }`}
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
              </form>

              {/* Optional Collapsible Filter Panel (keeps screen ultra-clean upfront) */}
              {filterOpen && (
                <div className="royl-card rounded-2xl p-3.5 space-y-3 animate-fade-slide-up">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        {id: 'ALL', label: 'All'},
                        {id: '25KG', label: '25 kg'},
                        {id: '10KG', label: '10 kg'},
                        {id: '5KG', label: '5 kg'},
                        {id: 'SAVED', label: `Saved (${savedActiveCount})`},
                      ] as Array<{id: WeightFilter; label: string}>
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setWeightFilter(opt.id)}
                        className={`h-8 px-3 rounded-full text-xs font-semibold transition-colors ${
                          weightFilter === opt.id
                            ? 'bg-[#0A4D92] text-white'
                            : 'bg-[#F8F9FA] border border-[#E2E8F0] text-[#1A2332]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0]">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#1A2332] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={inStockOnly}
                        onChange={(e) => setInStockOnly(e.target.checked)}
                        className="accent-[#0A4D92] w-3.5 h-3.5"
                      />
                      In stock only
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="h-8 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] px-3 text-xs font-semibold text-[#1A2332] focus:outline-none"
                    >
                      <option value="DEFAULT">Featured</option>
                      <option value="PRICE_ASC">Price: Low to High</option>
                      <option value="PRICE_DESC">Price: High to Low</option>
                      <option value="WEIGHT_DESC">Weight: Heavy First</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Compact Free-Delivery Strip (above ₹2,000) */}
            <section
              aria-label="Free delivery notice"
              className="royl-hero-gradient rounded-2xl px-3.5 py-2.5 text-white flex items-center justify-between gap-2.5 shadow-[0_4px_12px_rgba(10,77,146,0.16)]"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-7 h-7 rounded-full bg-white/15 inline-flex items-center justify-center shrink-0">
                  <Truck className="w-3.5 h-3.5 text-[#F9B233]" />
                </span>
                <p className="text-xs font-semibold leading-snug truncate">
                  Free delivery on orders above{' '}
                  <span className="text-[#F9B233] font-bold">₹2,000</span>
                </p>
              </div>
              {cartSubtotal > 0 ? (
                <span className="shrink-0 text-[10.5px] font-bold bg-white text-[#0A4D92] px-2.5 py-1 rounded-full tabular-nums whitespace-nowrap">
                  {remainingForFree === 0
                    ? 'Unlocked!'
                    : `+${formatINR(remainingForFree)} more`}
                </span>
              ) : (
                <span className="shrink-0 text-[10.5px] font-semibold bg-white/15 border border-white/25 text-white px-2.5 py-1 rounded-full whitespace-nowrap">
                  Same-day
                </span>
              )}
            </section>

            {/* === RICE BAGS GRID DIRECTLY UPFRONT (No Categories Grid!) === */}
            <section id="rice-grid" className="scroll-mt-16 space-y-3" aria-label="Rice bags">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-brand-display text-[17px] font-bold text-[#1A2332] tracking-tight">
                    {weightFilter === 'SAVED' ? 'Saved Rice Bags' : 'Fresh Rice Bags'}
                  </h2>
                  <p className="text-[11px] text-[#64748B] tabular-nums">
                    Balaji Nagar stock · {filteredProducts.length}{' '}
                    {filteredProducts.length === 1 ? 'bag' : 'bags'} available
                  </p>
                </div>

                {(hasFilters || search) && (
                  <button
                    type="button"
                    onClick={() => {
                      setWeightFilter('ALL');
                      setSearch('');
                      setInStockOnly(false);
                      setSortBy('DEFAULT');
                    }}
                    className="text-xs font-semibold text-[#0A4D92] hover:underline whitespace-nowrap"
                  >
                    Clear filters
                  </button>
                )}
              </div>

              {filteredProducts.length === 0 ? (
                <div className="royl-card rounded-2xl py-12 px-5 text-center">
                  <ShoppingBag className="w-8 h-8 text-[#94A3B8] mx-auto mb-2.5" />
                  <h3 className="text-sm font-bold text-[#1A2332]">No rice bags found</h3>
                  <p className="text-xs text-[#64748B] mt-1">
                    Try clearing your search or filter to view all rice bags.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setWeightFilter('ALL');
                      setSearch('');
                      setInStockOnly(false);
                    }}
                    className="mt-4 h-9 px-4 rounded-full bg-[#0A4D92] text-white text-xs font-semibold"
                  >
                    Show All Rice Bags
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {filteredProducts.map((product) => renderProductCard(product))}
                </div>
              )}
            </section>

            {/* 4-Column Trust Strip */}
            <section
              className="royl-card rounded-2xl px-2.5 py-4 grid grid-cols-4 gap-2 text-center"
              aria-label="Store guarantees"
            >
              <div className="flex flex-col items-center">
                <span className="w-8 h-8 rounded-full bg-[#EBF3FA] text-[#0A4D92] inline-flex items-center justify-center mb-1.5">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span className="text-[10px] font-semibold text-[#1A2332] leading-tight">
                  Fresh Quality
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="w-8 h-8 rounded-full bg-[#EBF3FA] text-[#0A4D92] inline-flex items-center justify-center mb-1.5">
                  <IndianRupee className="w-4 h-4" />
                </span>
                <span className="text-[10px] font-semibold text-[#1A2332] leading-tight">
                  Transparent Pricing
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="w-8 h-8 rounded-full bg-[#EBF3FA] text-[#0A4D92] inline-flex items-center justify-center mb-1.5">
                  <Truck className="w-4 h-4" />
                </span>
                <span className="text-[10px] font-semibold text-[#1A2332] leading-tight">
                  Same-Day Delivery
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="w-8 h-8 rounded-full bg-[#EBF3FA] text-[#0A4D92] inline-flex items-center justify-center mb-1.5">
                  <MapPin className="w-4 h-4" />
                </span>
                <span className="text-[10px] font-semibold text-[#1A2332] leading-tight">
                  Live Tracking
                </span>
              </div>
            </section>

            {/* Optional Install App strip if browser exposes install prompt */}
            {!isInstalled && isInstallable && (
              <button
                type="button"
                onClick={install}
                className="w-full h-11 rounded-2xl bg-[#EBF3FA] border border-[#C7DCF0] text-[#0A4D92] text-xs font-bold inline-flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Install ROYL App on Home Screen
              </button>
            )}
          </>
        )}

        {/* ==================== OFFERS VIEW ==================== */}
        {subView === 'OFFERS' && (
          <div className="space-y-4 animate-fade-in">
            <div className="royl-hero-gradient rounded-2xl p-5 text-white shadow-md">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F9B233] text-[#1A2332] px-2.5 py-0.5 text-[10px] font-bold">
                <Tag className="w-3 h-3" />
                Balaji Nagar Deals
              </span>
              <h1 className="mt-2 font-brand-display text-xl font-extrabold leading-tight">
                Free Delivery Above ₹2,000
              </h1>
              <p className="mt-1 text-xs text-white/85 leading-relaxed">
                Combine any 25 kg family bag with 10 kg or 5 kg packs to skip the ₹{STANDARD_DELIVERY_FEE} delivery fee.
              </p>
              <button
                type="button"
                onClick={() => setSubView('SHOP')}
                className="mt-3.5 h-9 px-4 rounded-full bg-white text-[#0A4D92] text-xs font-bold"
              >
                Shop All Rice
              </button>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-brand-display text-base font-bold text-[#1A2332]">
                25 kg Family Value Packs
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {valuePacks.map((product) => renderProductCard(product))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== CHECKOUT VIEW ==================== */}
        {subView === 'CHECKOUT' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSubView('SHOP')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0A4D92] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                Shop
              </button>
              <h1 className="font-brand-display text-base font-bold text-[#1A2332]">
                Cart & Checkout
              </h1>
            </div>

            {paymentError && (
              <div className="rounded-2xl bg-red-50 border border-red-200 p-3.5 flex items-start justify-between gap-2 text-xs text-[#DC2626]">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Payment did not complete</p>
                    <p className="mt-0.5">{paymentError}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPaymentError(null)}
                  className="font-bold underline shrink-0"
                >
                  OK
                </button>
              </div>
            )}

            {cartEntries.length === 0 ? (
              <div className="royl-card rounded-2xl py-14 px-5 text-center">
                <ShoppingBag className="w-10 h-10 text-[#94A3B8] mx-auto mb-3" />
                <h2 className="text-base font-bold text-[#1A2332]">Your cart is empty</h2>
                <p className="text-xs text-[#64748B] mt-1">
                  Add rice bags to place a fresh Balaji Nagar delivery order.
                </p>
                <button
                  type="button"
                  onClick={() => setSubView('SHOP')}
                  className="mt-4 h-10 px-5 rounded-full bg-[#0A4D92] text-white text-xs font-bold"
                >
                  Browse Rice Bags
                </button>
              </div>
            ) : (
              <>
                {/* Cart Items + Free Delivery Progress */}
                <section className="royl-card rounded-2xl p-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="text-xs font-semibold text-[#1A2332]">
                      {remainingForFree === 0
                        ? 'Free delivery unlocked!'
                        : `Add ${formatINR(remainingForFree)} more for free delivery`}
                    </p>
                    <span className="text-[11px] text-[#64748B] tabular-nums">
                      {formatINR(cartSubtotal)} / ₹2,000
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#E2E8F0] overflow-hidden mb-3.5">
                    <div
                      className="h-full rounded-full bg-[#0D7377] transition-all duration-300"
                      style={{width: `${freeProgress}%`}}
                    />
                  </div>

                  <ul className="divide-y divide-[#E2E8F0]">
                    {cartEntries.map(({product, qty}) => (
                      <li key={product.id} className="py-3 flex items-center gap-3">
                        <ProductImage
                          src={product.image_url}
                          alt={product.name}
                          aspectClassName="w-14 h-11 rounded-xl shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-[#1A2332] truncate">
                            {product.name}
                          </p>
                          <p className="text-[11px] text-[#64748B] tabular-nums">
                            {product.weight_label} · {formatINR(product.price)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <div className="inline-flex items-center h-7 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] overflow-hidden">
                            <button
                              type="button"
                              onClick={() => updateCartQty(product.id, qty - 1)}
                              className="w-6 h-full flex items-center justify-center"
                              aria-label="Decrease"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center text-[11px] font-bold tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              disabled={qty >= product.stock_qty}
                              onClick={() => updateCartQty(product.id, qty + 1)}
                              className="w-6 h-full flex items-center justify-center disabled:opacity-40"
                              aria-label="Increase"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            className="p-1 text-[#94A3B8] hover:text-[#DC2626]"
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Delivery Address & Map Pin */}
                <section className="royl-card rounded-2xl p-4 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-bold text-[#1A2332]">Delivery Address</h2>
                    <button
                      type="button"
                      onClick={handleUseGps}
                      disabled={locating}
                      className="inline-flex items-center gap-1 rounded-full bg-[#EBF3FA] text-[#0A4D92] px-3 py-1.5 text-[11px] font-bold whitespace-nowrap"
                    >
                      <LocateFixed className="w-3.5 h-3.5" />
                      {locating ? 'Locating...' : 'Use GPS'}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {NELLORE_PIN_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setAddress(preset.address);
                          setLandmark(preset.landmark);
                          setCoords({lat: preset.lat, lng: preset.lng});
                        }}
                        className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition-colors ${
                          address === preset.address
                            ? 'bg-[#0A4D92] text-white'
                            : 'bg-[#F8F9FA] border border-[#E2E8F0] text-[#64748B]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full h-10 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-3.5 text-sm focus:bg-white focus:border-[#0A4D92] focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="10-digit Mobile Number *"
                      className="w-full h-10 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-3.5 text-sm tabular-nums focus:bg-white focus:border-[#0A4D92] focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Flat / House No. & Street Address *"
                      className="w-full rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#0A4D92] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}
                        placeholder="Landmark"
                        className="w-full h-10 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-3 text-xs focus:bg-white focus:border-[#0A4D92] focus:outline-none"
                      />
                      <input
                        type="tel"
                        value={altPhone}
                        onChange={(e) => setAltPhone(e.target.value)}
                        placeholder="Alt Phone"
                        className="w-full h-10 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-3 text-xs tabular-nums focus:bg-white focus:border-[#0A4D92] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                      <span className="font-semibold text-[#1A2332]">Map Pin</span>
                      <span className="font-mono tabular-nums">
                        {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
                      </span>
                    </div>
                    <DeliveryMap
                      lat={coords.lat}
                      lng={coords.lng}
                      label={customerName || 'Delivery Address'}
                      address={address}
                      interactive
                      quotaExceeded={quotaExceeded}
                      onPickLocation={(c) => setCoords(c)}
                      heightClassName="h-[200px]"
                    />
                  </div>
                </section>

                {/* Payment Method */}
                <section className="royl-card rounded-2xl p-4 space-y-2.5">
                  <h2 className="text-sm font-bold text-[#1A2332]">Payment Method</h2>
                  <label
                    className={`flex items-start gap-2.5 rounded-xl p-3 border cursor-pointer transition-colors ${
                      paymentMethod === 'DUMMY_UPI'
                        ? 'bg-[#EBF3FA] border-[#0A4D92]'
                        : 'bg-[#F8F9FA] border-[#E2E8F0]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'DUMMY_UPI'}
                      onChange={() => setPaymentMethod('DUMMY_UPI')}
                      className="mt-0.5 accent-[#0A4D92]"
                    />
                    <div>
                      <p className="text-xs font-bold text-[#1A2332]">
                        Pay Online via UPI / QR (Test Mode)
                      </p>
                      <p className="text-[11px] text-[#64748B] mt-0.5">
                        Simulated PhonePe / GPay / Paytm check.
                      </p>
                    </div>
                  </label>

                  <label
                    className={`flex items-start gap-2.5 rounded-xl p-3 border cursor-pointer transition-colors ${
                      paymentMethod === 'COD'
                        ? 'bg-[#FFF7ED] border-[#F57C00]'
                        : 'bg-[#F8F9FA] border-[#E2E8F0]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'COD'}
                      onChange={() => setPaymentMethod('COD')}
                      className="mt-0.5 accent-[#F57C00]"
                    />
                    <div>
                      <p className="text-xs font-bold text-[#1A2332]">Cash on Delivery (COD)</p>
                      <p className="text-[11px] text-[#64748B] mt-0.5">
                        Pay cash at your doorstep upon delivery.
                      </p>
                    </div>
                  </label>
                </section>

                {/* Bill Summary & Place Order */}
                <section className="royl-card rounded-2xl p-4 space-y-2.5">
                  <div className="space-y-1.5 text-xs tabular-nums">
                    <div className="flex justify-between text-[#64748B]">
                      <span>Items Subtotal</span>
                      <span className="font-semibold text-[#1A2332]">{formatINR(cartSubtotal)}</span>
                    </div>
                    <div className="flex justify-between text-[#64748B]">
                      <span>Delivery Fee</span>
                      <span
                        className={`font-semibold ${
                          cartDeliveryFee === 0 ? 'text-[#0D7377]' : 'text-[#1A2332]'
                        }`}
                      >
                        {cartDeliveryFee === 0 ? 'FREE' : formatINR(STANDARD_DELIVERY_FEE)}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-[#E2E8F0] flex justify-between items-baseline">
                      <span className="text-sm font-bold text-[#1A2332]">Grand Total</span>
                      <span className="text-xl font-bold text-[#1A2332]">
                        {formatINR(cartTotal)}
                      </span>
                    </div>
                  </div>

                  {formError && (
                    <p className="text-xs font-semibold text-[#DC2626] bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                      {formError}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handlePlaceOrderClick}
                    className="w-full h-12 rounded-full bg-[#F57C00] hover:bg-[#D96B00] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    {!currentUser
                      ? paymentMethod === 'DUMMY_UPI'
                        ? `Sign In to Pay ${formatINR(cartTotal)}`
                        : `Sign In to Order · ${formatINR(cartTotal)}`
                      : paymentMethod === 'DUMMY_UPI'
                        ? `Pay ${formatINR(cartTotal)} (Test UPI)`
                        : `Place Order · ${formatINR(cartTotal)}`}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  {!currentUser && (
                    <p className="text-[11px] text-center text-[#64748B]">
                      Your cart items stay saved while you sign in to finish payment.
                    </p>
                  )}
                </section>
              </>
            )}
          </div>
        )}

        {/* ==================== TRACK ORDER VIEW ==================== */}
        {subView === 'TRACK' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSubView('SHOP')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0A4D92] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Shop
              </button>

              {orders.length > 0 && (
                <select
                  value={currentTrackedOrder?.id || ''}
                  onChange={(e) => setTrackedOrderId(e.target.value)}
                  className="h-8 rounded-full bg-white border border-[#E2E8F0] px-3 text-[11px] font-semibold text-[#1A2332] tabular-nums focus:outline-none"
                >
                  {orders.map((o) => (
                    <option key={o.id} value={o.id}>
                      #{o.id} · {o.status.replace(/_/g, ' ')}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {!currentTrackedOrder ? (
              <div className="royl-card rounded-2xl py-14 px-5 text-center">
                <Package className="w-10 h-10 text-[#94A3B8] mx-auto mb-3" />
                <h2 className="text-base font-bold text-[#1A2332]">No orders yet</h2>
                <p className="text-xs text-[#64748B] mt-1">
                  Once you place a rice bag order, live tracking appears here.
                </p>
                <button
                  type="button"
                  onClick={() => setSubView('SHOP')}
                  className="mt-4 h-10 px-5 rounded-full bg-[#0A4D92] text-white text-xs font-bold"
                >
                  Shop Rice Bags
                </button>
              </div>
            ) : (
              <>
                <section className="royl-card rounded-2xl p-5 text-center">
                  <div
                    className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center ${
                      currentTrackedOrder.status === 'CANCELLED'
                        ? 'bg-red-50 text-[#DC2626]'
                        : 'bg-[#E6F4F4] text-[#0D7377]'
                    }`}
                  >
                    {currentTrackedOrder.status === 'CANCELLED' ? (
                      <XCircle className="w-6 h-6" />
                    ) : (
                      <CheckCircle2 className="w-6 h-6" />
                    )}
                  </div>
                  <h1 className="mt-2.5 font-brand-display text-lg font-bold text-[#1A2332] tabular-nums">
                    Order #{currentTrackedOrder.id}
                  </h1>
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs">
                    <OrderStatusBadge status={currentTrackedOrder.status} />
                    <PaymentSummaryText
                      method={currentTrackedOrder.payment_method}
                      status={currentTrackedOrder.payment_status}
                    />
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-[#1A2332] tabular-nums">
                    {formatINR(currentTrackedOrder.total_amount)}
                  </p>
                  {currentTrackedOrder.transaction_ref && (
                    <p className="mt-1 text-[10.5px] font-mono text-[#64748B]">
                      Ref: {currentTrackedOrder.transaction_ref}
                    </p>
                  )}
                </section>

                <section className="royl-card rounded-2xl p-4">
                  <h2 className="text-sm font-bold text-[#1A2332] mb-3.5">Live Delivery Progress</h2>
                  {currentTrackedOrder.status === 'CANCELLED' ? (
                    <div className="rounded-xl bg-red-50 border border-red-200 p-3.5 text-xs text-[#DC2626]">
                      <p className="font-bold">Order Cancelled</p>
                      <p className="mt-0.5">
                        {currentTrackedOrder.cancel_reason || 'Cancelled by store.'}
                      </p>
                    </div>
                  ) : (
                    <ol className="space-y-3.5">
                      {STEP_SEQUENCE.map((step, idx) => {
                        const currentIdx = STEP_SEQUENCE.findIndex(
                          (s) => s.key === currentTrackedOrder.status
                        );
                        const done = idx < currentIdx;
                        const active = idx === currentIdx;
                        const event = currentTrackedOrder.timeline.find(
                          (t) => t.status === step.key
                        );

                        return (
                          <li key={step.key} className="relative flex gap-3">
                            {idx < STEP_SEQUENCE.length - 1 && (
                              <span
                                className={`absolute left-[12px] top-6 w-0.5 h-[calc(100%-4px)] ${
                                  done ? 'bg-[#0D7377]' : 'bg-[#E2E8F0]'
                                }`}
                                aria-hidden="true"
                              />
                            )}
                            <span
                              className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                                done
                                  ? 'bg-[#0D7377] text-white'
                                  : active
                                    ? 'bg-[#EBF3FA] text-[#0A4D92] ring-2 ring-[#0A4D92]'
                                    : 'bg-[#F8F9FA] border border-[#E2E8F0] text-[#94A3B8]'
                              }`}
                            >
                              {done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                            </span>
                            <div className="min-w-0 flex-1 pb-0.5">
                              <div className="flex items-baseline justify-between gap-2">
                                <p
                                  className={`text-xs font-bold ${
                                    active || done ? 'text-[#1A2332]' : 'text-[#94A3B8]'
                                  }`}
                                >
                                  {step.title}
                                </p>
                                {event && (
                                  <span className="text-[10px] text-[#64748B] tabular-nums">
                                    {formatDateTime(event.at)}
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-[#64748B]">
                                {event?.note || step.subtitle}
                              </p>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  )}

                  {customerAlerts.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-[#E2E8F0] space-y-1.5">
                      <p className="text-[11px] font-semibold text-[#64748B]">Recent Updates</p>
                      {customerAlerts.slice(0, 3).map((n) => (
                        <div key={n.id} className="rounded-xl bg-[#F8F9FA] px-3 py-2 text-[11px]">
                          <p className="font-semibold text-[#1A2332]">{n.title}</p>
                          <p className="text-[#64748B]">{n.body}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section className="royl-card rounded-2xl p-4 space-y-3">
                  <h2 className="text-sm font-bold text-[#1A2332]">Delivery Pin</h2>
                  <DeliveryMap
                    lat={currentTrackedOrder.lat}
                    lng={currentTrackedOrder.lng}
                    label={currentTrackedOrder.customer_name}
                    address={currentTrackedOrder.delivery_address}
                    quotaExceeded={quotaExceeded}
                    heightClassName="h-[180px]"
                    compact
                  />
                  <p className="text-xs text-[#475569]">
                    <strong className="text-[#1A2332]">{currentTrackedOrder.customer_name}</strong>{' '}
                    · {currentTrackedOrder.delivery_address}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => copyPhone(STORE_PHONE)}
                      className="h-10 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[11px] font-bold text-[#0A4D92] inline-flex items-center justify-center gap-1.5"
                    >
                      <ClipboardCopy className="w-3.5 h-3.5" />
                      Call Store
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        STORE_WHATSAPP,
                        `Hi ROYL Supermarket (Balaji Nagar), regarding Order #${currentTrackedOrder.id}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 rounded-full bg-[#0D7377] text-white text-[11px] font-bold inline-flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </section>
              </>
            )}
          </div>
        )}
      </div>

      {/* === 3. FLOATING VIEW CART BAR (When items in bag on Shop / Offers) === */}
      {(subView === 'SHOP' || subView === 'OFFERS') && cartCount > 0 && (
        <div className="fixed bottom-[74px] left-1/2 -translate-x-1/2 w-[min(398px,calc(100vw-32px))] z-40 animate-fade-slide-up">
          <button
            type="button"
            onClick={() => {
              setSubView('CHECKOUT');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="w-full h-12 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white shadow-[0_8px_22px_rgba(10,77,146,0.32)] px-4 flex items-center justify-between gap-3 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <span className="min-w-[24px] h-6 px-1.5 rounded-full bg-[#F57C00] inline-flex items-center justify-center text-[11px] font-bold tabular-nums">
                {cartCount}
              </span>
              <span className="text-sm font-bold tabular-nums">{formatINR(cartSubtotal)}</span>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold whitespace-nowrap">
              View Cart
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      )}

      {/* === 4. FIXED 64px BOTTOM NAVIGATION BAR (4 TABS: Home | Offers | Cart | Account) === */}
      <nav
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-white border-t border-[#E2E8F0] pb-safe"
        aria-label="Primary navigation"
      >
        <div className="grid grid-cols-4 h-[64px] px-2 items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setSubView('SHOP');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-2 rounded-2xl transition-colors ${
              subView === 'SHOP'
                ? 'bg-[#EBF3FA] text-[#0A4D92] font-bold'
                : 'text-[#64748B] font-medium'
            }`}
          >
            <Home className="w-[18px] h-[18px]" />
            <span className="text-[10.5px] leading-none">Home</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSubView('OFFERS');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-2 rounded-2xl transition-colors ${
              subView === 'OFFERS'
                ? 'bg-[#EBF3FA] text-[#0A4D92] font-bold'
                : 'text-[#64748B] font-medium'
            }`}
          >
            <Tag className="w-[18px] h-[18px]" />
            <span className="text-[10.5px] leading-none">Offers</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSubView('CHECKOUT');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className={`relative flex flex-col items-center justify-center gap-0.5 py-2 rounded-2xl transition-colors ${
              subView === 'CHECKOUT'
                ? 'bg-[#EBF3FA] text-[#0A4D92] font-bold'
                : 'text-[#64748B] font-medium'
            }`}
          >
            <ShoppingCart className="w-[18px] h-[18px]" />
            <span className="text-[10.5px] leading-none">Cart</span>
            {cartCount > 0 && subView !== 'CHECKOUT' && (
              <span className="absolute top-1 right-4 min-w-[16px] h-4 px-1 rounded-full bg-[#F57C00] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              if (currentUser?.role === 'CUSTOMER') {
                setAccountSheetOpen(true);
              } else {
                setAuthModalOpen(true);
              }
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-2 rounded-2xl transition-colors ${
              accountSheetOpen || subView === 'TRACK'
                ? 'bg-[#EBF3FA] text-[#0A4D92] font-bold'
                : 'text-[#64748B] font-medium'
            }`}
          >
            <User className="w-[18px] h-[18px]" />
            <span className="text-[10.5px] leading-none">Account</span>
          </button>
        </div>
      </nav>

      {/* === 5. BALAJI NAGAR STORE & SUPPORT SHEET === */}
      {storeSheetOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:p-4">
          <div
            className="absolute inset-0 bg-[#1A2332]/45 backdrop-blur-[2px] animate-fade-in"
            onClick={() => setStoreSheetOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Balaji Nagar Store Info"
            className="relative w-full max-w-[430px] rounded-t-3xl sm:rounded-3xl bg-white border border-[#E2E8F0] shadow-2xl p-6 space-y-4 animate-fade-slide-up pb-safe"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <BrandMark variant="header-lockup" />
                <p className="text-xs font-bold text-[#0A4D92] inline-flex items-center gap-1 mt-2">
                  <MapPin className="w-3.5 h-3.5" />
                  Balaji Nagar Store
                </p>
                <p className="text-xs text-[#64748B] mt-0.5">{selectedBranch.address}</p>
              </div>
              <button
                type="button"
                onClick={() => setStoreSheetOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#64748B] inline-flex items-center justify-center shrink-0"
                aria-label="Close store info"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#F8F9FA] border border-[#E2E8F0] p-3.5 space-y-1.5 text-xs text-[#475569]">
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0D7377] shrink-0" />
                <span>
                  Open daily: <strong className="text-[#1A2332]">{selectedBranch.hours}</strong>
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#0A4D92] shrink-0" />
                <span>
                  Free delivery above <strong className="text-[#1A2332]">₹2,000</strong>
                </span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => copyPhone(selectedBranch.phone)}
                className="h-10 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-xs font-bold text-[#1A2332] inline-flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#0A4D92]" />
                Copy Phone
              </button>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 rounded-full bg-[#EBF3FA] text-xs font-bold text-[#0A4D92] inline-flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Directions
              </a>
            </div>

            <a
              href={buildWhatsAppUrl(
                STORE_WHATSAPP,
                'Hi ROYL Supermarket (Balaji Nagar), I need help with a rice bag order.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 rounded-full bg-[#0D7377] hover:bg-[#0B6164] text-white text-sm font-bold inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* === 6. CUSTOMER ACCOUNT SHEET === */}
      {accountSheetOpen && currentUser?.role === 'CUSTOMER' && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:p-4">
          <div
            className="absolute inset-0 bg-[#1A2332]/45 backdrop-blur-[2px] animate-fade-in"
            onClick={() => setAccountSheetOpen(false)}
          />
          <div className="relative w-full max-w-[430px] rounded-t-3xl sm:rounded-3xl bg-white border border-[#E2E8F0] shadow-2xl p-6 space-y-3 animate-fade-slide-up pb-safe">
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
              <div>
                <p className="text-base font-bold text-[#1A2332]">{currentUser.name}</p>
                <p className="text-xs text-[#64748B]">{currentUser.identifier}</p>
              </div>
              <button
                type="button"
                onClick={() => setAccountSheetOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#64748B] inline-flex items-center justify-center"
                aria-label="Close account sheet"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setAccountSheetOpen(false);
                setSubView('TRACK');
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className="w-full h-11 px-4 rounded-2xl bg-[#F8F9FA] border border-[#E2E8F0] text-sm font-semibold text-[#1A2332] flex items-center justify-between"
            >
              <span className="inline-flex items-center gap-2.5">
                <Package className="w-4 h-4 text-[#0A4D92]" />
                My Orders
              </span>
              <span className="text-xs text-[#64748B] tabular-nums">{orders.length}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAccountSheetOpen(false);
                setWeightFilter('SAVED');
                setSubView('SHOP');
              }}
              className="w-full h-11 px-4 rounded-2xl bg-[#F8F9FA] border border-[#E2E8F0] text-sm font-semibold text-[#1A2332] flex items-center justify-between"
            >
              <span className="inline-flex items-center gap-2.5">
                <Heart className="w-4 h-4 text-[#F57C00]" />
                Saved Rice Bags
              </span>
              <span className="text-xs text-[#64748B] tabular-nums">{savedActiveCount}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAccountSheetOpen(false);
                logout();
              }}
              className="w-full h-11 px-4 rounded-full bg-red-50 border border-red-200 text-sm font-bold text-[#DC2626] flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Dummy UPI / QR Test Payment Modal */}
      <DummyUpiModal
        open={upiModalOpen}
        amount={cartTotal}
        onClose={() => setUpiModalOpen(false)}
        onSimulateSuccess={(txnId) => {
          setUpiModalOpen(false);
          if (!currentUser || currentUser.role !== 'CUSTOMER') {
            setPendingPaymentAfterLogin(true);
            setAuthModalOpen(true);
            return;
          }
          finalizeOrder('DUMMY_UPI', 'PAID', txnId);
        }}
        onSimulatePending={(txnId) => {
          setUpiModalOpen(false);
          if (!currentUser || currentUser.role !== 'CUSTOMER') {
            setPendingPaymentAfterLogin(true);
            setAuthModalOpen(true);
            return;
          }
          finalizeOrder('DUMMY_UPI', 'PENDING', txnId);
        }}
        onSimulateFailure={() => {
          setUpiModalOpen(false);
          setPaymentError(
            'Simulated payment declined. Retry Online Test Payment or switch to Cash on Delivery.'
          );
          pushToast('Payment failed (Test)', 'Retry or switch to COD.', 'danger');
        }}
      />
    </div>
  );
};
