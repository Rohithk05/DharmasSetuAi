export interface Lawyer {
  id: number;
  name: string;
  specialization: string;
  city: string;
  state: string;
  email: string;
  phone: string;
  bio: string;
  experience: number;
  avgFee: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'lawyer';
  experience?: number;
  avgFee?: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}