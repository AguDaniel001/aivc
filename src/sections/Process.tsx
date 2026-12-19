import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

interface Step {
  id: string
  title: string
  description: string
  imageUrl: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  imagePosition?: string
}

const STEPS: Step[] = [
  {
    id: '01',
    title: 'Share Your Specs',
    description:
      'Tell us your required commodity, target grade, volume (MT), and destination port.',
    imageUrl: '/images/food-processing-facility.webp',
    imageAlt: 'Trade team discussing requirements inside a food-processing facility',
    imageWidth: 640,
    imageHeight: 480,
  },
  {
    id: '02',
    title: 'Sample & Quote Approval',
    description:
      'Receive a transparent FOB/CIF price quote alongside physical product samples for lab verification.',
    imageUrl: '/images/lab-sample-testing.webp',
    imageAlt: 'Scientist examining plant samples under a microscope in a laboratory',
    imageWidth: 600,
    imageHeight: 400,
    imagePosition: 'object-right',
  },
  {
    id: '03',
    title: 'Processing & Inspection',
    description:
      'We clean, package, and verify your cargo with full export documentation (Certificate of Origin, Phytosanitary, and SGS report).',
    imageUrl: '/images/produce-sorting.webp',
    imageAlt: 'Workers sorting and inspecting freshly harvested produce at a packing facility',
    imageWidth: 1080,
    imageHeight: 721,
  },
  {
    id: '04',
    title: 'Timely Dispatch',
    description:
      'Your shipment is loaded and tracked until safe arrival at your port or factory gate.',
    imageUrl: '/images/loading-export-container.webp',
    imageAlt: 'Workers loading export produce into a shipping container at port',
    imageWidth: 627,
    imageHeight: 350,
  },
]

export function Process() {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = STEPS[activeIndex]

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? STEPS.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === STEPS.length - 1 ? 0 : prev + 1))
  }

  return (
    <section
      id="process"
      className="relative w-full overflow-hidden bg-white lg:flex lg:min-h-screen lg:flex-col"
    >
      {/* Desktop heading sits in the white zone above the green band */}
      <div className="hidden w-full lg:grid lg:grid-cols-2">
        <div aria-hidden="true" />
        <div className="pb-10 pl-16 pr-6 pt-12 xl:pl-20">
          <h2 className="font-serif text-h2 text-ink">
            How We Fulfill Your Order
          </h2>
        </div>
      </div>

      {/* Green band */}
      <div className="flex flex-1 flex-col justify-center bg-brand-dark pb-16 pt-12 lg:py-16">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-0">
          {/* Full-bleed image, flush to the left and translated up */}
          <div className="mx-6 overflow-hidden shadow-2xl lg:absolute lg:left-0 lg:top-0 lg:mx-0 lg:h-[80vh] lg:w-1/2">
            <img
              src={current.imageUrl}
              alt={current.imageAlt}
              width={current.imageWidth}
              height={current.imageHeight}
              loading="lazy"
              className={`aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full ${
                current.imagePosition ?? 'object-center'
              }`}
            />
          </div>

          {/* Step content */}
          <div className="px-6 text-white lg:col-start-2 lg:pl-16 lg:pr-6 xl:pl-20">
            <h2 className="mb-8 font-serif text-h2 text-white lg:hidden">
              How We Fulfill Your Order
            </h2>

            {/* Step controls */}
            <div className="flex items-center gap-5 text-sm font-medium tracking-wider">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous step"
                className="group text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                  strokeWidth={1.75}
                />
              </button>

              <span aria-live="polite">
                <span className="font-bold text-white">{current.id}</span>
                <span className="mx-1 text-white/90">/</span>
                <span className="text-white/90">
                  {String(STEPS.length).padStart(2, '0')}
                </span>
              </span>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next step"
                className="group text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </button>
            </div>

            <div aria-live="polite" aria-atomic="true">
              <h3 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
                {current.title}
              </h3>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
                {current.description}
              </p>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="btn-fill inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-xs font-bold uppercase tracking-wider text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
