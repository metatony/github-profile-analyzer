"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import navList from "@/lib/constants/nav-list";
import { ModeToggle } from "../themes/mode-toggle";
import MobileMenu from "./mobile-menu";

export default function Navbar() {
  const pathName = usePathname();
  const isHome = pathName === "/";

  return (
    <header className="sticky top-0 bg-white dark:bg-[#1F1F1F] w-full z-20 font-light shadow-sm dark:shadow-md">
      <nav
        aria-label="Primary"
        className="flex justify-between items-center p-4 container mx-auto max-w-300"
      >
        {/* Left side: Desktop logo and mobile menu icon */}
        {/* Logo displayed on desktop */}
        <Link href="/" aria-label="Go to homepage">
          <Image
            src=""
            alt=""
            width={100}
            height={100}
            className="h-12.5 w-auto"
          />
        </Link>

        <ul className="lg:flex gap-10 items-center">
          {/* Desktop Navigation */}
          {navList.map((item) => {
            return (
              <li key={item.title}>
                <Link
                  href={item.href}
                  className={`hidden lg:block paragraph-text ${
                    isHome
                      ? "text-black dark:text-white"
                      : "text-black dark:text-white"
                  }`}
                >
                  {item.title}
                </Link>
              </li>
            );
          })}

          <li className="hidden lg:block">
            <ModeToggle />
          </li>
        </ul>

        {/* Hamburger menu for mobile */}
        <div className="lg:hidden">
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
