
import React from 'react';
import { RESTAURANT_INFO } from '../constants';

const ContactInfo: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-stone-50 border-t border-stone-200">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Contact Details */}
          <div>
            <h2 className="text-4xl font-bold mb-8 text-stone-900">Visit Us in Brewton</h2>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-orange-600 text-xl shadow-sm border border-stone-100 shrink-0">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-stone-600 leading-relaxed">{RESTAURANT_INFO.address}</p>
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(RESTAURANT_INFO.address)}`} target="_blank" rel="noopener noreferrer" className="text-orange-600 font-semibold hover:underline mt-2 inline-block">
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-orange-600 text-xl shadow-sm border border-stone-100 shrink-0">
                  <i className="fas fa-phone"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Call Us</h4>
                  <p className="text-stone-600 mb-1">{RESTAURANT_INFO.phone}</p>
                  <p className="text-stone-400 text-sm">Best for take-out orders and reservations</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-orange-600 text-xl shadow-sm border border-stone-100 shrink-0">
                  <i className="fas fa-clock"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Opening Hours</h4>
                  <p className="text-stone-600 mb-1">{RESTAURANT_INFO.hours}</p>
                  <div className="flex items-center text-green-600 text-sm font-bold mt-2">
                    <span className="w-2 h-2 bg-green-600 rounded-full mr-2 animate-pulse"></span>
                    OPEN NOW
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 bg-stone-900 rounded-3xl text-white">
              <h4 className="text-xl font-bold mb-4">Our Legacy</h4>
              <p className="text-stone-400 leading-relaxed mb-6">
                We've been a staple of the Brewton community for over 31 years. Our commitment to authentic recipes and friendly service is why families keep coming back generation after generation.
              </p>
              <div className="flex gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500">31+</div>
                  <div className="text-xs text-stone-500 uppercase">Years</div>
                </div>
                <div className="w-px h-10 bg-stone-700"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500">100%</div>
                  <div className="text-xs text-stone-500 uppercase">Traditional</div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[500px] border-8 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3419.6418804863866!2d-87.0543666!3d31.1197778!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8891041935824c87%3A0xc49d00465f29d910!2s1614%20Douglas%20Ave%2C%20Brewton%2C%20AL%2036426!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Jalisco Mexican Restaurante Map"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
