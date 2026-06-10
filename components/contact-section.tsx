import { Reveal } from '@/components/reveal'
import {
  WHATSAPP_URL,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  EMAIL,
} from '@/lib/gallery-data'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.484 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-1.207zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  )
}

export function ContactSection() {
  const channels = [
    {
      label: 'WhatsApp',
      value: '+55 64 9 8161 9687',
      href: WHATSAPP_URL,
      Icon: WhatsAppIcon,
    },
    {
      label: 'Instagram',
      value: INSTAGRAM_HANDLE,
      href: INSTAGRAM_URL,
      Icon: InstagramIcon,
    },
    {
      label: 'Email',
      value: EMAIL,
      href: `mailto:${EMAIL}`,
      Icon: MailIcon,
    },
  ]

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-primary px-5 py-20 text-primary-foreground md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex items-baseline gap-4 text-[11px] uppercase tracking-[0.25em] text-primary-foreground/50">
            <span>06</span>
            <span className="h-px flex-1 bg-primary-foreground/20" />
            <span>Contact</span>
          </div>
        </Reveal>

        <Reveal>
          <h2 className="max-w-3xl pt-10 font-serif text-[clamp(2.5rem,8vw,6rem)] font-medium leading-[0.95] tracking-[-0.02em] text-balance md:pt-16">
            Let&apos;s create something <span className="italic">lasting</span>.
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-6 max-w-md text-pretty leading-relaxed text-primary-foreground/60">
            Booking private consultations and guest spots across Europe. Reach
            out through any channel below and tell me about your idea.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-primary-foreground/15 bg-primary-foreground/15 sm:grid-cols-3">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 70}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between gap-12 bg-primary p-7 transition-colors duration-300 hover:bg-primary-foreground/[0.06] md:p-8"
              >
                <c.Icon className="h-7 w-7 text-primary-foreground/80" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-primary-foreground/50">
                    {c.label}
                  </p>
                  <p className="mt-1 flex items-center gap-2 font-serif text-xl">
                    {c.value}
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
