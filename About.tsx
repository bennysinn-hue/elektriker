import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
             {/* Stylized background shape */}
             <div className="absolute top-0 right-0 w-3/4 h-full bg-emerald-50 rounded-l-[3rem] -z-10 translate-x-8"></div>
             <img 
               src="https://images.unsplash.com/photo-1581092921461-eab62e97a783?q=80&w=2070&auto=format&fit=crop" 
               alt="Team Müller Elektro" 
               className="rounded-3xl shadow-lg w-full object-cover h-[500px]"
             />
          </div>

          <div className="space-y-6">
            <div className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-800 rounded-full text-sm font-semibold tracking-wide uppercase">
              Über uns
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-emerald-950">
              Willkommen bei Müller Elektro
            </h2>
            <div className="prose text-gray-600 text-lg leading-relaxed">
              <p className="italic border-l-4 border-emerald-500 pl-4 mb-6 bg-gray-50 py-2 rounded-r-lg">
                "Netter Eigentümer, der sich Zeit für seine Kunden nimmt. Das Team ist super nett, freundlich, hilfsbereit sowie kompetent. Wir sind der beste Laden in Sachen Elektrogeräte."
              </p>
              <p>
                Seit unserer Gründung stehen wir für Qualität und Verlässlichkeit. 
                Als familiengeführter Betrieb legen wir besonderen Wert auf den persönlichen Kontakt 
                und individuelle Lösungen, die genau auf Ihre Bedürfnisse zugeschnitten sind.
              </p>
            </div>

            <ul className="space-y-4 pt-4">
              {[
                "Individuelle Beratung vor Ort oder im Geschäft",
                "Schnelle Lieferung Ihrer Neugeräte",
                "Fachgerechte Installation durch Meisterhand"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-500 shrink-0" size={24} />
                  <span className="text-gray-800 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6">
                <a href="#contact" className="text-emerald-600 font-bold hover:text-emerald-800 flex items-center gap-2 group">
                    Mehr erfahren 
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;