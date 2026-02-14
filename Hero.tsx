import React from 'react';
import { Star, Calendar, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Content */}
          <div className="order-2 lg:order-1 space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-emerald-100">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} fill="currentColor" />
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-700">
                5,0 Sterne (22 Bewertungen)
              </span>
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-4 ml-1" />
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-emerald-950 leading-tight">
                Ihr Experte für <span className="text-emerald-600">Elektrogeräte</span>, Installation & Service
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed">
                Kompetente Beratung und erstklassiger Service für Ihr Zuhause. 
                Wir sind Ihr verlässlicher Partner in der Region.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all shadow-lg hover:shadow-emerald-200 transform hover:-translate-y-1"
              >
                <Calendar size={20} />
                Termin vereinbaren
              </a>
              <a 
                href="#services" 
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-emerald-50 text-emerald-900 border border-emerald-200 px-8 py-4 rounded-xl text-lg font-semibold transition-all"
              >
                Unsere Leistungen
                <ArrowRight size={20} />
              </a>
            </div>
            
            <div className="pt-4 flex items-center gap-6 text-gray-500 text-sm">
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                 Miele Partner
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                 Meisterbetrieb
               </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
             <div className="absolute inset-0 bg-emerald-600 rounded-[2rem] rotate-3 opacity-10 blur-xl scale-95"></div>
             <img 
               src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop" 
               alt="Professioneller Elektriker bei der Arbeit" 
               className="relative rounded-[2rem] shadow-2xl object-cover h-[400px] lg:h-[600px] w-full z-10"
             />
             
             {/* Floating Card */}
             <div className="absolute -bottom-6 -left-6 md:bottom-10 md:-left-10 bg-white p-4 md:p-6 rounded-2xl shadow-xl z-20 max-w-xs hidden sm:block">
                <div className="flex items-center gap-4">
                   <div className="bg-emerald-100 p-3 rounded-full text-emerald-600">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                   </div>
                   <div>
                      <p className="font-bold text-gray-900">100% Zufriedenheit</p>
                      <p className="text-xs text-gray-500">Garantiert durch unsere Erfahrung</p>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;