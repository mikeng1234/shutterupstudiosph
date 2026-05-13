"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#testimonials", label: "Stories" },
  { href: "#contact", label: "Contact" },
];

const DARK = "#10100e";
const LIGHT = "#efeff1";
const TEXT_DARK = "#111111";
const TEXT_LIGHT = "#ffffff";
const TRANSITION = { duration: 0.7, ease: "easeOut" } as const;

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);

  // Hysteresis: cross down at 56, back up at 40, so the header doesn't
  // flicker between states when the user scrolls precisely at the threshold.
  useMotionValueEvent(scrollY, "change", (v) => {
    setSolid((wasSolid) => (wasSolid ? v >= 40 : v > 56));
  });

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* Background — dark base; a skewed light "blade" sweeps in from the left
          like a camera shutter, echoing the brand mark's diagonal slash. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ backgroundColor: DARK }}
      >
        <motion.div
          className="absolute top-0 bottom-0 origin-left"
          style={{
            backgroundColor: LIGHT,
            left: "-15%",
            right: "-15%",
          }}
          initial={false}
          animate={{ scaleX: solid ? 1 : 0, skewX: -18 }}
          transition={{ duration: 0.6, ease: [0.85, 0, 0.15, 1] }}
        />
        <motion.div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{ backgroundColor: "rgba(0,0,0,0.08)" }}
          initial={false}
          animate={{ opacity: solid ? 1 : 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary"
        className="relative z-10 mx-auto flex h-16 max-w-7xl items-center justify-between px-4"
      >
        {/* Logo + wordmark */}
        <Link
          href="/"
          aria-label="Shutter UP Studios — Home"
          className="flex items-center gap-3"
        >
          <span className="relative block h-12 w-12 sm:h-14 sm:w-14">
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: solid ? 0 : 1 }}
              transition={TRANSITION}
            >
              <Image
                src="/logo-dark.png"
                alt=""
                width={120}
                height={120}
                priority
                className="h-full w-full object-contain"
              />
            </motion.div>
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: solid ? 1 : 0 }}
              transition={TRANSITION}
            >
              <Image
                src="/logo-light.png"
                alt=""
                width={120}
                height={120}
                priority
                className="h-full w-full object-contain"
              />
            </motion.div>
          </span>
          <motion.span
            className="font-display text-xs font-medium uppercase tracking-[0.22em] sm:text-sm sm:tracking-[0.28em]"
            initial={false}
            animate={{ color: solid ? TEXT_DARK : TEXT_LIGHT }}
            transition={TRANSITION}
          >
            Shutter Up Studios
          </motion.span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV.map((item) => (
            <li key={item.href}>
              <motion.div
                initial={false}
                animate={{ color: solid ? TEXT_DARK : TEXT_LIGHT }}
                transition={TRANSITION}
              >
                <Link
                  href={item.href}
                  className="text-sm transition-opacity hover:opacity-70"
                >
                  {item.label}
                </Link>
              </motion.div>
            </li>
          ))}
          <li>
            <motion.div
              initial={false}
              animate={{
                backgroundColor: solid ? "#171717" : "#ffffff",
                color: solid ? "#ffffff" : "#111111",
              }}
              transition={TRANSITION}
              className="rounded-full"
            >
              <Button
                asChild
                size="sm"
                className="rounded-full bg-transparent px-5 text-inherit hover:bg-transparent hover:opacity-90"
              >
                <Link href="#contact">Book a Session</Link>
              </Button>
            </motion.div>
          </li>
        </ul>

        {/* Mobile menu trigger */}
        <Sheet>
          <SheetTrigger asChild>
            <motion.button
              type="button"
              aria-label="Open menu"
              initial={false}
              animate={{ color: solid ? TEXT_DARK : TEXT_LIGHT }}
              transition={TRANSITION}
              className={cn(
                "md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md",
                "hover:bg-black/5"
              )}
            >
              <Menu className="h-6 w-6" />
            </motion.button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:max-w-sm">
            <SheetTitle className="font-serif text-2xl">Menu</SheetTitle>
            <SheetDescription className="sr-only">
              Site navigation links and Book a Session call to action.
            </SheetDescription>
            <ul className="mt-8 space-y-2">
              {NAV.map((item) => (
                <li key={item.href}>
                  <SheetClose asChild>
                    <Link
                      href={item.href}
                      className="block rounded-lg px-3 py-3 text-lg hover:bg-neutral-100"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                </li>
              ))}
              <li className="pt-4">
                <SheetClose asChild>
                  <Button asChild className="w-full h-12 rounded-full">
                    <Link href="#contact">Book a Session</Link>
                  </Button>
                </SheetClose>
              </li>
            </ul>
          </SheetContent>
        </Sheet>
      </nav>
    </motion.header>
  );
}
