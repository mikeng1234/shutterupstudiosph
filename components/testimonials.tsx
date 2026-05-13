"use client";

import { motion } from "framer-motion";
import type { Testimonial } from "@/lib/data";

export function Testimonials({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  return (
    <section
      id="testimonials"
      className="mx-auto max-w-7xl px-4 py-24 sm:py-32"
      aria-labelledby="testi-heading"
    >
      <h2 id="testi-heading" className="sr-only">
        Client testimonials
      </h2>
      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.blockquote
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="border-l-2 border-neutral-300 pl-6"
          >
            <p className="font-serif text-xl leading-relaxed text-neutral-800">
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer className="mt-4 text-sm text-neutral-500">
              — {t.name}, <cite className="not-italic">{t.event}</cite>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}
