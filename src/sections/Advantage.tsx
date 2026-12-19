import type { CSSProperties } from 'react'
import {
  BadgeCheck,
  Handshake,
  PackageCheck,
  ShieldCheck,
  Ship,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { LongArrow } from '../components/ui/LongArrow'

interface AdvantageItem {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'farm-gate-sourcing',
    title: 'Ethical Farm-Gate Sourcing',
    description:
      'We work directly with vetted farmer cooperatives and local aggregators, ensuring full traceability, fair pricing, and uninterrupted volume capacity.',
    icon: Handshake,
  },
  {
    id: 'pre-shipment-quality-control',
    title: 'Strict Pre-Shipment Quality Control',
    description:
      'Every batch undergoes thorough cleaning, sorting, and moisture testing — with independent third-party inspection (SGS / Bureau Veritas) available prior to container stuffing.',
    icon: ShieldCheck,
  },
  {
    id: 'trade-packaging-terms',
    title: 'Flexible Trade & Packaging Terms',
    description:
      'Whether you require custom private labeling, 50kg PP bags, or bulk container loads, we ship on FOB or CIF terms with flexible payment options (LC, T/T, D/P).',
    icon: PackageCheck,
  },
  {
    id: 'port-to-door-execution',
    title: 'Reliable Port-to-Door Execution',
    description:
      'Strategic proximity to Nigerian seaports enables an efficient 30-day average lead time from order confirmation to vessel loading.',
    icon: Ship,
  },
]

export function Advantage() {
  return (
    <section id="why" className="w-full bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 text-center">
        {/* Header */}
        <div className="mx-auto max-w-2xl" data-reveal>
          <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted">
            <BadgeCheck
              className="h-4 w-4 fill-brand text-white"
              strokeWidth={1.75}
            />
            <span>Why Choose Us</span>
          </div>

          <h2 className="font-serif text-h2 text-ink">
            The AIVC Quality &amp; Logistics Advantage
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted">
            Practical safeguards for your specification, timeline, and payment
            security — from farm gate to destination port.
          </p>
        </div>

        {/* Pillars */}
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {ADVANTAGES.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.id}
                data-reveal
                style={{ '--reveal-delay': `${index * 90}ms` } as CSSProperties}
                className="flex flex-col items-center"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand text-white shadow-sm">
                  <Icon className="h-9 w-9" strokeWidth={1.5} aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-lg font-bold leading-snug text-ink lg:flex lg:min-h-14 lg:items-center">
                  {item.title}
                </h3>

                <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-muted lg:max-w-[240px]">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Bottom text link */}
        <div className="mt-12" data-reveal>
          <a
            href="#products"
            className="arrow-link inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <span>View Our Products</span>
            <LongArrow className="btn-arrow h-3 w-7" />
          </a>
        </div>
      </div>
    </section>
  )
}
