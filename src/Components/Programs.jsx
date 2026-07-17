import React from 'react';

const programsData = [
  { id: 1, name: "Muscle Building", icon: "💪", desc: "Heavy lifting, hypertrophy focus, and strength tracking.", duration: "60 mins", difficulty: "Intermediate" },
  { id: 2, name: "Cardio Burn", icon: "🏃‍♂️", desc: "High-intensity interval training (HIIT) to supercharge metabolism.", duration: "45 mins", difficulty: "All Levels" },
  { id: 3, name: "Yoga & Flexibility", icon: "🧘‍♀️", desc: "Deep stretching, core balance, and mental mindfulness.", duration: "50 mins", difficulty: "Beginner" },
  { id: 4, name: "CrossFit Circuit", icon: "🏋️‍♂️", desc: "Functional movements performed at high intensity.", duration: "60 mins", difficulty: "Advanced" }
];

export default function Programs() {
  return (
    <section id="programs" className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-900">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Our Core Programs</h2>
        <p className="text-slate-400">Engineered configurations targeting distinct athletic performance goals.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {programsData.map(prog => (
          <div key={prog.id} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-orange-500/50 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="text-4xl mb-4 bg-slate-800 w-12 h-12 flex items-center justify-center rounded-xl">{prog.icon}</div>
              <h3 className="text-xl font-bold mb-2">{prog.name}</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">{prog.desc}</p>
            </div>
            <div className="border-t border-slate-800 pt-4 mt-4 text-xs text-slate-500 space-y-1">
              <div>⏱️ Duration: {prog.duration}</div>
              <div>📊 Level: {prog.difficulty}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}