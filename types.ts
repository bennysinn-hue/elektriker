export interface Review {
  id: number;
  name: string;
  text: string;
  rating: number;
  date: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: 'shopping' | 'tools' | 'settings';
}

export interface OpeningHour {
  day: string;
  times: string[];
}