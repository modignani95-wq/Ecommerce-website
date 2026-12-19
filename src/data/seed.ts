import type {
  AuthUser,
  BranchInfo,
  DeliveryPinPreset,
  NotificationItem,
  Order,
  PersistedState,
  Product,
} from '../types/royl';

export const FREE_DELIVERY_THRESHOLD = 2000;
export const STANDARD_DELIVERY_FEE = 49;
export const STORE_NAME = 'ROYL Supermarket';
export const STORE_TELUGU_NAME = 'రాయల్ సూపర్ మార్కెట్';
export const STORE_TAGLINE = 'The fresher experience';
export const STORE_BRANCH = 'Balaji Nagar Branch';
export const STORE_PHONE = '+91 98480 12345';
export const STORE_WHATSAPP = '919848012345';
export const DELIVERER_NAME = 'Ravi Kumar';

export const STORE_COORDS = {
  lat: 14.4522,
  lng: 79.9982,
};

// Active storefront branch (Phase 1 launch: Balaji Nagar, Nellore only)
export const ROYL_BRANCHES: BranchInfo[] = [
  {
    id: 'balaji-nagar',
    name: 'Balaji Nagar',
    shortName: 'Balaji Nagar',
    area: 'Near Nellore Railway Station',
    address: 'Balaji Nagar Road, Balaji Nagar, Nellore, AP 524002',
    phone: '+91 98480 12345',
    hours: '7:00 AM – 10:00 PM',
    lat: 14.4522,
    lng: 79.9982,
    accent: '#0A4D92',
  },
];

// Local Phase-1 testing credentials (no backend auth yet).
// IMPORTANT: Never display staff credentials on the public customer storefront.
export interface LocalAccountRecord {
  user: AuthUser;
  password: string;
}

export const LOCAL_ACCOUNTS: LocalAccountRecord[] = [
  {
    user: {
      id: 'usr-customer-1',
      name: 'Suresh Reddy',
      identifier: 'customer@royl.in',
      phone: '9848122456',
      role: 'CUSTOMER',
      branchId: 'balaji-nagar',
    },
    password: 'royl',
  },
  {
    user: {
      id: 'usr-owner-1',
      name: 'ROYL Store Manager',
      identifier: 'owner@royl.in',
      phone: '9848000001',
      role: 'OWNER',
      branchId: 'balaji-nagar',
    },
    password: 'royl',
  },
  {
    user: {
      id: 'usr-deliverer-1',
      name: DELIVERER_NAME,
      identifier: 'delivery@royl.in',
      phone: '9848000002',
      role: 'DELIVERER',
      branchId: 'balaji-nagar',
    },
    password: 'royl',
  },
];

export const IMAGE_PRESETS: Array<{label: string; url: string}> = [
  {
    label: 'Sona Masoori Raw 25kg',
    url: '/src/assets/images/rice_sona_masoori_raw_25kg_1797662520352.jpg',
  },
  {
    label: 'Sona Masoori Steam 10kg',
    url: '/src/assets/images/rice_sona_masoori_steam_10kg_1797662521463.jpg',
  },
  {
    label: 'Kurnool Sona 25kg',
    url: '/src/assets/images/rice_kurnool_sona_25kg_1797662522538.jpg',
  },
  {
    label: 'Premium Basmati 5kg',
    url: '/src/assets/images/rice_premium_basmati_5kg_1797662520666.jpg',
  },
  {
    label: 'Daily Boiled Rice 25kg',
    url: '/src/assets/images/rice_daily_boiled_25kg_1797662519244.jpg',
  },
  {
    label: 'Brown Health Rice 5kg',
    url: '/src/assets/images/rice_brown_health_5kg_1797662522138.jpg',
  },
];

export const NELLORE_PIN_PRESETS: DeliveryPinPreset[] = [
  {
    id: 'magunta',
    label: 'Magunta Layout',
    address: 'Plot 14, 3rd Cross Road, Magunta Layout, Nellore 524003',
    landmark: 'Near Sri Chaitanya Junior College',
    lat: 14.4328,
    lng: 79.9814,
  },
  {
    id: 'dargamitta',
    label: 'Dargamitta',
    address: 'Flat 202, Lakshmi Residency, Dargamitta Main Rd, Nellore 524003',
    landmark: 'Opposite VRC Ground Gate 2',
    lat: 14.4488,
    lng: 79.9742,
  },
  {
    id: 'vedayapalem',
    label: 'Vedayapalem',
    address: 'D.No 26-4-118, Mini Bypass Road, Vedayapalem, Nellore 524004',
    landmark: 'Behind Simhapuri Hospital',
    lat: 14.4209,
    lng: 79.9693,
  },
  {
    id: 'balajinagar',
    label: 'Balaji Nagar',
    address: 'H.No 8-12-45, Street 5, Balaji Nagar, Nellore 524002',
    landmark: 'Near Balaji Nagar Water Tank',
    lat: 14.4522,
    lng: 79.9982,
  },
];

const nowIso = (minsAgo: number) => new Date(Date.now() - minsAgo * 60_000).toISOString();

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'prod-sona-raw-25',
    name: 'Sona Masoori Raw Rice',
    telugu_name: 'సోనా మసూరి పచ్చి బియ్యం',
    category: 'Sona Masoori',
    weight_label: '25 kg Bag',
    weight_kg: 25,
    price: 1450,
    stock_qty: 18,
    image_url: '/src/assets/images/rice_sona_masoori_raw_25kg_1797662520352.jpg',
    is_active: true,
    description: 'Aged 12 months for fluffy, non-sticky everyday South Indian meals.',
    created_at: nowIso(4000),
  },
  {
    id: 'prod-sona-steam-10',
    name: 'Sona Masoori Steam Rice',
    telugu_name: 'సోనా మసూరి స్టీమ్ బియ్యం',
    category: 'Sona Masoori',
    weight_label: '10 kg Bag',
    weight_kg: 10,
    price: 620,
    stock_qty: 24,
    image_url: '/src/assets/images/rice_sona_masoori_steam_10kg_1797662521463.jpg',
    is_active: true,
    description: 'Silky steamed finish that holds aroma and cooks evenly for small families.',
    created_at: nowIso(3900),
  },
  {
    id: 'prod-kurnool-sona-25',
    name: 'Kurnool Sona Masoori',
    telugu_name: 'కర్నూల్ సోనా మసూరి',
    category: 'Sona Masoori',
    weight_label: '25 kg Bag',
    weight_kg: 25,
    price: 1380,
    stock_qty: 12,
    image_url: '/src/assets/images/rice_kurnool_sona_25kg_1797662522538.jpg',
    is_active: true,
    description: 'Single-origin fine grain sourced directly from Kurnool farmers.',
    created_at: nowIso(3800),
  },
  {
    id: 'prod-basmati-5',
    name: 'Premium Basmati Rice',
    telugu_name: 'ప్రీమియం బాస్మతి బియ్యం',
    category: 'Basmati',
    weight_label: '5 kg Bag',
    weight_kg: 5,
    price: 540,
    stock_qty: 30,
    image_url: '/src/assets/images/rice_premium_basmati_5kg_1797662520666.jpg',
    is_active: true,
    description: 'Extra-long slender ivory grains ideal for biryani, pulao, and festive cooking.',
    created_at: nowIso(3700),
  },
  {
    id: 'prod-boiled-25',
    name: 'Daily Boiled Rice',
    telugu_name: 'ఉప్పుడు బియ్యం',
    category: 'Boiled',
    weight_label: '25 kg Bag',
    weight_kg: 25,
    price: 1290,
    stock_qty: 15,
    image_url: '/src/assets/images/rice_daily_boiled_25kg_1797662519244.jpg',
    is_active: true,
    description: 'Wholesome parboiled grains with firm texture and high everyday nutrition.',
    created_at: nowIso(3600),
  },
  {
    id: 'prod-brown-5',
    name: 'Brown Health Rice',
    telugu_name: 'బ్రౌన్ హెల్త్ బియ్యం',
    category: 'Health',
    weight_label: '5 kg Bag',
    weight_kg: 5,
    price: 480,
    stock_qty: 20,
    image_url: '/src/assets/images/rice_brown_health_5kg_1797662522138.jpg',
    is_active: true,
    description: 'Fiber-rich unpolished whole grain rice for low-GI balanced diets.',
    created_at: nowIso(3500),
  },
];

export const SEED_ORDERS: Order[] = [
  {
    id: 'ROYL-1042',
    customer_name: 'Suresh Reddy',
    customer_phone: '98481 22456',
    alternate_phone: '94401 33410',
    delivery_address: 'Plot 14, 3rd Cross Road, Magunta Layout, Nellore 524003',
    landmark: 'Near Sri Chaitanya Junior College',
    lat: 14.4328,
    lng: 79.9814,
    status: 'PLACED',
    payment_method: 'COD',
    payment_status: 'PENDING',
    subtotal: 1450,
    delivery_fee: 49,
    total_amount: 1499,
    items: [
      {
        product_id: 'prod-sona-raw-25',
        name: 'Sona Masoori Raw Rice',
        weight_label: '25 kg Bag',
        qty: 1,
        unit_price: 1450,
        image_url: '/src/assets/images/rice_sona_masoori_raw_25kg_1797662520352.jpg',
      },
    ],
    timeline: [
      {
        status: 'PLACED',
        note: 'Order placed via Customer Storefront (COD)',
        actor: 'CUSTOMER',
        at: nowIso(6),
      },
    ],
    created_at: nowIso(6),
  },
  {
    id: 'ROYL-1041',
    customer_name: 'Padma Lakshmi',
    customer_phone: '94902 55812',
    delivery_address: 'Flat 202, Lakshmi Residency, Dargamitta Main Rd, Nellore 524003',
    landmark: 'Opposite VRC Ground Gate 2',
    lat: 14.4488,
    lng: 79.9742,
    status: 'PACKED',
    payment_method: 'COD',
    payment_status: 'PENDING',
    subtotal: 2070,
    delivery_fee: 0,
    total_amount: 2070,
    items: [
      {
        product_id: 'prod-sona-raw-25',
        name: 'Sona Masoori Raw Rice',
        weight_label: '25 kg Bag',
        qty: 1,
        unit_price: 1450,
        image_url: '/src/assets/images/rice_sona_masoori_raw_25kg_1797662520352.jpg',
      },
      {
        product_id: 'prod-sona-steam-10',
        name: 'Sona Masoori Steam Rice',
        weight_label: '10 kg Bag',
        qty: 1,
        unit_price: 620,
        image_url: '/src/assets/images/rice_sona_masoori_steam_10kg_1797662521463.jpg',
      },
    ],
    timeline: [
      {
        status: 'PLACED',
        note: 'Order placed via Customer Storefront (COD)',
        actor: 'CUSTOMER',
        at: nowIso(34),
      },
      {
        status: 'CONFIRMED',
        note: 'Delivery boundary verified & confirmed by store',
        actor: 'OWNER',
        at: nowIso(28),
      },
      {
        status: 'PACKED',
        note: 'Bags sealed & weighed — ready for dispatch',
        actor: 'OWNER',
        at: nowIso(14),
      },
    ],
    created_at: nowIso(34),
  },
  {
    id: 'ROYL-1040',
    customer_name: 'Kiran Babu',
    customer_phone: '97014 88321',
    delivery_address: 'D.No 26-4-118, Mini Bypass Road, Vedayapalem, Nellore 524004',
    landmark: 'Behind Simhapuri Hospital',
    lat: 14.4209,
    lng: 79.9693,
    status: 'PACKED',
    payment_method: 'DUMMY_UPI',
    payment_status: 'PAID',
    transaction_ref: 'DUMMY_TXN_884120',
    subtotal: 2460,
    delivery_fee: 0,
    total_amount: 2460,
    items: [
      {
        product_id: 'prod-kurnool-sona-25',
        name: 'Kurnool Sona Masoori',
        weight_label: '25 kg Bag',
        qty: 1,
        unit_price: 1380,
        image_url: '/src/assets/images/rice_kurnool_sona_25kg_1797662522538.jpg',
      },
      {
        product_id: 'prod-basmati-5',
        name: 'Premium Basmati Rice',
        weight_label: '5 kg Bag',
        qty: 2,
        unit_price: 540,
        image_url: '/src/assets/images/rice_premium_basmati_5kg_1797662520666.jpg',
      },
    ],
    timeline: [
      {
        status: 'PLACED',
        note: 'Order placed via Test UPI (DUMMY_TXN_884120)',
        actor: 'CUSTOMER',
        at: nowIso(52),
      },
      {
        status: 'CONFIRMED',
        note: 'Order confirmed & preparing',
        actor: 'OWNER',
        at: nowIso(46),
      },
      {
        status: 'PACKED',
        note: 'Prepaid order packed — ready for pickup',
        actor: 'OWNER',
        at: nowIso(22),
      },
    ],
    created_at: nowIso(52),
  },
  {
    id: 'ROYL-1039',
    customer_name: 'Anitha Rao',
    customer_phone: '98661 44019',
    delivery_address: 'H.No 8-12-45, Street 5, Balaji Nagar, Nellore 524002',
    landmark: 'Near Balaji Nagar Water Tank',
    lat: 14.4522,
    lng: 79.9982,
    status: 'DELIVERED',
    payment_method: 'COD',
    payment_status: 'CASH_COLLECTED',
    subtotal: 1290,
    delivery_fee: 49,
    total_amount: 1339,
    deliverer_name: DELIVERER_NAME,
    cash_collected_at: nowIso(85),
    items: [
      {
        product_id: 'prod-boiled-25',
        name: 'Daily Boiled Rice',
        weight_label: '25 kg Bag',
        qty: 1,
        unit_price: 1290,
        image_url: '/src/assets/images/rice_daily_boiled_25kg_1797662519244.jpg',
      },
    ],
    timeline: [
      {
        status: 'PLACED',
        note: 'Order placed via Customer Storefront (COD)',
        actor: 'CUSTOMER',
        at: nowIso(145),
      },
      {
        status: 'CONFIRMED',
        note: 'Confirmed by store',
        actor: 'OWNER',
        at: nowIso(138),
      },
      {
        status: 'PACKED',
        note: 'Packing completed',
        actor: 'OWNER',
        at: nowIso(118),
      },
      {
        status: 'OUT_FOR_DELIVERY',
        note: `${DELIVERER_NAME} started delivery`,
        actor: 'DELIVERER',
        at: nowIso(102),
      },
      {
        status: 'CASH_COLLECTED',
        note: `₹1,339 collected in cash from customer`,
        actor: 'DELIVERER',
        at: nowIso(85),
      },
      {
        status: 'DELIVERED',
        note: 'Order handed over & completed',
        actor: 'DELIVERER',
        at: nowIso(83),
      },
    ],
    created_at: nowIso(145),
  },
];

export const SEED_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    target_role: 'OWNER',
    order_id: 'ROYL-1042',
    title: 'New Order Received — #ROYL-1042',
    body: 'Suresh Reddy · 1 × Sona Masoori Raw Rice (25 kg) · COD ₹1,499 at Magunta Layout.',
    type: 'INFO',
    read: false,
    created_at: nowIso(6),
  },
  {
    id: 'notif-2',
    target_role: 'DELIVERER',
    order_id: 'ROYL-1041',
    title: 'Ready for Pickup — #ROYL-1041',
    body: '2 bags packed for Padma Lakshmi (Dargamitta). Collect ₹2,070 cash on delivery.',
    type: 'WARNING',
    read: false,
    created_at: nowIso(14),
  },
  {
    id: 'notif-3',
    target_role: 'DELIVERER',
    order_id: 'ROYL-1040',
    title: 'Prepaid Order Packed — #ROYL-1040',
    body: '3 bags packed for Kiran Babu (Vedayapalem). Prepaid — ₹0 to collect.',
    type: 'INFO',
    read: false,
    created_at: nowIso(22),
  },
  {
    id: 'notif-4',
    target_role: 'OWNER',
    order_id: 'ROYL-1039',
    title: 'Cash Received: ₹1,339 — Verified',
    body: `${DELIVERER_NAME} collected ₹1,339 from Anitha Rao for Order #ROYL-1039.`,
    type: 'SUCCESS',
    read: true,
    created_at: nowIso(85),
  },
];

export function createInitialState(): PersistedState {
  return {
    version: 2,
    products: SEED_PRODUCTS,
    orders: SEED_ORDERS,
    notifications: SEED_NOTIFICATIONS,
    cart: [],
    wishlist: [],
    selectedBranchId: 'balaji-nagar',
    delivererOnline: true,
    audioEnabled: true,
    nextOrderSeq: 1043,
  };
}
