
import React, { useState } from 'react';
import { REVIEWS } from '../constants';

const Reviews: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setShowForm(false);
      setFormSubmitted(false);
    }, 3000);
  };

  return (
    <section id="reviews" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-stone-900">Guest Experiences</h2>
          <div className="w-24 h-1 bg-brand-600 mx-auto rounded-full"></div>
          <p className="text-stone-600 mt-6 max-w-xl mx-auto">
            Authentic reviews from our community. We pride ourselves on tradition and quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className={`p-8 rounded-2xl border transition-all hover:-translate-y-1 ${review.isNegative
                  ? 'bg-stone-50 border-stone-200 opacity-60'
                  : 'bg-white border-brand-100 shadow-xl shadow-brand-900/5'
                }`}
            >
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <i
                    key={i}
                    className={`fas fa-star ${i < review.rating ? 'text-yellow-400' : 'text-stone-200'}`}
                  ></i>
                ))}
              </div>
              <p className="text-stone-700 italic mb-6 leading-relaxed">"{review.content}"</p>
              <div className="flex items-center justify-between border-t border-stone-100 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-bold">
                    {review.author[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">{review.author}</h4>
                    <p className="text-stone-400 text-xs">{review.date}</p>
                  </div>
                </div>
                {review.rating >= 4 && (
                  <div className="flex items-center text-green-600 text-[10px] font-bold uppercase tracking-wider">
                    <i className="fas fa-check-circle mr-1"></i> Verified
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="relative">
          <div className={`transition-all duration-500 ${showForm ? 'opacity-0 scale-95 pointer-events-none absolute inset-0' : 'opacity-100 scale-100'}`}>
            <div className="bg-stone-900 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-xl text-center md:text-left">
                <h3 className="text-3xl font-bold mb-4">Had a great meal?</h3>
                <p className="text-stone-400">
                  Share your experience with us! Your reviews help others discover the best Mexican food in Brewton.
                </p>
              </div>
              <button
                onClick={() => setShowForm(true)}
                className="bg-brand-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-700 transition-all shadow-xl hover:scale-105 active:scale-95"
              >
                Leave a Review
              </button>
            </div>
          </div>

          <div className={`transition-all duration-500 ${showForm ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-10 pointer-events-none'}`}>
            <div className="max-w-2xl mx-auto bg-stone-50 border border-stone-200 rounded-3xl p-8 md:p-10 shadow-2xl">
              {formSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
                    <i className="fas fa-check"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-stone-900 mb-2">Thank you!</h3>
                  <p className="text-stone-600">Your review has been submitted for moderation and will appear soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-bold text-stone-900">Share Your Experience</h3>
                    <button type="button" onClick={() => setShowForm(false)} className="text-stone-400 hover:text-stone-600">
                      <i className="fas fa-times text-xl"></i>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-2">Your Name</label>
                      <input required type="text" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all" placeholder="Enter your name" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-2">Rating</label>
                      <div className="flex gap-2 py-2">
                        {[1, 2, 3, 4, 5].map(star => (
                          <button key={star} type="button" className="text-2xl text-stone-300 hover:text-yellow-400 transition-colors">
                            <i className="fas fa-star"></i>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-bold text-stone-700 mb-2">Review</label>
                    <textarea required rows={4} className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all resize-none" placeholder="How was your visit?"></textarea>
                  </div>

                  <div className="mb-8">
                    <label className="block text-sm font-bold text-stone-700 mb-2">Upload Photo (Optional)</label>
                    <div className="border-2 border-dashed border-stone-200 rounded-xl p-6 text-center hover:border-brand-400 transition-colors cursor-pointer bg-white">
                      <i className="fas fa-camera text-2xl text-stone-400 mb-2"></i>
                      <p className="text-sm text-stone-500">Click to upload or drag & drop</p>
                    </div>
                  </div>

                  <button type="submit" className="w-full bg-stone-900 text-white py-4 rounded-xl font-bold hover:bg-stone-800 transition-all shadow-lg">
                    Submit Review
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
