"use client";

import { useEffect, useState } from "react";

export function FloatingMessenger() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      // Show once the user has scrolled roughly past the hero (100svh).
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <a
      href="https://m.me/ShutterupStudios08"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on Facebook Messenger"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-neutral-950 text-white shadow-[0_12px_32px_-8px_rgba(0,0,0,0.55)] ring-1 ring-white/10 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-[0_18px_42px_-10px_rgba(0,0,0,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-8 sm:right-8 sm:h-16 sm:w-16 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-7 w-7 sm:h-8 sm:w-8"
      >
        <path d="M12 2C6.48 2 2 6.21 2 11.4c0 2.95 1.46 5.59 3.74 7.32V22l3.42-1.88c.91.25 1.87.38 2.84.38 5.52 0 10-4.21 10-9.5S17.52 2 12 2zm1 12.66l-2.54-2.71L5.5 14.66 11.46 9l2.6 2.71L19.02 9l-6.02 5.66z" />
      </svg>
      <span className="sr-only">Message us on Facebook Messenger</span>
    </a>
  );
}
