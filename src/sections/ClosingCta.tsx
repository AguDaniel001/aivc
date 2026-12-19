import { LongArrow } from '../components/ui/LongArrow'
import { PHONE_DISPLAY, PHONE_URL } from '../data/site'

export function ClosingCta() {
  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-neutral-900 py-20 lg:py-24"
    >
      {/* Background image + overlay */}
      <img
        src="/images/cta.webp"
        alt="Sunlit green field"
        width={1440}
        height={468}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/35"
      />

      <div
        className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 xl:flex-row xl:items-center"
        data-reveal
      >
        {/* Headline + copy */}
        <div className="max-w-2xl border-l-4 border-white pl-6 xl:max-w-xl">
          <h2 className="font-serif text-h2 text-white">
            Ready to Secure Your Next Agro-Commodity Shipment?
          </h2>
        </div>

        {/* Actions */}
        <div className="flex w-full shrink-0 flex-col gap-4 sm:w-auto sm:flex-row sm:gap-3">
          <a
            href={PHONE_URL}
            className="btn-fill inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-accent px-6 py-4 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            <span>Request Your Custom Quote Today</span>
            <LongArrow className="btn-arrow h-3 w-7" />
          </a>

          <a
            href={PHONE_URL}
            className="btn-fill inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-white/80 px-6 py-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            {`Call ${PHONE_DISPLAY}`}
          </a>
        </div>
      </div>
    </section>
  )
}
