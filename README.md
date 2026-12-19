# AIVC Global (Food & Exports) Website

A fast, mobile-first static landing page for **AIVC Global (Food & Exports)**, the agro-trade division of AIVC Global LLC. We source, clean and export export-grade agro-commodities and solid biomass fuels from Nigeria to global factories and distributors. The page's one job is to turn international buyers into Request-for-Quote (RFQ) conversations.

> **STRICT RULE: NO EM DASHES.** The em dash character (Unicode U+2014) is banned from all website copy, code, metadata, alt text, and documentation. Replace it with a comma, colon, semicolon, period, or rewrite the sentence. Do not paste em dashes in from the PDF or other sources.

Built from:

- `Website Copy Strategy - AIVC Global (Food & Exports).pdf` - source of truth for **copy and facts**.
- `image reference/` - source of truth for **layout and visual pattern** (the FARM template screenshots).
- `code refrence.txt` - React + Tailwind reference snippets for those screenshots.
- `plotpilot/` - legacy reference project. Only its **tooling** (Vite, React 19, TypeScript, Tailwind v4, Lenis, Lucide, oxlint) and project conventions carry over. None of its copy, content, palette or visuals do.

## Principles

1. **Simplicity first.** One landing page, static, no router, no CMS, no backend. The order process carousel is the only interactive step control.
2. **Mobile is the priority.** Every section is designed at 375px first, then scaled up to 768px and 1280px.
3. **No invented design.** Follow the reference screenshots and the code reference: white and cream surfaces, serif headings, sans body, lime pill buttons, emerald accents, dark forest-green bands, overlapping photo collages. New visual ideas wait until there is a reference or a decision.
4. **No invented facts.** Copy, product specs, contact details and claims come from the PDF only. No template stats, team members, reviews, social links, emails or certifications that are not in the copy.

## Landing page plan

| # | Section (anchor) | Copy source | Content | Layout reference | Assets | Status |
|---|------------------|-------------|---------|------------------|--------|--------|
| 1 | Navbar + mobile menu | - | Light logo over the hero, links Home · About · Products · Why AIVC · Process · Contact, lime **Request a Quote** pill, round emerald menu button on mobile with dropdown menu | `aivc hero section.png`, `aivc mobile hero.png`, `aivc contact - footer.png` | `aivc-logo-light.webp`, `aivc-logo-dark.webp` | Done |
| 2 | Hero (`#home`) | PDF Section 1 | "Direct From Nigerian Farms to Global Factories & Distributors." + supporting paragraph + primary **Request a Product Quote** and secondary **Download Product Specs** (temporarily links to `#products`). Centered serif headline, short white rule above, full-bleed photo with dark overlay | `aivc hero section.png` (desktop), `aivc mobile hero.png` | `/images/hero-palm-oil-800.avif`, `/images/hero-palm-oil-1200.avif`, `/images/hero-palm-oil-1600.avif` (JPG fallback) | Done |
| 3 | Our Story & Heritage (`#about`) | PDF Section 2 | "Built on Advisory Precision. Driven by Agricultural Excellence." + supporting paragraphs (2020 consulting start, 2022/2023 agro-export expansion, Enugu HQ and Port Harcourt access) + **Talk to Our Trade Desk** pill. Eyebrow + overlapping two-photo collage (collage left desktop, text first mobile) | `aivc history.png` (desktop, text right); `aivc mobile about.png` (mobile stacked pattern) | `/images/harvesting-sorghum.webp`, `/images/facility-tour.webp` | Done |
| 4 | Flagship Export Products (`#products`) | PDF Section 3 | Cream section band (`bg-cream`) for subtle demarcation. Eyebrow "Our Products", serif heading, short intro, lime **Request a Product Quote** pill, then 6 white cards: **Palm Kernel Shell (PKS)**, **Non-GMO Soybeans**, **Raw Cashew Nuts (RCN)**, **Dried Hibiscus Flower**, **Dry Split Ginger**, **Sesame Seeds & Palm Oil**. Each card: solid green circular icon with white glyph (same 44px size as before), product name, *Commercial Value & Application*, *Export & Quality Standards*, "Request a Quote" link. 1 column mobile → 2 columns tablet → 3 columns desktop | `aivc our product mobile.png`, `aivc pour product 2 mobile.png` (card pattern) | Lucide icons only (`Flame`, `Sprout`, `Nut`, `Flower2`, `Leaf`, `Droplets`) | Done |
| 5 | The AIVC Advantage (`#why`) | PDF Section 4 | Eyebrow "Why Choose Us", centered serif heading "The AIVC Quality & Logistics Advantage", 4 pillars with circular emerald icons: **Ethical Farm-Gate Sourcing**, **Strict Pre-Shipment Quality Control**, **Flexible Trade & Packaging Terms**, **Reliable Port-to-Door Execution**. Bottom "View Our Products" text link (→ `#products`) | `aivc uality assurance.png` (desktop 4-column pillars), `aivc quality assurance mobile.png` (mobile stacked) | Lucide icons (`Handshake`, `ShieldCheck`, `PackageCheck`, `Ship`) | Done |
| 6 | How We Fulfill Your Order (`#process`) | PDF Section 5 | 4 steps with `01 / 04` counter and prev/next arrows (cycles, starts at 01): **Share Your Specs**, **Sample & Quote Approval**, **Processing & Inspection**, **Timely Dispatch** (short description from PDF). Full-viewport desktop section (`lg:min-h-screen`): serif heading in the white zone above a dark brand-green (`bg-brand-dark`) band; square-cornered 80vh photo is flush to the top-left edge (no rounding) with a 64–80px gap before the step content, which is vertically centered in the band; mobile stacks heading, photo, controls inside the brand-green band. White **Contact Us** pill (→ `#contact`) | `aivc how we work 2.png` (desktop), same component stacked on mobile | `/images/food-processing-facility.webp`, `/images/lab-sample-testing.webp`, `/images/produce-sorting.webp`, `/images/loading-export-container.webp` | Done |
| 7 | Final CTA + Footer (`#contact`) | PDF Section 6 | Full-width field photo banner: serif "Ready to Secure Your Next Agro-Commodity Shipment?" (supporting paragraph omitted per review) + lime **Request Your Custom Quote Today** button and outline **Call +234 901 372 6065** button (both `tel:` links until a form/email is confirmed). Footer: contact strip (Location: 26 Ozobu Street, Idaw River, Enugu, Nigeria; Phone: +234 901 372 6065; **Call Trade Desk** pill), dark logo, copyright, Pages and Products columns (accordions on mobile), landscape photo strip at the bottom | `aivc cta.png`, `aivc contact - footer.png` (desktop), `aivc footer mobile.png` (mobile) | `/images/cta.webp`, `/images/footer-image.webp`, `aivc-logo-dark.webp` | Done |

**Copy rules**

- Use the PDF copy verbatim ("We source, clean, and export export-grade…").
- Keep export terminology exactly: FOB/CIF, SGS / Bureau Veritas (described as *available* third-party inspection), LC, T/T, D/P, 50kg PP bags, KOR, FFA, MT, Certificate of Origin, Phytosanitary.
- Phone: display `+234 901 372 6065`, link `tel:+2349013726065`. Address: `26 Ozobu Street, Idaw River, Enugu, Nigeria`. No email, WhatsApp or social handles exist in the copy yet; do not invent them.

**Deliberately skipped for now**

- Template stats (`36+`, `20+`, `2,850+`, `25`, `28+`, `1.5k+`), team portraits, testimonials, trust-perks strip, Instagram strip, Fresh Market hero and "What We Do" services from the reference screenshots; they are FARM template demo content with no source in the AIVC copy.
- Newsletter signup in the footer reference layout: no email address or provider in the copy. Use the footer columns for navigation and contact instead, or add it once an email service is confirmed.
- Extra product photos on hand that are **not** in the PDF product list: lemongrass, shea nuts, habanero peppers, cassia tora seeds. Kept in `public/products/` but not listed on the page unless AIVC confirms them as products.
- Separate product pages, blog, CMS, backend forms, analytics.

**Open decisions before/while building**

- **Download Product Specs** (hero secondary CTA): no spec sheet PDF was provided. Until one exists, point it at `#products` or hide it; do not link to a missing file.
- **Request a Product Quote / Request Your Custom Quote Today**: no form backend or email is confirmed. The simplest launch option is a `tel:` link to the trade desk with an anchor to the final CTA; confirm if an RFQ form or email is preferred first.
- Confirm the public phone number, and whether to add an email, WhatsApp number or social profiles.
- Confirm whether product photos should appear inside the six product cards or only in the Story/Process collages.

## Design system

All tokens live in `src/index.css` under `@theme`. Components use tokens (`bg-brand`, `text-ink`, `bg-accent`, `font-serif`, `text-h2`…) instead of raw hex values.

**Colours** (sampled from `image reference/` and `code refrence.txt`)

| Token | Value | Use |
|-------|-------|-----|
| `brand` | `#2e8f65` | Eyebrow icons, circular feature icons, links, social buttons |
| `brand-dark` | `#247350` | Brand hover state |
| `forest` | `#2b5a2d` | Dark green bands (How We Work / quality split), headings on light |
| `leaf` | `#759e50` | Secondary green accents (stats, offering icons) |
| `accent` | `#c5df36` | Lime pill buttons, primary CTAs |
| `accent-dark` | `#b5cf29` | Lime button hover |
| `ink` | `#171a17` | Headings and body text |
| `muted` | `#5b615b` | Supporting paragraphs |
| `cream` | `#f8f9f3` | Soft section surfaces and cards |
| `sage` | `#e6eedf` | Alternate band surface (e.g. What We Do pattern) |
| `mist` | `#f9faf8` | Split feature panel background |

**Typography**: **Lora** (variable 400–700, headings at 600 for a softer weight) for hero and serif section headings, **Lato** (400 / 700) for body, UI, and the semibold uppercase eyebrows. **DM Serif Display** is also self-hosted and exposed as the optional `font-display` utility (not used for headings). All self-hosted in `public/fonts/` (woff2, latin subset). Reusable utilities from `@theme`:

- `font-serif` for display and section headings
- `text-display`: hero title (fluid, 700)
- `text-h2`: section headings (fluid, 700)
- `text-lead`: intro and supporting paragraphs
- Eyebrow pattern: icon + `text-xs font-semibold uppercase tracking-widest text-muted`

**Recurring patterns from the references**

- **Pill buttons**: `rounded-full`; lime (`bg-accent text-ink hover:bg-accent-dark`) with an `ArrowRight` icon; white outline on photos; forest or white on green bands; white filled pill on forest green.
- **Sections**: `mx-auto max-w-6xl px-6 py-16 lg:py-24` (wider `max-w-7xl` only where the reference uses it).
- **Product/feature cards**: white surface, thin `border-gray-200`, emerald icon in a soft circle, bold title, muted copy, inline `ChevronRight` link.
- **Overlapping collages**: 2–3 photos with shadow, negative margins and z-index layering (Story, Process).
- **Split green bands**: white top band with heading, forest-green body band, rounded photo overlapping upward into the white area.
- **Process carousel**: prev/next arrow buttons, `01 / 04` counter, crossfading title, copy and image.

**Motion**: mostly CSS, with Lenis for smooth scrolling (`src/hooks/useLenis.ts`) and a one-shot fade-up reveal for `[data-reveal]` elements (`src/hooks/useScrollReveal.ts`). Hover transitions only; all motion disabled under `prefers-reduced-motion`.

## Assets

**Performance assets**: the page serves optimized WebP derivatives for photos and logos, and AVIF variants for the hero photo. The hero ships at 800w, 1200w and 1600w with `srcset` and `sizes="100vw"`. Originals stay in `public/` as sources/fallbacks. Every `<img>` has explicit `width` and `height` attributes, and the Story, Process, product and footer derivatives are pre-cropped to the aspect ratio displayed on the page to avoid downloading unused pixels.

**Renamed product images** (`public/products/`, original files were renamed in place)

| Old filename | New filename | What it shows |
|--------------|--------------|---------------|
| `agrohub1_1_rsoksp.png` | `raw-cashew-nuts.png` | Raw cashew nuts in burlap "Grade A" bags, wide |
| `Gemini_Generated_Image_kg2hpnkg2hpnkg2h_rlp4g9.jpg` | `cashew-nuts-grade-a.jpg` | Cashew nuts in burlap bags with cashew apples, close |
| `agrohub1_2_g1jhzz.png` | `dried-hibiscus.png` | Dried hibiscus calyces in burlap bags, wide |
| `hibiscus-flower-supplier-in-nigeria.jpg` | `hibiscus-closeup.jpg` | Dried hibiscus pile on white, close-up |
| `agrohub1_5_nbtbgh.png` | `ginger.png` | Ginger roots in export cartons, wide |
| `agrohub1_8_wnmhvx.png` | `sesame-seeds.png` | Sesame seeds in export carton, wide |
| `Cassia-tora-seed.png` | `sesame-seeds-closeup.png` | Sesame seeds on white, close-up (was mislabelled cassia) |
| `Soyabean.jpg` | `soybeans-closeup.jpg` | Soybeans on white, close-up |
| `agrohub1_1_s2qovo.jpg` | `lemongrass-export.jpg` | Lemongrass stalks in export carton (not in PDF product list) |
| `agrohub1_4_vtuurf.png` | `raw-shea-nuts.png` | Raw shea nuts in export carton (not in PDF product list) |
| `agrohub2_cmxjjd.png` | `habanero-peppers.png` | Habanero peppers in export carton (not in PDF product list) |
| `cassia-tora-seed01.png` | `cassia-tora-seeds.png` | Cassia tora seeds on white (not in PDF product list) |

**New product photos** (moved from `public/images/` to `public/products/`; the first of each group is used on the product cards)

| Old filename | New filename | What it shows |
|--------------|--------------|---------------|
| `Palm_Kernel_Shell.jpg` | `palm-kernel-shell.jpg` | Palm kernel shells, pale-brown pile (PKS card photo) |
| `piles-black-palm-kernel-shells-314080214.webp` | `palm-kernel-shell-alt.webp` | Darker pile of black palm kernel shells |
| `soyabeans.jpg` | `soybeans.jpg` | Clean golden soybeans, full-frame (Non-GMO Soybeans card photo) |
| `soyabeans2.jpg` | `soybeans-with-pods.jpg` | Soybeans with dried pods and stems |
| `Kankan-raw-cashews.jpg` | `raw-cashew-nuts.jpg` | Raw cashew nuts in shells, high resolution (RCN card photo) |
| `cashew nut.png` | `raw-cashew-nuts-closeup.png` | Close-up of raw cashew nuts in shells |
| `raw-cashew-nuts-1-500x500.webp` | `raw-cashew-nuts-alt.webp` | Raw cashew nuts, square crop |
| `raw-cashew-nuts-14583101.webp` | `raw-cashew-nuts-stock.webp` | Raw cashew nuts (stock photo with faint watermark) |
| `dried-hibiscus-flower-petals.jpg` | `dried-hibiscus-flower-petals.jpg` | Dried hibiscus petals, wide (Hibiscus card photo) |
| `hibiscus.jpg` | `dried-hibiscus-closeup.jpg` | Dried hibiscus calyces, square close-up |
| `a-close-up-of-dried-flowers-on-a-table-photo.jpg` | `dried-hibiscus-petals-alt.jpg` | Dried hibiscus petals with shallow depth of field |
| `Firefly-dried-hibiscus-flowers-zoomed-in-so-that-there-is-nothing-else-in-the-frame-31922.jpg` | `dried-hibiscus-alt.jpg` | Dried hibiscus flowers, square close-up |
| `Organic_Hibiscus_Flowers_whole_dired_flowers.avif` | `dried-hibiscus-organic.avif` | Whole dried hibiscus flowers (AVIF) |
| `ginger2.jpg` | `dry-split-ginger.jpg` | Sun-dried split ginger pieces, wide (Dry Split Ginger card photo) |
| `ginger.jpg` | `dry-split-ginger-whole.jpg` | Larger dried ginger pieces, portrait |
| `ginger3.jpg` | `dry-split-ginger-alt.jpg` | Dried ginger close-up (stock photo with faint watermark) |
| `close-up-high-angle-shot-of-numerous-small-oval-shaped-seeds-tightly-packed-together-creamy-white-hues-dominate-texture-details-are-evident-with-slight-imperfections-natural-light-photo.jpg` | `sesame-seeds-natural.jpg` | Natural sesame seeds, wide (Sesame & Palm Oil card photo) |
| `sesame-1.webp` | `hulled-sesame-seeds.webp` | Hulled white sesame seeds, square |
| `Palm-oil-3.jpg` | `palm-oil-jerrycans.jpg` | Palm oil jerrycans at a processing facility (Sesame & Palm Oil card photo) |
| `2026-12-16T22_14_01.973000000Z_1002280688.png` | `palm-oil.png` | Bottled red palm oil with fresh fruit bunches (large PNG) |
| (derived from `palm-oil.png`) | `palm-oil.jpg` | Optimized 900px JPEG of the above, used on the Sesame & Palm Oil card |
| `Top-5-countries-with-highest-palm-oil-exports-globally.png` | `palm-oil-fruit-truck.png` | Truck loaded with palm fruit bunches at a plantation |
| `images (2).jpg` | `palm-oil-fruit-trucks.jpg` | Convoy of trucks loaded with palm fruit bunches |
| `istockphoto-2195098909-612x612.jpg` | `palm-oil-mill.jpg` | Aerial view of palm oil mill storage tanks and plantation |

**Other images**

| New path | Source | Use |
|----------|--------|-----|
| `public/images/hero.jpg` | `image reference/hero image.jpg` | Legacy hero image (replaced by `hero-palm-oil.jpg`) |
| `public/images/cta.jpg` | `image reference/cta image.jpg` | Final CTA background |
| `public/images/footer-image.jpg` | `image reference/footer image.jpg` | Footer landscape strip |
| `public/aivc-logo-dark.png` | `public/aivc logo text dark.png` | Logo on light surfaces |
| `public/aivc-logo-light.png` | `public/aivc logo text light.png` | Logo over the dark hero |
| `public/images/hero-palm-oil.jpg` | `hero-palm-oil.jpg` | Aerial palm oil plantation and mill - hero background |
| `public/images/agro-processing-line.jpg` | `AGRO-PROCESSING.jpg` (added to `public/images/`) | Agro-processing line washing green produce (alternate) |
| `public/images/produce-sorting.jpg` | `copyright-EAF.jpeg` (added to `public/images/`) | Workers sorting and inspecting produce on a packing line - Process step 03 (Processing & Inspection) |
| `public/images/food-processing-facility.jpg` | `images.jpg` (added to `public/images/`) | Staff inside a food-processing facility - Process step 01 (Share Your Specs) |
| `public/images/facility-tour.jpg` | `IMG_3670-1024x768.jpg` (added to `public/images/`) | Facility tour beside export bulk bags - Story collage |
| `public/images/harvesting-sorghum.jpg` | `harvesting-sorghum2.jpg` | Nigerian farmers harvesting sorghum - Story collage |
| `public/images/rice-harvest.jpg` | `harest.jpg` | Rice harvest in a field (alternate) |
| `public/images/lab-sample-testing.jpg` | `labtestin.jpg` | Scientist examining plant samples under a microscope - Process step 02 (Sample & Quote Approval) |
| `public/images/loading-export-container.jpg` | `workers-load-fresh-produce-into-shipping-containers-for-distribution-in-urban-areas-free-photo.jpg` | Workers loading export produce into a shipping container at port - Process step 04 (Timely Dispatch) |
| `public/images/export-sacks-container.webp` | `pp-woven-sacks-import-shipping-nigeria.webp` | Forklift loading PP woven export sacks into a container (alternate) |
| `public/images/packhouse-conveyor.jpg` | `images (1).jpg` (added to `public/images/`) | Packhouse conveyor with crated produce (alternate) |
| `public/images/footer-layout-reference.png` | `download.png` (added to `public/images/`) | Screenshot reference of the footer layout (not for production) |
| `public/images/hero-palm-oil-800.avif`, `-1200.avif`, `-1600.avif` | derived from `hero-palm-oil.jpg` | Responsive hero AVIF variants (800w, 1200w, 1600w) |
| `public/images/hero-palm-oil.jpg` | `hero-palm-oil.jpg` | Hero fallback image |
| `public/images/harvesting-sorghum.webp` | derived from `harvesting-sorghum.jpg` | 576x768 portrait crop for the Story collage |
| `public/images/facility-tour.webp` | derived from `facility-tour.jpg` | 576x768 portrait crop for the Story collage |
| `public/images/food-processing-facility.webp`, `lab-sample-testing.webp`, `produce-sorting.webp`, `loading-export-container.webp` | derived from the matching `.jpg` files | Process step photos |
| `public/images/cta.webp` | derived from `cta.jpg` | Final CTA background |
| `public/images/footer-image.webp` | derived from `footer-image.jpg` | Footer strip, top band only (1600x146) |
| `public/products/*.webp` | derived from the matching product `.jpg` files | Product card photos, pre-cropped to card aspect ratios (4:3, or 2:3 for the split Sesame & Palm Oil card) |
| `public/aivc-logo-light.webp`, `aivc-logo-dark.webp` | derived from the matching `.png` logos | Navbar and footer logos |

**Placeholder photo caveats**: replace with AIVC-owned photography before launch:

- Most product photos are AI-generated placeholders and contain third-party marks (`agroHubEx`, `HabEx`, "Exotic Harvest") and a breast-cancer-ribbon watermark on the close-up sesame, hibiscus and soybean images.
- `ginger.png` shows fresh whole ginger, while the PDF product is **Dry Split Ginger**. The product card now uses the new `dry-split-ginger.jpg` photo, and the older files are still used by Story/Process.
- The newly added product photos (`public/products/palm-kernel-shell.jpg`, `soybeans.jpg`, `raw-cashew-nuts.jpg`, `dried-hibiscus-flower-petals.jpg`, `dry-split-ginger.jpg`, `sesame-seeds-natural.jpg`, `palm-oil-jerrycans.jpg`, etc.) are generic/stock images supplied for the product cards; confirm licensing and replace with AIVC-owned photography before launch. Unused alternates such as `raw-cashew-nuts-stock.webp` and `dry-split-ginger-alt.jpg` carry stock watermarks.
- The hero and CTA images are generic farm landscape stock from the reference set; confirm they can be used or swap in AIVC's own farm/warehouse/port photos.

## Project structure

```
public/
  images/                 hero.jpg, cta.jpg, footer-image.jpg, plus renamed processing/reference photos
  products/               renamed product photos (see Assets)
  fonts/                  Lora variable + Lato + DM Serif Display woff2
  aivc-logo-dark.png      logo for light surfaces
  aivc-logo-light.png     logo for dark surfaces
  favicon.ico, favicon-*.png, favicon.svg, apple-touch-icon.png,
  android-chrome-*.png, site.webmanifest
src/
  App.tsx                 page composition (all sections)
  index.css               Tailwind import, design tokens, motion CSS
  data/site.ts            nav links, phone, address
  hooks/useLenis.ts       smooth page scrolling
  hooks/useScrollReveal.ts  reveals [data-reveal] elements on scroll
  components/ui/Logo.tsx  AIVC logo (dark / light)
  components/layout/Navbar.tsx   overlay nav + mobile dropdown menu
  components/layout/Footer.tsx   contact strip, link accordions, landscape strip
  sections/Hero.tsx              #home
  sections/Story.tsx             #about
  sections/Products.tsx          #products
  sections/Advantage.tsx         #why
  sections/Process.tsx           #process
  sections/ClosingCta.tsx        #contact
image reference/          design screenshots (reference only, not shipped)
plotpilot/                legacy reference project (not part of this build)
Website Copy Strategy - AIVC Global (Food & Exports).pdf
code refrence.txt
```

## Conventions

- One component per section in `src/sections/`, with the `id` matching its nav anchor (`#home`, `#about`, `#products`, `#why`, `#process`, `#contact`).
- Use tokens (`bg-brand`, `text-h2`, `font-serif`, …) instead of raw hex values or pixel font sizes.
- Mobile-first Tailwind classes; check 375px, 768px and 1280px.
- Images live in `public/images/` (or `public/products/` for product photos) and are referenced as `/images/<name>`. Below-the-fold images get `loading="lazy"`.
- External links open in a new tab with `rel="noopener noreferrer"`; phone links use `tel:`.
- Accessibility basics: semantic landmarks, one `h1`, labelled icon buttons, visible focus states, Escape closes the mobile menu, and the closed mobile menu is `inert`.
- Respect `prefers-reduced-motion`: keep animations decorative and never rely on them to show content.
- Copy comes from the PDF. If a claim or number is not in the PDF, do not add it.

## Commands

Dependencies were copied from `plotpilot/node_modules`, so `npm install` is not needed to start. The package set is the same as Plot Pilot (React 19, Vite 8, TypeScript, Tailwind v4, lucide-react, Lenis, oxlint).

```bash
npm run dev     # dev server at http://localhost:5173
npm run build   # type-check and build to dist/
npm run preview # preview the production build
npm run lint    # oxlint
```

## Deploy

Vercel auto-detects Vite: build `npm run build`, output `dist`. No `vercel.json` is needed while the site stays a single static page. Add the canonical URL and Open Graph tags to `index.html` once the domain is confirmed.

## Next step

All seven sections are built. Run `npm run build` and `npm run lint` once at the end, then review the open decisions and placeholder caveats above before launch (spec-sheet PDF, quote form/email/WhatsApp if wanted, AIVC-owned product photography).
