import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

const Hero = () => {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".hero-badge", {
        y: 25,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".hero-title-line",
          {
            y: 70,
            opacity: 0,
            rotateX: -25,
            duration: 0.9,
            stagger: 0.18,
          },
          "-=0.3"
        )
        .from(
          ".hero-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.4"
        )
        .from(
          ".hero-buttons",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.35"
        )
        .from(
          ".hero-stats",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12,
          },
          "-=0.25"
        )
        .from(
          ".hero-visual",
          {
            scale: 0.92,
            opacity: 0,
            duration: 1,
          },
          "-=0.9"
        );

      // Floating background glow
      gsap.to(".hero-glow", {
        y: -25,
        x: 15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.7,
      });

      // Gentle floating visual
      gsap.to(".hero-visual", {
        y: -8,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.5,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleButtonEnter = (event) => {
    gsap.to(event.currentTarget, {
      scale: 1.04,
      y: -3,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  const handleButtonLeave = (event) => {
    gsap.to(event.currentTarget, {
      scale: 1,
      y: 0,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  return (
    <section
      ref={heroRef}
      className="relative isolate overflow-hidden bg-[#080b08] px-5 py-24 text-white sm:px-8 md:py-32 lg:py-36"
    >
      {/* Background glows */}
      <div className="hero-glow pointer-events-none absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-green-500/20 blur-[120px]" />

      <div className="hero-glow pointer-events-none absolute -right-20 top-40 -z-10 h-96 w-96 rounded-full bg-amber-500/15 blur-[140px]" />

      {/* Subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
          maskImage:
            "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-10">
        {/* Left Content */}
        <div className="relative z-10 text-center lg:text-left">
          {/* Badge */}
          <div className="hero-badge mb-7 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/[0.08] px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-300">
              Shape Your Destiny
            </span>
          </div>

          {/* Heading */}
          <h1 className="mb-7 text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-7xl xl:text-[82px]">
            <span className="hero-title-line block">
              Transform
            </span>

            <span className="hero-title-line mt-2 block">
              Your Body.
            </span>

            <span className="hero-title-line mt-3 block bg-gradient-to-r from-green-400 via-lime-300 to-amber-400 bg-clip-text pb-2 text-transparent">
              Evolve Your Mind.
            </span>
          </h1>

          {/* Description */}
          <p className="hero-description mx-auto mb-9 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8 lg:mx-0">
            Premium fitness equipment, expert coaching, and a community
            built to push your limits. Your strongest version starts here.
          </p>

          {/* CTA Buttons */}
          <div className="hero-buttons flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#book"
              onMouseEnter={handleButtonEnter}
              onMouseLeave={handleButtonLeave}
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-green-400 px-8 py-4 font-extrabold text-black shadow-lg shadow-green-500/20 transition-colors hover:bg-green-300"
            >
              Start Your Journey
              <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#pricing"
              onMouseEnter={handleButtonEnter}
              onMouseLeave={handleButtonLeave}
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-8 py-4 font-bold text-white backdrop-blur-sm transition-colors hover:border-amber-400/60 hover:bg-amber-400/10"
            >
              Explore Membership
              <span className="text-amber-400">↗</span>
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 border-t border-white/10 pt-8 sm:gap-12 lg:justify-start">
            <div className="hero-stats">
              <p className="text-3xl font-black">
                500<span className="text-green-400">+</span>
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">
                Active Members
              </p>
            </div>

            <div className="hero-stats">
              <p className="text-3xl font-black">
                15<span className="text-green-400">+</span>
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">
                Expert Trainers
              </p>
            </div>

            <div className="hero-stats">
              <p className="text-3xl font-black">
                24<span className="text-green-400">/7</span>
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">
                Your Mindset
              </p>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="hero-visual relative mx-auto w-full max-w-lg">
          {/* Image glow */}
          <div className="pointer-events-none absolute inset-10 rounded-full bg-green-400/20 blur-[90px]" />

          {/* Main image */}
          <div className="relative aspect-[4/5] max-h-[570px] overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900 shadow-2xl shadow-black/50">
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=90"
              alt="Modern premium fitness gym"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />

            {/* Image overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/10" />

            <div className="absolute inset-0 bg-gradient-to-r from-green-950/20 to-transparent" />

            {/* Top label */}
            <div className="absolute left-5 right-5 top-5 flex items-center justify-between sm:left-7 sm:right-7 sm:top-7">
              <span className="rounded-full border border-white/20 bg-black/30 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-md">
                Premium Fitness
              </span>

              <span className="text-2xl text-green-400">✳</span>
            </div>

            {/* Bottom card */}
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-black/50 p-5 backdrop-blur-xl sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-green-400">
                No Limits. Just Progress.
              </p>

              <h2 className="text-2xl font-black uppercase sm:text-3xl">
                Become Unstoppable.
              </h2>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-xs text-zinc-300">
                  YOUR FITNESS. YOUR RULES.
                </span>

                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-400 text-xl text-black">
                  ↗
                </span>
              </div>
            </div>
          </div>

          {/* Floating experience badge */}
          <div className="absolute -left-3 top-1/4 rounded-2xl border border-white/10 bg-[#111611]/90 p-4 shadow-2xl backdrop-blur-xl sm:-left-8 sm:p-5">
            <p className="text-2xl font-black text-green-400">100%</p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
              Dedication
            </p>
          </div>

          {/* Floating energy badge */}
          <div className="absolute -right-2 bottom-1/4 rounded-2xl border border-amber-400/20 bg-[#17140d]/90 p-4 shadow-2xl backdrop-blur-xl sm:-right-6 sm:p-5">
            <span className="text-xl text-amber-400">⚡</span>
            <p className="mt-1 text-xs font-black uppercase tracking-widest">
              Stay Strong
            </p>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="mt-16 flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">
        <span className="h-px w-10 bg-green-400/50" />
        Scroll To Explore
        <span className="h-px w-10 bg-green-400/50" />
      </div>
    </section>
  );
};

export default Hero;

