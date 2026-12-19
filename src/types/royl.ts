export type RoleView = 'CUSTOMER' | 'OWNER' | 'DELIVERER' | 'FIGMA';

export type AuthRole = 'CUSTOMER' | 'OWNER' | 'DELIVERER';

export interface AuthUser {
  id: string;
  name: string;
  identifier: string; // email or phone
  phone: string;
  role: AuthRole;
  branchId?: string;
}

export interface BranchInfo {
  id: string;
  name: string;
  shortName: string;
  area: string;
  address: string;
  phone: string;
  hours: string;
  lat: number;
  lng: number;
  accent: string;
}

export type OrderStatus =
  | 'PLACED'
  | 'CONFIRMED'
  | 'PACKED'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED';

export type PaymentMethod = 'DUMMY_UPI' | 'COD';

export type PaymentStatus = 'PENDING' | 'PAID' | 'CASH_COLLECTED';

export type RiceCategory = 'Sona Masoori' | 'Basmati' | 'Boiled' | 'Health';

export interface Product {
  id: string;
  name: string;
  telugu_name?: string;
  category: RiceCategory;
  weight_label: string;
  weight_kg: number;
  price: number;
  stock_qty: number;
  image_url: string;
  is_active: boolean;
  description: string;
  created_at: string;
}

export interface OrderItem {
  product_id: string;
  name: string;
  weight_label: string;
  qty: number;
  unit_price: number;
  image_url: string;
}

export interface OrderTimelineEvent {
  status: OrderStatus | 'CASH_COLLECTED';
  note: string;
  actor: 'CUSTOMER' | 'OWNER' | 'DELIVERER' | 'SYSTEM';
  at: string;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  alternate_phone?: string;
  delivery_address: string;
  landmark: string;
  lat: number;
  lng: number;
  status: OrderStatus;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  transaction_ref?: string;
  subtotal: number;
  delivery_fee: number;
  total_amount: number;
  items: OrderItem[];
  timeline: OrderTimelineEvent[];
  cash_collected_at?: string;
  deliverer_name?: string;
  cancel_reason?: string;
  created_at: string;
}

export interface NotificationItem {
  id: string;
  target_role: 'CUSTOMER' | 'OWNER' | 'DELIVERER' | 'ALL';
  order_id?: string;
  title: string;
  body: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'DANGER';
  read: boolean;
  created_at: string;
}

export interface CartItem {
  product_id: string;
  qty: number;
}

export interface DeliveryPinPreset {
  id: string;
  label: string;
  address: string;
  landmark: string;
  lat: number;
  lng: number;
}

export interface ToastItem {
  id: string;
  title: string;
  message?: string;
  tone: 'info' | 'success' | 'warning' | 'danger';
}

export interface PersistedState {
  version: number;
  products: Product[];
  orders: Order[];
  notifications: NotificationItem[];
  cart: CartItem[];
  wishlist: string[];
  selectedBranchId: string;
  delivererOnline: boolean;
  audioEnabled: boolean;
  nextOrderSeq: number;
}

export interface NewProductInput {
  name: string;
  telugu_name?: string;
  category: RiceCategory;
  weight_label: string;
  weight_kg: number;
  price: number;
  stock_qty: number;
  image_url: string;
  is_active: boolean;
  description: string;
}

export interface PlaceOrderInput {
  customer_name: string;
  customer_phone: string;
  alternate_phone?: string;
  delivery_address: string;
  landmark: string;
  lat: number;
  lng: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  transaction_ref?: string;
}
