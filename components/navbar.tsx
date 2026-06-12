"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav
      className="
        fixed
        top-5
        left-1/2
        -translate-x-1/2

        w-[92%]
        max-w-6xl

        rounded-[32px]
        overflow-hidden

        border
        border-white/10

        bg-black/90
        backdrop-blur-xl

        z-50
      "
    >
      {/* Navbar Header */}
      <div
        className="
          flex
          items-center
          justify-between

          h-16
          px-6
          lg:px-8
        "
      >
        {/* Logo */}
        <a
          href="#top"
          onClick={closeMenu}
          className="
            font-bold
            text-2xl

            hover:text-violet-400
            transition
          "
        >
          MT.
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex gap-10 text-[15px]">
          <a
            href="#about"
            className="text-white/70 hover:text-white transition"
          >
            About
          </a>

          <a
            href="#capabilities"
            className="text-white/70 hover:text-white transition"
          >
            Capabilities
          </a>

          <a
            href="#experience"
            className="text-white/70 hover:text-white transition"
          >
            Experience
          </a>

          <a
            href="#tools"
            className="text-white/70 hover:text-white transition"
          >
            Tools
          </a>
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="
            hidden
            lg:inline-flex

            items-center
            justify-center

            h-10
            px-5

            rounded-full

            bg-white
            text-black

            font-medium

            hover:bg-white/90
            transition
          "
        >
          Let&apos;s Talk
        </a>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="
            lg:hidden
            flex
            items-center
            justify-center
          "
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div
          className="
            lg:hidden

            border-t
            border-white/10

            bg-black

            px-6
            py-6

            flex
            flex-col
            gap-5
          "
        >
          <a
            href="#about"
            onClick={closeMenu}
            className="text-white/70 hover:text-white transition"
          >
            About
          </a>

          <a
            href="#expertise"
            onClick={closeMenu}
            className="text-white/70 hover:text-white transition"
          >
            Expertise
          </a>

          <a
            href="#experience"
            onClick={closeMenu}
            className="text-white/70 hover:text-white transition"
          >
            Experience
          </a>

          <a
            href="#tools"
            onClick={closeMenu}
            className="text-white/70 hover:text-white transition"
          >
            Tools
          </a>

          <a
            href="#contact"
            onClick={closeMenu}
            className="
              mt-2

              h-11

              inline-flex
              items-center
              justify-center

              rounded-full

              bg-white
              text-black

              font-medium

              hover:bg-white/90
              transition
            "
          >
            Let&apos;s Talk
          </a>
        </div>
      )}
    </nav>
  );
}