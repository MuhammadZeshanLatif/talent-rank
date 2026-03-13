"use client";
import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          {/* Logo */}
          <a href="/" className="nav-logo">
            <Image src="/talentrank-logo-1@2x.png" alt="TalentRank" width={160} height={32}
              style={{ height: 30, width: "auto" }} priority />
          </a>

          {/* Links */}
          <nav className="nav-links">
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Contact</a>
            <a href="#">FAQ</a>
            <a href="#">Blog</a>
            <a href="#">Premium Users</a>
          </nav>

          {/* Actions */}
          <div className="nav-actions">
            <button className="nav-signin">Sign In</button>
            <a href="#" className="btn-primary">Get Started</a>
            <button className="hamburger" onClick={() => setOpen(true)} aria-label="Open menu">
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile */}
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <button className="mobile-menu-close" onClick={() => setOpen(false)}>✕</button>
        <a href="#" onClick={() => setOpen(false)}>About</a>
        <a href="#" onClick={() => setOpen(false)}>Careers</a>
        <a href="#" onClick={() => setOpen(false)}>Contact</a>
        <a href="#" onClick={() => setOpen(false)}>FAQ</a>
        <a href="#" onClick={() => setOpen(false)}>Blog</a>
        <a href="#" className="btn-primary" onClick={() => setOpen(false)}>Get Started</a>
      </div>
    </>
  );
}
