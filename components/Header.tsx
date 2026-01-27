
import React, { useState, useEffect } from 'react';
import { RESTAURANT_INFO } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="bg-brand-700 p-2 rounded-full">
            <i className="fas fa-pepper-hot text-white"></i>
          </div>
          <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-stone-900' : 'text-white'}`}>
            Jalisco <span className="text-brand-500">Mexican</span>
          </span>
        </div>

        <nav className="hidden md:flex space-x-8">
          {['Home', 'Menu', 'Gallery', 'Reviews', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`font-medium transition-colors hover:text-brand-500 ${isScrolled ? 'text-stone-700' : 'text-white'}`}
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href={`tel:${RESTAURANT_INFO.phone}`}
          className="bg-brand-600 text-white px-6 py-2 rounded-full font-bold hover:bg-brand-700 transition-colors hidden sm:block shadow-lg shadow-brand-600/20"
        >
          Call Now
        </a>
      </div>
    </header>
  );
};

export default Header;
