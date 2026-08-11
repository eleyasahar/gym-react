import React, { useState } from 'react';

const galleryItems = [
  { id: 1, category: 'Equipment', title: 'Premium Lifting Racks', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsJ2wt8f7Rc8sF8b10sq5CD-JgvHuZyBzwcaHvNYw3GQ&s=10' },
  { id: 2, category: 'Classes', title: 'HIIT Circuit Training', img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80' },
  { id: 3, category: 'Equipment', title: 'Cardio Arena', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6ZlKsHYrGLj5OcFKPf--jAwBw7j7V1cNbs7Dh1XPT9Q&s=10' },
  { id: 4, category: 'Classes', title: 'Power Yoga Sessions', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80' }
];

export default function Gallery() {
  const [filter, setFilter] = useState('All');

  const filteredItems = filter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Facility Gallery</h2>
        <p className="text-slate-400">Explore our dynamic fitness ecosystem.</p>
        
        <div className="flex justify-center gap-3 mt-6">
          {['All', 'Equipment', 'Classes'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                filter === cat ? 'bg-orange-500 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map(item => (
          <div key={item.id} className="group relative rounded-2xl overflow-hidden bg-slate-900 h-64 border border-slate-800">
            <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 tools via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4">
              <span className="text-[10px] uppercase tracking-widest bg-orange-500 text-white font-extrabold px-2 py-0.5 rounded mb-1 inline-block">
                {item.category}
              </span>
              <h4 className="text-sm font-bold text-white">{item.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}