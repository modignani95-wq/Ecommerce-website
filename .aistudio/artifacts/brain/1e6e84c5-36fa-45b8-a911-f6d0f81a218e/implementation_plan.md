# ROYL Supermarket PWA — Interactive 3-Actor MVP & Figma Blueprint

Build the complete, responsive **ROYL Supermarket** (`రాయల్ సూపర్ మార్కెట్` — *"The fresher experience"*) Progressive Web App tailored for end-to-end testing across **Customer**, **Owner / Store Admin**, and **Deliverer** screens in real time using local browser persistence with live cross-tab synchronization, interactive embedded maps with one-tap Google Maps navigation, full product CRUD (including delete) in the admin panel, a dummy UPI/COD payment harness, and a copy-ready **Figma Screen & Token Export Hub** designed for pasting directly into Figma and pairing with Figma MCP.

## User Review & Critical Decisions

> [!IMPORTANT]
> **Google Maps Setup Gate**: After you approve this plan, the very first build step will open the Google Maps Platform setup prompt so you can enable an API key for the interactive embedded maps on Checkout, Owner Order Verification, and Deliverer screens. Once enabled, live interactive pins and route markers will work alongside the one-tap Google Maps navigation links.

- **Confirmed — Direct Desktop / Browser PWA Testing (No Physical Phone Required)**: Everything is designed to test directly inside your desktop browser (or installed desktop PWA) with full-width layouts, an optional **Desktop / Mobile (390px) Preview** toggle on Customer & Deliverer views so you can inspect phone ergonomics without a device, quick Nellore landmark pin presets alongside browser GPS, and copyable phone numbers / browser-friendly links.
- **Confirmed — Local Browser Database (Phase 1 Testing)**: Orders, products, cart state, notifications, and cash settlement logs persist in browser `localStorage` and sync instantaneously across open tabs/windows via `BroadcastChannel`. The data layer is isolated behind a clean service interface so upgrading to Cloud Firestore or Supabase in Phase 2 requires minimal changes.
- **Confirmed — Interactive Embedded Maps + Google Maps Launch**: Checkout, Owner verification, and Deliverer execution screens embed interactive maps centered on Nellore delivery coordinates (`@vis.gl/react-google-maps` with advanced markers), paired with a direct turn-by-turn **Open in Google Maps** button (`destination=lat,lng`).
- **Confirmed — Copy-to-Figma Screens & Tokens Hub**: A dedicated **Figma Blueprint** tab renders clean, proportionate vector artboards for all 10 screens (`G1`, `G2`, `C1`–`C4`, `O1`–`O2`, `D1`–`D2`) with one-click **Copy SVG** (pastes directly as editable layers into Figma), **Download SVG**, and **Copy Design Tokens JSON** for Figma Variables & MCP iteration.
- **Confirmed — Rice Bags MVP Catalog with Full Admin CRUD**: Ships with the 6 specified packaged rice SKUs (5 kg, 10 kg, 25 kg). Store admins can **add new products**, **edit details/pricing/stock**, **toggle visibility/out-of-stock**, and **permanently delete products** (with a confirmation guard).
- **Recommended Default — Built-In Sound & Multi-Actor Test Bar**: A single persistent compact bar lets you switch immediately between **Customer**, **Owner**, **Deliverer**, and **Figma Kit** without logging out, plus an optional Web Audio chime when new orders arrive or COD cash is collected.

---

## 1. Overview & Core Concept

- **What It Does**: A unified hyperlocal grocery MVP simulating the full order-to-doorstep loop—from a customer browsing rice bags and pinning a GPS location, to the store owner inspecting the map before confirming and packing, to the deliverer navigating, collecting cash on delivery, and closing the order—all updating instantly across roles.
- **Target Audience / Persona**:
  - **Customer**: Local grocery buyer placing quick bulk rice orders on mobile or desktop web without installing a native store app.
  - **Owner / Store Admin**: Store operator verifying delivery boundaries on a map, managing order fulfillment, auditing cash collections, and maintaining inventory.
  - **Deliverer**: Fleet partner on mobile web handling only ready-to-pickup (`PACKED`) orders, navigating to doorsteps, and reconciling COD cash.
  - **Designer / Developer (You)**: Testing every cross-actor transition locally and exporting editable screen artboards and design tokens directly into Figma for MCP-connected edits.
- **Key Value**: Stress-tests the complete operational loop (orders, stock deduction, GPS pinning, map verification, notifications, COD ledger, product deletion) with zero backend friction before investing in cloud infrastructure and live payment KYC.

---

## 2. User Experience & Visual Design

### Visual Identity & Theme

- **Aesthetic Direction**: Crisp, trustworthy regional retail—airy light surfaces inspired by the ROYL Web Brand Kit (`#F8F9FA` canvas, `#FFFFFF` cards), grounded by authoritative Royal Blue structural accents and high-visibility orange conversion triggers.
- **Color Palette (60 / 30 / 10 Discipline)**:
  - Dominant Canvas & Surfaces (60%): Light Gray `#F8F9FA`, Pure White `#FFFFFF`, hairline borders `#E2E8F0`
  - Structural & Brand (30%): Deep Navy `#1A2332` body/headings, Muted Slate `#64748B` metadata, Royal Blue `#0A4D92` primary navigation and action anchors
  - Semantic & Action Accents (10%): Vibrant Orange `#F57C00` primary checkout/CTA accents, Deep Teal `#0D7377` freshness/verified prepaid cues, Warm Amber `#F9B233` COD verification prompts, Success `#16A34A` confirmed cash/delivered states, Danger `#DC2626` delete/reject actions
  - Semantic states always pair color with clear text labels and icons (never color alone).
- **Typography & Hierarchy**:
  - Display & Price Points: `Poppins` / `Montserrat` (Bold & SemiBold, balanced headlines with zero orphan words)
  - Body & Dense Operations UI: `Plus Jakarta Sans` (clear tabular numerals `tabular-nums` across all `₹` currency values, weights, timestamps, and ledger columns)
  - Telugu Localization Support: `Mandali` / `Ramabhadra` loaded for authentic rendering of `రాయల్ సూపర్ మార్కెట్`
  - Zero-pill restraint: static metadata (grain type, weight, SKU notes, timestamps) renders as quiet unboxed text with `·` separators; rounded controls are reserved strictly for interactive filter buttons and key status indicators.
- **Component Styling & Imagery**:
  - Single-elevation flat cards with crisp hairline borders (no nested card-inside-card boxes, no thick left accent bars, no decorative pulsing dots).
  - High-resolution studio photography generated specifically for each of the 6 rice bag SKUs (neutral light backdrop, uniform `4:3` framing, styled SVG fallback if any image fails to load).
  - Clean inline vector **ROYL Winged Cart** lockup and **R-Monogram** emblem matching the attached brand kit.

### Key User Flows Across the 4 Views

```text
┌───────────────┐      1. Place Order (GPS + UPI Test / COD)      ┌───────────────┐
│   CUSTOMER    │ ──────────────────────────────────────────────► │     OWNER     │
│  Storefront   │                                                 │   Operations  │
│               │ ◄────────────────────────────────────────────── │   Dashboard   │
└───────▲───────┘      2. Confirm Order / Packing Done Alerts     └───────┬───────┘
        │                                                                 │
        │ 5. Out for Delivery /                                           │ 3. PACKED
        │    Delivered Alerts                                             │    Queue Only
        │                                                                 ▼
┌───────┴─────────────────────────────────────────────────────────────────────────┐
│                             DELIVERER (Partner View)                            │
│  Map Preview + Open Google Maps → Start Delivery → Cash Received OK → Delivered │
└─────────────────────────────────────────────────────────────────────────────────┘
                                          │
                                          ▼
                        Real-Time Owner Cash Ledger & Alerts
```

1. **Customer Storefront (`C1`–`C4`)**:
   - Full desktop-friendly responsive catalog (with an optional **Desktop / Mobile 390px Preview** toggle right in the view toolbar for testing phone layouts without a physical device). Filter by `All`, `5 kg`, `10 kg`, `25 kg`, `Sona Masoori`, or `Basmati` plus live search.
   - Add bags with instant inline quantity steppers; slide-over/dedicated cart shows the `Free delivery above ₹2,000` progress bar and itemized subtotals.
   - Checkout captures Recipient Name, Phone, Flat/Street, Landmark, **"Use Current GPS Location"** button plus one-click **Nellore Landmark Test Presets** (e.g., *Magunta Layout*, *Dargamitta*, *Vedayapalem*) and click-to-pin on the interactive embedded map so desktop testing without mobile GPS works effortlessly. Payment choice offers `Pay Online — Test Mode` or `Cash on Delivery`.
   - Selecting `Pay Online (Test Mode)` opens the **Dummy UPI / QR Modal** with a styled mock QR code and three triggers: **Simulate Payment Success** (`PAID` + synthetic TXN ID), **Simulate Payment Pending** (`PENDING` for audit verification), or **Simulate Payment Failed** (retry or switch to COD without losing form data).
   - Confirmation & Live Tracking (`C4`) renders an order ID (e.g., `#ROYL-1042`), vertical stepper (`PLACED → CONFIRMED → PACKED → OUT_FOR_DELIVERY → DELIVERED`), payment summary, live notifications feed, copyable Store Phone / Call link, WhatsApp Web Support link, and Back to Shop.
2. **Owner / Store Admin Dashboard (`O1`–`O2` + Inventory CRUD)**:
   - Full-width desktop layout with clean 240px left rail on large screens (collapsible on narrow screens), 4-column KPI strip (`New Orders`, `Packing Now`, `Out for Delivery`, `Cash Collected Today`), and segmented tabs: **Orders Queue**, **Inventory (CRUD)**, **Cash & Payment Ledger**, and **Activity Alerts**.
   - **Orders Queue**: Sub-tabs for `New`, `Confirmed`, `Packed`, `Active Delivery`, `Completed`, `Cancelled`. Each order card displays the **Customer Name, copyable Phone, Full Street Address, Landmark, and interactive Map Preview FIRST** so the owner verifies location before confirming. Action buttons advance the state cleanly (`Confirm Order` / `Reject`, `Mark Packing Done`, then auto-dispatches to Deliverer). Rejecting/cancelling restores reserved stock back to inventory.
   - **Inventory Management (Full CRUD)**: Searchable data table showing product thumbnail, name, category, weight label, `₹` price, stock quantity, and active status. Supports **Add Product** modal, **Edit Product** modal (including image preset/custom URL), quick **In-Stock / Hidden** toggle, and **Delete Product** with explicit confirmation dialog (plus an optional **Reset Demo Catalog** action).
   - **Cash & Payment Ledger**: Summary totals (`UPI Paid (Test)`, `COD Cash Collected`, `Pending Reconciliation`) and chronological audit table with timestamps, deliverer handoff sign-off records, and real-time audio chime toggle.
3. **Deliverer Partner View (`D1`–`D2`)**:
   - Online/Offline availability toggle, active task counter, and optional **Desktop / Mobile (390px) Preview** toggle so you can test the partner experience directly on your computer. Strictly displays **only `PACKED` and `OUT_FOR_DELIVERY`** orders so unbagged orders never clutter transit.
   - Task cards highlight item count, neighborhood/landmark, and high-contrast payment callout (`COLLECT CASH: ₹1,450` vs `PREPAID — ₹0 TO COLLECT`).
   - Opening a delivery reveals the interactive embedded map with store and drop-off pins, one-tap **Open in Google Maps** external navigation link (opens directions in a browser tab on desktop), copyable customer phone / call button, and sequential buttons: **Start Delivery** → (if COD) **Cash Received → OK** (immediately notifies Owner & logs timestamped cash ledger entry) → **Mark Order Delivered** (notifies both Customer & Owner).
4. **Figma Export & Next-Steps Hub**:
   - Displays proportionate vector artboards for all 10 blueprint screens (`G1`, `G2`, `C1`–`C4`, `O1`–`O2`, `D1`–`D2`).
   - Each artboard supports **Copy SVG to Clipboard** (ready to paste straight into Figma as editable vector frames/shapes/text) and **Download `.svg`**.
   - Includes **Copy Design Tokens (JSON)** compatible with Figma Variables (colors, typography, spacing, radii), **Download All Tokens**, and concise step-by-step instructions for connecting Figma changes back through **Figma MCP** plus the **Phase 2 Roadmap** (Cloud database migration, Razorpay/PhonePe live webhooks, SMS/WhatsApp alerts, Telugu toggle, expanded grocery categories).
5. **PWA Experience (`G2` + Installable Shell)**:
   - Complete Web App Manifest (`ROYL Supermarket`, short name `ROYL`, `#0A4D92` theme, `standalone`), service worker precaching via `vite-plugin-pwa`, compliant 192px/512px/maskable icons, offline indicator banner, and an in-app **Install ROYL App** prompt (with iOS Safari guidance) inside the header/drawer and optional install preview screen.

---

## 3. Key Product Decisions & Trade-Offs

- **Local Storage + BroadcastChannel Repository Layer**:
  - *Chosen Approach*: Single strongly-typed persistence service backed by `localStorage` and cross-tab `BroadcastChannel` events.
  - *Why*: Matches your explicit request for local browser testing first while still letting you open Customer in Tab 1, Owner in Tab 2, and Deliverer in Tab 3 and watch live updates, stock deduction, alerts, and map pins sync instantly. Swapping to Firebase Firestore or Supabase later only replaces the adapter layer.
  - *Alternatives Considered*: Immediate cloud database setup was deferred per your answer; pure React in-memory state was rejected because refreshes and multi-tab actor testing would lose data.
- **Interactive Embedded Maps (`@vis.gl/react-google-maps`) + Direct Links**:
  - *Chosen Approach*: Modern `@vis.gl/react-google-maps` using `AdvancedMarkerElement` with `mapId` (no deprecated `Marker` or `DirectionsService`) plus native `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}` links.
  - *Why*: Satisfies both interactive on-screen verification (drag/click pin on checkout, inspect pin on owner dashboard) and reliable turn-by-turn mobile handoff for deliverers.
  - *Fallback Guard*: If a Maps key is skipped or temporarily unavailable, the map card gracefully degrades to a clean coordinate preview widget with pin metadata and a working external Google Maps link so no screen ever breaks.
- **Vector SVG Export for Figma + Tokens JSON**:
  - *Chosen Approach*: Programmatic SVG artboard generator producing clean, named `<g>` layer groups matching the Figma frame dimensions (`390×844` mobile, `1440×900` desktop) and color/type variables.
  - *Why*: Pasting raw SVG from clipboard directly into Figma creates crisp, editable vector frames immediately without requiring third-party Figma plugins, making your Figma → MCP refinement loop fast and reliable.
- **Hard Delete + Soft Hide for Products**:
  - *Chosen Approach*: Admin panel offers both a quick **Active/Hidden** toggle (keeps historical orders intact while hiding from storefront) and **Delete Product** (removes from catalog after a clear confirmation prompt; historical order items retain price/name snapshots so old receipts never break).

---

## 4. Technical Architecture & Data Strategy

### Architecture Diagram

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                    Shared Role Switcher & App Shell                     │
│   Customer | Owner Admin | Deliverer | Figma Export  +  Alerts Bell     │
└───────────┬──────────────────┬──────────────────┬───────────────────────┘
            │                  │                  │
            ▼                  ▼                  ▼
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐ ┌──────────┐
│ Storefront Views │ │  Admin Dashboard │ │ Deliverer Views  │ │Figma Hub │
│ Catalog · Cart   │ │ KPIs · Orders    │ │ Ready Queue      │ │10 SVG    │
│ Checkout · Track │ │ Product CRUD     │ │ Map & Cash Flow  │ │Artboards │
│ Dummy UPI Modal  │ │ Cash Ledger      │ │ Google Maps Link │ │JSON Vars │
└─────────┬────────┘ └─────────┬────────┘ └─────────┬────────┘ └──────────┘
          └────────────────────┼────────────────────┘
                               ▼
          ┌──────────────────────────────────────────┐
          │   Unified Store & Sync Engine (Hooks)    │
          │  State Machine · Stock Locks · Toasts    │
          │  Web Audio Chime · Geolocation Helper    │
          └────────────────────┬─────────────────────┘
                               ▼
          ┌──────────────────────────────────────────┐
          │   Local Repository (localStorage +       │
          │   BroadcastChannel Cross-Tab Real-Time)  │
          └──────────────────────────────────────────┘
                     │                 │
                     ▼                 ▼
          ┌──────────────────┐ ┌──────────────────┐
          │ Google Maps API  │ │ PWA Service Wrkr │
          │ Interactive Pins │ │ Offline Shell &  │
          │ Advance Markers  │ │ Install Prompt   │
          └──────────────────┘ └──────────────────┘
```

### Core Data Entities & State Transitions

- **Product**: `id`, `name`, `telugu_name` (optional), `category` (`Sona Masoori`, `Basmati`, `Boiled`, `Health`), `weight_label` (`5 kg Bag`, `10 kg Bag`, `25 kg Bag`), `weight_kg`, `price`, `stock_qty`, `image_url`, `is_active`, `description`, `created_at`
- **Order**: `id` (`ROYL-1042` format), `customer_name`, `customer_phone`, `alternate_phone`, `delivery_address`, `landmark`, `lat`, `lng`, `status` (`PLACED` | `CONFIRMED` | `PACKED` | `OUT_FOR_DELIVERY` | `DELIVERED` | `CANCELLED`), `payment_method` (`DUMMY_UPI` | `COD`), `payment_status` (`PENDING` | `PAID` | `CASH_COLLECTED`), `transaction_ref`, `subtotal`, `delivery_fee`, `total_amount`, `items` (snapshot with `product_id`, `name`, `weight_label`, `qty`, `unit_price`, `image_url`), `timeline` (array of status timestamps), `cash_collected_at`, `deliverer_name`, `cancel_reason`, `created_at`
- **Notification**: `id`, `target_role` (`CUSTOMER` | `OWNER` | `DELIVERER` | `ALL`), `order_id`, `title`, `body`, `type` (`INFO` | `SUCCESS` | `WARNING` | `DANGER`), `read`, `created_at`
- **Cart Item**: `product_id`, `qty` (validated against live `stock_qty` so deleted or out-of-stock items automatically prune with a friendly notice)

### Order Lifecycle & Atomic Side Effects

- `PLACED` → Decrements reserved `stock_qty`, creates `OWNER` notification + optional audio chime, adds receipt snapshot, clears cart.
- `CONFIRMED` → Updates timeline, notifies `CUSTOMER` ("Order confirmed & preparing").
- `CANCELLED` (from `PLACED` or `CONFIRMED`) → Restores `stock_qty` back to active inventory, logs reason, notifies `CUSTOMER` and `OWNER`.
- `PACKED` → Updates timeline, makes order immediately visible in `DELIVERER` queue, notifies `DELIVERER`.
- `OUT_FOR_DELIVERY` → Claims job under active deliverer, notifies `CUSTOMER`.
- `CASH_COLLECTED` (COD only) → Timestamps `cash_collected_at`, sets `payment_status = CASH_COLLECTED`, fires high-visibility green alert to `OWNER`, unlocks **Mark Order Delivered**.
- `DELIVERED` → Finalizes order timeline, notifies both `CUSTOMER` and `OWNER`, updates ledger totals.

### Seeded Rice Bags Catalog (Phase 1 MVP)

1. **Sona Masoori Raw Rice** — `25 kg Bag` · `₹1,450` · Stock: `18`
2. **Sona Masoori Steam Rice** — `10 kg Bag` · `₹620` · Stock: `24`
3. **Kurnool Sona Masoori** — `25 kg Bag` · `₹1,380` · Stock: `12`
4. **Premium Basmati Rice** — `5 kg Bag` · `₹540` · Stock: `30`
5. **Daily Boiled Rice** — `25 kg Bag` · `₹1,290` · Stock: `15`
6. **Brown Health Rice** — `5 kg Bag` · `₹480` · Stock: `20`

*(Free delivery unlocked at `₹2,000`; flat `₹49` delivery fee below threshold.)*

### Interactive Verification Checklist

- Multi-tab live sync (desktop browser): Place an order as Customer in Tab 1 → confirm instant appearance, sound chime, and notification count update in Owner Tab 2 → pack → watch it appear in Deliverer Tab 3 → collect COD → mark delivered → verify ledger totals and Customer live tracker.
- Desktop / Mobile preview toggle: Toggle **Mobile 390px** frame inside Customer and Deliverer views to check phone ergonomics directly on your desktop monitor without needing a physical phone.
- Admin product CRUD: Add a new rice SKU → verify it appears immediately in Customer catalog; edit price/stock → verify cart subtotal reflects updates; toggle Inactive → verify hidden from storefront; permanently delete → verify confirmation modal, removal from catalog, and safe snapshot preservation on prior orders.
- Location & maps: Click **"Use Current GPS Location"** or pick a Nellore landmark test preset, click on the embedded map to adjust the pin, inspect pin on Owner & Deliverer maps, verify Google Maps turn-by-turn URL encodes exact `lat,lng`.
- Payment test harness: Test all three Dummy UPI outcomes (`Success`, `Pending`, `Failed` with switch-to-COD recovery) plus full COD cash reconciliation.
- Figma export: Copy individual SVG artboards and tokens JSON, verify clean clipboard copy toast and valid downloadable `.svg` / `.json` output.
