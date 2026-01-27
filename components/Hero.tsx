
import React from 'react';
import { RESTAURANT_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1920&q=80')` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center text-white">
        <div className="mb-6 inline-block bg-brand-600/20 backdrop-blur-md border border-brand-500/30 px-4 py-1 rounded-full text-brand-400 font-semibold text-sm uppercase tracking-widest">
          Celebrating {RESTAURANT_INFO.yearsInBusiness} Years of Tradition
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Authentic Flavors of <br />
          <span className="text-brand-500">Old Mexico</span>
        </h1>
        <p className="text-lg md:text-xl text-stone-300 max-w-2xl mx-auto mb-10">
          From our family to yours, serving Brewton's favorite Mexican dishes since 1993.
          Fresh ingredients, traditional recipes, and a warm welcome.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#menu"
            className="bg-brand-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-brand-700 transition-all transform hover:scale-105"
          >
            Explore Menu
          </a>
          <a
            href="#contact"
            className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-lg text-lg font-bold hover:bg-white hover:text-stone-900 transition-all transform hover:scale-105"
          >
            Visit Us
          </a>
        </div>

        <div className="mt-16 flex justify-center gap-12 text-stone-400 text-sm md:text-base">
          <div className="flex flex-col items-center">
            <i className="fas fa-clock mb-2 text-brand-500 text-xl"></i>
            <span>Open Daily: 11am - 9pm</span>
          </div>
          <div className="flex flex-col items-center border-x border-stone-700 px-12">
            <i className="fas fa-map-marker-alt mb-2 text-brand-500 text-xl"></i>
            <span>Brewton, AL</span>
          </div>
          <div className="flex flex-col items-center">
            <i className="fas fa-utensils mb-2 text-brand-500 text-xl"></i>
            <span>Dine In & Take Out</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
