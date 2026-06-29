import type { ImageMetadata } from 'astro';
import gym1 from '../assets/gallery/gym-1.jpg';
import gym2 from '../assets/gallery/gym-2.jpg';
import gym3 from '../assets/gallery/gym-3.jpg';
import gym4 from '../assets/gallery/gym-4.jpg';
import gym5 from '../assets/gallery/gym-5.jpg';
import gym6 from '../assets/gallery/gym-6.jpg';
import gym7 from '../assets/gallery/gym-7.jpg';
import gym8 from '../assets/gallery/gym-8.jpg';

export interface GalleryImage {
  id: string;
  image: ImageMetadata;
  alt: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: 'gym-1',
    image: gym1,
    alt: 'Posilňovňa FitLab s moderným vybavením',
  },
  {
    id: 'gym-2',
    image: gym2,
    alt: 'Kardio zóna vo fitku FitLab',
  },
  {
    id: 'gym-3',
    image: gym3,
    alt: 'Skupinová lekcia vo fitku FitLab',
  },
  {
    id: 'gym-4',
    image: gym4,
    alt: 'Šatne a zázemie fitka FitLab',
  },
  {
    id: 'gym-5',
    image: gym5,
    alt: 'Tréning s osobným trénerom vo FitLab',
  },
  {
    id: 'gym-6',
    image: gym6,
    alt: 'Vstup a recepcia fitka FitLab',
  },
  {
    id: 'gym-7',
    image: gym7,
    alt: 'Funkčná zóna vo fitku FitLab',
  },
  {
    id: 'gym-8',
    image: gym8,
    alt: 'Večerná atmosféra vo fitku FitLab',
  },
];
