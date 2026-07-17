import React, { useState } from 'react';

const plansData = [
  { id: 1, name: "Basic", monthly: 29, yearly: 240, features: ["Access to Gym Floor", "Standard Equipment", "Locker Room Access"] },
  { id: 2, name: "Standard", monthly: 49, yearly: 450, features: ["All Basic Features", "Group Fitness Classes", "1 Free Trainer Session/mo"], popular: true },
  { id: 3, name: "Premium", monthly: 79, yearly: 750, features: ["All Standard Features", "24/7 Access", "Personal Training", "Nutrition Plans"] }
];

export default function Plans() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="plans" className="py-20 px-6 bg-slate-900/50 border-y border-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Membership Tiers</h2>
          <p className="text-slate-400 mb-6">Choose a scale matching your routine framework.</p>
          
          {/* Billing Cycle Toggle */}
          <div className="inline-flex bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button onClick={() => setIsYearly(false)} className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${!isYearly ? 'bg-orange-500 text-white' : 'text-slate-400'}`}>Monthly</button>
            <button onClick={() => setIsYearly(true)} className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${isYearly ? 'bg-orange-500 text-white' : 'text-slate-400'}`}>Yearly (Save %)</button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start">
          {plansData.map(plan => (
            <div key={plan.id} className={`bg-slate-900 rounded-3xl p-8 border ${plan.popular ? 'border-orange-500 relative' : 'border-slate-800'} transition-all hover:-translate-y-1`}>
              {plan.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white font-extrabold text-[10px] px-4 py-1 rounded-full uppercase tracking-widest">Most Popular</span>}
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black">${isYearly ? plan.yearly : plan.monthly}</span>
                <span className="text-slate-400 text-sm">/{isYearly ? 'year' : 'mo'}</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-slate-300">
                {plan.features.map((feat, i) => <li key={i} className="flex items-center gap-2">🟢 {feat}</li>)}
              </ul>
              <button className={`w-full py-3.5 rounded-xl font-bold ${plan.popular ? 'bg-orange-500 text-white' : 'bg-slate-800 text-slate-200'}`}>Select Membership</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}