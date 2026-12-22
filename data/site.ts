import { portrait } from './media';
import { config } from '@/lib/config.mjs';

export type Testimonial = { quote: string; name: string; context?: string };
export type ServiceId = 'vastu' | 'numerology';
export type Service = {
  id: ServiceId; index: string; title: string; text: string; path: string; image: string;
};

export const site = {
  ...config,
  brand: 'Blissfull Vastu',
  name: 'Anshikaa Purii',
  firstName: 'Anshikaa',
  disciplines: ['Vastu', 'Numerology'],
  description: 'Vastu and numerology consultations with Anshikaa Purii, online and in person across Delhi NCR, in Hindi and English.',
  languages: ['Hindi', 'English'],
  areaServed: ['Delhi', 'Gurugram', 'Noida', 'Ghaziabad', 'Faridabad'],
  modes: ['Online', 'In person', 'Site visits across Delhi NCR'],
  photo: portrait,
  bio: [
    'Anshikaa Purii helps people explore the places they live and work through Vastu. She starts with a floor plan and the way you use each room, from where you sit to how the morning light enters.',
    'In a numerology session, she looks at the numbers in your name and date of birth alongside a question you bring to the conversation.'
  ],
  approach: [
    { title: 'Choose a session', text: 'Select Vastu or numerology, your preferred language and how you’d like to meet.' },
    { title: 'Agree on a time', text: 'Ask Anshikaa about fees and availability. Confirm the appointment directly with her.' },
    { title: 'Bring your questions', text: 'Have a floor plan ready for Vastu, or your name and date of birth for numerology.' }
  ],
  testimonials: [] as Testimonial[]
};

export const services: Service[] = [
  { id: 'vastu', index: '01', title: 'Vastu consultation', path: '/vastu-consultation', image: 'interior',
    text: 'Moving home or rethinking a room? Walk through your floor plan with Anshikaa to explore entrances, natural light and room placement.' },
  { id: 'numerology', index: '02', title: 'Numerology consultation', path: '/numerology-consultation', image: 'numbers',
    text: 'Choosing a name or weighing a decision? Explore the numbers in your name and birth date with a personal Lo Shu grid reading.' }
];
