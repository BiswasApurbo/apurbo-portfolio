"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/publications", label: "Publications" },
  { href: "/reviewer", label: "Reviewer" },
  { href: "/education", label: "Education" },
  { href: "/awards", label: "Awards" },
  { href: "/certifications", label: "Certifications" },
  { href: "/skills", label: "Skills" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export default function SiteNav() {
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Safari reports negative values while bouncing at the top of the page;
      // without the clamp, settling back to 0 looks like scrolling down.
      const scrollY = Math.max(window.scrollY, 0);
      setShowNav(scrollY <= lastScrollY);
      setLastScrollY(scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <header
        className={`fixed top-0 right-0 w-full md:w-[calc(100%-max(28%,340px))] px-6 md:px-8 lg:px-4 xl:px-6 min-[1440px]:px-16 py-6 md:py-8 flex justify-end items-center text-sm font-medium transition duration-300 z-50 ${
          showNav || mobileOpen ? "translate-y-0" : "-translate-y-full"
        } ${lastScrollY > 0 ? "bg-white shadow-sm" : ""}`}
      >
        {/* DESKTOP NAV */}
        <div className="hidden md:flex max-w-full flex-wrap justify-end gap-x-4 gap-y-2 lg:w-full lg:flex-nowrap lg:justify-between lg:gap-x-2 lg:text-xs xl:w-auto xl:justify-end xl:gap-x-4 xl:text-sm min-[1440px]:gap-x-5">
          <NavLinks />
        </div>

        {/* MOBILE HAMBURGER */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="md:hidden"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {mobileOpen && (
        <div className="md:hidden fixed top-16 left-0 w-full bg-white border-t border-slate-200 shadow-md flex flex-col px-6 py-4 gap-4 text-sm z-40">
          <NavLinks onNavigate={() => setMobileOpen(false)} />
        </div>
      )}
    </>
  );
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return navLinks.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      onClick={onNavigate}
      className="text-slate-700 hover:text-black transition duration-200"
    >
      {label}
    </Link>
  ));
}
