import React, { useState, useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function BMIwidget() {
  const sectionRef = useRef(null);
  const [height, setHeight] = useState("170");
  const [weight, setWeight] = useState("70");
  const [result, setResult] = useState(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".bmi-content", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: undefined,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = Number(height) / 100;
    const w = Number(weight);

    if (!Number.isFinite(h) || !Number.isFinite(w) ||
        h <= 0 || w <= 0 || h > 2.8 || w > 500) {
      setResult({
        bmi: null,
        category: "Please enter valid measurements.",
      });
      return;
    }

    const bmi = w / (h * h);

    let category = "Obesity range";
    if (bmi < 18.5) category = "Underweight range";
    else if (bmi < 25) category = "Healthy weight range";
    else if (bmi < 30) category = "Overweight range";

    setResult({ bmi: bmi.toFixed(1), category });
  };

  return (
    <section
      id="bmi"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#080b08] px-5 py-24 text-white sm:px-8"
    >
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-green-400/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
        <div className="bmi-content">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-green-400">
            Know Your Numbers
          </p>

          <h2 className="text-4xl font-black uppercase leading-tight sm:text-5xl">
            Calculate Your{" "}
            <span className="text-green-400">BMI.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-zinc-400 sm:text-base">
            Enter your height and weight to calculate your body mass
            index and view the corresponding adult BMI category.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <span className="text-2xl">📏</span>
              <p className="mt-3 font-bold">Height</p>
              <p className="mt-1 text-xs text-zinc-500">Measured in cm</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <span className="text-2xl">⚖️</span>
              <p className="mt-3 font-bold">Weight</p>
              <p className="mt-1 text-xs text-zinc-500">Measured in kg</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={calculateBMI}
          className="bmi-content rounded-[2rem] border border-white/10 bg-[#101510] p-6 shadow-2xl sm:p-8"
        >
          <h3 className="text-xl font-black uppercase">
            Your BMI Calculator
          </h3>

          <p className="mt-2 text-sm text-zinc-500">
            Fill in your measurements below.
          </p>

          <label className="mt-7 block text-sm font-semibold text-zinc-300">
            Height (cm)
            <input
              type="number"
              min="1"
              max="280"
              step="any"
              required
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-4 text-white outline-none focus:border-green-400"
              placeholder="e.g. 170"
            />
          </label>

          <label className="mt-5 block text-sm font-semibold text-zinc-300">
            Weight (kg)
            <input
              type="number"
              min="1"
              max="500"
              step="any"
              required
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-4 text-white outline-none focus:border-green-400"
              placeholder="e.g. 70"
            />
          </label>

          <button
            type="submit"
            className="mt-7 w-full rounded-xl bg-green-400 px-5 py-4 font-extrabold text-black transition-colors hover:bg-green-300"
          >
            Calculate My BMI →
          </button>

          {result && (
            <div
              aria-live="polite"
              className="mt-6 rounded-2xl border border-green-400/20 bg-green-400/[0.06] p-5"
            >
              {result.bmi !== null ? (
                <>
                  <p className="text-xs font-bold uppercase tracking-widest text-green-400">
                    Your BMI Result
                  </p>
                  <p className="mt-2 text-4xl font-black">
                    {result.bmi}
                  </p>
                  <p className="mt-2 font-semibold text-white">
                    {result.category}
                  </p>
                </>
              ) : (
                <p className="text-sm text-amber-300">
                  {result.category}
                </p>
              )}
            </div>
          )}

          <p className="mt-5 text-xs leading-5 text-zinc-500">
            BMI is a screening measure, not a diagnosis. Adult
            categories may not apply to children, teens, or pregnancy.
          </p>
        </form>
      </div>
    </section>
  );
}
