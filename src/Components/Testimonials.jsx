import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonialsData = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "Premium Member",
    duration: "Member for 2 years",
    initials: "AM",
    rating: 5,
    review:
      "This place completely changed how I approach fitness. The trainers keep me motivated, the equipment is excellent, and every workout feels like progress.",
    color: "green",
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Strength Training",
    duration: "Member for 1 year",
    initials: "SW",
    rating: 5,
    review:
      "I used to struggle with consistency, but the supportive community here made all the difference. I feel stronger, more confident, and more energetic.",
    color: "amber",
    featured: true,
  },
  {
    id: 3,
    name: "Daniel Carter",
    role: "HIIT Enthusiast",
    duration: "Member for 8 months",
    initials: "DC",
    rating: 5,
    review:
      "The classes are challenging in the best way. I love having different programs to choose from, and the atmosphere makes me excited to train.",
    color: "green",
  },
];

const Testimonials = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef(null);

  // GSAP scroll reveal
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current.children,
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
          y: 60,
          opacity: 0,
          scale: 0.96,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          stagger: 0.18,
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

  // Card hover effects
  const handleMouseEnter = (event) => {
    const card = event.currentTarget;
    const quote = card.querySelector(".testimonial-quote");

    gsap.to(card, {
      y: -8,
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.to(quote, {
      rotation: -8,
      scale: 1.12,
      duration: 0.35,
      ease: "back.out(1.7)",
    });
  };

  const handleMouseLeave = (event) => {
    const card = event.currentTarget;
    const quote = card.querySelector(".testimonial-quote");

    gsap.to(card, {
      y: 0,
      duration: 0.3,
      ease: "power2.out",
    });

    gsap.to(quote, {
      rotation: 0,
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative isolate overflow-hidden border-t border-white/[0.06] bg-[#080b08] px-5 py-24 text-white sm:px-8 md:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-green-500/[0.08] blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-amber-500/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div
          ref={headingRef}
          className="mb-14 text-center md:mb-16"
        >
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-green-400">
            <span className="h-px w-8 bg-green-400" />
            Real Stories. Real Effort.
            <span className="h-px w-8 bg-green-400" />
          </p>

          <h2 className="mb-5 text-4xl font-black uppercase tracking-tight sm:text-5xl md:text-7xl">
            Stronger{" "}
            <span className="bg-gradient-to-r from-green-400 to-amber-400 bg-clip-text text-transparent">
              Together.
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            The best results come from showing up, putting in the work,
            and surrounding yourself with people who inspire you.
          </p>
        </div>

        {/* Rating summary */}
        <div className="mb-12 flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:flex-row sm:gap-8">
          <div className="text-center sm:text-left">
            <p className="text-4xl font-black">
              5.0<span className="text-green-400">/5</span>
            </p>

            <div
              className="mt-2 flex justify-center gap-1 text-amber-400 sm:justify-start"
              aria-label="5 out of 5 stars"
            >
              {Array.from({ length: 5 }, (_, index) => (
                <span key={index}>★</span>
              ))}
            </div>
          </div>

          <div className="hidden h-12 w-px bg-white/10 sm:block" />

          <p className="max-w-sm text-center text-sm leading-6 text-zinc-400 sm:text-left">
            Every fitness journey is different. Our goal is to help
            every member feel supported, challenged, and empowered.
          </p>
        </div>

        {/* Testimonial cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {testimonialsData.map((item) => {
            const isGreen = item.color === "green";

            return (
              <article
                key={item.id}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] border bg-[#0d100d] p-7 transition-colors duration-300 sm:p-8 ${
                  item.featured
                    ? "border-green-400/40"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                {/* Decorative glow */}
                <div
                  className={`pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full opacity-0 blur-[80px] transition-opacity duration-500 group-hover:opacity-100 ${
                    isGreen ? "bg-green-400/15" : "bg-amber-400/15"
                  }`}
                />

                {/* Quote icon */}
                <div className="relative mb-6 flex items-start justify-between">
                  <span
                    className={`testimonial-quote text-6xl font-black leading-none ${
                      isGreen ? "text-green-400" : "text-amber-400"
                    }`}
                    aria-hidden="true"
                  >
                    “
                  </span>

                  <div className="flex gap-0.5 text-lg text-amber-400">
                    {Array.from(
                      { length: item.rating },
                      (_, index) => (
                        <span key={index}>★</span>
                      )
                    )}
                  </div>
                </div>

                {/* Review */}
                <blockquote className="relative flex-1 text-sm leading-7 text-zinc-300 sm:text-base">
                  {item.review}
                </blockquote>

                {/* Member info */}
                <div className="relative mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-black ${
                      isGreen
                        ? "bg-green-400/10 text-green-400"
                        : "bg-amber-400/10 text-amber-400"
                    }`}
                  >
                    {item.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-bold text-white">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-xs text-zinc-500">
                      {item.role}
                    </p>

                    <p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-600">
                      {item.duration}
                    </p>
                  </div>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm ${
                      isGreen
                        ? "border-green-400/20 text-green-400"
                        : "border-amber-400/20 text-amber-400"
                    }`}
                    title="Member testimonial"
                  >
                    ✓
                  </span>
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
        <div className="mt-14 text-center">
          <p className="mb-5 text-sm text-zinc-400">
            Your journey could be the next success story.
          </p>

          <a
            href="#book"
            className="group inline-flex items-center gap-3 rounded-xl bg-green-400 px-7 py-4 text-xs font-extrabold uppercase tracking-widest text-black transition-all duration-300 hover:bg-green-300 hover:shadow-lg hover:shadow-green-400/20"
          >
            Start Your Journey

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

