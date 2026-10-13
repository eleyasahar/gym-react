import React, { useState, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const plansData = [
  {
    id: 1,
    name: "Basic",
    monthly: 29,
    yearly: 240,
    description: "Your fitness journey starts here.",
    features: [
      "Access to Gym Floor",
      "Standard Equipment",
      "Locker Room Access",
    ],
    icon: "◈",
  },
  {
    id: 2,
    name: "Standard",
    monthly: 49,
    yearly: 450,
    description: "For those ready to level up.",
    features: [
      "Everything in Basic",
      "Group Fitness Classes",
      "1 Free Trainer Session/mo",
      "Priority Class Booking",
    ],
    popular: true,
    icon: "✳",
  },
  {
    id: 3,
    name: "Premium",
    monthly: 79,
    yearly: 750,
    description: "The ultimate fitness experience.",
    features: [
      "Everything in Standard",
      "24/7 Gym Access",
      "Personal Training",
      "Nutrition Guidance",
      "Exclusive Member Benefits",
    ],
    icon: "✦",
  },
];

export default function Plans() {
  const [isYearly, setIsYearly] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef(null);

  // GSAP scroll animations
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
          y: 70,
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

      // Floating glow behind popular card
      gsap.to(".plans-glow", {
        opacity: 0.75,
        scale: 1.12,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate prices when billing cycle changes
  useLayoutEffect(() => {
    const prices = cardsRef.current?.querySelectorAll(".plan-price");

    if (!prices?.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        prices,
        {
          y: 12,
          opacity: 0.4,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.08,
          ease: "power2.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isYearly]);

  const handleCardEnter = (event) => {
    gsap.to(event.currentTarget, {
      y: -8,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleCardLeave = (event) => {
    gsap.to(event.currentTarget, {
      y: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleButtonEnter = (event) => {
    gsap.to(event.currentTarget, {
      scale: 1.025,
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

  const selectPlan = (plan) => {
    setSelectedPlan(plan);

    // Change this to your actual booking or checkout route.
    // For now, the selected plan is stored in component state.
  };

  return (
    <section
      ref={sectionRef}
      id="plans"
      className="relative isolate overflow-hidden border-y border-white/[0.06] bg-[#080b08] px-5 py-24 text-white sm:px-8 md:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-green-500/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-96 w-96 rounded-full bg-amber-500/[0.07] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div
          ref={headingRef}
          className="mb-14 text-center md:mb-16"
        >
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-green-400">
            <span className="h-px w-8 bg-green-400" />
            Invest In Yourself
            <span className="h-px w-8 bg-green-400" />
          </p>

          <h2 className="mb-5 text-4xl font-black uppercase tracking-tight sm:text-5xl md:text-7xl">
            Choose Your{" "}
            <span className="bg-gradient-to-r from-green-400 to-amber-400 bg-clip-text text-transparent">
              Power.
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            More than a membership. It's a commitment to becoming
            stronger, healthier, and better every single day.
          </p>

          {/* Billing Toggle */}
          <div className="mt-9 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-1.5">
            <button
              type="button"
              onClick={() => setIsYearly(false)}
              aria-pressed={!isYearly}
              className={`rounded-xl px-5 py-3 text-xs font-bold transition-all duration-300 sm:px-6 ${
                !isYearly
                  ? "bg-green-400 text-black shadow-lg shadow-green-400/15"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Monthly
            </button>

            <button
              type="button"
              onClick={() => setIsYearly(true)}
              aria-pressed={isYearly}
              className={`flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold transition-all duration-300 sm:px-6 ${
                isYearly
                  ? "bg-green-400 text-black shadow-lg shadow-green-400/15"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Yearly

              <span
                className={`rounded-full px-2 py-1 text-[9px] font-black ${
                  isYearly
                    ? "bg-black/10 text-black"
                    : "bg-amber-400/15 text-amber-400"
                }`}
              >
                SAVE MORE
              </span>
            </button>
          </div>

          <p className="mt-3 text-xs text-zinc-500">
            {isYearly
              ? "Yearly billing selected · Pay once per year"
              : "Monthly billing selected · Flexible payments"}
          </p>
        </div>

        {/* Pricing Cards */}
        <div
          ref={cardsRef}
          className="grid items-stretch gap-7 md:grid-cols-3 md:gap-5 xl:gap-8"
        >
          {plansData.map((plan) => {
            const price = isYearly ? plan.yearly : plan.monthly;

            const savings = Math.round(
              (1 - plan.yearly / (plan.monthly * 12)) * 100
            );

            return (
              <article
                key={plan.id}
                onMouseEnter={handleCardEnter}
                onMouseLeave={handleCardLeave}
                className={`relative flex flex-col overflow-hidden rounded-[2rem] border p-7 transition-colors duration-300 sm:p-8 ${
                  plan.popular
                    ? "border-green-400/60 bg-[#101810] shadow-[0_0_45px_rgba(74,222,128,0.08)]"
                    : "border-white/10 bg-[#0d100d] hover:border-white/20"
                }`}
              >
                {/* Popular plan glow */}
                {plan.popular && (
                  <>
                    <div className="plans-glow pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-green-400/10 blur-[80px]" />

                    <div className="absolute right-0 top-0 rounded-bl-2xl bg-green-400 px-4 py-2 text-[9px] font-black uppercase tracking-[0.15em] text-black sm:text-[10px]">
                      Most Popular
                    </div>
                  </>
                )}

                <div className="relative">
                  {/* Plan icon */}
                  <div
                    className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${
                      plan.popular
                        ? "bg-green-400 text-black"
                        : "border border-white/10 bg-white/[0.04] text-green-400"
                    }`}
                  >
                    {plan.icon}
                  </div>

                  <h3 className="text-2xl font-black uppercase tracking-wide">
                    {plan.name}
                  </h3>

                  <p className="mt-2 min-h-10 text-sm leading-6 text-zinc-400">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mt-8 flex items-end gap-2">
                    <span className="text-2xl font-bold text-green-400">
                      $
                    </span>

                    <span
                      className="plan-price text-5xl font-black tracking-tight sm:text-6xl"
                      aria-live="polite"
                    >
                      {price}
                    </span>

                    <span className="mb-2 text-sm text-zinc-500">
                      /{isYearly ? "year" : "mo"}
                    </span>
                  </div>

                  {isYearly && (
                    <p className="mt-3 text-xs font-semibold text-green-400">
                      Save approximately {savings}% vs monthly billing
                    </p>
                  )}

                  <div className="my-8 h-px bg-white/10" />

                  {/* Features */}
                  <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-500">
                    What's Included
                  </p>

                  <ul className="mb-9 space-y-4">
                    {plan.features.map((feature, index) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-zinc-300"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-400/10 text-xs font-bold text-green-400">
                          ✓
                        </span>

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="relative mt-auto">
                  <button
                    type="button"
                    onClick={() => selectPlan(plan)}
                    onMouseEnter={handleButtonEnter}
                    onMouseLeave={handleButtonLeave}
                    className={`flex w-full items-center justify-center gap-3 rounded-xl px-5 py-4 text-xs font-extrabold uppercase tracking-widest transition-colors duration-300 ${
                      plan.popular
                        ? "bg-green-400 text-black shadow-lg shadow-green-400/10 hover:bg-green-300"
                        : "border border-white/10 bg-white/[0.04] text-white hover:border-green-400/50 hover:bg-green-400/10"
                    }`}
                  >
                    Select Membership
                    <span className="text-base">↗</span>
                  </button>

                  <p className="mt-4 text-center text-[10px] tracking-wide text-zinc-500">
                    {plan.popular
                      ? "THE PERFECT BALANCE"
                      : "BUILT AROUND YOUR GOALS"}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-6 text-zinc-500">
            Every great transformation begins with one decision.
          </p>

          <a
            href="#book"
            className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-green-400 transition-colors hover:text-white"
          >
            Have Questions?
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* Selected plan feedback */}
        {selectedPlan && (
          <div
            role="status"
            className="mt-8 rounded-2xl border border-green-400/30 bg-green-400/[0.07] p-5 text-center"
          >
            <p className="font-bold text-green-400">
              {selectedPlan.name} Membership Selected!
            </p>

            <p className="mt-2 text-sm text-zinc-300">
              You selected ${isYearly ? selectedPlan.yearly : selectedPlan.monthly}/
              {isYearly ? "year" : "month"}. Connect this button to your
              booking or checkout flow to continue.
            </p>

            <button
              type="button"
              onClick={() => setSelectedPlan(null)}
              className="mt-3 text-xs font-semibold text-zinc-400 underline underline-offset-4 hover:text-white"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

