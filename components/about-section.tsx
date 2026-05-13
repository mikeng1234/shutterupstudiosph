"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";

const FRONT_LEFT_PCT = 0.22;
const FRONT_RIGHT_PCT = 1.0;
const FRONT_NAIL_X_PCT = 0.61;
const FRONT_NAIL_Y = -56;

// Back photo offset — negative pushes it outside the stage's left edge.
// On phones the stage is narrower, so we clamp the offset to stay on-screen.
const BACK_LEFT_OFFSET_DESKTOP_PX = -96;
const BACK_LEFT_OFFSET_MOBILE_PX = -16;
const BACK_W_PCT = 0.52;
const BACK_BOTTOM_OFFSET_PX = 24;
const BACK_NAIL_DROP_PX = 48;

export function AboutSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState({ w: 0, h: 0 });
  const reduceMotion = useReducedMotion();
  const measured = stageSize.w > 0 && stageSize.h > 0;
  const backLeftOffsetPx =
    stageSize.w > 0 && stageSize.w < 480
      ? BACK_LEFT_OFFSET_MOBILE_PX
      : BACK_LEFT_OFFSET_DESKTOP_PX;

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () =>
      setStageSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 160, damping: 22, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 160, damping: 22, mass: 0.5 });

  // Mouse-driven motion. Dampen — but don't disable — under reduced motion
  // since the user is actively driving the interaction.
  const intensity = reduceMotion ? 0.35 : 1;
  const frontX = useTransform(sx, (v) => v * 28 * intensity);
  const frontY = useTransform(sy, (v) => v * 20 * intensity);
  const frontRotate = useTransform(sx, (v) => v * -4 * intensity);
  const backX = useTransform(sx, (v) => v * -16 * intensity);
  const backY = useTransform(sy, (v) => v * -10 * intensity);
  const backRotate = useTransform(sx, (v) => v * 3 * intensity);

  const fLeftRest = stageSize.w * FRONT_LEFT_PCT;
  const fRightRest = stageSize.w * FRONT_RIGHT_PCT;
  const fNailX = stageSize.w * FRONT_NAIL_X_PCT;
  const fNailY = FRONT_NAIL_Y;

  const fLeftCornerX = useTransform(frontX, (v) => fLeftRest + v);
  const fLeftCornerY = useTransform(frontY, (v) => 0 + v);
  const fRightCornerX = useTransform(frontX, (v) => fRightRest + v);
  const fRightCornerY = useTransform(frontY, (v) => 0 + v);

  const bWidth = stageSize.w * BACK_W_PCT;
  const bHeight = bWidth * (3 / 4);
  const bLeftRest = backLeftOffsetPx;
  const bRightRest = backLeftOffsetPx + bWidth;
  const bTopRest = stageSize.h + BACK_BOTTOM_OFFSET_PX - bHeight;
  const bNailX = (bLeftRest + bRightRest) / 2;
  const bNailY = bTopRest - BACK_NAIL_DROP_PX;

  const bLeftCornerX = useTransform(backX, (v) => bLeftRest + v);
  const bLeftCornerY = useTransform(backY, (v) => bTopRest + v);
  const bRightCornerX = useTransform(backX, (v) => bRightRest + v);
  const bRightCornerY = useTransform(backY, (v) => bTopRest + v);

  // Throttle to ~1 set per animation frame; getBoundingClientRect is cached
  // between frames. Always responds to mouse — user-driven, so reduced-motion
  // dampens via `intensity` rather than killing the interaction.
  const rafIdRef = useRef<number | null>(null);
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafIdRef.current != null) return;
    rafIdRef.current = requestAnimationFrame(() => {
      rafIdRef.current = null;
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
      mx.set(nx);
      my.set(ny);
    });
  };

  const handleLeave = () => {
    if (rafIdRef.current != null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="about"
      className="bg-neutral-900 py-20 text-neutral-100 sm:py-28 lg:py-32"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-2 lg:items-center lg:gap-16">
        <motion.div
          ref={stageRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xl"
          style={{ perspective: 1200 }}
        >
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300"
            style={{ overflow: "visible", opacity: measured ? 1 : 0 }}
          >
            <motion.line
              x1={fNailX}
              y1={fNailY}
              x2={fLeftCornerX}
              y2={fLeftCornerY}
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1"
            />
            <motion.line
              x1={fNailX}
              y1={fNailY}
              x2={fRightCornerX}
              y2={fRightCornerY}
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1"
            />
            <circle
              cx={fNailX}
              cy={fNailY}
              r="3"
              fill="rgba(255,255,255,0.95)"
            />
          </svg>

          <motion.div
            style={{ x: frontX, y: frontY, rotate: frontRotate }}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            className="relative ml-auto w-[78%] cursor-pointer"
          >
            <div
              className="relative overflow-hidden rounded-sm bg-neutral-800 shadow-2xl ring-8 ring-white"
              style={{ aspectRatio: "4 / 5" }}
            >
              <Image
                src="/Samples/wedding-1.jpg"
                alt="Couple at their wedding ceremony"
                fill
                sizes="(max-width: 1024px) 80vw, 40vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Back photo strings rendered AFTER the front photo so they sit on top of it */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
            style={{ overflow: "visible" }}
          >
            <motion.line
              x1={bNailX}
              y1={bNailY}
              x2={bLeftCornerX}
              y2={bLeftCornerY}
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1"
            />
            <motion.line
              x1={bNailX}
              y1={bNailY}
              x2={bRightCornerX}
              y2={bRightCornerY}
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1"
            />
            <circle
              cx={bNailX}
              cy={bNailY}
              r="3"
              fill="rgba(255,255,255,0.95)"
            />
          </svg>

          <motion.div
            style={{
              x: backX,
              y: backY,
              rotate: backRotate,
              left: backLeftOffsetPx,
              bottom: -BACK_BOTTOM_OFFSET_PX,
            }}
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            className="absolute z-10 w-[52%] cursor-pointer"
          >
            <div
              className="relative overflow-hidden rounded-sm bg-neutral-800 shadow-2xl ring-8 ring-white"
              style={{ aspectRatio: "4 / 3" }}
            >
              <Image
                src="/Samples/prenup-2.jpg"
                alt="Couple during their pre-nuptial photoshoot"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="max-w-xl pt-16 lg:pt-0"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
            More About Us
          </p>
          <h2
            id="about-heading"
            className="mt-4 text-balance font-serif text-4xl leading-tight sm:text-5xl"
          >
            Your story is our inspiration.
          </h2>
          <div className="mt-6 space-y-5 leading-relaxed text-neutral-300">
            <p>
              At Shutter UP Studios, we believe life&rsquo;s most beautiful
              chapters aren&rsquo;t just seen — they&rsquo;re felt. Our
              mission is to transform your fleeting minutes into a legacy of
              visual stories. Under the creative direction of AJ Manabat, our
              team approaches every celebration with a blend of technical
              precision and genuine wonder.
            </p>
            <p>
              Whether it&rsquo;s the quiet intimacy of an engagement or the
              vibrant energy of a family adventure, we bring an attentive eye
              and a passionate heart to everything we do. We don&rsquo;t just
              show up to your event; we immerse ourselves in your joy to
              ensure every smile and every tear is preserved with the care it
              deserves.
            </p>
          </div>
          <Link
            href="#work"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-amber-300 transition-colors hover:text-amber-200"
          >
            Learn More About Our Journey
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
