import React from 'react';
import { OPENING_HOURS } from '../constants';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Company Info */}
          <div className="space-y-6">
            <div className="text-2xl font-bold text-white tracking-tight">
              Müller Elektro
            </div>
            <p className="text-gray-400 leading-relaxed">
              Ihr kompetenter Ansprechpartner für Elektroinstallationen und Hausgeräte. 
              Wir stehen für Qualität, Service und Kundennähe.
            </p>
            <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors">
                    <Facebook size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors">
                    <Instagram size={20} />
                </a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Kontaktieren Sie uns</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-emerald-500 shrink-0 mt-1" size={20} />
                <span>Musterstraße 123<br />12345 Musterstadt</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-emerald-500 shrink-0" size={20} />
                <a href="tel:+49123456789" className="hover:text-emerald-400 transition-colors">0123 456 789</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-emerald-500 shrink-0" size={20} />
                <a href="mailto:info@mueller-elektro.de" className="hover:text-emerald-400 transition-colors">info@mueller-elektro.de</a>
              </li>
            </ul>
            <div className="pt-4">
                <a href="tel:+49123456789" className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                    <Phone size={18} />
                    Jetzt anrufen
                </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Clock size={20} className="text-emerald-500" />
                Öffnungszeiten
            </h3>
            <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
                <ul className="space-y-3 text-sm">
                {OPENING_HOURS.map((oh, idx) => (
                    <li key={idx} className="flex justify-between border-b border-gray-700 pb-2 last:border-0 last:pb-0">
                    <span className="font-medium text-gray-200 w-24">{oh.day}</span>
                    <div className="text-right">
                        {oh.times.map((time, tIdx) => (
                        <div key={tIdx} className={time === "Geschlossen" ? "text-red-400" : "text-gray-400"}>
                            {time}
                        </div>
                        ))}
                    </div>
                    </li>
                ))}
                </ul>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Müller Elektro. Alle Rechte vorbehalten. | Impressum | Datenschutz</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;