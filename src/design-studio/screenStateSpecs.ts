import {FIGMA_SCREENS, type FigmaScreenSpec} from '../components/figmaExport';

export interface ScreenStateVariant {
  stateId: string;
  stateLabel: string;
  badgeTone: 'blue' | 'teal' | 'orange' | 'green' | 'red' | 'slate';
  description: string;
  svg: string;
}

export interface StatefulScreenGroup {
  id: string;
  code: string;
  title: string;
  role: 'Shared' | 'Customer' | 'Owner' | 'Deliverer';
  width: number;
  height: number;
  states: ScreenStateVariant[];
}

const FONT = 'Inter, sans-serif';
const HEAD = 'Montserrat, Poppins, sans-serif';

function wrapPhone(id: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" id="${id}" width="390" height="844" viewBox="0 0 390 844" fill="none">
  <rect width="390" height="844" fill="#F8F9FA"/>
  ${body}
</svg>`;
}

function wrapDesktop(id: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" id="${id}" width="1440" height="900" viewBox="0 0 1440 900" fill="none">
  <rect width="1440" height="900" fill="#F8F9FA"/>
  ${body}
</svg>`;
}

function phoneHeader(cartCount: number, unread: boolean): string {
  return `
  <rect width="390" height="56" fill="#FFFFFF"/>
  <line x1="0" y1="56" x2="390" y2="56" stroke="#E2E8F0"/>
  <rect x="16" y="12" width="40" height="32" rx="10" fill="#F8F9FA" stroke="#E2E8F0"/>
  <path d="M22 18H26L29 29H44L47 21H27" stroke="#096CB2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M20 20C25 22 30 22 34 25C29 25 25 24 20 20Z" fill="#FFAA10"/>
  <text x="64" y="27" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="700">Balaji Nagar, Nellore ▾</text>
  <text x="64" y="42" fill="#64748B" font-family="${FONT}" font-size="10">ROYL Supermarket · The fresher experience</text>
  <circle cx="322" cy="28" r="16" fill="#F8F9FA" stroke="#E2E8F0"/>
  ${unread ? '<circle cx="332" cy="18" r="4" fill="#C2410C"/>' : ''}
  <circle cx="362" cy="28" r="16" fill="#F8F9FA" stroke="#E2E8F0"/>
  ${
    cartCount > 0
      ? `<circle cx="373" cy="16" r="9" fill="#C2410C"/><text x="373" y="20" fill="#FFFFFF" font-family="${FONT}" font-size="9" font-weight="700" text-anchor="middle">${cartCount}</text>`
      : ''
  }`;
}

function bottomNav(activeTab: 'HOME' | 'OFFERS' | 'CART' | 'ACCOUNT', cartCount: number): string {
  const tabs: Array<{id: 'HOME' | 'OFFERS' | 'CART' | 'ACCOUNT'; label: string; x: number}> = [
    {id: 'HOME', label: 'Home', x: 16},
    {id: 'OFFERS', label: 'Offers', x: 108},
    {id: 'CART', label: 'Cart', x: 200},
    {id: 'ACCOUNT', label: 'Account', x: 292},
  ];
  return `
  <rect x="0" y="780" width="390" height="64" fill="#FFFFFF"/>
  <line x1="0" y1="780" x2="390" y2="780" stroke="#E2E8F0"/>
  ${tabs
    .map((t) => {
      const active = t.id === activeTab;
      return `
      <rect x="${t.x}" y="788" width="82" height="48" rx="14" fill="${active ? '#EBF3FA' : 'transparent'}"/>
      <text x="${t.x + 41}" y="818" fill="${active ? '#0A4D92' : '#64748B'}" font-family="${FONT}" font-size="11" font-weight="${active ? '700' : '500'}" text-anchor="middle">${t.label}</text>
      ${
        t.id === 'CART' && cartCount > 0 && !active
          ? `<circle cx="${t.x + 62}" cy="798" r="8" fill="#C2410C"/><text x="${t.x + 62}" y="801" fill="#FFFFFF" font-family="${FONT}" font-size="9" font-weight="700" text-anchor="middle">${cartCount}</text>`
          : ''
      }`;
    })
    .join('')}`;
}

const byCode = (code: string): FigmaScreenSpec =>
  FIGMA_SCREENS.find((s) => s.code === code) || FIGMA_SCREENS[0];

export const STATEFUL_SCREEN_GROUPS: StatefulScreenGroup[] = [
  {
    id: 'screen-group-c1',
    code: 'C1',
    title: 'Customer Storefront Home',
    role: 'Customer',
    width: 390,
    height: 844,
    states: [
      {
        stateId: 'c1-default',
        stateLabel: 'Default (All Bags)',
        badgeTone: 'blue',
        description: 'Initial landing view: All Bags chip selected, clean 2-column rice grid, zero items in cart.',
        svg: byCode('C1').svg,
      },
      {
        stateId: 'c1-selected-cart',
        stateLabel: 'Selected (25 kg + Cart Active)',
        badgeTone: 'teal',
        description: '25 kg filter chip selected, stepper active (- 2 +), wishlist saved, and floating View Cart bar pinned.',
        svg: wrapPhone(
          'C1-Shop-Selected-Cart',
          `
          ${phoneHeader(2, true)}
          <rect x="16" y="68" width="358" height="42" rx="21" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="40" y="94" fill="#64748B" font-family="${FONT}" font-size="12">Search rice bags (25kg, 10kg, Basmati)...</text>
          <rect x="16" y="120" width="76" height="30" rx="15" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="54" y="139" fill="#475569" font-family="${FONT}" font-size="11" font-weight="600" text-anchor="middle">All Bags</text>
          <rect x="100" y="120" width="60" height="30" rx="15" fill="#0A4D92"/>
          <text x="130" y="139" fill="#FFFFFF" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">25 kg</text>
          <rect x="168" y="120" width="60" height="30" rx="15" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="198" y="139" fill="#475569" font-family="${FONT}" font-size="11" font-weight="600" text-anchor="middle">10 kg</text>
          <rect x="236" y="120" width="54" height="30" rx="15" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="263" y="139" fill="#475569" font-family="${FONT}" font-size="11" font-weight="600" text-anchor="middle">5 kg</text>
          <rect x="298" y="120" width="76" height="30" rx="15" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="336" y="139" fill="#475569" font-family="${FONT}" font-size="11" font-weight="600" text-anchor="middle">Saved (1)</text>

          <rect x="16" y="162" width="358" height="58" rx="16" fill="#EBF3FA" stroke="#BFDBFE"/>
          <text x="32" y="186" fill="#1A2332" font-family="${FONT}" font-size="12.5" font-weight="700">Free delivery above <tspan fill="#0A4D92">₹2,000</tspan></text>
          <rect x="276" y="171" width="84" height="22" rx="11" fill="#DCFCE7" stroke="#BBF7D0"/>
          <text x="318" y="186" fill="#15803D" font-family="${FONT}" font-size="10" font-weight="700" text-anchor="middle">Unlocked!</text>
          <rect x="32" y="202" width="326" height="6" rx="3" fill="#DBEAFE"/>
          <rect x="32" y="202" width="326" height="6" rx="3" fill="#0D7377"/>

          <text x="16" y="246" fill="#1A2332" font-family="${HEAD}" font-size="17" font-weight="700">Fresh Rice Bags</text>
          <text x="16" y="264" fill="#64748B" font-family="${FONT}" font-size="11">Balaji Nagar stock · 3 bags available</text>

          <g transform="translate(16,280)">
            <rect width="173" height="236" rx="20" fill="#FFFFFF" stroke="#0A4D92" stroke-width="1.5"/>
            <rect x="10" y="10" width="153" height="108" rx="10" fill="#EBF3FA"/>
            <rect x="16" y="16" width="72" height="22" rx="11" fill="#0A4D92"/>
            <text x="52" y="31" fill="#FFFFFF" font-family="${FONT}" font-size="10.5" font-weight="700" text-anchor="middle">Bestseller</text>
            <text x="12" y="142" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="700">Sona Masoori Raw</text>
            <text x="12" y="159" fill="#475569" font-family="${FONT}" font-size="11">Sona Masoori · 18 left</text>
            <text x="12" y="214" fill="#1A2332" font-family="${FONT}" font-size="15" font-weight="700">₹1,450</text>
            <rect x="85" y="194" width="78" height="30" rx="15" fill="#0A4D92"/>
            <text x="124" y="213" fill="#FFFFFF" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">−  2  +</text>
          </g>

          <g transform="translate(201,280)">
            <rect width="173" height="236" rx="20" fill="#FFFFFF" stroke="#E2E8F0"/>
            <rect x="10" y="10" width="153" height="108" rx="10" fill="#E6F4F4"/>
            <text x="12" y="142" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="700">Kurnool Sona</text>
            <text x="12" y="159" fill="#C2410C" font-family="${FONT}" font-size="11" font-weight="700">25 kg Bag · 3 left</text>
            <text x="12" y="214" fill="#1A2332" font-family="${FONT}" font-size="15" font-weight="700">₹1,380</text>
            <rect x="97" y="194" width="66" height="30" rx="15" fill="#C2410C"/>
            <text x="130" y="213" fill="#FFFFFF" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">+ Add</text>
          </g>

          <!-- Floating View Cart Bar -->
          <rect x="16" y="716" width="358" height="48" rx="24" fill="#0A4D92"/>
          <rect x="28" y="728" width="26" height="24" rx="12" fill="#C2410C"/>
          <text x="41" y="744" fill="#FFFFFF" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">2</text>
          <text x="64" y="745" fill="#FFFFFF" font-family="${FONT}" font-size="14" font-weight="700">₹2,900</text>
          <text x="354" y="745" fill="#FFFFFF" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="end">View Cart →</text>
          ${bottomNav('HOME', 2)}`
        ),
      },
      {
        stateId: 'c1-empty',
        stateLabel: 'Empty Search / Filter',
        badgeTone: 'slate',
        description: 'Empty state shown when search or filter yields 0 matching rice bags, with 1-tap reset CTA.',
        svg: wrapPhone(
          'C1-Shop-Empty',
          `
          ${phoneHeader(0, false)}
          <rect x="16" y="68" width="358" height="42" rx="21" fill="#FFFFFF" stroke="#0A4D92"/>
          <text x="40" y="94" fill="#1A2332" font-family="${FONT}" font-size="12">Organic Black Rice</text>
          <rect x="16" y="180" width="358" height="220" rx="20" fill="#FFFFFF" stroke="#E2E8F0"/>
          <circle cx="195" cy="240" r="24" fill="#F8F9FA" stroke="#E2E8F0"/>
          <text x="195" y="290" fill="#1A2332" font-family="${HEAD}" font-size="15" font-weight="700" text-anchor="middle">No rice bags found</text>
          <text x="195" y="312" fill="#64748B" font-family="${FONT}" font-size="12" text-anchor="middle">Try clearing your search or filter to view all bags.</text>
          <rect x="115" y="336" width="160" height="36" rx="18" fill="#0A4D92"/>
          <text x="195" y="358" fill="#FFFFFF" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">Show All Rice Bags</text>
          ${bottomNav('HOME', 0)}`
        ),
      },
    ],
  },
  {
    id: 'screen-group-c2',
    code: 'C2',
    title: 'Cart, Pin Map & Checkout',
    role: 'Customer',
    width: 390,
    height: 844,
    states: [
      {
        stateId: 'c2-upi',
        stateLabel: 'UPI Selected (Ready)',
        badgeTone: 'blue',
        description: 'Checkout with free-delivery bar, interactive Nellore map pin, and Online UPI selected.',
        svg: byCode('C2').svg,
      },
      {
        stateId: 'c2-cod-error',
        stateLabel: 'COD + Validation Error',
        badgeTone: 'red',
        description: 'COD selected with inline field error banner when address or phone validation fails.',
        svg: wrapPhone(
          'C2-Checkout-Error',
          `
          ${phoneHeader(1, false)}
          <text x="16" y="84" fill="#0A4D92" font-family="${FONT}" font-size="12" font-weight="700">← Shop</text>
          <text x="374" y="84" fill="#1A2332" font-family="${HEAD}" font-size="15" font-weight="700" text-anchor="end">Cart &amp; Checkout</text>

          <rect x="16" y="102" width="358" height="126" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="32" y="128" fill="#1A2332" font-family="${FONT}" font-size="12" font-weight="700">Add ₹550 more for free delivery</text>
          <rect x="32" y="140" width="326" height="8" rx="4" fill="#E2E8F0"/>
          <rect x="32" y="140" width="236" height="8" rx="4" fill="#0D7377"/>
          <text x="32" y="176" fill="#1A2332" font-family="${FONT}" font-size="12" font-weight="700">1 × Sona Masoori Raw Rice (25 kg)</text>
          <text x="358" y="176" fill="#1A2332" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="end">₹1,450</text>

          <rect x="16" y="242" width="358" height="170" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="32" y="268" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="700">Payment Method</text>
          <rect x="32" y="282" width="326" height="52" rx="12" fill="#F8F9FA" stroke="#E2E8F0"/>
          <text x="48" y="313" fill="#475569" font-family="${FONT}" font-size="12" font-weight="600">Pay Online via UPI / QR (Unselected)</text>
          <rect x="32" y="344" width="326" height="52" rx="12" fill="#FFF7ED" stroke="#C2410C" stroke-width="1.5"/>
          <text x="48" y="375" fill="#1A2332" font-family="${FONT}" font-size="12" font-weight="700">● Cash on Delivery (Selected)</text>

          <rect x="16" y="426" width="358" height="176" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="32" y="454" fill="#64748B" font-family="${FONT}" font-size="12">Grand Total</text>
          <text x="358" y="456" fill="#1A2332" font-family="${HEAD}" font-size="18" font-weight="700" text-anchor="end">₹1,499</text>
          <rect x="32" y="474" width="326" height="44" rx="12" fill="#FEF2F2" stroke="#FECACA"/>
          <text x="46" y="500" fill="#DC2626" font-family="${FONT}" font-size="11" font-weight="600">Please enter a valid 10-digit mobile number.</text>
          <rect x="32" y="534" width="326" height="48" rx="24" fill="#C2410C"/>
          <text x="195" y="563" fill="#FFFFFF" font-family="${FONT}" font-size="14" font-weight="700" text-anchor="middle">Place Order · ₹1,499 →</text>
          ${bottomNav('CART', 1)}`
        ),
      },
    ],
  },
  {
    id: 'screen-group-c3',
    code: 'C3',
    title: 'UPI / QR Payment Modal',
    role: 'Customer',
    width: 390,
    height: 844,
    states: [
      {
        stateId: 'c3-default',
        stateLabel: 'Test UPI Gateway',
        badgeTone: 'teal',
        description: 'Simulated QR sheet with Paid, Pending, and Failed test outcomes.',
        svg: byCode('C3').svg,
      },
    ],
  },
  {
    id: 'screen-group-c4',
    code: 'C4',
    title: 'Order Tracking & Status States',
    role: 'Customer',
    width: 390,
    height: 844,
    states: [
      {
        stateId: 'c4-active',
        stateLabel: 'Out for Delivery',
        badgeTone: 'teal',
        description: 'Active 5-step timeline with live map pin and Call / WhatsApp store buttons.',
        svg: byCode('C4').svg,
      },
      {
        stateId: 'c4-delivered',
        stateLabel: 'Delivered (Completed)',
        badgeTone: 'green',
        description: 'All 5 steps checked complete with verified payment summary.',
        svg: wrapPhone(
          'C4-Track-Delivered',
          `
          ${phoneHeader(0, false)}
          <rect x="16" y="76" width="358" height="148" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
          <circle cx="195" cy="116" r="22" fill="#DCFCE7"/>
          <text x="195" y="122" fill="#15803D" font-family="${FONT}" font-size="16" font-weight="700" text-anchor="middle">✓</text>
          <text x="195" y="158" fill="#1A2332" font-family="${HEAD}" font-size="17" font-weight="700" text-anchor="middle">Order #ROYL-1039</text>
          <rect x="145" y="170" width="100" height="24" rx="12" fill="#DCFCE7"/>
          <text x="195" y="186" fill="#15803D" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Delivered</text>
          <text x="195" y="212" fill="#1A2332" font-family="${FONT}" font-size="14" font-weight="700" text-anchor="middle">₹1,339 · COD Cash Collected</text>

          <rect x="16" y="240" width="358" height="270" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
          <text x="32" y="268" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="700">Live Delivery Progress (5/5 Complete)</text>
          ${['Order Placed', 'Confirmed', 'Packed', 'Out for Delivery', 'Delivered']
            .map(
              (step, idx) => `
            <circle cx="44" cy="${304 + idx * 42}" r="11" fill="#0D7377"/>
            <text x="44" y="${308 + idx * 42}" fill="#FFFFFF" font-family="${FONT}" font-size="10" font-weight="700" text-anchor="middle">✓</text>
            <text x="66" y="${308 + idx * 42}" fill="#1A2332" font-family="${FONT}" font-size="12" font-weight="700">${step}</text>`
            )
            .join('')}
          ${bottomNav('ACCOUNT', 0)}`
        ),
      },
      {
        stateId: 'c4-cancelled',
        stateLabel: 'Cancelled State',
        badgeTone: 'red',
        description: 'Cancelled order banner displaying store reason and automatic stock restoration notice.',
        svg: wrapPhone(
          'C4-Track-Cancelled',
          `
          ${phoneHeader(0, true)}
          <rect x="16" y="76" width="358" height="148" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
          <circle cx="195" cy="116" r="22" fill="#FEE2E2"/>
          <text x="195" y="122" fill="#DC2626" font-family="${FONT}" font-size="16" font-weight="700" text-anchor="middle">✕</text>
          <text x="195" y="158" fill="#1A2332" font-family="${HEAD}" font-size="17" font-weight="700" text-anchor="middle">Order #ROYL-1044</text>
          <rect x="145" y="170" width="100" height="24" rx="12" fill="#FEE2E2"/>
          <text x="195" y="186" fill="#DC2626" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Cancelled</text>
          <rect x="16" y="240" width="358" height="90" rx="16" fill="#FEF2F2" stroke="#FECACA"/>
          <text x="32" y="270" fill="#DC2626" font-family="${FONT}" font-size="13" font-weight="700">Order Cancelled</text>
          <text x="32" y="292" fill="#991B1B" font-family="${FONT}" font-size="12">Outside Nellore delivery radius · Stock restored.</text>
          ${bottomNav('ACCOUNT', 0)}`
        ),
      },
    ],
  },
  {
    id: 'screen-group-g1',
    code: 'G1–G2',
    title: 'Shared Header, Auth & PWA Splash',
    role: 'Shared',
    width: 1440,
    height: 220,
    states: [
      {
        stateId: 'g1-header',
        stateLabel: 'Desktop Storefront Header',
        badgeTone: 'blue',
        description: 'Desktop storefront lockup and Balaji Nagar store info strip.',
        svg: byCode('G1').svg,
      },
      {
        stateId: 'g2-splash',
        stateLabel: 'PWA Install Sheet (390×844)',
        badgeTone: 'teal',
        description: 'Splash launch surface and Add to Home Screen prompt.',
        svg: byCode('G2').svg,
      },
    ],
  },
  {
    id: 'screen-group-o1',
    code: 'O1',
    title: 'Owner Operations Console',
    role: 'Owner',
    width: 1440,
    height: 900,
    states: [
      {
        stateId: 'o1-orders',
        stateLabel: 'Orders Queue (New Selected)',
        badgeTone: 'blue',
        description: '4 KPI tiles + New orders tab with map-first address verification and Confirm / Reject actions.',
        svg: byCode('O1').svg,
      },
      {
        stateId: 'o2-ledger',
        stateLabel: 'Cash & UPI Ledger',
        badgeTone: 'green',
        description: 'Reconciliation table separating Test UPI Paid, COD Cash Collected, and Pending Reconciliation.',
        svg: byCode('O2').svg,
      },
    ],
  },
  {
    id: 'screen-group-d1',
    code: 'D1',
    title: 'Deliverer Tasks List',
    role: 'Deliverer',
    width: 390,
    height: 844,
    states: [
      {
        stateId: 'd1-online',
        stateLabel: 'Online (Active Jobs)',
        badgeTone: 'green',
        description: 'Online toggle active, high-contrast COD cash banner and Open Delivery & Map CTA.',
        svg: byCode('D1').svg,
      },
      {
        stateId: 'd1-offline',
        stateLabel: 'Offline Warning State',
        badgeTone: 'orange',
        description: 'Amber offline banner prompting partner to toggle Online before accepting packed orders.',
        svg: wrapPhone(
          'D1-Deliverer-Offline',
          `
          <rect width="390" height="64" fill="#FFFFFF"/><line x1="0" y1="64" x2="390" y2="64" stroke="#E2E8F0"/>
          <text x="16" y="32" fill="#1A2332" font-family="${HEAD}" font-size="16" font-weight="700">ROYL Delivery Partner</text>
          <text x="16" y="49" fill="#64748B" font-family="${FONT}" font-size="11">Ravi Kumar · Offline</text>
          <rect x="292" y="16" width="82" height="32" rx="16" fill="#F8F9FA" stroke="#E2E8F0"/>
          <text x="333" y="36" fill="#475569" font-family="${FONT}" font-size="12" font-weight="600" text-anchor="middle">● Offline</text>
          <rect x="16" y="80" width="358" height="58" rx="16" fill="#FEF5E3" stroke="#FDE68A"/>
          <text x="32" y="105" fill="#92400E" font-family="${FONT}" font-size="12" font-weight="700">You are currently Offline.</text>
          <text x="32" y="123" fill="#92400E" font-family="${FONT}" font-size="11">Toggle Online above to accept packed deliveries.</text>`
        ),
      },
    ],
  },
  {
    id: 'screen-group-d2',
    code: 'D2',
    title: 'Delivery Route & Cash / QR PoD',
    role: 'Deliverer',
    width: 390,
    height: 844,
    states: [
      {
        stateId: 'd2-cash',
        stateLabel: 'Cash Collection Selected',
        badgeTone: 'orange',
        description: 'Map route card + Cash tab selected + Mark Delivered disabled until cash is verified.',
        svg: byCode('D2').svg,
      },
      {
        stateId: 'd2-qr',
        stateLabel: 'Show UPI QR Selected',
        badgeTone: 'blue',
        description: 'QR tab selected showing order-specific payment QR for doorstep scan.',
        svg: wrapPhone(
          'D2-Deliverer-QR',
          `
          <rect width="390" height="64" fill="#FFFFFF"/><line x1="0" y1="64" x2="390" y2="64" stroke="#E2E8F0"/>
          <text x="16" y="38" fill="#0A4D92" font-family="${FONT}" font-size="13" font-weight="700">← Back to Tasks (2)</text>
          <rect x="16" y="80" width="358" height="390" rx="16" fill="#FEF5E3" stroke="#F9B233" stroke-width="2"/>
          <text x="32" y="110" fill="#1A2332" font-family="${HEAD}" font-size="14" font-weight="700">Collect ₹1,450 from Customer</text>
          <rect x="32" y="128" width="326" height="40" rx="10" fill="#FFFFFF" stroke="#FDE68A"/>
          <text x="112" y="152" fill="#64748B" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">Cash</text>
          <rect x="196" y="132" width="158" height="32" rx="8" fill="#0A4D92"/>
          <text x="275" y="152" fill="#FFFFFF" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">Show UPI QR</text>
          <rect x="115" y="184" width="160" height="160" rx="14" fill="#FFFFFF" stroke="#E2E8F0"/>
          <rect x="135" y="204" width="120" height="120" rx="8" fill="#EBF3FA"/>
          <text x="195" y="268" fill="#0A4D92" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">UPI QR MATRIX</text>
          <text x="195" y="370" fill="#0A4D92" font-family="${HEAD}" font-size="18" font-weight="700" text-anchor="middle">₹1,450</text>
          <rect x="32" y="396" width="326" height="48" rx="12" fill="#C2410C"/>
          <text x="195" y="425" fill="#FFFFFF" font-family="${FONT}" font-size="14" font-weight="700" text-anchor="middle">QR Payment Received → OK</text>`
        ),
      },
      {
        stateId: 'd2-verified',
        stateLabel: 'Cash Verified → Delivered Enabled',
        badgeTone: 'green',
        description: 'Cash confirmed & synced; primary Mark Order Delivered button enabled in green.',
        svg: wrapPhone(
          'D2-Deliverer-Verified',
          `
          <rect width="390" height="64" fill="#FFFFFF"/><line x1="0" y1="64" x2="390" y2="64" stroke="#E2E8F0"/>
          <text x="16" y="38" fill="#0A4D92" font-family="${FONT}" font-size="13" font-weight="700">← Back to Tasks (2)</text>
          <rect x="16" y="84" width="358" height="156" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
          <rect x="32" y="104" width="326" height="46" rx="12" fill="#DCFCE7" stroke="#BBF7D0"/>
          <text x="48" y="132" fill="#15803D" font-family="${FONT}" font-size="12" font-weight="700">✓ Cash ₹1,450 verified &amp; synced.</text>
          <rect x="32" y="166" width="326" height="50" rx="12" fill="#15803D"/>
          <text x="195" y="196" fill="#FFFFFF" font-family="${FONT}" font-size="14" font-weight="700" text-anchor="middle">✓ Mark Order Delivered</text>`
        ),
      },
    ],
  },
];

export interface FlowNodeSpec {
  id: string;
  step: string;
  actor: 'Customer' | 'System' | 'Owner' | 'Deliverer';
  title: string;
  subtitle: string;
  screenCode: string;
  col: number;
  row: number;
  kind: 'screen' | 'decision' | 'sync';
}

export interface FlowEdgeSpec {
  from: string;
  to: string;
  label: string;
  tone?: 'blue' | 'orange' | 'teal' | 'green' | 'red';
}

export const APP_FLOW_NODES: FlowNodeSpec[] = [
  {
    id: 'n-shop',
    step: '01',
    actor: 'Customer',
    title: 'Browse & Add Rice Bags',
    subtitle: 'Filter 25/10/5kg, inline + Add',
    screenCode: 'C1',
    col: 0,
    row: 0,
    kind: 'screen',
  },
  {
    id: 'n-cart',
    step: '02',
    actor: 'Customer',
    title: 'Cart, GPS Pin & Address',
    subtitle: 'Free delivery progress, map pin',
    screenCode: 'C2',
    col: 1,
    row: 0,
    kind: 'screen',
  },
  {
    id: 'n-auth',
    step: '03',
    actor: 'System',
    title: 'Signed In Customer?',
    subtitle: 'AuthModal preserves cart',
    screenCode: 'C2',
    col: 2,
    row: 0,
    kind: 'decision',
  },
  {
    id: 'n-pay',
    step: '04',
    actor: 'Customer',
    title: 'Pay UPI / QR or COD',
    subtitle: 'DummyUpiModal or instant COD',
    screenCode: 'C3',
    col: 3,
    row: 0,
    kind: 'screen',
  },
  {
    id: 'n-track',
    step: '05',
    actor: 'Customer',
    title: 'Live 5-Step Order Tracker',
    subtitle: 'Syncs across tabs automatically',
    screenCode: 'C4',
    col: 3,
    row: 1,
    kind: 'screen',
  },
  {
    id: 'n-owner-confirm',
    step: '06',
    actor: 'Owner',
    title: 'Verify Pin & Confirm Order',
    subtitle: 'New Queue → Confirm or Reject',
    screenCode: 'O1',
    col: 2,
    row: 1,
    kind: 'screen',
  },
  {
    id: 'n-owner-pack',
    step: '07',
    actor: 'Owner',
    title: 'Pack Bags & Dispatch',
    subtitle: 'Packing Done → Assigns Deliverer',
    screenCode: 'O1',
    col: 1,
    row: 1,
    kind: 'screen',
  },
  {
    id: 'n-cancel',
    step: 'ALT',
    actor: 'Owner',
    title: 'Order Cancelled',
    subtitle: 'Restores stock + notifies user',
    screenCode: 'C4',
    col: 0,
    row: 1,
    kind: 'decision',
  },
  {
    id: 'n-del-list',
    step: '08',
    actor: 'Deliverer',
    title: 'Accept Packed Job',
    subtitle: 'Online toggle + Cash/Prepaid badge',
    screenCode: 'D1',
    col: 0,
    row: 2,
    kind: 'screen',
  },
  {
    id: 'n-del-route',
    step: '09',
    actor: 'Deliverer',
    title: 'Start Trip & Google Maps',
    subtitle: 'Status → Out for Delivery',
    screenCode: 'D2',
    col: 1,
    row: 2,
    kind: 'screen',
  },
  {
    id: 'n-del-cod',
    step: '10',
    actor: 'Deliverer',
    title: 'Collect Cash / UPI QR',
    subtitle: 'Unlocks Mark Order Delivered',
    screenCode: 'D2',
    col: 2,
    row: 2,
    kind: 'decision',
  },
  {
    id: 'n-ledger',
    step: '11',
    actor: 'Owner',
    title: 'Delivered & Ledger Synced',
    subtitle: 'Cash + UPI reconciled in real time',
    screenCode: 'O1',
    col: 3,
    row: 2,
    kind: 'sync',
  },
];

export const APP_FLOW_EDGES: FlowEdgeSpec[] = [
  {from: 'n-shop', to: 'n-cart', label: 'View Cart', tone: 'blue'},
  {from: 'n-cart', to: 'n-auth', label: 'Place Order', tone: 'orange'},
  {from: 'n-auth', to: 'n-pay', label: 'Verified', tone: 'teal'},
  {from: 'n-pay', to: 'n-track', label: 'Paid / COD', tone: 'green'},
  {from: 'n-track', to: 'n-owner-confirm', label: 'Live Sync', tone: 'blue'},
  {from: 'n-owner-confirm', to: 'n-owner-pack', label: 'Confirm', tone: 'blue'},
  {from: 'n-owner-confirm', to: 'n-cancel', label: 'Reject', tone: 'red'},
  {from: 'n-owner-pack', to: 'n-del-list', label: 'Dispatch', tone: 'orange'},
  {from: 'n-del-list', to: 'n-del-route', label: 'Open Task', tone: 'blue'},
  {from: 'n-del-route', to: 'n-del-cod', label: 'Arrived', tone: 'orange'},
  {from: 'n-del-cod', to: 'n-ledger', label: 'Delivered', tone: 'green'},
];

export function buildAppFlowchartSvg(): string {
  const colX = [40, 350, 660, 970];
  const rowY = [90, 270, 450];
  const boxW = 240;
  const boxH = 104;

  const actorColor = (actor: FlowNodeSpec['actor']) =>
    actor === 'Customer'
      ? {bg: '#EBF3FA', text: '#0A4D92', border: '#93C5FD'}
      : actor === 'Owner'
        ? {bg: '#FEF5E3', text: '#92400E', border: '#FCD34D'}
        : actor === 'Deliverer'
          ? {bg: '#E6F4F4', text: '#0D7377', border: '#99F6E4'}
          : {bg: '#F1F5F9', text: '#1A2332', border: '#CBD5E1'};

  const pos = (id: string) => {
    const n = APP_FLOW_NODES.find((x) => x.id === id)!;
    return {x: colX[n.col], y: rowY[n.row], cx: colX[n.col] + boxW / 2, cy: rowY[n.row] + boxH / 2};
  };

  const edgesSvg = APP_FLOW_EDGES.map((e) => {
    const a = pos(e.from);
    const b = pos(e.to);
    const stroke =
      e.tone === 'orange'
        ? '#C2410C'
        : e.tone === 'green'
          ? '#15803D'
          : e.tone === 'red'
            ? '#DC2626'
            : e.tone === 'teal'
              ? '#0D7377'
              : '#0A4D92';

    const mx = (a.cx + b.cx) / 2;
    const my = (a.cy + b.cy) / 2;
    return `
      <path d="M ${a.cx} ${a.cy} Q ${mx} ${a.cy} ${b.cx} ${b.cy}" stroke="${stroke}" stroke-width="2.2" stroke-dasharray="${e.tone === 'red' ? '5 4' : ''}" fill="none" opacity="0.75"/>
      <rect x="${mx - 36}" y="${my - 11}" width="72" height="22" rx="11" fill="#FFFFFF" stroke="${stroke}"/>
      <text x="${mx}" y="${my + 4}" fill="${stroke}" font-family="${FONT}" font-size="10" font-weight="700" text-anchor="middle">${e.label}</text>`;
  }).join('');

  const nodesSvg = APP_FLOW_NODES.map((n) => {
    const x = colX[n.col];
    const y = rowY[n.row];
    const c = actorColor(n.actor);
    return `
      <g transform="translate(${x},${y})">
        <rect width="${boxW}" height="${boxH}" rx="${n.kind === 'decision' ? 24 : 16}" fill="#FFFFFF" stroke="${c.border}" stroke-width="1.5"/>
        <rect x="14" y="14" width="76" height="20" rx="10" fill="${c.bg}"/>
        <text x="52" y="28" fill="${c.text}" font-family="${FONT}" font-size="10" font-weight="700" text-anchor="middle">${n.step} · ${n.actor}</text>
        <text x="${boxW - 14}" y="28" fill="#64748B" font-family="${FONT}" font-size="10" font-weight="700" text-anchor="end">${n.screenCode}</text>
        <text x="14" y="56" fill="#1A2332" font-family="${HEAD}" font-size="13" font-weight="700">${n.title}</text>
        <text x="14" y="76" fill="#64748B" font-family="${FONT}" font-size="11">${n.subtitle}</text>
      </g>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" id="ROYL-App-Flowchart" width="1260" height="620" viewBox="0 0 1260 620" fill="none">
  <rect width="1260" height="620" rx="20" fill="#F8F9FA" stroke="#E2E8F0"/>
  <text x="40" y="42" fill="#1A2332" font-family="${HEAD}" font-size="20" font-weight="700">ROYL Supermarket · End-to-End 3-Actor Order Flowchart</text>
  <text x="40" y="64" fill="#64748B" font-family="${FONT}" font-size="12">Customer Storefront → Owner Operations Console → Delivery Partner Proof-of-Delivery → Live Ledger Sync</text>
  ${edgesSvg}
  ${nodesSvg}
</svg>`;
}

export function buildConnectedScreenFlowSvg(): string {
  const cards = [
    {code: 'C1', title: 'Shop Home', actor: 'Customer', accent: '#0A4D92', cta: '+ Add → View Cart'},
    {code: 'C2', title: 'Cart & Map Pin', actor: 'Customer', accent: '#0A4D92', cta: 'Place Order'},
    {code: 'C3', title: 'UPI / COD Pay', actor: 'Customer', accent: '#0D7377', cta: 'Confirm Paid'},
    {code: 'O1', title: 'Owner Confirm', actor: 'Owner', accent: '#C2410C', cta: 'Mark Packed'},
    {code: 'D1', title: 'Partner Queue', actor: 'Deliverer', accent: '#0D7377', cta: 'Start Delivery'},
    {code: 'D2', title: 'Route & Cash/QR', actor: 'Deliverer', accent: '#15803D', cta: 'Mark Delivered'},
    {code: 'C4', title: 'Live Tracker', actor: 'Customer', accent: '#15803D', cta: '5/5 Synced'},
  ];

  const cardW = 190;
  const gap = 54;

  return `<svg xmlns="http://www.w3.org/2000/svg" id="ROYL-Connected-Screen-Flow" width="1760" height="520" viewBox="0 0 1760 520" fill="none">
  <rect width="1760" height="520" rx="20" fill="#EDF1F5" stroke="#E2E8F0"/>
  <text x="40" y="46" fill="#1A2332" font-family="${HEAD}" font-size="22" font-weight="700">ROYL Supermarket · Connected App Screen Flow (Figma Canvas)</text>
  <text x="40" y="70" fill="#64748B" font-family="${FONT}" font-size="13">Screen-to-screen sequence showing triggers across Customer, Owner, and Deliverer surfaces</text>

  ${cards
    .map((c, idx) => {
      const x = 40 + idx * (cardW + gap);
      const y = 104;
      const arrow =
        idx < cards.length - 1
          ? `<line x1="${x + cardW + 4}" y1="${y + 180}" x2="${x + cardW + gap - 8}" y2="${y + 180}" stroke="${c.accent}" stroke-width="2.5"/>
             <polygon points="${x + cardW + gap - 10},${y + 174} ${x + cardW + gap - 2},${y + 180} ${x + cardW + gap - 10},${y + 186}" fill="${c.accent}"/>
             <rect x="${x + cardW + 4}" y="${y + 148}" width="${gap - 8}" height="20" rx="10" fill="#FFFFFF" stroke="${c.accent}"/>
             <text x="${x + cardW + gap / 2}" y="${y + 162}" fill="${c.accent}" font-family="${FONT}" font-size="8.5" font-weight="700" text-anchor="middle">Step ${idx + 1}</text>`
          : '';

      return `
        <g transform="translate(${x},${y})">
          <rect width="${cardW}" height="360" rx="22" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
          <rect x="0" y="0" width="${cardW}" height="44" rx="22" fill="${c.accent}"/>
          <rect x="0" y="22" width="${cardW}" height="22" fill="${c.accent}"/>
          <text x="14" y="27" fill="#FFFFFF" font-family="${FONT}" font-size="11" font-weight="700">${c.code} · ${c.actor}</text>
          <text x="14" y="72" fill="#1A2332" font-family="${HEAD}" font-size="15" font-weight="700">${c.title}</text>
          <rect x="14" y="90" width="${cardW - 28}" height="92" rx="12" fill="#F8F9FA" stroke="#E2E8F0"/>
          <rect x="24" y="104" width="110" height="12" rx="6" fill="#CBD5E1"/>
          <rect x="24" y="126" width="142" height="10" rx="5" fill="#E2E8F0"/>
          <rect x="24" y="144" width="90" height="10" rx="5" fill="#E2E8F0"/>
          <rect x="14" y="196" width="${cardW - 28}" height="92" rx="12" fill="#F8F9FA" stroke="#E2E8F0"/>
          <rect x="24" y="212" width="130" height="12" rx="6" fill="#CBD5E1"/>
          <rect x="24" y="234" width="100" height="10" rx="5" fill="#E2E8F0"/>
          <rect x="14" y="304" width="${cardW - 28}" height="38" rx="19" fill="${c.accent}"/>
          <text x="${cardW / 2}" y="328" fill="#FFFFFF" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">${c.cta}</text>
        </g>
        ${arrow}`;
    })
    .join('')}
</svg>`;
}
