import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const programsData = [
  {
    id: 1,
    name: "Muscle Building",
    icon: "💪",
    number: "01",
    desc: "Build raw strength, develop lean muscle, and push beyond your limits with focused resistance training.",
    duration: "60 mins",
    difficulty: "Intermediate",
    color: "green",
  },
  {
    id: 2,
    name: "Cardio Burn",
    icon: "🏃",
    number: "02",
    desc: "Boost endurance and elevate your energy with high-intensity interval training designed to challenge you.",
    duration: "45 mins",
    difficulty: "All Levels",
    color: "amber",
  },
  {
    id: 3,
    name: "Yoga & Flexibility",
    icon: "🧘",
    number: "03",
    desc: "Improve mobility, build core stability, and reconnect your mind and body through mindful movement.",
    duration: "50 mins",
    difficulty: "Beginner",
    color: "green",
  },
  {
    id: 4,
    name: "CrossFit Circuit",
    icon: "🏋️",
    number: "04",
    desc: "Master functional movements, build explosive power, and test your limits with demanding circuits.",
    duration: "60 mins",
    difficulty: "Advanced",
    color: "amber",
  },
];

const difficultyStyles = {
  Beginner: "bg-sky-400/10 text-sky-300 border-sky-400/20",
  "All Levels": "bg-green-400/10 text-green-300 border-green-400/20",
  Intermediate: "bg-amber-400/10 text-amber-300 border-amber-400/20",
  Advanced: "bg-rose-400/10 text-rose-300 border-rose-400/20",
};

export default function Programs() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef(null);

  // GSAP scroll animations
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const headingElements =
        headingRef.current.querySelectorAll(".program-heading-item");

      gsap.fromTo(
        headingElements,
        {
          y: 35,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        cardsRef.current.children,
        {
          y: 65,
          opacity: 0,
          scale: 0.96,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Card hover animation
  const handleMouseEnter = (event) => {
    const card = event.currentTarget;
    const icon = card.querySelector(".program-icon");
    const arrow = card.querySelector(".program-arrow");

    gsap.to(card, {
      y: -8,
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.to(icon, {
      scale: 1.12,
      rotation: -8,
      duration: 0.35,
      ease: "back.out(1.7)",
    });

    gsap.to(arrow, {
      x: 5,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (event) => {
    const card = event.currentTarget;
    const icon = card.querySelector(".program-icon");
    const arrow = card.querySelector(".program-arrow");

    gsap.to(card, {
      y: 0,
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.to(icon, {
      scale: 1,
      rotation: 0,
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.to(arrow, {
      x: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="programs"
      className="relative isolate overflow-hidden border-t border-white/[0.06] bg-[#080b08] px-5 py-24 text-white sm:px-8 md:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-green-500/[0.08] blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-amber-500/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div
          ref={headingRef}
          className="mb-14 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"
        >
          <div>
            <p className="program-heading-item mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-green-400">
              <span className="h-px w-8 bg-green-400" />
              Train With Purpose
            </p>

            <h2 className="program-heading-item text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl md:text-7xl">
              Our Core
              <br />
              <span className="bg-gradient-to-r from-green-400 via-lime-300 to-amber-400 bg-clip-text text-transparent">
                Programs.
              </span>
            </h2>
          </div>

          <p className="program-heading-item max-w-md text-sm leading-7 text-zinc-400 sm:text-base">
            Whatever your goal, there's a program built for your next level.
            Find your focus, challenge your limits, and make every workout
            count.
          </p>
        </div>

        {/* Program cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {programsData.map((prog) => {
            const isGreen = prog.color === "green";

            return (
              <article
                key={prog.id}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className={`group relative flex min-h-[390px] flex-col overflow-hidden rounded-[1.75rem] border bg-[#0d100d] p-6 transition-colors duration-300 sm:p-7 ${
                  isGreen
                    ? "border-white/10 hover:border-green-400/50"
                    : "border-white/10 hover:border-amber-400/50"
                }`}
              >
                {/* Card background glow */}
                <div
                  className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-[70px] transition-opacity duration-500 group-hover:opacity-100 ${
                    isGreen ? "bg-green-400/20" : "bg-amber-400/20"
                  }`}
                />

                {/* Card top */}
                <div className="relative mb-8 flex items-center justify-between">
                  <div
                    className={`program-icon flex h-16 w-16 items-center justify-center rounded-2xl border text-3xl ${
                      isGreen
                        ? "border-green-400/20 bg-green-400/[0.08]"
                        : "border-amber-400/20 bg-amber-400/[0.08]"
                    }`}
                  >
                    {prog.icon}
                  </div>

                  <span className="text-sm font-bold tracking-widest text-zinc-600">
                    / {prog.number}
                  </span>
                </div>

                {/* Content */}
                <div className="relative flex-1">
                  <h3 className="mb-3 text-xl font-black uppercase leading-snug tracking-tight sm:text-2xl">
                    {prog.name}
                  </h3>

                  <p className="text-sm leading-7 text-zinc-400">
                    {prog.desc}
                  </p>

                  <div className="mt-6">
                    <span
                      className={`inline-flex rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${
                        difficultyStyles[prog.difficulty]
                      }`}
                    >
                      {prog.difficulty}
                    </span>
                  </div>
                </div>

                {/* Card footer */}
                <div className="relative mt-7 border-t border-white/10 pt-5">
                  <div className="mb-5 flex items-center justify-between text-xs">
                    <span className="text-zinc-500">SESSION DURATION</span>

                    <span className="font-bold text-zinc-200">
                      {prog.duration}
                    </span>
                  </div>

                  <a
                    href="#book"
                    className={`group/link flex items-center justify-between text-xs font-extrabold uppercase tracking-[0.15em] transition-colors ${
                      isGreen
                        ? "text-green-400 hover:text-green-300"
                        : "text-amber-400 hover:text-amber-300"
                    }`}
                  >
                    Explore Program

                    <span className="program-arrow inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-lg transition-colors group-hover/link:border-current">
                      ↗
                    </span>
                  </a>
                </div>

                {/* Bottom accent */}
                <div
                  className={`absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full ${
                    isGreen ? "bg-green-400" : "bg-amber-400"
                  }`}
                />
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:flex-row sm:p-8">
          <div>
            <p className="text-lg font-black uppercase tracking-wide">
              Ready to find your strength?
            </p>

            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Take the first step toward your fitness goals today.
            </p>
          </div>

          <a
            href="#book"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-green-400 px-6 py-4 text-xs font-extrabold uppercase tracking-widest text-black transition-colors hover:bg-green-300"
          >
            Start Training
            <span className="text-lg">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

