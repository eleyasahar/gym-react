import React, { useState, useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function BookingForm() {
  const sectionRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    program: "Muscle Building",
    date: "",
  });

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".booking-content", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3.5 text-white outline-none transition-colors focus:border-green-400";

  return (
    <section
      id="book"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#080b08] px-5 py-24 text-white sm:px-8 md:py-32"
    >
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-green-400/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
        <div className="booking-content">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-green-400">
            Your Next Chapter Starts Here
          </p>

          <h2 className="text-4xl font-black uppercase leading-tight sm:text-5xl md:text-6xl">
            Ready To{" "}
            <span className="text-green-400">Level Up?</span>
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-7 text-zinc-400 sm:text-base">
            Book your free trial and discover a training experience
            designed around your fitness goals.
          </p>

          <div className="mt-8 space-y-5">
            {[
              ["01", "Choose your program", "Find a workout that fits your goals."],
              ["02", "Pick your preferred date", "Tell us when you would like to visit."],
              ["03", "Start your journey", "Our team can follow up to confirm your trial."],
            ].map(([number, title, description]) => (
              <div key={number} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-green-400/20 bg-green-400/10 text-sm font-black text-green-400">
                  {number}
                </span>

                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-zinc-500">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="booking-content rounded-[2rem] border border-white/10 bg-[#101510] p-6 shadow-2xl sm:p-8"
        >
          {submitted ? (
            <div className="py-10 text-center" role="status">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-400/10 text-3xl text-green-400">
                ✓
              </div>

              <h3 className="mt-6 text-2xl font-black">
                Thanks, {formData.name}!
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-400">
                Your demo form was submitted successfully in this
                session. No booking has been sent to the gym yet.
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-bold text-green-400 hover:text-green-300"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-black uppercase">
                Book Your Free Trial
              </h3>

              <p className="mt-2 text-sm text-zinc-500">
                Tell us a little about yourself.
              </p>

              <div className="mt-7 space-y-5">
                <label className="block text-sm font-semibold text-zinc-300">
                  Full Name
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    className={inputClass}
                    placeholder="Enter your name"
                  />
                </label>

                <label className="block text-sm font-semibold text-zinc-300">
                  Email Address
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                </label>

                <label className="block text-sm font-semibold text-zinc-300">
                  Phone Number
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    autoComplete="tel"
                    className={inputClass}
                    placeholder="Enter phone number"
                  />
                </label>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm font-semibold text-zinc-300">
                    Program
                    <select
                      name="program"
                      value={formData.program}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option>Muscle Building</option>
                      <option>Cardio Burn</option>
                      <option>Yoga & Flexibility</option>
                      <option>CrossFit Circuit</option>
                    </select>
                  </label>

                  <label className="block text-sm font-semibold text-zinc-300">
                    Preferred Date
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={new Date().toLocaleDateString("en-CA")}
                      required
                      className={inputClass}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-green-400 px-5 py-4 font-extrabold text-black transition-all hover:bg-green-300 hover:shadow-lg hover:shadow-green-400/20"
                >
                  Request Free Trial →
                </button>

                <p className="text-center text-xs leading-5 text-zinc-500">
                  Demo form only. Your details are not sent or stored
                  by a booking service.
                </p>
              </div>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

