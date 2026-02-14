import { Review, ServiceItem, OpeningHour } from './types';
import { ShoppingBag, Wrench, Settings } from 'lucide-react';

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Unbekannter Kunde",
    text: "Unbedingt empfehlenswert. Tolle Beratung, spitzen Service. Super akkurates Arbeiten. Besser geht es nicht.",
    rating: 5,
    date: "vor 7 Monaten"
  },
  {
    id: 2,
    name: "Familie H.",
    text: "Perfekte Beratung, perfekter Service. Alle Geräte wurden sehr schnell geliefert und dann auch installiert - sehr ordentlich! Sehr gute Auswahl! Vielen Dank nochmal an die Herren Müller.",
    rating: 5,
    date: "vor 3 Jahren"
  },
  {
    id: 3,
    name: "Kunde aus der Umgebung",
    text: "Besser geht es nicht! Man wird super beraten, es werden Reparaturen angeboten, man kann sich Zeit nehmen. Gerade eine Waschmaschine von Miele gekauft.",
    rating: 5,
    date: "vor 4 Jahren"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: "Verkauf & Beratung",
    description: "Große Auswahl an Geräten, z.B. Miele Waschmaschinen. Wir nehmen uns Zeit für Sie und finden das perfekte Gerät für Ihren Bedarf.",
    icon: 'shopping'
  },
  {
    id: 2,
    title: "Installation",
    description: "Fachgerechter Anschluss und Installation aller Geräte bei Ihnen vor Ort. Wir verlassen Ihren Haushalt sauber und einsatzbereit.",
    icon: 'tools'
  },
  {
    id: 3,
    title: "Reparatur & Service",
    description: "Wir bieten Reparaturen an und helfen schnell bei Problemen. Unser After-Sales Service sorgt für langlebige Freude an Ihren Geräten.",
    icon: 'settings'
  }
];

export const OPENING_HOURS: OpeningHour[] = [
  { day: "Montag", times: ["09:30–12:30", "15:00–18:30"] },
  { day: "Dienstag", times: ["09:30–12:30", "15:00–18:30"] },
  { day: "Mittwoch", times: ["09:30–13:00"] },
  { day: "Donnerstag", times: ["09:30–12:30", "15:00–18:30"] },
  { day: "Freitag", times: ["09:30–12:30", "15:00–18:30"] },
  { day: "Samstag", times: ["09:30–14:00"] },
  { day: "Sonntag", times: ["Geschlossen"] },
];

export const NAVIGATION = [
  { name: 'Start', href: '#home' },
  { name: 'Über uns', href: '#about' },
  { name: 'Leistungen', href: '#services' },
  { name: 'Bewertungen', href: '#testimonials' },
  { name: 'Kontakt', href: '#contact' },
];