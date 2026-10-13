import React, { useState, useRef, useLayoutEffect } from "react";
import gsap from "gsap";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef(null);
  const menuRef = useRef(null);
  const menuTimeline = useRef(null);

  const navLinks = [
    { name: "Programs", href: "#programs" },
    { name: "Gallery", href: "#gallery" },
    { name: "Plans", href: "#plans" },
  ];

  // Navbar entrance animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".nav-logo", {
        y: -25,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".nav-link", {
        y: -15,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        delay: 0.15,
        ease: "power3.out",
      });

      gsap.from(".nav-cta", {
        scale: 0.85,
        opacity: 0,
        duration: 0.6,
        delay: 0.4,
        ease: "back.out(1.7)",
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  // Navbar background on scroll
  useLayoutEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Mobile menu animation
  useLayoutEffect(() => {
    if (!menuRef.current) return;

    const ctx = gsap.context(() => {
      if (isOpen) {
        menuTimeline.current = gsap.timeline();

        menuTimeline.current
          .fromTo(
            menuRef.current,
            {
              height: 0,
              opacity: 0,
            },
            {
              height: "auto",
              opacity: 1,
              duration: 0.35,
              ease: "power3.out",
            }
          )
          .from(
            ".mobile-nav-link",
            {
              x: -20,
              opacity: 0,
              duration: 0.3,
              stagger: 0.08,
              ease: "power2.out",
            },
            "-=0.1"
          );
      }
    }, navRef);

    return () => {
      ctx.revert();
      menuTimeline.current = null;
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  const handleButtonEnter = (event) => {
    gsap.to(event.currentTarget, {
      scale: 1.04,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  const handleButtonLeave = (event) => {
    gsap.to(event.currentTarget, {
      scale: 1,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  return (
    <nav
      ref={navRef}
      className={`sticky top-0 z-50 w-full border-b px-5 py-4 text-white transition-all duration-300 sm:px-8 ${
        scrolled
          ? "border-white/10 bg-[#080b08]/95 shadow-xl shadow-black/20 backdrop-blur-xl"
          : "border-white/[0.06] bg-[#080b08]/75 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="nav-logo group flex items-center gap-3"
          onClick={closeMenu}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-400 text-xl font-black text-black shadow-lg shadow-green-400/20 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            F
          </span>

          <span className="flex flex-col">
            <span className="text-lg font-black uppercase tracking-[0.15em]">
              FIT<span className="text-green-400">ZONE</span>
            </span>

            <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Train Beyond Limits
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex lg:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="nav-link group relative py-2 text-sm font-medium text-zinc-300 transition-colors duration-300 hover:text-white"
            >
              {link.name}

              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-green-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#book"
            onMouseEnter={handleButtonEnter}
            onMouseLeave={handleButtonLeave}
            className="nav-cta hidden items-center gap-2 rounded-full bg-green-400 px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-black shadow-lg shadow-green-400/10 transition-colors hover:bg-green-300 sm:inline-flex"
          >
            Free Trial
            <span className="text-base">↗</span>
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-xl transition-colors hover:border-green-400/50 hover:text-green-400 md:hidden"
          >
            <span
              className={`transition-transform duration-300 ${
                isOpen ? "rotate-90" : "rotate-0"
              }`}
            >
              {isOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        ref={menuRef}
        className={`absolute left-0 right-0 top-full overflow-hidden border-b border-white/10 bg-[#080b08]/[0.98] shadow-2xl backdrop-blur-xl md:hidden ${
          isOpen ? "block" : "hidden"
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-5">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className="mobile-nav-link flex items-center justify-between rounded-xl px-4 py-4 text-sm font-semibold text-zinc-300 transition-colors hover:bg-green-400/10 hover:text-green-400"
            >
              <span>{link.name}</span>

              <span className="text-green-400">
                0{index + 1} ↗
              </span>
            </a>
          ))}

          <a
            href="#book"
            onClick={closeMenu}
            className="mobile-nav-link mt-3 flex items-center justify-center gap-2 rounded-xl bg-green-400 px-5 py-4 text-sm font-extrabold uppercase tracking-wider text-black transition-colors hover:bg-green-300"
          >
            Book Your Free Trial
            <span>→</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

