import { Reveal } from '@/components/reveal'

const timeline = [
  {
    year: '15+',
    title: 'Years of Career Experience',
    body: 'A solid and consistent journey in the tattooing industry, mastering technical execution and ensuring premium client care.',
  },
  {
    year: '01',
    title: 'Black & Gray Realism Specialist',
    body: 'Nearly two decades refining texture application, deep contrasts, smooth shading and high fidelity portrait reproduction.',
  },
  {
    year: '02',
    title: 'Custom Design Development',
    body: 'Crafting exclusive, tailor-made projects focused on anatomical harmony and long lasting ink saturation.',
  },
  {
    year: '03',
    title: 'International Guest Spots & Mobility',
    body: 'Experienced in adapting artistic techniques and connecting with diverse cultures and clients across different markets.',
  },
]

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 bg-accent/40 px-5 py-20 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex items-baseline gap-4 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            <span>03</span>
            <span className="h-px flex-1 bg-border" />
            <span>Experience</span>
          </div>
        </Reveal>

        <Reveal>
          <h2 className="pt-10 font-serif text-[clamp(2.25rem,6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.01em] text-balance md:pt-16">
            Work <span className="italic">experience</span>
          </h2>
        </Reveal>

        <ol className="mt-12 md:mt-16">
          {timeline.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 70}>
              <div className="grid grid-cols-1 gap-3 border-t border-border py-8 md:grid-cols-12 md:gap-8 md:py-10">
                <div className="font-serif text-4xl tabular-nums text-muted-foreground md:col-span-2 md:text-5xl">
                  {item.year}
                </div>
                <h3 className="font-serif text-2xl tracking-tight md:col-span-4 md:text-3xl">
                  {item.title}
                </h3>
                <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground md:col-span-6">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
