import React, { useState, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  {
    id: 1,
    category: "Equipment",
    title: "Premium Lifting Racks",
    subtitle: "BUILT FOR STRENGTH",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85",
    number: "01",
  },
  {
    id: 2,
    category: "Classes",
    title: "HIIT Circuit Training",
    subtitle: "PUSH YOUR LIMITS",
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85",
    number: "02",
  },
  {
    id: 3,
    category: "Equipment",
    title: "The Cardio Arena",
    subtitle: "MOVE WITH PURPOSE",
    img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1000&q=85",
    number: "03",
  },
  {
    id: 4,
    category: "Classes",
    title: "Power Yoga Sessions",
    subtitle: "MIND. BODY. BALANCE.",
    img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=85",
    number: "04",
  },
  {
    id: 5,
    category: "Equipment",
    title: "Strength Training Zone",
    subtitle: "FORGED THROUGH DISCIPLINE",
    img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=85",
    number: "05",
  },
  {
    id: 6,
    category: "Classes",
    title: "Personal Training",
    subtitle: "YOUR GOALS. OUR MISSION.",
    img: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1000&q=85",
    number: "06",
  },
];

const categories = ["All", "Equipment", "Classes"];

export default function Gallery() {
  const [filter, setFilter] = useState("All");

  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const gridRef = useRef(null);
  const filterRef = useRef(null);

  const filteredItems =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  // Scroll-triggered heading animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current.children,
        {
          y: 45,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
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
        filterRef.current,
        {
          y: 20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          delay: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: filterRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate cards when the filter changes
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll(".gallery-card");

      if (!cards?.length) return;

      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 35,
          scale: 0.96,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.09,
          ease: "power3.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [filter]);

  // Interactive image hover animations
  const handleMouseEnter = (event) => {
    const card = event.currentTarget;
    const image = card.querySelector(".gallery-image");
    const content = card.querySelector(".gallery-content");

    gsap.to(image, {
      scale: 1.12,
      duration: 0.8,
      ease: "power3.out",
    });

    gsap.to(content, {
      y: -8,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (event) => {
    const card = event.currentTarget;
    const image = card.querySelector(".gallery-image");
    const content = card.querySelector(".gallery-content");

    gsap.to(image, {
      scale: 1,
      duration: 0.7,
      ease: "power3.out",
    });

    gsap.to(content, {
      y: 0,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080808] px-5 py-24 text-white sm:px-8 md:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-orange-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div
          ref={headingRef}
          className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-orange-500">
              <span className="h-px w-8 bg-orange-500" />
              Inside Our World
            </p>

            <h2 className="text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl md:text-7xl">
              More Than
              <br />
              <span className="text-orange-500">A Gym.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-zinc-400 md:text-base">
            Discover the space where discipline meets determination. Every
            corner is designed to help you become your strongest self.
          </p>
        </div>

        {/* Filter buttons */}
        <div
          ref={filterRef}
          className="mb-8 flex flex-wrap items-center gap-3 md:mb-10"
        >
          {categories.map((category) => {
            const active = filter === category;

            return (
              <button
                key={category}
                onClick={() => setFilter(category)}
                aria-pressed={active}
                className={`rounded-full border px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                  active
                    ? "border-orange-500 bg-orange-500 text-white"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-orange-500/60 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}

          <span className="ml-auto text-xs tracking-widest text-zinc-500">
            {String(filteredItems.length).padStart(2, "0")} SPACES
          </span>
        </div>

        {/* Gallery grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredItems.map((item) => (
            <article
              key={item.id}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="gallery-card group relative h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 sm:h-[390px]"
            >
              {/* Image */}
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                className="gallery-image absolute inset-0 h-full w-full object-cover"
              />

              {/* Dark gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/5 transition-opacity duration-500 group-hover:from-black/90" />

              {/* Top label */}
              <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                <span className="rounded-full border border-white/20 bg-black/30 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-md">
                  {item.category}
                </span>

                <span className="text-sm font-semibold tracking-widest text-white/70">
                  / {item.number}
                </span>
              </div>

              {/* Card content */}
              <div className="gallery-content absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                <p className="mb-3 text-[10px] font-bold tracking-[0.25em] text-orange-400">
                  {item.subtitle}
                </p>

                <h3 className="text-2xl font-black uppercase leading-tight tracking-tight sm:text-3xl">
                  {item.title}
                </h3>

                <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-300">
                    Explore Facility
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-lg transition-all duration-300 group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:-rotate-45">
                    ↗
                  </span>
                </div>
              </div>

              {/* Hover border accent */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl border border-orange-500/0 transition-colors duration-500 group-hover:border-orange-500/70" />
            </article>
          ))}
        </div>

        {/* Bottom section */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            Built for the driven. Designed for results.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-orange-500 transition-colors hover:text-white"
          >
            Start Your Journey
            <span className="text-lg">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

