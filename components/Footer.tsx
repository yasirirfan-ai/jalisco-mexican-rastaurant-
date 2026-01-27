
import React from 'react';
import { RESTAURANT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-brand-700 p-2 rounded-full">
                <i className="fas fa-pepper-hot text-white"></i>
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Jalisco <span className="text-brand-500">Mexican</span>
              </span>
            </div>
            <p className="text-stone-400 max-w-sm mb-6">
              Authentic Mexican cuisine served with passion and tradition in the heart of Brewton, Alabama. Dine in or take out, we're ready to serve you!
            </p>
            <div className="flex space-x-4">
              <a href={RESTAURANT_INFO.website} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-600 transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-600 transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-600 transition-colors">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-stone-400">
              <li><a href="#home" className="hover:text-brand-500 transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-brand-500 transition-colors">Our Menu</a></li>
              <li><a href="#reviews" className="hover:text-brand-500 transition-colors">Customer Reviews</a></li>
              <li><a href="#contact" className="hover:text-brand-500 transition-colors">Find Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-stone-400">
              <li><a href="#" className="hover:text-brand-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-stone-500 text-sm">
          <p>© {new Date().getFullYear()} Jalisco Mexican Restaurante. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Made with ❤️ for the Brewton community.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
