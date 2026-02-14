import React from 'react';
import { MessageSquare, ShoppingCart, Truck, PenTool } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: "1. Beratung",
    desc: "Wir beraten Sie ausführlich im Geschäft oder direkt bei Ihnen vor Ort, um die ideale Lösung zu finden."
  },
  {
    icon: ShoppingCart,
    title: "2. Auswahl & Kauf",
    desc: "Wählen Sie aus Top-Marken wie Miele. Wir stellen sicher, dass das Gerät perfekt zu Ihren Anforderungen passt."
  },
  {
    icon: Truck,
    title: "3. Lieferung & Installation",
    desc: "Wir liefern pünktlich, schließen alles fachgerecht an und nehmen die Altgeräte auf Wunsch mit."
  },
  {
    icon: PenTool,
    title: "4. After-Sales Service",
    desc: "Auch nach dem Kauf sind wir für Sie da. Reparaturen, Wartung und Fragen erledigen wir schnell."
  }
];

const Workflow: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-semibold tracking-wider uppercase">Workflow</span>
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-950 mt-2">
            Wie wir arbeiten
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                    <div key={index} className="relative group">
                        {/* Connector Line (Desktop) */}
                        {index !== steps.length - 1 && (
                            <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 -z-10"></div>
                        )}
                        
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 rounded-full bg-white border-4 border-emerald-100 flex items-center justify-center text-emerald-600 mb-6 shadow-sm group-hover:border-emerald-500 group-hover:text-emerald-700 transition-colors duration-300 z-10">
                                <Icon size={28} strokeWidth={1.5} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                            <p className="text-sm text-gray-500 leading-relaxed px-2">
                                {step.desc}
                            </p>
                        </div>
                    </div>
                )
            })}
        </div>
      </div>
    </section>
  );
};

export default Workflow;