"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { GalleryItem } from "@/lib/data";

const VISIBLE_CARDS = 4;
const SWIPE_DISTANCE_THRESHOLD = 120;
const SWIPE_VELOCITY_THRESHOLD = 500;

interface Props {
  items: GalleryItem[];
  showHint?: boolean;
}

export function PhotoStack({ items, showHint = true }: Props) {
  const [stack, setStack] = useState(items);

  // Re-sync stack whenever the source items change (e.g., category switch).
  useEffect(() => {
    setStack(items);
  }, [items]);

  const [animating, setAnimating] = useState(false);

  const sendToBack = () => {
    if (animating) return;
    setAnimating(true);
    setStack((prev) => {
      if (prev.length < 2) return prev;
      const [first, ...rest] = prev;
      return [...rest, first];
    });
    window.setTimeout(() => setAnimating(false), 380);
  };

  const sendToFront = () => {
    if (animating) return;
    setAnimating(true);
    setStack((prev) => {
      if (prev.length < 2) return prev;
      const last = prev[prev.length - 1];
      return [last, ...prev.slice(0, -1)];
    });
    window.setTimeout(() => setAnimating(false), 380);
  };

  const top = stack[0];

  return (
    <div className="flex flex-col items-center gap-8">
      <div
        className="relative w-full max-w-lg select-none"
        style={{ aspectRatio: "3 / 4" }}
        aria-label="Photo gallery — drag the top photo to flip through"
      >
        {/* SR-only announcement when the top photo changes */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {top ? `Showing photo: ${top.alt}` : ""}
        </p>
        <AnimatePresence>
          {stack.slice(0, VISIBLE_CARDS).map((item, idx) => {
            const isTop = idx === 0;
            const restRotate =
              (idx === 0 ? 0 : (idx % 2 === 0 ? -1 : 1) * (idx * 1.8));

            return (
              <motion.figure
                key={item.id}
                drag={isTop && !animating ? "x" : false}
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={0.6}
                whileTap={isTop ? { cursor: "grabbing" } : undefined}
                onDragEnd={(_, info) => {
                  if (
                    Math.abs(info.offset.x) > SWIPE_DISTANCE_THRESHOLD ||
                    Math.abs(info.velocity.x) > SWIPE_VELOCITY_THRESHOLD
                  ) {
                    sendToBack();
                  }
                }}
                initial={{ opacity: 0, scale: 0.92, y: 40 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: idx * 6,
                  rotate: restRotate,
                  scale: 1 - idx * 0.03,
                }}
                exit={{
                  x: 480,
                  rotate: 22,
                  opacity: 0,
                  transition: { duration: 0.35, ease: "easeIn" },
                }}
                transition={{ type: "spring", stiffness: 200, damping: 26 }}
                style={{
                  zIndex: VISIBLE_CARDS - idx,
                  touchAction: isTop ? "pan-y" : "auto",
                }}
                className={`absolute inset-0 overflow-hidden rounded-sm bg-neutral-100 shadow-2xl ring-[6px] ring-white ${
                  isTop ? "cursor-grab active:cursor-grabbing" : ""
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 28rem"
                  className="pointer-events-none select-none object-cover"
                  draggable={false}
                  priority={idx === 0}
                />
                {item.caption && isTop && (
                  <figcaption className="absolute inset-x-0 bottom-0 line-clamp-2 break-words bg-gradient-to-t from-black/70 to-transparent px-5 py-4 text-xs uppercase tracking-[0.25em] text-white">
                    {item.caption}
                  </figcaption>
                )}
              </motion.figure>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={sendToFront}
          aria-label="Previous photo"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 transition-colors hover:bg-neutral-100"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        {showHint && (
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
            Drag or use the arrows
          </p>
        )}
        <button
          type="button"
          onClick={sendToBack}
          aria-label="Next photo"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 transition-colors hover:bg-neutral-100"
        >
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
