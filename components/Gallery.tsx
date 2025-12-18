
import React, { useState } from 'react';

const PHOTOS = [
  { id: '1', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200', category: 'Automotive', title: 'The Silver Ghost', aspect: 'aspect-[3/4]' },
  { id: '2', url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=1200', category: 'Portrait', title: 'Executive Presence', aspect: 'aspect-[1/1]' },
  { id: '3', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1200', category: 'Nature', title: 'Eternal Light', aspect: 'aspect-[4/3]' },
  { id: '4', url: 'https://images.unsplash.com/photo-1560243563-062bff001d68?auto=format&fit=crop&q=80&w=1200', category: 'Fashion', title: 'Nocturnal Elegance', aspect: 'aspect-[3/4]' },
  { id: '5', url: 'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?auto=format&fit=crop&q=80&w=1200', category: 'Product', title: 'Golden Hour Watch', aspect: 'aspect-[1/1]' },
  { id: '6', url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=1200', category: 'Lifestyle', title: 'Penthouse Views', aspect: 'aspect-[3/2]' },
];

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Automotive', 'Portrait', 'Fashion', 'Lifestyle'];

  const filteredPhotos = filter === 'All' ? PHOTOS : PHOTOS.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-[#c5a059] text-[10px] tracking-[0.5em] uppercase mb-4 block">Curated Work</span>
            <h2 className="text-5xl font-serif font-light">Selected Fragments.</h2>
          </div>
          
          <div className="flex flex-wrap gap-6 text-[10px] tracking-[0.2em] uppercase font-medium">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`transition-colors duration-300 ${filter === cat ? 'text-[#c5a059]' : 'text-white/40 hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {filteredPhotos.map((photo) => (
            <div 
              key={photo.id} 
              className="relative group overflow-hidden break-inside-avoid"
            >
              <img 
                src={photo.url} 
                alt={photo.title}
                className="w-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-[#c5a059] text-[10px] tracking-[0.3em] uppercase mb-2">{photo.category}</span>
                <h3 className="text-2xl font-serif text-white">{photo.title}</h3>
                <div className="w-0 group-hover:w-full h-[1px] bg-white/20 mt-4 transition-all duration-700 delay-100"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="text-white/40 hover:text-white transition-colors text-xs tracking-[0.3em] uppercase border-b border-white/10 pb-2">
            View All Collections
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
