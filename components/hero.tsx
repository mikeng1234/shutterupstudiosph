"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] w-full overflow-hidden"
      aria-label="Hero"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <video
          src="/hero-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60"
        />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full items-center text-white"
      >
        <div className="mx-auto flex w-full max-w-7xl px-6 sm:px-10">
          <div className="max-w-2xl [&_p,&_h1]:[text-shadow:_0_0_24px_rgba(255,255,255,0.35),_0_0_10px_rgba(255,255,255,0.55)]">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xs uppercase tracking-[0.4em] text-white/80 sm:text-sm"
            >
              Your Story, Preserved in Light
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.9 }}
              className="mt-6 text-balance font-serif text-5xl leading-[1.05] sm:text-6xl md:text-7xl"
            >
              Capturing the heartbeat of every moment.
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mt-6 max-w-xl space-y-4 text-sm leading-relaxed text-white/90 sm:text-base"
            >
              <p>
                Life is made of fleeting seconds — the quiet glances, the
                shared laughter, and the tears that tell your story. At
                Shutter UP Studios, we believe these moments deserve to be
                timeless.
              </p>
              <p>
                From life&rsquo;s biggest celebrations to your most personal
                milestones, we don&rsquo;t just record events; we preserve the
                soul and essence of your journey. Through our lens, your
                memories become simple, beautiful treasures to hold onto
                forever.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <Button
                asChild
                size="lg"
                className="h-12 rounded-full px-8 bg-white text-neutral-900 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.6)] transition-all duration-200 hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.7)]"
              >
                <Link href="#work">View Portfolio</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full px-8 border-white/50 bg-white/10 text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 hover:text-white hover:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.6)]"
              >
                <Link href="#contact">Book a Session</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
