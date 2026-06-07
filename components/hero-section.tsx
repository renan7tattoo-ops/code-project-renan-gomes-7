import Image from 'next/image'
import { WHATSAPP_URL } from '@/lib/gallery-data'

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pt-28 md:px-10 md:pt-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top label row */}
        <div className="flex items-center justify-between border-b border-border pb-5 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          <span>Portfolio</span>
          <span className="hidden sm:inline">Black &amp; Gray — Est. 2008</span>
          <span>01</span>
        </div>

        {/* Headline */}
        <div className="grid grid-cols-1 gap-8 pt-10 md:grid-cols-12 md:gap-6 md:pt-16">
          <div className="md:col-span-7">
            <h1 className="animate-rise font-serif text-[clamp(3rem,13vw,9rem)] font-medium leading-[0.92] tracking-[-0.02em] text-balance">
              Renan
              <br />
              <span className="italic">Gomes</span>
            </h1>
          </div>

          <div className="flex flex-col justify-end gap-6 md:col-span-5 md:pb-3">
            <p className="animate-rise-delay max-w-sm text-pretty text-base leading-relaxed text-muted-foreground">
              Black &amp; Gray Tattoo Artist. Crafting portraits, realism and
              fine line work as permanent, wearable art for clients across
              Europe.
            </p>
            <div className="animate-rise-delay-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm uppercase tracking-[0.15em] text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
              >
                Book a Consultation
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Hero imagery */}
        <div className="mt-12 grid grid-cols-1 gap-4 pb-10 md:mt-20 md:grid-cols-12 md:gap-6 md:pb-20">
          <div className="animate-rise-delay relative aspect-[4/5] overflow-hidden md:col-span-8 md:aspect-[16/10]">
            <Image
              src="/renan-portrait.png"
              alt="Renan Gomes, black and gray tattoo artist, portrait"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover grayscale"
            />
          </div>
          <div className="animate-rise-delay-2 relative hidden aspect-[3/4] overflow-hidden md:col-span-4 md:block">
            <Image
              src="/renan-working.png"
              alt="Renan Gomes tattooing a client"
              fill
              sizes="33vw"
              className="object-cover grayscale"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
