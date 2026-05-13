"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { Service } from "@/lib/data";

const SLIDES = [
  { src: "/Samples/whatweoffer/event-10.jpg", alt: "" },
  { src: "/Samples/whatweoffer/event-11.jpg", alt: "" },
  { src: "/Samples/whatweoffer/festival-1.jpg", alt: "" },
  { src: "/Samples/whatweoffer/festival-2.jpg", alt: "" },
  { src: "/Samples/whatweoffer/festival-3.jpg", alt: "" },
  { src: "/Samples/whatweoffer/festival-4.jpg", alt: "" },
  { src: "/Samples/whatweoffer/festival-6.jpg", alt: "" },
];

const SLIDE_DURATION_MS = 6000;

export function ServicesSection({ services }: { services: Service[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const reduceMotion = useReducedMotion();

  // Pause slideshow when off-screen — saves CPU + GPU on long pages.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion || !inView) return;
    const id = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setIndex((i) => (i + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion, inView]);

  // Parallax: as the section scrolls through the viewport, drift the
  // background slideshow vertically at a slower rate than the content.
  // Skipped entirely under prefers-reduced-motion.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxRange = reduceMotion ? ["0%", "0%"] : ["-10%", "10%"];
  const parallaxY = useTransform(scrollYProgress, [0, 1], parallaxRange);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative overflow-hidden bg-neutral-950 py-24 text-neutral-100 sm:py-32"
      aria-labelledby="services-heading"
    >
      {/* Background slideshow with dolly + crossfade + scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: parallaxY }}
        className="absolute -top-[10%] -bottom-[10%] left-0 right-0"
      >
        <AnimatePresence>
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.2, x: "0%" }}
            animate={{ opacity: 1, scale: 1.2, x: "-6%" }}
            exit={{ opacity: 0, scale: 1.2, x: "-6%" }}
            transition={{
              opacity: { duration: 1.4, ease: "easeInOut" },
              x: { duration: SLIDE_DURATION_MS / 1000 + 1.4, ease: "linear" },
              scale: { duration: 0 },
            }}
            className="absolute inset-0"
          >
            <Image
              src={SLIDES[index].src}
              alt={SLIDES[index].alt}
              fill
              sizes="100vw"
              priority={index === 0}
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        {/* Darkening overlay so content stays readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/85" />
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-4">
        <header className="mb-16 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-300">
            What we offer
          </p>
          <h2
            id="services-heading"
            className="mt-3 text-balance text-4xl sm:text-5xl"
          >
            Services tailored to your story.
          </h2>
        </header>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li
              key={s.id}
              className="border-b border-white/10 bg-neutral-950/70 p-8 backdrop-blur-md transition-colors hover:bg-neutral-900/80 sm:border-r sm:p-10 sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0"
            >
              <span className="text-xs uppercase tracking-widest text-neutral-300">
                {s.tag}
              </span>
              <h3 className="mt-4 text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-200">
                {s.description}
              </p>
              <p className="mt-6 font-serif text-lg text-white">{s.priceFrom}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
