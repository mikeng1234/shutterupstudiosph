import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { AboutSection } from "@/components/about-section";
import { GalleryGrid } from "@/components/gallery-grid";
import { LogoMarquee } from "@/components/logo-marquee";
import { ServicesSection } from "@/components/services-section";
import { Testimonials } from "@/components/testimonials";
import { CtaSection } from "@/components/cta-section";
import { SiteFooter } from "@/components/site-footer";
import { FloatingMessenger } from "@/components/floating-messenger";
import { galleryItems, services, testimonials } from "@/lib/data";

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main
        id="main"
        tabIndex={-1}
        className="overflow-x-hidden focus:outline-none"
      >
        <Hero />
        <AboutSection />
        <section
          id="work"
          className="px-4 py-24 sm:py-32"
          aria-labelledby="work-heading"
        >
          <header className="mx-auto mb-12 max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                Selected Work
              </p>
              <h2
                id="work-heading"
                className="mt-3 text-balance text-4xl sm:text-5xl"
              >
                Moments, framed for forever.
              </h2>
            </div>
          </header>
          <div className="mx-auto max-w-7xl">
            <GalleryGrid items={galleryItems} />
          </div>
        </section>
        <LogoMarquee />
        <ServicesSection services={services} />
        <Testimonials testimonials={testimonials} />
        <CtaSection />
      </main>
      <SiteFooter />
      <FloatingMessenger />
    </>
  );
}
