import Image from 'next/image'
import { Reveal } from '@/components/reveal'

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex items-baseline gap-4 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            <span>02</span>
            <span className="h-px flex-1 bg-border" />
            <span>About</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 pt-10 md:grid-cols-12 md:gap-12 md:pt-16">
          <div className="md:col-span-7">
            <Reveal>
              <h2 className="font-serif text-[clamp(2.25rem,6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.01em] text-balance">
                A little
                <br />
                about <span className="italic">me</span>
              </h2>
            </Reveal>

            <div className="mt-8 max-w-xl space-y-5 text-pretty leading-relaxed text-muted-foreground md:mt-12">
              <Reveal delay={80}>
                <p>
                  I am Renan Gomes, a tattoo artist specialized in Black &amp;
                  Gray, Portrait and Fine Line work. My practice is built on
                  precision, restraint and a deep respect for the skin as a
                  living canvas. I treat every piece as a commission — composed
                  with intention, refined detail and a quiet sense of
                  permanence.
                </p>
              </Reveal>
              <Reveal delay={140}>
                <p>
                  In Black &amp; Gray and Portrait work, I pursue realism
                  through contrast — using the interplay of light and shadow to
                  capture a likeness, an emotion or a memory with genuine depth.
                  In Fine Line, I work with delicacy and clarity, where every
                  stroke is deliberate and nothing is left to chance.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="text-foreground">
                  Working with clients across Europe, I offer a private,
                  consultative experience from the first conversation to the
                  final session. Each design is developed exclusively for the
                  person who will carry it — a refined, lasting piece of art,
                  executed to the highest standard.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={120}>
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="/renan-working.png"
                  alt="Renan Gomes at work in the studio"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover grayscale"
                />
              </div>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-4 font-serif text-sm italic text-muted-foreground">
                &ldquo;I was created to create.&rdquo;
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
