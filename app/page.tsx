import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { ExperienceSection } from '@/components/experience-section'
import { SkillsSection } from '@/components/skills-section'
import { GallerySection } from '@/components/gallery-section'
import { ContactSection } from '@/components/contact-section'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <footer className="border-t border-border px-5 py-10 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span className="font-serif text-base normal-case tracking-tight text-foreground">
            Renan Gomes
          </span>
          <span>Black &amp; Gray Tattoo Artist — Europe</span>
          <span>&copy; {new Date().getFullYear()} All rights reserved</span>
        </div>
      </footer>
      <FloatingWhatsApp />
    </>
  )
}
