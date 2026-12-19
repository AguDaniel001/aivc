import { LongArrow } from '../components/ui/LongArrow'

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-neutral-900 text-white"
    >
      {/* Background photo + scrim */}
      <picture>
        <source
          type="image/avif"
          srcSet="/images/hero-palm-oil-800.avif 800w, /images/hero-palm-oil-1200.avif 1200w, /images/hero-palm-oil-1600.avif 1600w"
          sizes="100vw"
        />
        <img
          src="/images/hero-palm-oil.jpg"
          alt="Aerial view of a palm oil plantation and processing mill at sunrise"
          width={1600}
          height={900}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          fetchPriority="high"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/65 via-black/70 to-black/70"
      />

      {/* Centered hero copy */}
      <div className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 pb-16 pt-36 text-center sm:px-6 sm:pb-20 sm:pt-40">
        <span aria-hidden="true" className="mb-6 block h-1 w-16 bg-white" />

        <h1 className="font-serif text-display text-white">
          Direct From Nigerian Farms to Global Factories &amp; Distributors.
        </h1>

        <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
          We source, clean, and export export-grade agro-commodities and solid
          biomass fuels, delivering consistent quality, certified
          specifications, and reliable shipping from Nigeria to your doorstep.
        </p>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
          <a
            href="#contact"
            className="btn-fill inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            <span>Request a Product Quote</span>
            <LongArrow className="btn-arrow h-3 w-7" />
          </a>

          {/* TODO: point at the product spec sheet PDF once it is supplied */}
          <a
            href="#products"
            className="btn-fill inline-flex w-full items-center justify-center rounded-full border border-white/70 px-8 py-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            Download Product Specs
          </a>
        </div>
      </div>
    </section>
  )
}
