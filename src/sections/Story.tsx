import type { CSSProperties } from 'react'
import { BookOpen } from 'lucide-react'
import { LongArrow } from '../components/ui/LongArrow'

export function Story() {
  return (
    <section id="about" className="w-full bg-white py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16">
        {/* Text */}
        <div
          className="order-1 max-w-xl lg:order-2 lg:col-span-6 lg:pl-6"
          data-reveal
        >
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted">
            <BookOpen className="h-4 w-4 text-brand" strokeWidth={1.75} />
            <span>Our Story &amp; Heritage</span>
          </div>

          <h2 className="font-serif text-h2 text-ink">
            Built on Advisory Precision. Driven by Agricultural Excellence.
          </h2>

          <p className="mt-5 leading-relaxed text-muted">
            Operating as the dedicated agro-trade division of AIVC Global LLC,
            we began our journey in 2020 as a business consulting firm helping
            enterprises navigate complex commercial operations. In 2022/2023, we
            expanded directly into agricultural sourcing and international
            exports, bridging the gap between Nigeria&apos;s rich farming belts
            and global industrial buyers.
          </p>

          <p className="mt-4 leading-relaxed text-muted">
            Headquartered in Enugu, Nigeria, with direct access to eastern and
            southern export ports including Port Harcourt, we don&apos;t just
            move commodities. We build transparent, long-term supply
            partnerships.
          </p>

          <div className="mt-8">
            <a
              href="#contact"
              className="btn-fill inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <span>Talk to Our Trade Desk</span>
              <LongArrow className="btn-arrow h-3 w-7" />
            </a>
          </div>
        </div>

        {/* Overlapping photo collage */}
        <div
          className="relative order-2 mx-auto flex w-full max-w-lg items-center lg:order-1 lg:col-span-6"
          data-reveal
          style={{ '--reveal-delay': '120ms' } as CSSProperties}
        >
          <div className="w-[48%] overflow-hidden shadow-lg">
            <img
              src="/images/harvesting-sorghum.webp"
              alt="Nigerian farmers harvesting sorghum in a golden field"
              width={576}
              height={768}
              loading="lazy"
              className="aspect-[3/4] w-full object-cover object-[35%_50%]"
            />
          </div>

          <div className="-ml-[16%] w-[68%] overflow-hidden shadow-2xl">
            <img
              src="/images/facility-tour.webp"
              alt="AIVC representatives reviewing facility operations beside export-ready bulk bags"
              width={576}
              height={768}
              loading="lazy"
              className="aspect-[3/4] w-full object-cover object-[40%_50%]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
