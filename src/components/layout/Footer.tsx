import { useState } from 'react'
import { ChevronDown, MapPin, Phone } from 'lucide-react'
import { Logo } from '../ui/Logo'
import { LongArrow } from '../ui/LongArrow'
import {
  ADDRESS,
  PHONE_DISPLAY,
  PHONE_URL,
  navLinks,
} from '../../data/site'

const PRODUCT_LINKS = [
  'Palm Kernel Shell (PKS)',
  'Non-GMO Soybeans',
  'Raw Cashew Nuts (RCN)',
  'Dried Hibiscus Flower',
  'Dry Split Ginger',
  'Sesame Seeds & Palm Oil',
]

type AccordionSection = 'pages' | 'products'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const [openAccordion, setOpenAccordion] =
    useState<AccordionSection | null>(null)

  const toggleAccordion = (section: AccordionSection) => {
    setOpenAccordion((prev) => (prev === section ? null : section))
  }

  return (
    <footer className="w-full bg-white pt-12">
      <div className="mx-auto max-w-6xl px-6">
        {/* Contact strip */}
        <div className="grid grid-cols-1 gap-8 border-b border-gray-200 pb-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5 md:border-r md:border-gray-200 md:pr-6">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted">
              <MapPin className="h-4 w-4 text-brand" strokeWidth={1.75} />
              <span>Location</span>
            </div>
            <p className="text-sm font-semibold leading-snug text-ink">
              {ADDRESS}
            </p>
          </div>

          <div className="md:col-span-4 md:border-r md:border-gray-200 md:pr-6">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted">
              <Phone className="h-4 w-4 text-brand" strokeWidth={1.75} />
              <span>Phone</span>
            </div>
            <p className="text-sm font-semibold leading-snug text-ink">
              <a
                href={PHONE_URL}
                className="transition-colors hover:text-brand"
              >
                {PHONE_DISPLAY}
              </a>
            </p>
          </div>

          <div className="flex md:col-span-3 md:justify-end">
            <a
              href={PHONE_URL}
              className="btn-fill inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
            >
              <span>Call Trade Desk</span>
              <LongArrow className="btn-arrow h-3 w-7" />
            </a>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <Logo />

            <p className="mt-4 text-sm leading-relaxed text-muted">
              Direct from Nigerian farms to global factories and distributors.
              The agro-trade division of AIVC Global LLC, headquartered in
              Enugu, Nigeria.
            </p>

            <p className="mt-4 text-sm text-muted">
              {`Copyright \u00a9 ${CURRENT_YEAR} AIVC Global (Food & Exports).`}
            </p>
          </div>

          {/* Pages: accordion on mobile, two-column list on desktop */}
          <div className="border-b border-gray-200 pb-4 md:col-span-3 md:border-b-0 md:pb-0">
            <button
              type="button"
              onClick={() => toggleAccordion('pages')}
              aria-expanded={openAccordion === 'pages'}
              aria-controls="footer-pages"
              className="flex w-full items-center justify-between text-left font-serif text-sm font-semibold uppercase tracking-wider text-ink md:pointer-events-none md:border-b md:border-gray-200 md:pb-3"
            >
              <span>Pages</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform md:hidden ${
                  openAccordion === 'pages' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <ul
              id="footer-pages"
              className={`mt-4 grid-cols-2 gap-x-4 gap-y-3 text-sm text-muted md:grid ${
                openAccordion === 'pages' ? 'grid' : 'hidden'
              }`}
            >
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products: accordion on mobile, two-column list on desktop */}
          <div className="border-b border-gray-200 pb-4 md:col-span-5 md:border-b-0 md:pb-0">
            <button
              type="button"
              onClick={() => toggleAccordion('products')}
              aria-expanded={openAccordion === 'products'}
              aria-controls="footer-products"
              className="flex w-full items-center justify-between text-left font-serif text-sm font-semibold uppercase tracking-wider text-ink md:pointer-events-none md:border-b md:border-gray-200 md:pb-3"
            >
              <span>Products</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform md:hidden ${
                  openAccordion === 'products' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <ul
              id="footer-products"
              className={`mt-4 grid-cols-1 gap-x-4 gap-y-3 text-sm text-muted sm:grid-cols-2 md:grid ${
                openAccordion === 'products' ? 'grid' : 'hidden'
              }`}
            >
              {PRODUCT_LINKS.map((name) => (
                <li key={name}>
                  <a
                    href="#products"
                    className="transition-colors hover:text-ink"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom landscape strip */}
      <div className="mt-4 h-24 w-full overflow-hidden sm:h-auto sm:aspect-[1600/146]">
        <img
          src="/images/footer-image.webp"
          alt="Panoramic view of a sunlit green farm field with rows of crops and a treeline"
          width={1600}
          height={146}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      </div>
    </footer>
  )
}
