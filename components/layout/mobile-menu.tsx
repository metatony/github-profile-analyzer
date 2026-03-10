"use client";

import React, { useEffect, useState } from "react";
import { Squash as Hamburger } from "hamburger-react";
import Link from "next/link";
import navList from "@/lib/constants/nav-list";
import { ModeToggle } from "../themes/mode-toggle";

export default function MobileMenu() {
  const [isOpen, setOpen] = useState(false);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div aria-label="Mobile" className="lg:hidden">
      {/* Hamburger button */}
      <div className="relative z-50">
        <Hamburger
          toggled={isOpen}
          toggle={setOpen}
          size={20}
          direction="right"
          color="var(--hamburger-color)"
          duration={0.35}
          rounded
        />
      </div>

      {/* Overlay  */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${
            isOpen ? "opacity-100 bg-black/40 " : "opacity-0"
          }`}
        />

        {/* Sliding panel */}
        <aside
          className={`absolute top-0 right-0 h-full w-full max-w-[80%] bg-white dark:bg-[#1F1F1F] shadow-xl backdrop-blur-md transform transition-transform duration-300 ease-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
        >
          <ul className="flex flex-col gap-2 p-6 pt-20 text-sm">
            {navList.map((item) => (
              <li key={item.title}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3 font-medium paragraph-text  hover:bg-black/5"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center space-x-2 px-10">
            <ModeToggle />
          </div>
        </aside>
      </div>
    </div>
  );
}
