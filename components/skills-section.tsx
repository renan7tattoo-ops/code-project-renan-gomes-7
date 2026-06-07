import { Reveal } from '@/components/reveal'

const skills = [
  {
    name: 'Black & Gray',
    detail:
      'Specialization in creating depth, volume and strong visual impact using strictly black and grey tones.',
  },
  {
    name: 'Portraits',
    detail:
      'High-fidelity portraits — absolute precision in reproducing faces, expressions and fine line detail from photographic references.',
  },
  {
    name: 'Realism',
    detail:
      'Precise ink saturation ensuring clean lines, smooth shading and high quality healing for lasting results.',
  },
  {
    name: 'Fine Line',
    detail:
      'Delicate, minimalist line work with elegant restraint — quiet pieces designed to age beautifully.',
  },
  {
    name: 'Custom Designs',
    detail:
      'Anatomical study and deep reference research to build unique, tailor-made pieces for every client.',
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex items-baseline gap-4 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
            <span>04</span>
            <span className="h-px flex-1 bg-border" />
            <span>Skills &amp; Expertise</span>
          </div>
        </Reveal>

        <Reveal>
          <h2 className="pt-10 font-serif text-[clamp(2.25rem,6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.01em] text-balance md:pt-16">
            Skills &amp; <span className="italic">expertise</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:mt-16">
          {skills.map((skill, i) => (
            <Reveal key={skill.name} delay={i * 60}>
              <div className="group grid grid-cols-1 items-baseline gap-2 border-t border-border py-7 transition-colors md:grid-cols-12 md:gap-8 md:py-9">
                <span className="text-xs tabular-nums text-muted-foreground md:col-span-1">
                  0{i + 1}
                </span>
                <h3 className="font-serif text-3xl tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:col-span-5 md:text-4xl">
                  {skill.name}
                </h3>
                <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground md:col-span-6">
                  {skill.detail}
                </p>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  )
}
