
import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Food' | 'Ambiance' | 'Customers'>('All');

  const filteredImages = filter === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === filter);

  return (
    <section id="gallery" className="py-24 bg-stone-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-stone-900">Photo Gallery</h2>
          <div className="w-24 h-1 bg-brand-600 mx-auto rounded-full"></div>
          <p className="text-stone-600 mt-6 max-w-xl mx-auto">
            A glimpse into the life, culture, and flavors of Jalisco Mexican Restaurante.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['All', 'Food', 'Ambiance', 'Customers'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-6 py-2 rounded-full font-semibold transition-all border ${filter === cat
                  ? 'bg-stone-900 text-white border-stone-900 shadow-lg'
                  : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredImages.map((img) => (
            <div key={img.id} className="group relative overflow-hidden rounded-2xl aspect-square shadow-md">
              <img
                src={img.url}
                alt={img.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-brand-500 text-xs font-bold uppercase tracking-widest mb-1">{img.category}</span>
                <p className="text-white font-bold">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
