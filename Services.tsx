import React from 'react';
import { SERVICES } from '../constants';
import { ShoppingBag, Wrench, Settings, ArrowRight } from 'lucide-react';

const icons = {
  shopping: ShoppingBag,
  tools: Wrench,
  settings: Settings,
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-600 font-semibold tracking-wider uppercase">Unsere Leistungen</span>
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-950 mt-3 mb-4">
            Umfassender Service für Ihre Technik
          </h2>
          <p className="text-gray-600">
            Wir bieten Ihnen ein Rundum-Sorglos-Paket: Von der ersten Beratung über die Installation bis hin zur Wartung.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const Icon = icons[service.icon];
            return (
              <div 
                key={service.id} 
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col h-full group"
              >
                <div className="bg-emerald-50 w-16 h-16 rounded-xl flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                  <Icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>
                <div className="mt-auto">
                    <a href="#contact" className="inline-flex items-center text-sm font-bold text-emerald-600 hover:text-emerald-800">
                        Details ansehen <ArrowRight size={16} className="ml-1" />
                    </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;