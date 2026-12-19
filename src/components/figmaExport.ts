export interface FigmaScreenSpec {
  id: string;
  code: string;
  title: string;
  group: 'Shared' | 'Customer' | 'Owner' | 'Deliverer';
  width: number;
  height: number;
  description: string;
  svg: string;
}

const FONT = 'Inter, Roboto, sans-serif';
const HEAD = 'Montserrat, Poppins, sans-serif';

const BRAND_WING_ICON = `
  <g id="ROYL-Winged-Cart">
    <path d="M15 47H23M17 51H24M36 47H45" stroke="#93C5FD" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>
    <path d="M9 10H18.5C20.5 10 22 11.2 22.8 13.2L30.5 34.5C31.2 36.2 32.8 37.2 34.7 37.2H58.5C61 37.2 63.2 35.6 64 33.2L68.8 18.8C69.6 16.4 67.8 14 65.2 14H28" stroke="#FFFFFF" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M27.5 29L25.5 38.5C25 41 26.9 43.2 29.4 43.2H56" stroke="#FFFFFF" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M5 17C16 14 29 15.5 38.5 21C41 22.5 43.5 24.5 45.2 27C37 26.8 30 25 23.5 23C29.5 26.5 36.5 29.2 43.5 31.2C32 32.8 20.5 30 12.5 24C9 21.5 6.8 19.2 5 17Z" fill="#F9B233"/>
    <circle cx="30" cy="49.5" r="4.8" fill="#FFFFFF"/>
    <circle cx="51" cy="49.5" r="4.8" fill="#FFFFFF"/>
  </g>
`;

function svgWrap(id: string, w: number, h: number, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" id="${id}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none">
  <rect id="Canvas" width="${w}" height="${h}" fill="#F8F9FA"/>
  ${body}
</svg>`;
}

export const FIGMA_DESIGN_TOKENS = {
  brand: 'ROYL Supermarket',
  tagline: 'The fresher experience',
  teluguName: 'రాయల్ సూపర్ మార్కెట్',
  color: {
    'primary/royal-blue': {$value: '#0A4D92', $type: 'color'},
    'primary/royal-blue-hover': {$value: '#07396D', $type: 'color'},
    'tint/blue-soft': {$value: '#EBF3FA', $type: 'color'},
    'freshness/deep-teal': {$value: '#0D7377', $type: 'color'},
    'tint/teal-soft': {$value: '#E6F4F4', $type: 'color'},
    'accent/vibrant-orange': {$value: '#F57C00', $type: 'color'},
    'accent/warm-amber': {$value: '#F9B233', $type: 'color'},
    'surface/white': {$value: '#FFFFFF', $type: 'color'},
    'surface/canvas': {$value: '#F8F9FA', $type: 'color'},
    'text/navy': {$value: '#1A2332', $type: 'color'},
    'text/muted': {$value: '#64748B', $type: 'color'},
    'border/light': {$value: '#E2E8F0', $type: 'color'},
    'status/success': {$value: '#16A34A', $type: 'color'},
    'status/danger': {$value: '#DC2626', $type: 'color'},
  },
  typography: {
    'display/hero': {fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24, lineHeight: 32},
    'heading/h1': {fontFamily: 'Poppins', fontWeight: 700, fontSize: 20, lineHeight: 28},
    'heading/h2': {fontFamily: 'Poppins', fontWeight: 600, fontSize: 16, lineHeight: 24},
    'body/default': {fontFamily: 'Inter', fontWeight: 400, fontSize: 14, lineHeight: 20},
    'label/ui': {fontFamily: 'Inter', fontWeight: 600, fontSize: 12, lineHeight: 16},
    'telugu/fallback': {fontFamily: 'Mandali', fontWeight: 400, fontSize: 14, lineHeight: 22},
  },
  spacing: {base: 8, scale: [4, 8, 12, 16, 24, 32, 48]},
  radius: {sm: 12, md: 16, lg: 20, card: 16, pill: 999},
  frames: {mobile: '390 x 844', desktop: '1440 x 900'},
};

export const FIGMA_SCREENS: FigmaScreenSpec[] = [
  {
    id: 'screen-g1',
    code: 'G1',
    title: 'Storefront Header & Balaji Nagar Ribbon',
    group: 'Shared',
    width: 1440,
    height: 220,
    description: 'White primary header with ROYL lockup, single-line nav links, search & account icons, plus Royal Blue Balaji Nagar store info ribbon.',
    svg: svgWrap(
      'G1-Storefront-Header',
      1440,
      220,
      `
      <g id="White-Primary-Header">
        <rect x="40" y="38" width="1360" height="68" fill="#FFFFFF" stroke="#E2E8F0"/>
        <g transform="translate(58,50) scale(0.68)">
          <path d="M15 47H23M17 51H24M36 47H45" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>
          <path d="M9 10H18.5C20.5 10 22 11.2 22.8 13.2L30.5 34.5C31.2 36.2 32.8 37.2 34.7 37.2H58.5C61 37.2 63.2 35.6 64 33.2L68.8 18.8C69.6 16.4 67.8 14 65.2 14H28" stroke="#0A4D92" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <path d="M27.5 29L25.5 38.5C25 41 26.9 43.2 29.4 43.2H56" stroke="#0A4D92" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <path d="M5 17C16 14 29 15.5 38.5 21C41 22.5 43.5 24.5 45.2 27C37 26.8 30 25 23.5 23C29.5 26.5 36.5 29.2 43.5 31.2C32 32.8 20.5 30 12.5 24C9 21.5 6.8 19.2 5 17Z" fill="#F9B233"/>
          <circle cx="30" cy="49.5" r="4.8" fill="#0A4D92"/>
          <circle cx="51" cy="49.5" r="4.8" fill="#0A4D92"/>
        </g>
        <text x="116" y="71" fill="#0A4D92" font-family="${HEAD}" font-size="21" font-weight="800" letter-spacing="0.8">ROYL</text>
        <text x="116" y="87" fill="#F57C00" font-family="${FONT}" font-size="11" font-weight="600">Supermarket</text>
        <text x="390" y="77" fill="#0A4D92" font-family="${FONT}" font-size="14" font-weight="700">Home</text>
        <rect x="386" y="102" width="46" height="4" rx="2" fill="#F57C00"/>
        <text x="466" y="77" fill="#475569" font-family="${FONT}" font-size="14" font-weight="600">Rice Bags</text>
        <text x="564" y="77" fill="#475569" font-family="${FONT}" font-size="14" font-weight="600">Offers</text>
        <text x="638" y="77" fill="#475569" font-family="${FONT}" font-size="14" font-weight="600">Balaji Nagar</text>
        <text x="752" y="77" fill="#475569" font-family="${FONT}" font-size="14" font-weight="600">Contact</text>
        <rect x="940" y="54" width="260" height="36" rx="18" fill="#F8F9FA" stroke="#E2E8F0"/>
        <text x="968" y="77" fill="#64748B" font-family="${FONT}" font-size="13">Search rice bags...</text>
        <circle cx="1240" cy="72" r="14" fill="#F8F9FA" stroke="#E2E8F0"/>
        <circle cx="1286" cy="72" r="14" fill="#F8F9FA" stroke="#E2E8F0"/>
        <circle cx="1334" cy="72" r="14" fill="#F8F9FA" stroke="#E2E8F0"/>
        <circle cx="1346" cy="60" r="9" fill="#F57C00"/>
        <text x="1346" y="64" fill="#FFFFFF" font-family="${FONT}" font-size="10" font-weight="700" text-anchor="middle">0</text>
      </g>
      <g id="Branch-Ribbon">
        <rect x="40" y="106" width="1360" height="40" fill="#0A4D92"/>
        <text x="68" y="131" fill="#FFFFFF" font-family="${FONT}" font-size="12" font-weight="700">● ROYL Supermarket · Balaji Nagar, Nellore</text>
        <text x="360" y="131" fill="#E2E8F0" font-family="${FONT}" font-size="12">Balaji Nagar Road, Nellore  |  Open Daily: 7:00 AM – 10:00 PM</text>
        <text x="1370" y="131" fill="#FDE68A" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="end">Track Orders</text>
      </g>
      <text x="40" y="182" fill="#64748B" font-family="${FONT}" font-size="13">G1 · Single-Branch Public Header (Balaji Nagar, Nellore) · Zero staff role exposure</text>
      `
    ),
  },
  {
    id: 'screen-g2',
    code: 'G2',
    title: 'Splash & Install PWA Prompt',
    group: 'Shared',
    width: 390,
    height: 844,
    description: 'Branded Royal Blue splash launch surface with winged-cart emblem, Telugu subtitle, and bottom install sheet.',
    svg: svgWrap(
      'G2-Splash-Install-PWA',
      390,
      844,
      `
      <rect width="390" height="844" fill="#0A4D92"/>
      <g id="Brand-Center" transform="translate(132,230) scale(2.4)">${BRAND_WING_ICON}</g>
      <text x="195" y="388" fill="#FFFFFF" font-family="${HEAD}" font-size="38" font-weight="800" text-anchor="middle">ROYL</text>
      <text x="195" y="422" fill="#F9B233" font-family="${HEAD}" font-size="22" font-weight="700" text-anchor="middle">Supermarket</text>
      <text x="195" y="454" fill="#E2E8F0" font-family="${FONT}" font-size="15" text-anchor="middle">The fresher experience</text>
      <text x="195" y="492" fill="#FFFFFF" font-family="Mandali, sans-serif" font-size="18" text-anchor="middle">రాయల్ సూపర్ మార్కెట్</text>
      <g id="Install-Bottom-Sheet">
        <rect x="0" y="610" width="390" height="234" rx="28" fill="#FFFFFF"/>
        <rect x="165" y="624" width="60" height="5" rx="3" fill="#CBD5E1"/>
        <text x="28" y="672" fill="#1A2332" font-family="${HEAD}" font-size="20" font-weight="700">Install ROYL App</text>
        <text x="28" y="698" fill="#64748B" font-family="${FONT}" font-size="13">Faster reordering, live order alerts, and offline</text>
        <text x="28" y="716" fill="#64748B" font-family="${FONT}" font-size="13">catalog access right from your home screen.</text>
        <rect x="28" y="744" width="334" height="50" rx="12" fill="#F57C00"/>
        <text x="195" y="775" fill="#FFFFFF" font-family="${FONT}" font-size="15" font-weight="700" text-anchor="middle">Add to Home Screen</text>
      </g>
      `
    ),
  },
  {
    id: 'screen-c1',
    code: 'C1',
    title: 'Mobile Home — ROYL Design System',
    group: 'Customer',
    width: 390,
    height: 844,
    description: 'Location-first sticky bar, rounded pill search, Royal Blue → Deep Teal hero banner, direct 2-column rice bags grid (no Popular Categories upfront for MVP), 4-column trust strip, and 4-tab bottom nav.',
    svg: svgWrap(
      'C1-Customer-Mobile-ROYL',
      390,
      844,
      `
      <rect width="390" height="58" fill="#FFFFFF" stroke="#E2E8F0"/>
      <circle cx="30" cy="29" r="14" fill="#EBF3FA"/>
      <circle cx="30" cy="29" r="4.5" fill="#0A4D92"/>
      <text x="52" y="27" fill="#1A2332" font-family="${HEAD}" font-size="13" font-weight="700">Balaji Nagar, Nellore ▾</text>
      <text x="52" y="42" fill="#64748B" font-family="${FONT}" font-size="10">ROYL Supermarket · Open until 10 PM</text>
      <circle cx="318" cy="29" r="17" fill="#FFFFFF" stroke="#E2E8F0"/>
      <circle cx="360" cy="29" r="17" fill="#FFFFFF" stroke="#E2E8F0"/>
      <circle cx="371" cy="18" r="7" fill="#F57C00"/>
      <rect x="16" y="70" width="358" height="44" rx="22" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="48" y="96" fill="#64748B" font-family="${FONT}" font-size="12">Search rice bags, weight, or variety</text>
      <defs>
        <linearGradient id="heroGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0A4D92"/>
          <stop offset="100%" stop-color="#0D7377"/>
        </linearGradient>
      </defs>
      <rect x="16" y="128" width="358" height="156" rx="20" fill="url(#heroGrad)"/>
      <text x="34" y="162" fill="#FFFFFF" font-family="${HEAD}" font-size="19" font-weight="700">Fresh rice bags,</text>
      <text x="34" y="186" fill="#F9B233" font-family="${HEAD}" font-size="19" font-weight="800">delivered fast.</text>
      <text x="34" y="208" fill="#E6F4F4" font-family="${FONT}" font-size="10">✓ Free delivery above ₹2,000</text>
      <rect x="34" y="226" width="108" height="34" rx="17" fill="#FFFFFF"/>
      <text x="88" y="247" fill="#0A4D92" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Shop Now</text>
      <rect x="150" y="226" width="96" height="34" rx="17" fill="none" stroke="#FFFFFF" stroke-opacity="0.5"/>
      <text x="198" y="247" fill="#FFFFFF" font-family="${FONT}" font-size="11" font-weight="600" text-anchor="middle">Orders</text>
      <rect x="276" y="150" width="82" height="108" rx="14" fill="#FFFFFF" fill-opacity="0.95"/>
      <rect x="172" y="294" width="20" height="5" rx="2.5" fill="#0A4D92"/>
      <circle cx="202" cy="296.5" r="2.5" fill="#CBD5E1"/>
      <circle cx="212" cy="296.5" r="2.5" fill="#CBD5E1"/>
      <text x="16" y="328" fill="#1A2332" font-family="${HEAD}" font-size="15" font-weight="700">Rice Bags</text>
      <text x="374" y="328" fill="#0A4D92" font-family="${FONT}" font-size="11" font-weight="600" text-anchor="end">6 varieties</text>
      <g id="Products-2col">
        <rect x="16" y="342" width="173" height="222" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <rect x="24" y="350" width="157" height="102" rx="12" fill="#EBF3FA"/>
        <rect x="30" y="356" width="64" height="18" rx="9" fill="#F9B233"/>
        <text x="62" y="369" fill="#1A2332" font-family="${FONT}" font-size="9" font-weight="700" text-anchor="middle">Bestseller</text>
        <text x="26" y="474" fill="#1A2332" font-family="${HEAD}" font-size="12" font-weight="700">Sona Masoori Raw</text>
        <text x="26" y="492" fill="#64748B" font-family="${FONT}" font-size="10">25 kg Bag · 18 in stock</text>
        <rect x="26" y="500" width="84" height="18" rx="6" fill="#E6F4F4"/>
        <text x="68" y="512" fill="#0D7377" font-family="${FONT}" font-size="9" font-weight="700" text-anchor="middle">✓ Verified Fresh</text>
        <text x="26" y="544" fill="#1A2332" font-family="${HEAD}" font-size="14" font-weight="800">₹1,450</text>
        <rect x="120" y="524" width="60" height="28" rx="10" fill="#F57C00"/>
        <text x="150" y="542" fill="#FFFFFF" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">+ Add</text>

        <rect x="201" y="342" width="173" height="222" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <rect x="209" y="350" width="157" height="102" rx="12" fill="#E6F4F4"/>
        <text x="211" y="474" fill="#1A2332" font-family="${HEAD}" font-size="12" font-weight="700">Sona Steam 10 kg</text>
        <text x="211" y="492" fill="#64748B" font-family="${FONT}" font-size="10">10 kg Bag · 24 in stock</text>
        <rect x="211" y="500" width="84" height="18" rx="6" fill="#E6F4F4"/>
        <text x="253" y="512" fill="#0D7377" font-family="${FONT}" font-size="9" font-weight="700" text-anchor="middle">✓ Verified Fresh</text>
        <text x="211" y="544" fill="#1A2332" font-family="${HEAD}" font-size="14" font-weight="800">₹620</text>
        <rect x="305" y="524" width="60" height="28" rx="10" fill="#F57C00"/>
        <text x="335" y="542" fill="#FFFFFF" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">+ Add</text>

        <rect x="16" y="576" width="173" height="118" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <rect x="24" y="584" width="157" height="90" rx="12" fill="#F8F9FA"/>
        <rect x="201" y="576" width="173" height="118" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <rect x="209" y="584" width="157" height="90" rx="12" fill="#F8F9FA"/>
      </g>
      <rect x="16" y="706" width="358" height="60" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="60" y="741" fill="#0A4D92" font-family="${FONT}" font-size="10" font-weight="700" text-anchor="middle">Fresh</text>
      <text x="150" y="741" fill="#0A4D92" font-family="${FONT}" font-size="10" font-weight="700" text-anchor="middle">Fair Price</text>
      <text x="240" y="741" fill="#0A4D92" font-family="${FONT}" font-size="10" font-weight="700" text-anchor="middle">Same-Day</text>
      <text x="330" y="741" fill="#0A4D92" font-family="${FONT}" font-size="10" font-weight="700" text-anchor="middle">Live Track</text>
      <g id="Bottom-Nav">
        <rect y="780" width="390" height="64" fill="#FFFFFF" stroke="#E2E8F0"/>
        <rect x="12" y="791" width="84" height="42" rx="14" fill="#EBF3FA"/>
        <text x="54" y="817" fill="#0A4D92" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Home</text>
        <text x="148" y="817" fill="#64748B" font-family="${FONT}" font-size="11" font-weight="500" text-anchor="middle">Offers</text>
        <text x="242" y="817" fill="#64748B" font-family="${FONT}" font-size="11" font-weight="500" text-anchor="middle">Cart</text>
        <text x="336" y="817" fill="#64748B" font-family="${FONT}" font-size="11" font-weight="500" text-anchor="middle">Account</text>
      </g>
      `
    ),
  },
  {
    id: 'screen-c2',
    code: 'C2',
    title: 'Cart & Checkout + Map Pin',
    group: 'Customer',
    width: 390,
    height: 844,
    description: 'Checkout screen with free delivery bar, Nellore presets, embedded map pin picker, and payment selector.',
    svg: svgWrap(
      'C2-Cart-Checkout',
      390,
      844,
      `
      <rect width="390" height="56" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="20" y="34" fill="#1A2332" font-family="${HEAD}" font-size="17" font-weight="700">← Cart & Checkout</text>
      <g id="Bag-Summary">
        <rect x="16" y="72" width="358" height="122" rx="14" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="32" y="100" fill="#1A2332" font-family="${HEAD}" font-size="14" font-weight="700">Free delivery unlocked at ₹2,000</text>
        <rect x="32" y="112" width="326" height="8" rx="4" fill="#E2E8F0"/>
        <rect x="32" y="112" width="236" height="8" rx="4" fill="#F57C00"/>
        <text x="32" y="148" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="600">1 × Sona Masoori Raw (25 kg)</text>
        <text x="358" y="148" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="end">₹1,450</text>
        <text x="32" y="172" fill="#64748B" font-family="${FONT}" font-size="12">Add ₹550 more for free delivery</text>
      </g>
      <g id="Address-Map-Card">
        <rect x="16" y="210" width="358" height="328" rx="14" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="32" y="238" fill="#1A2332" font-family="${HEAD}" font-size="14" font-weight="700">Delivery Address & Map Pin</text>
        <rect x="32" y="252" width="326" height="38" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>
        <text x="44" y="276" fill="#1A2332" font-family="${FONT}" font-size="12">Suresh Reddy · 98481 22456</text>
        <rect x="32" y="300" width="326" height="44" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>
        <text x="44" y="326" fill="#475569" font-family="${FONT}" font-size="12">Plot 14, Magunta Layout, Nellore 524003</text>
        <rect x="32" y="356" width="160" height="32" rx="8" fill="#EFF6FF" stroke="#0A4D92"/>
        <text x="112" y="376" fill="#0A4D92" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Use Current GPS</text>
        <rect x="32" y="400" width="326" height="122" rx="12" fill="#E6F2F2" stroke="#CBD5E1"/>
        <circle cx="195" cy="462" r="10" fill="#F57C00" stroke="#FFFFFF" stroke-width="3"/>
        <text x="195" y="502" fill="#0D7377" font-family="monospace" font-size="11" text-anchor="middle">14.43280, 79.98140</text>
      </g>
      <g id="Payment-Selector">
        <rect x="16" y="554" width="358" height="156" rx="14" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="32" y="582" fill="#1A2332" font-family="${HEAD}" font-size="14" font-weight="700">Payment Method</text>
        <rect x="32" y="596" width="326" height="48" rx="10" fill="#EFF6FF" stroke="#0A4D92"/>
        <circle cx="52" cy="620" r="7" fill="#0A4D92"/>
        <text x="68" y="624" fill="#1A2332" font-family="${FONT}" font-size="12" font-weight="700">Pay Online via UPI / QR (Test Mode)</text>
        <rect x="32" y="652" width="326" height="44" rx="10" fill="#FFFFFF" stroke="#E2E8F0"/>
        <circle cx="52" cy="674" r="7" stroke="#94A3B8" stroke-width="2" fill="none"/>
        <text x="68" y="678" fill="#475569" font-family="${FONT}" font-size="12" font-weight="600">Cash on Delivery (COD)</text>
      </g>
      <g id="Checkout-Footer">
        <rect x="0" y="746" width="390" height="98" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="20" y="778" fill="#64748B" font-family="${FONT}" font-size="12">Grand Total</text>
        <text x="20" y="804" fill="#1A2332" font-family="${HEAD}" font-size="22" font-weight="700">₹1,499</text>
        <rect x="180" y="766" width="190" height="48" rx="12" fill="#F57C00"/>
        <text x="275" y="795" fill="#FFFFFF" font-family="${FONT}" font-size="14" font-weight="700" text-anchor="middle">Place Order →</text>
      </g>
      `
    ),
  },
  {
    id: 'screen-c3',
    code: 'C3',
    title: 'Dummy UPI / QR Payment Modal',
    group: 'Customer',
    width: 390,
    height: 844,
    description: 'Phase 1 test harness bottom-sheet modal with mock QR and Success, Pending, and Failure triggers.',
    svg: svgWrap(
      'C3-Dummy-UPI-Modal',
      390,
      844,
      `
      <rect width="390" height="844" fill="#1A2332" fill-opacity="0.55"/>
      <g id="UPI-Sheet">
        <rect x="16" y="130" width="358" height="584" rx="22" fill="#FFFFFF"/>
        <text x="36" y="170" fill="#1A2332" font-family="${HEAD}" font-size="17" font-weight="700">ROYL Test Payment</text>
        <rect x="242" y="152" width="76" height="22" rx="6" fill="#FEF3C7"/>
        <text x="280" y="167" fill="#92400E" font-family="${FONT}" font-size="10" font-weight="700" text-anchor="middle">TEST MODE</text>
        <line x1="16" y1="190" x2="374" y2="190" stroke="#E2E8F0"/>
        <rect x="105" y="216" width="180" height="180" rx="16" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
        <rect x="125" y="236" width="44" height="44" stroke="#0A4D92" stroke-width="6" fill="none"/>
        <rect x="221" y="236" width="44" height="44" stroke="#0A4D92" stroke-width="6" fill="none"/>
        <rect x="125" y="332" width="44" height="44" stroke="#0A4D92" stroke-width="6" fill="none"/>
        <rect x="184" y="246" width="22" height="22" fill="#1A2332"/>
        <rect x="184" y="294" width="36" height="22" fill="#1A2332"/>
        <rect x="226" y="314" width="28" height="46" fill="#1A2332"/>
        <text x="195" y="424" fill="#64748B" font-family="${FONT}" font-size="12" text-anchor="middle">ROYL Supermarket · Mock UPI QR</text>
        <text x="195" y="464" fill="#1A2332" font-family="${HEAD}" font-size="28" font-weight="700" text-anchor="middle">₹1,499</text>
        <rect x="36" y="492" width="318" height="46" rx="12" fill="#16A34A"/>
        <text x="195" y="520" fill="#FFFFFF" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">Simulate Payment Success (PAID)</text>
        <rect x="36" y="550" width="318" height="46" rx="12" fill="#F9B233"/>
        <text x="195" y="578" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">Simulate Payment Pending (Audit)</text>
        <rect x="36" y="608" width="318" height="46" rx="12" fill="#FEF2F2" stroke="#FECACA"/>
        <text x="195" y="636" fill="#DC2626" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">Simulate Payment Failed</text>
      </g>
      `
    ),
  },
  {
    id: 'screen-c4',
    code: 'C4',
    title: 'Confirmation & Live Tracking',
    group: 'Customer',
    width: 390,
    height: 844,
    description: 'Post-order receipt with vertical lifecycle stepper, embedded pin preview, live alerts, and store support.',
    svg: svgWrap(
      'C4-Live-Order-Tracking',
      390,
      844,
      `
      <rect width="390" height="56" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="20" y="34" fill="#1A2332" font-family="${HEAD}" font-size="17" font-weight="700">Order #ROYL-1042</text>
      <g id="Confirmation-Hero">
        <rect x="16" y="72" width="358" height="148" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <circle cx="195" cy="116" r="24" fill="#0D7377"/>
        <path d="M185 116L192 123L207 108" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="195" y="164" fill="#1A2332" font-family="${HEAD}" font-size="18" font-weight="700" text-anchor="middle">Order Confirmed</text>
        <text x="195" y="190" fill="#0D7377" font-family="${FONT}" font-size="12" font-weight="600" text-anchor="middle">PAID (Test UPI) · ₹1,499</text>
      </g>
      <g id="Vertical-Stepper">
        <rect x="16" y="236" width="358" height="330" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="36" y="268" fill="#1A2332" font-family="${HEAD}" font-size="15" font-weight="700">Live Delivery Progress</text>
        <line x1="50" y1="306" x2="50" y2="518" stroke="#E2E8F0" stroke-width="3"/>
        <line x1="50" y1="306" x2="50" y2="366" stroke="#0D7377" stroke-width="3"/>
        <circle cx="50" cy="306" r="12" fill="#0D7377"/>
        <text x="74" y="310" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="700">1. Order Placed</text>
        <circle cx="50" cy="360" r="12" fill="#0A4D92"/>
        <text x="74" y="364" fill="#0A4D92" font-family="${FONT}" font-size="13" font-weight="700">2. Confirmed & Preparing</text>
        <circle cx="50" cy="414" r="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        <text x="74" y="418" fill="#94A3B8" font-family="${FONT}" font-size="13" font-weight="600">3. Packed & Dispatched</text>
        <circle cx="50" cy="468" r="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        <text x="74" y="472" fill="#94A3B8" font-family="${FONT}" font-size="13" font-weight="600">4. Out for Delivery</text>
        <circle cx="50" cy="522" r="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        <text x="74" y="526" fill="#94A3B8" font-family="${FONT}" font-size="13" font-weight="600">5. Delivered</text>
      </g>
      <g id="Support-Actions">
        <rect x="16" y="746" width="172" height="46" rx="12" fill="#FFFFFF" stroke="#0A4D92"/>
        <text x="102" y="774" fill="#0A4D92" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">Call Store</text>
        <rect x="202" y="746" width="172" height="46" rx="12" fill="#0D7377"/>
        <text x="288" y="774" fill="#FFFFFF" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">WhatsApp Help</text>
      </g>
      `
    ),
  },
  {
    id: 'screen-o1',
    code: 'O1',
    title: 'Owner Live Orders & Admin CRUD',
    group: 'Owner',
    width: 1440,
    height: 900,
    description: 'Desktop operations console with 240px left rail, 4 KPIs, map-first order verification, and product CRUD.',
    svg: svgWrap(
      'O1-Owner-Dashboard',
      1440,
      900,
      `
      <rect width="1440" height="56" fill="#0A4D92"/>
      <text x="32" y="35" fill="#FFFFFF" font-family="${HEAD}" font-size="18" font-weight="800">ROYL · Owner Operations Dashboard</text>
      <g id="Sidebar">
        <rect x="24" y="80" width="232" height="796" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <rect x="40" y="104" width="200" height="44" rx="10" fill="#0A4D92"/>
        <text x="58" y="131" fill="#FFFFFF" font-family="${FONT}" font-size="14" font-weight="700">Orders Queue</text>
        <text x="58" y="184" fill="#475569" font-family="${FONT}" font-size="14" font-weight="600">Inventory (CRUD)</text>
        <text x="58" y="232" fill="#475569" font-family="${FONT}" font-size="14" font-weight="600">Cash & Ledger</text>
        <text x="58" y="280" fill="#475569" font-family="${FONT}" font-size="14" font-weight="600">Activity Alerts</text>
      </g>
      <g id="KPI-Strip">
        <rect x="280" y="80" width="268" height="106" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="304" y="112" fill="#64748B" font-family="${FONT}" font-size="12">New Orders</text>
        <text x="304" y="152" fill="#0A4D92" font-family="${HEAD}" font-size="30" font-weight="700">1</text>
        <rect x="572" y="80" width="268" height="106" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="596" y="112" fill="#64748B" font-family="${FONT}" font-size="12">Packing Now</text>
        <text x="596" y="152" fill="#D97706" font-family="${HEAD}" font-size="30" font-weight="700">2</text>
        <rect x="864" y="80" width="268" height="106" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="888" y="112" fill="#64748B" font-family="${FONT}" font-size="12">Out for Delivery</text>
        <text x="888" y="152" fill="#0D7377" font-family="${HEAD}" font-size="30" font-weight="700">1</text>
        <rect x="1156" y="80" width="260" height="106" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="1180" y="112" fill="#64748B" font-family="${FONT}" font-size="12">Cash Collected Today</text>
        <text x="1180" y="152" fill="#16A34A" font-family="${HEAD}" font-size="28" font-weight="700">₹1,339</text>
      </g>
      <g id="Order-Card">
        <rect x="280" y="216" width="1136" height="390" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <rect x="280" y="216" width="1136" height="58" rx="16" fill="#F8FAFC"/>
        <text x="308" y="252" fill="#1A2332" font-family="${HEAD}" font-size="16" font-weight="700">#ROYL-1042 · Placed · 6m ago</text>
        <text x="1388" y="252" fill="#F57C00" font-family="${HEAD}" font-size="18" font-weight="700" text-anchor="end">COD · ₹1,499</text>
        <text x="308" y="310" fill="#64748B" font-family="${FONT}" font-size="12" font-weight="600">VERIFY ADDRESS & MAP FIRST</text>
        <text x="308" y="338" fill="#1A2332" font-family="${HEAD}" font-size="17" font-weight="700">Suresh Reddy · 98481 22456</text>
        <text x="308" y="362" fill="#334155" font-family="${FONT}" font-size="13">Plot 14, 3rd Cross Rd, Magunta Layout, Nellore</text>
        <rect x="308" y="384" width="510" height="196" rx="12" fill="#E6F2F2" stroke="#CBD5E1"/>
        <circle cx="563" cy="482" r="12" fill="#F57C00" stroke="#FFFFFF" stroke-width="3"/>
        <text x="854" y="310" fill="#64748B" font-family="${FONT}" font-size="12" font-weight="600">ORDERED RICE BAGS</text>
        <rect x="854" y="328" width="534" height="64" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>
        <text x="878" y="366" fill="#1A2332" font-family="${FONT}" font-size="14" font-weight="600">1 × Sona Masoori Raw Rice (25 kg Bag)</text>
        <text x="1364" y="366" fill="#1A2332" font-family="${HEAD}" font-size="15" font-weight="700" text-anchor="end">₹1,450</text>
        <rect x="854" y="530" width="340" height="50" rx="12" fill="#0A4D92"/>
        <text x="1024" y="560" fill="#FFFFFF" font-family="${FONT}" font-size="14" font-weight="700" text-anchor="middle">Confirm Order</text>
        <rect x="1210" y="530" width="178" height="50" rx="12" fill="#FEF2F2" stroke="#FECACA"/>
        <text x="1299" y="560" fill="#DC2626" font-family="${FONT}" font-size="14" font-weight="700" text-anchor="middle">Reject / Cancel</text>
      </g>
      <g id="Inventory-Preview">
        <rect x="280" y="630" width="1136" height="246" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="308" y="668" fill="#1A2332" font-family="${HEAD}" font-size="16" font-weight="700">Inventory CRUD — Add, Edit, Hide & Delete Products</text>
        <rect x="1238" y="646" width="150" height="36" rx="8" fill="#0A4D92"/>
        <text x="1313" y="669" fill="#FFFFFF" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">+ Add Product</text>
        <line x1="280" y1="694" x2="1416" y2="694" stroke="#E2E8F0"/>
        <text x="308" y="732" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="600">Sona Masoori Raw Rice · 25 kg · ₹1,450 · Stock: 18</text>
        <rect x="1234" y="714" width="68" height="28" rx="6" fill="#FFFFFF" stroke="#0A4D92"/>
        <text x="1268" y="732" fill="#0A4D92" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Edit</text>
        <rect x="1312" y="714" width="76" height="28" rx="6" fill="#FEF2F2" stroke="#FECACA"/>
        <text x="1350" y="732" fill="#DC2626" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Delete</text>
      </g>
      `
    ),
  },
  {
    id: 'screen-o2',
    code: 'O2',
    title: 'Cash Ledger & Audit Alerts',
    group: 'Owner',
    width: 1440,
    height: 900,
    description: 'Chronological COD cash verification alerts and reconciled UPI/COD payment summary table.',
    svg: svgWrap(
      'O2-Owner-Cash-Ledger',
      1440,
      900,
      `
      <rect width="1440" height="56" fill="#0A4D92"/>
      <text x="32" y="35" fill="#FFFFFF" font-family="${HEAD}" font-size="18" font-weight="800">ROYL · Cash & Payment Ledger</text>
      <g id="Verified-Cash-Card">
        <rect x="40" y="88" width="1360" height="92" rx="16" fill="#F0FDF4" stroke="#86EFAC"/>
        <text x="72" y="128" fill="#15803D" font-family="${HEAD}" font-size="17" font-weight="700">CASH RECEIVED: ₹1,339 collected by Deliverer from Anitha Rao for #ROYL-1039 — Verified</text>
        <text x="72" y="156" fill="#166534" font-family="${FONT}" font-size="13">Mutual ledger confirmation timestamped and synced across Owner & Customer views.</text>
      </g>
      <g id="Totals">
        <rect x="40" y="206" width="436" height="110" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="70" y="244" fill="#64748B" font-family="${FONT}" font-size="13">Test UPI Paid</text>
        <text x="70" y="286" fill="#0D7377" font-family="${HEAD}" font-size="30" font-weight="700">₹2,460</text>
        <rect x="502" y="206" width="436" height="110" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="532" y="244" fill="#64748B" font-family="${FONT}" font-size="13">COD Cash Collected</text>
        <text x="532" y="286" fill="#16A34A" font-family="${HEAD}" font-size="30" font-weight="700">₹1,339</text>
        <rect x="964" y="206" width="436" height="110" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="994" y="244" fill="#64748B" font-family="${FONT}" font-size="13">Pending Reconciliation</text>
        <text x="994" y="286" fill="#D97706" font-family="${HEAD}" font-size="30" font-weight="700">₹3,569</text>
      </g>
      <g id="Ledger-Table">
        <rect x="40" y="346" width="1360" height="510" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <rect x="40" y="346" width="1360" height="52" rx="16" fill="#F8FAFC"/>
        <text x="70" y="378" fill="#64748B" font-family="${FONT}" font-size="13" font-weight="700">Order       Customer               Status                Payment                     Amount</text>
        <line x1="40" y1="398" x2="1400" y2="398" stroke="#E2E8F0"/>
        <text x="70" y="446" fill="#1A2332" font-family="${FONT}" font-size="14" font-weight="600">#ROYL-1040   Kiran Babu             PACKED               Paid (Test UPI)            ₹2,460</text>
        <line x1="40" y1="472" x2="1400" y2="472" stroke="#F1F5F9"/>
        <text x="70" y="514" fill="#1A2332" font-family="${FONT}" font-size="14" font-weight="600">#ROYL-1039   Anitha Rao             DELIVERED            COD Cash Collected         ₹1,339</text>
      </g>
      `
    ),
  },
  {
    id: 'screen-d1',
    code: 'D1',
    title: 'Deliverer Active Tasks List',
    group: 'Deliverer',
    width: 390,
    height: 844,
    description: 'Mobile partner queue showing strictly PACKED & OUT_FOR_DELIVERY orders with COD vs Prepaid callouts.',
    svg: svgWrap(
      'D1-Deliverer-Tasks',
      390,
      844,
      `
      <rect width="390" height="68" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="20" y="34" fill="#1A2332" font-family="${HEAD}" font-size="16" font-weight="700">ROYL Delivery Partner</text>
      <text x="20" y="54" fill="#64748B" font-family="${FONT}" font-size="11">2 active packed jobs</text>
      <rect x="292" y="20" width="80" height="28" rx="8" fill="#F0FDF4" stroke="#86EFAC"/>
      <text x="332" y="38" fill="#15803D" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Online</text>
      <g id="Task-COD">
        <rect x="16" y="88" width="358" height="226" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="32" y="120" fill="#1A2332" font-family="${HEAD}" font-size="16" font-weight="700">#ROYL-1041</text>
        <rect x="284" y="102" width="72" height="24" rx="6" fill="#FFFBEB" stroke="#FDE68A"/>
        <text x="320" y="118" fill="#B45309" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Packed</text>
        <text x="32" y="148" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="600">Padma Lakshmi · 2 bags</text>
        <text x="32" y="170" fill="#64748B" font-family="${FONT}" font-size="12">Opp VRC Ground Gate 2, Dargamitta</text>
        <rect x="32" y="188" width="326" height="44" rx="10" fill="#FFF7ED" stroke="#FDBA74"/>
        <text x="195" y="215" fill="#C2410C" font-family="${FONT}" font-size="13" font-weight="800" text-anchor="middle">COLLECT CASH: ₹2,070</text>
        <rect x="32" y="246" width="326" height="46" rx="12" fill="#0A4D92"/>
        <text x="195" y="274" fill="#FFFFFF" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">Open Delivery & Map</text>
      </g>
      <g id="Task-Prepaid">
        <rect x="16" y="330" width="358" height="226" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="32" y="362" fill="#1A2332" font-family="${HEAD}" font-size="16" font-weight="700">#ROYL-1040</text>
        <text x="32" y="390" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="600">Kiran Babu · 3 bags</text>
        <text x="32" y="412" fill="#64748B" font-family="${FONT}" font-size="12">Behind Simhapuri Hospital, Vedayapalem</text>
        <rect x="32" y="430" width="326" height="44" rx="10" fill="#F0FDFA" stroke="#99F6E4"/>
        <text x="195" y="457" fill="#0D7377" font-family="${FONT}" font-size="13" font-weight="800" text-anchor="middle">PREPAID — ₹0 TO COLLECT</text>
        <rect x="32" y="488" width="326" height="46" rx="12" fill="#0A4D92"/>
        <text x="195" y="516" fill="#FFFFFF" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">Open Delivery & Map</text>
      </g>
      `
    ),
  },
  {
    id: 'screen-d2',
    code: 'D2',
    title: 'Delivery Map & Cash Sign-Off',
    group: 'Deliverer',
    width: 390,
    height: 844,
    description: 'Doorstep execution view with 240px map pin, Google Maps navigation button, COD confirmation box, and Deliver CTA.',
    svg: svgWrap(
      'D2-Delivery-Execution',
      390,
      844,
      `
      <rect width="390" height="56" fill="#FFFFFF" stroke="#E2E8F0"/>
      <text x="20" y="34" fill="#1A2332" font-family="${HEAD}" font-size="16" font-weight="700">← Order #ROYL-1041</text>
      <g id="Map-Area">
        <rect x="16" y="72" width="358" height="240" rx="16" fill="#E6F2F2" stroke="#CBD5E1"/>
        <circle cx="195" cy="176" r="14" fill="#F57C00" stroke="#FFFFFF" stroke-width="4"/>
        <rect x="128" y="250" width="230" height="44" rx="10" fill="#0A4D92"/>
        <text x="243" y="277" fill="#FFFFFF" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">Open in Google Maps</text>
      </g>
      <g id="Customer-Card">
        <rect x="16" y="328" width="358" height="122" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
        <text x="32" y="360" fill="#1A2332" font-family="${HEAD}" font-size="17" font-weight="700">Padma Lakshmi</text>
        <text x="32" y="384" fill="#334155" font-family="${FONT}" font-size="12">Flat 202, Lakshmi Residency, Dargamitta</text>
        <text x="32" y="406" fill="#64748B" font-family="${FONT}" font-size="12">Landmark: Opp VRC Ground Gate 2</text>
        <rect x="32" y="418" width="142" height="24" rx="6" fill="#EFF6FF"/>
        <text x="103" y="434" fill="#0A4D92" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Copy 94902 55812</text>
      </g>
      <g id="Cash-Received-Box">
        <rect x="16" y="468" width="358" height="148" rx="16" fill="#FFFBEB" stroke="#FCD34D"/>
        <text x="32" y="502" fill="#92400E" font-family="${HEAD}" font-size="15" font-weight="700">Collect ₹2,070 Cash from Customer</text>
        <text x="32" y="528" fill="#78350F" font-family="${FONT}" font-size="12">Tapping confirms cash receipt & alerts Owner.</text>
        <rect x="32" y="548" width="326" height="48" rx="12" fill="#F57C00"/>
        <text x="195" y="577" fill="#FFFFFF" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">Cash Received from Customer → OK</text>
      </g>
      <rect x="16" y="744" width="358" height="54" rx="12" fill="#16A34A"/>
      <text x="195" y="776" fill="#FFFFFF" font-family="${FONT}" font-size="14" font-weight="700" text-anchor="middle">Mark Order Delivered</text>
      `
    ),
  },
];
