import type { CSSProperties } from 'react'
import {
  Droplets,
  Flame,
  Flower2,
  Leaf,
  Nut,
  Sprout,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { LongArrow } from '../components/ui/LongArrow'

interface Product {
  id: string
  name: string
  application: string
  standards: string
  icon: LucideIcon
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  imageSecondary?: string
  imageSecondaryAlt?: string
  imageSecondaryWidth?: number
  imageSecondaryHeight?: number
}

const PRODUCTS: Product[] = [
  {
    id: 'palm-kernel-shell',
    name: 'Palm Kernel Shell (PKS)',
    application:
      'High-calorific solid biofuel for industrial boilers, cement plants, and renewable power generation.',
    standards:
      'Low moisture & ash content; screened, impurity-free, bulk or jumbo-bagged.',
    icon: Flame,
    image: '/products/palm-kernel-shell.webp',
    imageAlt: 'Pile of palm kernel shells ready for export',
    imageWidth: 481,
    imageHeight: 361,
  },
  {
    id: 'non-gmo-soybeans',
    name: 'Non-GMO Soybeans',
    application:
      'Protein-rich oilseeds ideal for edible oil crushing, animal feed mills, and plant-based food processing.',
    standards:
      'Machine-cleaned, high protein & oil yield, low foreign matter (<1-2%).',
    icon: Sprout,
    image: '/products/soybeans.webp',
    imageAlt: 'Close-up of clean golden non-GMO soybeans',
    imageWidth: 480,
    imageHeight: 360,
  },
  {
    id: 'raw-cashew-nuts',
    name: 'Raw Cashew Nuts (RCN)',
    application:
      'Premium, well-cured kernels sourced during peak harvest for global shelling and roasting factories.',
    standards:
      'High Kernel Outturn Ratio (KOR), sun-dried to safe export moisture levels.',
    icon: Nut,
    image: '/products/raw-cashew-nuts.webp',
    imageAlt: 'Raw cashew nuts in their shells',
    imageWidth: 720,
    imageHeight: 540,
  },
  {
    id: 'dried-hibiscus',
    name: 'Dried Hibiscus Flower',
    application:
      'Deep-crimson, aromatic calyces prized by beverage brewers, herbal tea brands, and natural food colorants.',
    standards:
      'Fumigated, mold-free, low moisture, packed in breathable export bales.',
    icon: Flower2,
    image: '/products/dried-hibiscus-flower-petals.webp',
    imageAlt: 'Dried deep-crimson hibiscus flower petals',
    imageWidth: 467,
    imageHeight: 350,
  },
  {
    id: 'dry-split-ginger',
    name: 'Dry Split Ginger',
    application:
      'Pungent, high-oleoresin Nigerian ginger roots processed for spice blenders, pharmaceuticals, and extracts.',
    standards:
      'Hygienically sliced and sun-dried; zero aflatoxin and strict moisture control.',
    icon: Leaf,
    image: '/products/dry-split-ginger.webp',
    imageAlt: 'Sun-dried split ginger pieces',
    imageWidth: 500,
    imageHeight: 375,
  },
  {
    id: 'sesame-palm-oil',
    name: 'Sesame Seeds & Palm Oil',
    application:
      'Hulled/natural sesame for bakeries and tahini makers; crude and refined palm oil for food manufacturers.',
    standards:
      '99%+ purity sorting on sesame; low Free Fatty Acid (FFA) grades for palm oil.',
    icon: Droplets,
    image: '/products/sesame-seeds-natural.webp',
    imageAlt: 'Natural sesame seeds tightly packed in a close-up texture',
    imageWidth: 233,
    imageHeight: 350,
    imageSecondary: '/products/palm-oil.webp',
    imageSecondaryAlt: 'Palm oil packed in jerrycans at a processing facility',
    imageSecondaryWidth: 450,
    imageSecondaryHeight: 675,
  },
]

export function Products() {
  return (
    <section id="products" className="w-full bg-cream py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="max-w-2xl" data-reveal>
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted">
            <Leaf className="h-4 w-4 fill-brand text-brand" strokeWidth={1.75} />
            <span>Our Products</span>
          </div>

          <h2 className="font-serif text-h2 text-ink">
            Flagship Export Products
          </h2>

          <p className="mt-5 leading-relaxed text-muted">
            Six flagship commodities for global factories and distributors,
            each with clear commercial uses and export-grade specifications.
          </p>

          <div className="mt-8">
            <a
              href="#contact"
              className="btn-fill inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
            >
              <span>Request a Product Quote</span>
              <LongArrow className="btn-arrow h-3 w-7" />
            </a>
          </div>
        </div>

        {/* Product cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {PRODUCTS.map((product, index) => {
            const Icon = product.icon
            return (
              <article
                key={product.id}
                data-reveal
                style={{ '--reveal-delay': `${index * 70}ms` } as CSSProperties}
                className="group flex flex-col overflow-hidden border border-gray-200 bg-white shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    width={product.imageWidth}
                    height={product.imageHeight}
                    loading="lazy"
                    className="h-full min-w-0 flex-1 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.imageSecondary && (
                    <img
                      src={product.imageSecondary}
                      alt={product.imageSecondaryAlt ?? ''}
                      width={product.imageSecondaryWidth}
                      height={product.imageSecondaryHeight}
                      loading="lazy"
                      className="h-full min-w-0 flex-1 border-l border-white object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-lg font-bold leading-snug text-ink">
                      {product.name}
                    </h3>
                  </div>

                  <dl className="mt-5 space-y-4">
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                        Commercial Value &amp; Application
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-muted">
                        {product.application}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                        Export &amp; Quality Standards
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-muted">
                        {product.standards}
                      </dd>
                    </div>
                  </dl>

                  <a
                    href="#contact"
                    aria-label={`Request a quote for ${product.name}`}
                    className="arrow-link mt-auto inline-flex items-center gap-2 self-start pt-6 text-sm font-bold text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <span>Request a Quote</span>
                    <LongArrow className="btn-arrow h-3 w-7" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
