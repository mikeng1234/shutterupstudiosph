"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface Logo {
  src: string;
  alt: string;
}

const LOGOS: Logo[] = [
  { src: "/companies/san-miguel.png", alt: "San Miguel Corporation" },
  { src: "/companies/rebisco.png", alt: "Rebisco" },
  { src: "/companies/dmci.png", alt: "DMCI Homes" },
  { src: "/companies/smdc.png", alt: "SMDC" },
  { src: "/companies/pacific-plaza.png", alt: "Pacific Plaza Towers" },
  { src: "/companies/sotogrande.png", alt: "Sotogrande" },
  { src: "/companies/bingo-plus.png", alt: "BingoPlus" },
  { src: "/companies/asialink.png", alt: "Asialink Finance" },
  { src: "/companies/fibercom.png", alt: "Fibercom" },
  { src: "/companies/data-lake.png", alt: "Data Lake" },
  { src: "/companies/dentacare.png", alt: "Dentacare" },
  { src: "/companies/GreenGSM.png", alt: "GreenGSM" },
];

const DURATION_MS = 40000;

export function LogoMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const elapsedRef = useRef(0);
  const lastTickRef = useRef<number | null>(null);
  const pausedRef = useRef(false);
  const inViewRef = useRef(false);

  // Only run the rAF loop while the marquee is visible on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        // Drop will-change when off-screen — the layer is expensive to keep.
        if (trackRef.current) {
          trackRef.current.style.willChange = entry.isIntersecting
            ? "transform"
            : "auto";
        }
        // Reset lastTick so we don't accumulate a giant dt when returning.
        if (entry.isIntersecting) lastTickRef.current = null;
      },
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let raf = 0;

    const tick = (now: number) => {
      if (!inViewRef.current) {
        raf = requestAnimationFrame(tick);
        return;
      }
      if (lastTickRef.current == null) lastTickRef.current = now;
      const dt = now - lastTickRef.current;
      lastTickRef.current = now;

      if (!pausedRef.current) {
        elapsedRef.current = (elapsedRef.current + dt) % DURATION_MS;
      }

      const progress = elapsedRef.current / DURATION_MS;
      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(${-progress * 50}%)`;
      }

      raf = requestAnimationFrame(tick);
    };

    // When the tab becomes visible again, advance elapsedRef by the real
    // monotonic time that passed while hidden — so the marquee appears to
    // have kept moving. Using performance.now() throughout keeps a single
    // monotonic time source (Date.now is wall-clock, can jump on system
    // clock changes).
    let hiddenAt: number | null = null;
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        hiddenAt = performance.now();
      } else if (hiddenAt != null) {
        const offlineMs = performance.now() - hiddenAt;
        elapsedRef.current =
          (elapsedRef.current + offlineMs) % DURATION_MS;
        hiddenAt = null;
        lastTickRef.current = null;
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="logos-heading"
      className="border-y border-neutral-200 bg-neutral-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <h2
          id="logos-heading"
          className="text-center text-xs uppercase tracking-[0.3em] text-neutral-500"
        >
          Trusted by leading brands
        </h2>

        <div
          className="group relative mt-10 overflow-hidden"
          onMouseEnter={() => (pausedRef.current = true)}
          onMouseLeave={() => (pausedRef.current = false)}
          onFocusCapture={() => (pausedRef.current = true)}
          onBlurCapture={() => (pausedRef.current = false)}
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div
            ref={trackRef}
            className="flex w-max"
            style={{ transform: "translateX(0)" }}
          >
            <ul className="flex shrink-0 items-center gap-16 pr-16">
              {LOGOS.map((logo) => (
                <li
                  key={`a-${logo.src}`}
                  className="relative flex h-14 w-32 items-center justify-center sm:h-16 sm:w-40"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    fill
                    sizes="(max-width: 640px) 8rem, 10rem"
                    className="object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                  />
                </li>
              ))}
            </ul>
            <ul
              aria-hidden="true"
              className="flex shrink-0 items-center gap-16 pr-16"
            >
              {LOGOS.map((logo) => (
                <li
                  key={`b-${logo.src}`}
                  className="relative flex h-14 w-32 items-center justify-center sm:h-16 sm:w-40"
                >
                  <Image
                    src={logo.src}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 8rem, 10rem"
                    className="object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
