"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { PhotoStack } from "@/components/photo-stack";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  galleryCategories,
  type GalleryCategory,
  type GalleryItem,
} from "@/lib/data";

interface Props {
  items: GalleryItem[];
}

export function GalleryGrid({ items }: Props) {
  const cards = useMemo(() => {
    return galleryCategories
      .map((cat) => ({
        ...cat,
        items: items.filter((i) => i.category === cat.id),
      }))
      .filter((c) => c.items.length > 0);
  }, [items]);

  const [openCategory, setOpenCategory] = useState<GalleryCategory | null>(
    null
  );
  const openCard = cards.find((c) => c.id === openCategory) ?? null;

  return (
    <>
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {cards.map((card) => (
          <DeckCard
            key={card.id}
            label={card.label}
            count={card.items.length}
            previews={card.items.slice(0, 3)}
            onOpen={() => setOpenCategory(card.id)}
          />
        ))}
      </div>

      <Dialog
        open={openCategory !== null}
        onOpenChange={(open) => !open && setOpenCategory(null)}
      >
        <DialogContent>
          {openCard && (
            <>
              <DialogTitle>{openCard.label}</DialogTitle>
              <DialogDescription className="mt-1">
                {openCard.items.length} photo
                {openCard.items.length === 1 ? "" : "s"} — drag the top card or
                use the arrows to flip through.
              </DialogDescription>
              <div className="mt-6">
                <PhotoStack key={openCard.id} items={openCard.items} />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

interface DeckCardProps {
  label: string;
  count: number;
  previews: GalleryItem[];
  onOpen: () => void;
}

function DeckCard({ label, count, previews, onOpen }: DeckCardProps) {
  const top = previews[0];
  if (!top) return null;

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group flex flex-col items-center gap-6 rounded-lg p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
      aria-label={`Open ${label} gallery (${count} photos)`}
    >
      <p className="text-xs font-medium uppercase tracking-[0.28em] text-neutral-500">
        {label}
      </p>

      <div
        className="relative w-full max-w-xs"
        style={{ aspectRatio: "3 / 4" }}
      >
        {previews.slice(0, 3).reverse().map((item, idx, arr) => {
          const realIdx = arr.length - 1 - idx;
          const offset = realIdx * 8;
          const rotate = realIdx === 0 ? 0 : realIdx % 2 === 0 ? -2 : 2.5;
          return (
            <motion.div
              key={item.id}
              initial={false}
              animate={{
                x: offset,
                y: offset,
                rotate,
                scale: 1 - realIdx * 0.03,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              style={{ zIndex: arr.length - realIdx }}
              className="absolute inset-0 overflow-hidden rounded-sm bg-neutral-100 shadow-xl ring-[6px] ring-white"
            >
              <Image
                src={item.src}
                alt={realIdx === 0 ? item.alt : ""}
                fill
                sizes="(max-width: 640px) 80vw, 20rem"
                className="object-cover"
              />
              {realIdx === 0 && (
                <>
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 via-black/25 to-transparent transition-opacity duration-300 group-hover:from-black/75" />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-4 text-xs uppercase tracking-[0.25em] text-white transition-transform duration-300 group-hover:-translate-y-0.5">
                    View {count} photo{count === 1 ? "" : "s"} →
                  </span>
                </>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.button>
  );
}
