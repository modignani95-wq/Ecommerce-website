export interface ColorTokenSpec {
  id: string;
  name: string;
  cssVar: string;
  hex: string;
  group: 'Brand' | 'Neutrals' | 'Semantic';
  role: string;
  contrastNote: string;
  onDark?: boolean;
}

export interface TypeTokenSpec {
  id: string;
  role: string;
  family: string;
  size: string;
  weight: string;
  lineHeight: string;
  tracking: string;
  sample: string;
  css: string;
}

export interface RadiusTokenSpec {
  name: string;
  value: string;
  usage: string;
}

export interface SpacingTokenSpec {
  name: string;
  px: number;
  rem: string;
  usage: string;
}

export interface ShadowTokenSpec {
  name: string;
  css: string;
  usage: string;
}

export const ROYL_COLOR_TOKENS: ColorTokenSpec[] = [
  {
    id: 'royl-blue',
    name: 'ROYL Blue',
    cssVar: '--color-royl-blue',
    hex: '#0A4D92',
    group: 'Brand',
    role: 'Primary navigation, active tabs, steppers, primary staff actions',
    contrastNote: '8.44:1 on White (AAA)',
    onDark: true,
  },
  {
    id: 'royl-blue-dark',
    name: 'ROYL Blue Hover',
    cssVar: '--color-royl-blue-dark',
    hex: '#07396D',
    group: 'Brand',
    role: 'Hover & active press fill for primary Blue CTAs',
    contrastNote: '11.40:1 on White (AAA)',
    onDark: true,
  },
  {
    id: 'royl-blue-soft',
    name: 'Blue Soft Tint',
    cssVar: '--color-royl-blue-soft',
    hex: '#EBF3FA',
    group: 'Brand',
    role: 'Selected pill background, active tab pill, unread alert surface',
    contrastNote: 'Pair with #0A4D92 ink',
  },
  {
    id: 'royl-teal',
    name: 'Deep Teal',
    cssVar: '--color-royl-teal',
    hex: '#0D7377',
    group: 'Brand',
    role: 'Freshness, free-delivery progress, Out for Delivery, WhatsApp support',
    contrastNote: '5.62:1 on White (AA)',
    onDark: true,
  },
  {
    id: 'royl-teal-soft',
    name: 'Teal Soft Tint',
    cssVar: '--color-royl-teal-soft',
    hex: '#E6F4F4',
    group: 'Brand',
    role: 'Prepaid banner & Out for Delivery badge surface',
    contrastNote: 'Pair with #0D7377 ink',
  },
  {
    id: 'royl-orange',
    name: 'Action Orange',
    cssVar: '--color-royl-orange',
    hex: '#C2410C',
    group: 'Brand',
    role: 'High-contrast + Add, Checkout CTA, Packing Done, COD alerts',
    contrastNote: '5.18:1 on White (AA)',
    onDark: true,
  },
  {
    id: 'royl-orange-dark',
    name: 'Orange Hover',
    cssVar: '--color-royl-orange-dark',
    hex: '#9A3412',
    group: 'Brand',
    role: 'Hover state for Action Orange CTA buttons',
    contrastNote: '7.12:1 on White (AAA)',
    onDark: true,
  },
  {
    id: 'royl-amber',
    name: 'Warm Amber',
    cssVar: '--color-royl-amber',
    hex: '#F9B233',
    group: 'Brand',
    role: 'Bestseller pill, free-delivery progress highlight, Pending UPI button',
    contrastNote: '8.60:1 with #1A2332 ink',
  },
  {
    id: 'royl-amber-soft',
    name: 'Amber Soft Tint',
    cssVar: '--color-royl-amber-soft',
    hex: '#FEF5E3',
    group: 'Brand',
    role: 'Packed status badge, offline notice, COD collection card',
    contrastNote: 'Pair with #92400E ink',
  },
  {
    id: 'royl-navy',
    name: 'Navy Ink',
    cssVar: '--color-royl-navy',
    hex: '#1A2332',
    group: 'Neutrals',
    role: 'Primary headings, product titles, price values, active body text',
    contrastNote: '15.78:1 on White (AAA)',
    onDark: true,
  },
  {
    id: 'royl-slate',
    name: 'Slate Secondary',
    cssVar: '--color-royl-slate',
    hex: '#475569',
    group: 'Neutrals',
    role: 'Subtitles, category labels, unselected chip text, form labels',
    contrastNote: '7.58:1 on White (AAA)',
    onDark: true,
  },
  {
    id: 'royl-muted',
    name: 'Muted Caption',
    cssVar: '--color-royl-muted',
    hex: '#64748B',
    group: 'Neutrals',
    role: 'Metadata timestamps, unit ₹/kg helper text, input placeholders',
    contrastNote: '4.76:1 on White (AA)',
    onDark: true,
  },
  {
    id: 'royl-border',
    name: 'Hairline Border',
    cssVar: '--color-royl-border',
    hex: '#E2E8F0',
    group: 'Neutrals',
    role: 'Card dividers, input borders, table rules, secondary pill outlines',
    contrastNote: 'Structural boundary',
  },
  {
    id: 'royl-canvas',
    name: 'App Canvas',
    cssVar: '--color-royl-canvas',
    hex: '#F8F9FA',
    group: 'Neutrals',
    role: 'Main page & input fill surface behind white elevated cards',
    contrastNote: 'Canvas backdrop',
  },
  {
    id: 'royl-surface',
    name: 'Pure Surface',
    cssVar: '--color-royl-surface',
    hex: '#FFFFFF',
    group: 'Neutrals',
    role: 'Cards, sticky header, bottom navigation bar, modals & drawers',
    contrastNote: 'Primary surface',
  },
  {
    id: 'royl-success',
    name: 'Success Green',
    cssVar: '--color-royl-success',
    hex: '#15803D',
    group: 'Semantic',
    role: 'Delivered status, verified COD cash, online status indicator',
    contrastNote: '5.02:1 on White (AA)',
    onDark: true,
  },
  {
    id: 'royl-danger',
    name: 'Danger Red',
    cssVar: '--color-royl-danger',
    hex: '#DC2626',
    group: 'Semantic',
    role: 'Out of stock, cancelled orders, destructive delete & error banners',
    contrastNote: '4.83:1 on White (AA)',
    onDark: true,
  },
];

export const ROYL_TYPOGRAPHY_TOKENS: TypeTokenSpec[] = [
  {
    id: 'display-hero',
    role: 'Display / KPI Metric',
    family: 'Montserrat / Poppins',
    size: '24px–30px',
    weight: '700–800',
    lineHeight: '1.15',
    tracking: '-0.02em',
    sample: 'Free Delivery Above ₹2,000',
    css: 'font-family: var(--font-display); font-size: 1.5rem; font-weight: 800; line-height: 1.15; letter-spacing: -0.02em;',
  },
  {
    id: 'heading-h1',
    role: 'Section Heading (H1/H2)',
    family: 'Montserrat / Poppins',
    size: '17px–20px',
    weight: '700',
    lineHeight: '1.25',
    tracking: '-0.015em',
    sample: 'Fresh Rice Bags · Balaji Nagar',
    css: 'font-family: var(--font-display); font-size: 1.0625rem; font-weight: 700; line-height: 1.25; letter-spacing: -0.015em;',
  },
  {
    id: 'card-title',
    role: 'Card / List Title',
    family: 'Inter',
    size: '13.5px–14px',
    weight: '700',
    lineHeight: '1.3',
    tracking: '0em',
    sample: 'Sona Masoori Raw Rice',
    css: 'font-family: var(--font-sans); font-size: 0.875rem; font-weight: 700; line-height: 1.3;',
  },
  {
    id: 'body-default',
    role: 'Body & Address Copy',
    family: 'Inter',
    size: '14px–16px',
    weight: '400–500',
    lineHeight: '1.5',
    tracking: '0em',
    sample: 'Aged 12 months for fluffy, non-sticky everyday meals.',
    css: 'font-family: var(--font-sans); font-size: 0.875rem; font-weight: 400; line-height: 1.5;',
  },
  {
    id: 'numeric-price',
    role: 'Price & KPI Tabular',
    family: 'Inter (tabular-nums)',
    size: '15px–20px',
    weight: '700',
    lineHeight: '1.2',
    tracking: '0em',
    sample: '₹1,450 · ₹58/kg · #ROYL-1042',
    css: 'font-family: var(--font-sans); font-variant-numeric: tabular-nums; font-weight: 700;',
  },
  {
    id: 'ui-caption',
    role: 'Badge / Meta Label',
    family: 'Inter',
    size: '11px–12px',
    weight: '600',
    lineHeight: '1.35',
    tracking: '0.01em',
    sample: '25 kg Bag · 18 left · Out for Delivery',
    css: 'font-family: var(--font-sans); font-size: 0.75rem; font-weight: 600; line-height: 1.35;',
  },
  {
    id: 'mono-code',
    role: 'Coordinates & Txn Ref',
    family: 'JetBrains Mono',
    size: '11px–12px',
    weight: '500',
    lineHeight: '1.4',
    tracking: '0em',
    sample: '14.4522, 79.9982 · DUMMY_TXN_482910',
    css: 'font-family: var(--font-mono); font-size: 0.75rem; font-weight: 500; font-variant-numeric: tabular-nums;',
  },
];

export const ROYL_RADII: RadiusTokenSpec[] = [
  {name: 'Inner Image Frame', value: '10px', usage: 'Product photo inside 20px outer card with 10px padding (20 - 10 = 10)'},
  {name: 'Control / Input', value: '12px', usage: 'Form fields, radio rows, order action buttons'},
  {name: 'Standard Card', value: '16px', usage: 'Checkout sections, owner order cards, KPI tiles, modals'},
  {name: 'Product Card', value: '20px', usage: 'Concentric storefront rice bag card container'},
  {name: 'Pill Control', value: '9999px', usage: 'Search bar, weight chips, status badges, + Add & Checkout CTAs'},
];

export const ROYL_SPACING: SpacingTokenSpec[] = [
  {name: 'space-1', px: 4, rem: '0.25rem', usage: 'Tight inline icon gaps & badge micro-padding'},
  {name: 'space-2', px: 8, rem: '0.5rem', usage: 'Control row gaps, pill separation'},
  {name: 'space-2.5', px: 10, rem: '0.625rem', usage: 'Concentric card inner padding'},
  {name: 'space-3', px: 12, rem: '0.75rem', usage: 'Product grid gap & compact card padding'},
  {name: 'space-4', px: 16, rem: '1rem', usage: 'Standard section padding & mobile screen gutter'},
  {name: 'space-5', px: 20, rem: '1.25rem', usage: 'Owner dashboard card padding & modal header'},
  {name: 'space-6', px: 24, rem: '1.5rem', usage: 'Drawer/sheet padding & desktop column gap'},
];

export const ROYL_SHADOWS: ShadowTokenSpec[] = [
  {
    name: 'Card Hairline Elevation (.royl-card)',
    css: '0 0 0 1px rgba(26, 35, 50, 0.06), 0 1px 2px rgba(26, 35, 50, 0.04), 0 4px 12px rgba(26, 35, 50, 0.03)',
    usage: 'Default surface cards without competing heavy borders',
  },
  {
    name: 'Hover Lift (.royl-card-hover)',
    css: '0 0 0 1px rgba(10, 77, 146, 0.14), 0 6px 16px rgba(26, 35, 50, 0.07), 0 12px 28px rgba(26, 35, 50, 0.05)',
    usage: 'Pointer-hover elevation gated inside @media (hover: hover)',
  },
  {
    name: 'Floating Cart Bar',
    css: '0 8px 22px rgba(10, 77, 146, 0.32)',
    usage: 'Sticky bottom View Cart bar above 64px tab bar',
  },
];

export function buildAllTokensCss(): string {
  const colorLines = ROYL_COLOR_TOKENS.map((t) => `  ${t.cssVar}: ${t.hex}; /* ${t.role} */`).join('\n');
  return `:root {\n${colorLines}\n\n  --font-display: "Montserrat", "Poppins", ui-sans-serif, system-ui, sans-serif;\n  --font-sans: "Inter", "Roboto", ui-sans-serif, system-ui, sans-serif;\n  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;\n\n  --radius-image: 10px;\n  --radius-control: 12px;\n  --radius-card: 16px;\n  --radius-product-card: 20px;\n  --radius-pill: 9999px;\n}`;
}

export function buildAllTokensFigmaJson() {
  const colorObj: Record<string, {$value: string; $type: 'color'; $description: string}> = {};
  for (const t of ROYL_COLOR_TOKENS) {
    colorObj[t.id] = {$value: t.hex, $type: 'color', $description: t.role};
  }
  return {
    brand: 'ROYL Supermarket',
    color: colorObj,
    typography: Object.fromEntries(
      ROYL_TYPOGRAPHY_TOKENS.map((t) => [
        t.id,
        {
          fontFamily: t.family,
          fontSize: t.size,
          fontWeight: t.weight,
          lineHeight: t.lineHeight,
          letterSpacing: t.tracking,
        },
      ])
    ),
    radius: Object.fromEntries(ROYL_RADII.map((r) => [r.name, r.value])),
    spacing: Object.fromEntries(ROYL_SPACING.map((s) => [s.name, `${s.px}px`])),
  };
}

const FONT = 'Inter, sans-serif';

export function buildButtonsStatesSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" id="ROYL-Component-Buttons-States" width="840" height="240" viewBox="0 0 840 240" fill="none">
  <rect width="840" height="240" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="24" y="34" fill="#1A2332" font-family="${FONT}" font-size="14" font-weight="700">Button &amp; Stepper States (Default / Hover / Pressed / Selected / Disabled)</text>

  <text x="24" y="68" fill="#64748B" font-family="${FONT}" font-size="11" font-weight="600">Primary CTA</text>
  <rect x="24" y="80" width="132" height="40" rx="20" fill="#C2410C"/>
  <text x="90" y="105" fill="#FFFFFF" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">+ Add</text>

  <rect x="172" y="80" width="132" height="40" rx="20" fill="#9A3412"/>
  <text x="238" y="105" fill="#FFFFFF" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">Hover</text>

  <rect x="320" y="82" width="126" height="36" rx="18" fill="#9A3412"/>
  <text x="383" y="104" fill="#FFFFFF" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">Pressed (0.96x)</text>

  <rect x="462" y="80" width="132" height="40" rx="20" fill="#E2E8F0"/>
  <text x="528" y="105" fill="#64748B" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">Sold (Disabled)</text>

  <text x="24" y="154" fill="#64748B" font-family="${FONT}" font-size="11" font-weight="600">Brand Blue &amp; Quantity Stepper</text>
  <rect x="24" y="166" width="160" height="42" rx="12" fill="#0A4D92"/>
  <text x="104" y="192" fill="#FFFFFF" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">Confirm Order</text>

  <rect x="200" y="166" width="160" height="42" rx="12" fill="#07396D"/>
  <text x="280" y="192" fill="#FFFFFF" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">Hover (#07396D)</text>

  <rect x="376" y="169" width="108" height="36" rx="18" fill="#0A4D92"/>
  <text x="396" y="192" fill="#FFFFFF" font-family="${FONT}" font-size="16" font-weight="700" text-anchor="middle">−</text>
  <text x="430" y="192" fill="#FFFFFF" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">2</text>
  <text x="464" y="192" fill="#FFFFFF" font-family="${FONT}" font-size="16" font-weight="700" text-anchor="middle">+</text>

  <rect x="500" y="166" width="144" height="42" rx="12" fill="#FEF2F2" stroke="#FECACA"/>
  <text x="572" y="192" fill="#DC2626" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">Reject / Cancel</text>

  <rect x="660" y="166" width="152" height="42" rx="12" fill="#15803D"/>
  <text x="736" y="192" fill="#FFFFFF" font-family="${FONT}" font-size="13" font-weight="700" text-anchor="middle">Mark Delivered</text>
</svg>`;
}

export function buildFilterTabsSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" id="ROYL-Component-Chips-Tabs" width="840" height="220" viewBox="0 0 840 220" fill="none">
  <rect width="840" height="220" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="24" y="34" fill="#1A2332" font-family="${FONT}" font-size="14" font-weight="700">Filter Chips, Order Tabs &amp; Bottom Nav States (Selected / Unselected / Badged)</text>

  <text x="24" y="64" fill="#64748B" font-family="${FONT}" font-size="11" font-weight="600">Weight Chips</text>
  <rect x="24" y="76" width="90" height="32" rx="16" fill="#0A4D92"/>
  <text x="69" y="96" fill="#FFFFFF" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">All Bags</text>
  <rect x="124" y="76" width="68" height="32" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="158" y="96" fill="#475569" font-family="${FONT}" font-size="12" font-weight="600" text-anchor="middle">25 kg</text>
  <rect x="202" y="76" width="68" height="32" rx="16" fill="#FFFFFF" stroke="#0A4D92"/>
  <text x="236" y="96" fill="#0A4D92" font-family="${FONT}" font-size="12" font-weight="600" text-anchor="middle">10 kg</text>
  <rect x="280" y="76" width="84" height="32" rx="16" fill="#F8F9FA" stroke="#E2E8F0"/>
  <text x="322" y="96" fill="#94A3B8" font-family="${FONT}" font-size="12" font-weight="600" text-anchor="middle">Disabled</text>

  <text x="24" y="138" fill="#64748B" font-family="${FONT}" font-size="11" font-weight="600">Bottom Navigation Tabs</text>
  <rect x="24" y="150" width="380" height="54" rx="14" fill="#FFFFFF" stroke="#E2E8F0"/>
  <rect x="34" y="156" width="84" height="42" rx="12" fill="#EBF3FA"/>
  <text x="76" y="182" fill="#0A4D92" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">Home (Active)</text>
  <text x="168" y="182" fill="#64748B" font-family="${FONT}" font-size="12" font-weight="500" text-anchor="middle">Offers</text>
  <text x="260" y="182" fill="#64748B" font-family="${FONT}" font-size="12" font-weight="500" text-anchor="middle">Cart</text>
  <circle cx="282" cy="166" r="8" fill="#C2410C"/>
  <text x="282" y="170" fill="#FFFFFF" font-family="${FONT}" font-size="9" font-weight="700" text-anchor="middle">2</text>
  <text x="352" y="182" fill="#64748B" font-family="${FONT}" font-size="12" font-weight="500" text-anchor="middle">Account</text>
</svg>`;
}

export function buildProductCardStatesSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" id="ROYL-Component-ProductCards-States" width="840" height="290" viewBox="0 0 840 290" fill="none">
  <rect width="840" height="290" rx="16" fill="#F8F9FA" stroke="#E2E8F0"/>
  <text x="24" y="32" fill="#1A2332" font-family="${FONT}" font-size="14" font-weight="700">Product Card States (Default / In Cart Selected / Low Stock / Out of Stock)</text>

  <!-- Card 1: Default -->
  <g transform="translate(24,48)">
    <rect width="184" height="222" rx="20" fill="#FFFFFF" stroke="#E2E8F0"/>
    <rect x="10" y="10" width="164" height="106" rx="10" fill="#EBF3FA"/>
    <rect x="16" y="16" width="72" height="22" rx="11" fill="#0A4D92"/>
    <text x="52" y="31" fill="#FFFFFF" font-family="${FONT}" font-size="10.5" font-weight="700" text-anchor="middle">Bestseller</text>
    <text x="12" y="138" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="700">Sona Masoori Raw</text>
    <text x="12" y="156" fill="#475569" font-family="${FONT}" font-size="11">Sona Masoori</text>
    <text x="12" y="172" fill="#64748B" font-family="${FONT}" font-size="11">25 kg Bag · 18 left</text>
    <text x="12" y="202" fill="#1A2332" font-family="${FONT}" font-size="15" font-weight="700">₹1,450</text>
    <rect x="106" y="182" width="68" height="30" rx="15" fill="#C2410C"/>
    <text x="140" y="201" fill="#FFFFFF" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">+ Add</text>
  </g>

  <!-- Card 2: Selected / In Cart -->
  <g transform="translate(226,48)">
    <rect width="184" height="222" rx="20" fill="#FFFFFF" stroke="#0A4D92" stroke-width="1.5"/>
    <rect x="10" y="10" width="164" height="106" rx="10" fill="#E6F4F4"/>
    <rect x="16" y="16" width="44" height="20" rx="10" fill="#FFFFFF"/>
    <text x="38" y="30" fill="#0A4D92" font-family="${FONT}" font-size="10" font-weight="700" text-anchor="middle">10 kg</text>
    <circle cx="158" cy="26" r="13" fill="#FFFFFF" stroke="#E2E8F0"/>
    <text x="158" y="30" fill="#C2410C" font-family="${FONT}" font-size="11" text-anchor="middle">♥</text>
    <text x="12" y="138" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="700">Sona Steam Rice</text>
    <text x="12" y="156" fill="#475569" font-family="${FONT}" font-size="11">Saved · In Cart</text>
    <text x="12" y="172" fill="#64748B" font-family="${FONT}" font-size="11">10 kg Bag · 24 left</text>
    <text x="12" y="202" fill="#1A2332" font-family="${FONT}" font-size="15" font-weight="700">₹620</text>
    <rect x="96" y="182" width="78" height="30" rx="15" fill="#0A4D92"/>
    <text x="135" y="201" fill="#FFFFFF" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">−  2  +</text>
  </g>

  <!-- Card 3: Low Stock -->
  <g transform="translate(428,48)">
    <rect width="184" height="222" rx="20" fill="#FFFFFF" stroke="#E2E8F0"/>
    <rect x="10" y="10" width="164" height="106" rx="10" fill="#FEF5E3"/>
    <text x="12" y="138" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="700">Kurnool Sona</text>
    <text x="12" y="156" fill="#475569" font-family="${FONT}" font-size="11">Sona Masoori</text>
    <text x="12" y="172" fill="#C2410C" font-family="${FONT}" font-size="11" font-weight="700">25 kg Bag · 3 left</text>
    <text x="12" y="202" fill="#1A2332" font-family="${FONT}" font-size="15" font-weight="700">₹1,380</text>
    <rect x="106" y="182" width="68" height="30" rx="15" fill="#C2410C"/>
    <text x="140" y="201" fill="#FFFFFF" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">+ Add</text>
  </g>

  <!-- Card 4: Disabled / Out of Stock -->
  <g transform="translate(630,48)" opacity="0.75">
    <rect width="184" height="222" rx="20" fill="#FFFFFF" stroke="#E2E8F0"/>
    <rect x="10" y="10" width="164" height="106" rx="10" fill="#F1F5F9"/>
    <text x="12" y="138" fill="#1A2332" font-family="${FONT}" font-size="13" font-weight="700">Daily Boiled Rice</text>
    <text x="12" y="156" fill="#475569" font-family="${FONT}" font-size="11">Boiled</text>
    <text x="12" y="172" fill="#DC2626" font-family="${FONT}" font-size="11" font-weight="700">25 kg · Out of stock</text>
    <text x="12" y="202" fill="#1A2332" font-family="${FONT}" font-size="15" font-weight="700">₹1,290</text>
    <rect x="106" y="182" width="68" height="30" rx="15" fill="#E2E8F0"/>
    <text x="140" y="201" fill="#64748B" font-family="${FONT}" font-size="12" font-weight="700" text-anchor="middle">Sold</text>
  </g>
</svg>`;
}

export function buildInputRadioStatesSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" id="ROYL-Component-Inputs-Radios" width="840" height="230" viewBox="0 0 840 230" fill="none">
  <rect width="840" height="230" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="24" y="34" fill="#1A2332" font-family="${FONT}" font-size="14" font-weight="700">Form Inputs &amp; Payment Radios (Default / Focused / Error / Selected / Unselected)</text>

  <text x="24" y="64" fill="#475569" font-family="${FONT}" font-size="11" font-weight="600">Default Input</text>
  <rect x="24" y="74" width="240" height="42" rx="12" fill="#F8F9FA" stroke="#E2E8F0"/>
  <text x="38" y="100" fill="#64748B" font-family="${FONT}" font-size="13">Search rice bags...</text>

  <text x="284" y="64" fill="#0A4D92" font-family="${FONT}" font-size="11" font-weight="600">Focused Input</text>
  <rect x="284" y="74" width="240" height="42" rx="12" fill="#FFFFFF" stroke="#0A4D92" stroke-width="2"/>
  <text x="298" y="100" fill="#1A2332" font-family="${FONT}" font-size="13">Suresh Reddy</text>

  <text x="544" y="64" fill="#DC2626" font-family="${FONT}" font-size="11" font-weight="600">Error State</text>
  <rect x="544" y="74" width="272" height="42" rx="12" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>
  <text x="558" y="100" fill="#DC2626" font-family="${FONT}" font-size="13">Enter valid 10-digit mobile</text>

  <text x="24" y="146" fill="#475569" font-family="${FONT}" font-size="11" font-weight="600">Payment Radio Card (Selected vs Unselected)</text>
  <rect x="24" y="156" width="380" height="54" rx="12" fill="#EBF3FA" stroke="#0A4D92" stroke-width="1.5"/>
  <circle cx="46" cy="183" r="8" fill="#0A4D92"/>
  <circle cx="46" cy="183" r="3" fill="#FFFFFF"/>
  <text x="66" y="180" fill="#1A2332" font-family="${FONT}" font-size="12" font-weight="700">Pay Online via UPI / QR (Selected)</text>
  <text x="66" y="197" fill="#64748B" font-family="${FONT}" font-size="11">Simulated PhonePe / GPay / Paytm check</text>

  <rect x="424" y="156" width="392" height="54" rx="12" fill="#F8F9FA" stroke="#E2E8F0"/>
  <circle cx="446" cy="183" r="8" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
  <text x="466" y="180" fill="#1A2332" font-family="${FONT}" font-size="12" font-weight="700">Cash on Delivery (Unselected)</text>
  <text x="466" y="197" fill="#64748B" font-family="${FONT}" font-size="11">Pay cash at doorstep upon delivery</text>
</svg>`;
}

export function buildStatusBadgesSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" id="ROYL-Component-Status-Badges" width="840" height="140" viewBox="0 0 840 140" fill="none">
  <rect width="840" height="140" rx="16" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="24" y="34" fill="#1A2332" font-family="${FONT}" font-size="14" font-weight="700">Order Status &amp; Payment Badges</text>

  <rect x="24" y="54" width="90" height="28" rx="14" fill="#EBF3FA"/><text x="69" y="72" fill="#0A4D92" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Placed</text>
  <rect x="126" y="54" width="104" height="28" rx="14" fill="#EEF2FF"/><text x="178" y="72" fill="#3730A3" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Confirmed</text>
  <rect x="242" y="54" width="90" height="28" rx="14" fill="#FEF5E3"/><text x="287" y="72" fill="#92400E" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Packed</text>
  <rect x="344" y="54" width="136" height="28" rx="14" fill="#E6F4F4"/><text x="412" y="72" fill="#0D7377" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Out for Delivery</text>
  <rect x="492" y="54" width="102" height="28" rx="14" fill="#DCFCE7"/><text x="543" y="72" fill="#15803D" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Delivered</text>
  <rect x="606" y="54" width="102" height="28" rx="14" fill="#FEE2E2"/><text x="657" y="72" fill="#DC2626" font-family="${FONT}" font-size="11" font-weight="700" text-anchor="middle">Cancelled</text>

  <text x="24" y="114" fill="#0D7377" font-family="${FONT}" font-size="12" font-weight="700">✓ Paid (Test UPI)</text>
  <text x="164" y="114" fill="#92400E" font-family="${FONT}" font-size="12" font-weight="700">◷ UPI Pending Check</text>
  <text x="334" y="114" fill="#15803D" font-family="${FONT}" font-size="12" font-weight="700">✓ COD Cash Collected</text>
  <text x="514" y="114" fill="#C2410C" font-family="${FONT}" font-size="12" font-weight="700">Cash on Delivery</text>
</svg>`;
}
