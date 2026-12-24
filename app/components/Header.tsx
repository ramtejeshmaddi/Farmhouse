"use client";

import { useEffect, useState } from "react";
import Brand from "./Brand";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - previousScrollY;

      if (menuOpen || currentScrollY <= 10) {
        setHeaderVisible(true);
        previousScrollY = currentScrollY;
        return;
      }

      if (Math.abs(scrollDifference) > 5) {
        setHeaderVisible(scrollDifference < 0);
        previousScrollY = currentScrollY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  return (
    <header className={headerVisible ? "site-header" : "site-header site-header-hidden"}>
      <Brand priority />
      <button
        className="menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
        <a href="#activities" onClick={() => setMenuOpen(false)}>Activities</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        <a className="nav-book" href="#contact" onClick={() => setMenuOpen(false)}>Book Now</a>
      </nav>
    </header>
  );
}
