export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface ContactDetails {
  role: string;
  name?: string;
  phone: string;
  note?: string;
}

export interface LinkItem {
  title: string;
  url: string;
  icon?: 'whatsapp' | 'link';
}