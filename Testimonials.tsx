import React from 'react';
import { REVIEWS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-emerald-900 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-800 rounded-full filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-800 rounded-full filter blur-3xl opacity-30 translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
                 <div className="bg-emerald-800/50 p-3 rounded-full">
                    <Quote className="text-emerald-400" size={32} />
                 </div>
            </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Das sagen unsere Kunden
          </h2>
          <p className="text-emerald-100 max-w-2xl mx-auto">
            Echte Bewertungen von echten Kunden. Ihre Zufriedenheit ist unser größter Antrieb.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div 
              key={review.id} 
              className="bg-white rounded-2xl p-8 shadow-xl hover:-translate-y-1 transition-transform duration-300 flex flex-col"
            >
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 leading-relaxed flex-grow">
                "{review.text}"
              </p>
              <div className="border-t border-gray-100 pt-4 flex justify-between items-center mt-auto">
                <span className="font-bold text-gray-900">{review.name}</span>
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
             <a 
                href="https://www.google.com/maps" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-emerald-200 hover:text-white transition-colors"
             >
                 Alle Bewertungen auf Google lesen <Star size={16} />
             </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;