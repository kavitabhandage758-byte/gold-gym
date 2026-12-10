import { GENERATED_IMAGES } from '../config/business';

export interface FacilityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  focusArea: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export type GalleryCategory =
  | 'All'
  | 'Gym Interior'
  | 'Training Equipment'
  | 'Strength Training'
  | 'Workout Environment'
  | 'Fitness Activities';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
}

// Easily editable facilities configuration for Gold Gym, Gadag
export const FACILITIES: FacilityItem[] = [
  {
    id: 'strength-training',
    index: '01',
    title: 'Strength Training',
    focusArea: 'Barbells · Squat Racks · Compound Lifts',
    description:
      'Dedicated power racks, Olympic barbells, and calibrated plates designed for progressive overload, core stability, and raw functional strength.',
    image: GENERATED_IMAGES.hero,
    alt: 'Strength training power racks and Olympic barbells at a modern gym interior',
    featured: true,
  },
  {
    id: 'weight-training',
    index: '02',
    title: 'Weight Training',
    focusArea: 'Free Weights · Dumbbells · Plate-Loaded',
    description:
      'Full rack of heavy cast-iron dumbbells, adjustable benches, and free-weight stations built for controlled resistance and balanced muscle development.',
    image: GENERATED_IMAGES.weights,
    alt: 'Heavy cast iron dumbbells and Olympic weight plates aligned on dark steel racks',
  },
  {
    id: 'cardio-training',
    index: '03',
    title: 'Cardio Training',
    focusArea: 'Endurance · Conditioning · Heart Health',
    description:
      'Commercial treadmills and endurance conditioning stations to improve stamina, cardiovascular capacity, and daily energy levels.',
    image: GENERATED_IMAGES.cardio,
    alt: 'Commercial sprint treadmills and rowing ergometers in a dark cardio training zone',
  },
  {
    id: 'muscle-building',
    index: '04',
    title: 'Muscle Building',
    focusArea: 'Hypertrophy · Volume · Form Precision',
    description:
      'Structured resistance training zones tailored for hypertrophy, progressive resistance, and disciplined physique development.',
    image: GENERATED_IMAGES.muscleBuilding,
    alt: 'Athlete gripping a heavy Olympic barbell in a focused muscle building session',
  },
  {
    id: 'personal-training',
    index: '05',
    title: 'Personal Training',
    focusArea: '1-on-1 Coaching · Form Checks · Accountability',
    description:
      'Supportive coaching focused on proper exercise technique, structured weekly splits, and consistent accountability tailored to your starting point.',
    image: GENERATED_IMAGES.personalTraining,
    alt: 'Functional turf lane with kettlebells and plyometric boxes for personal training',
  },
  {
    id: 'general-fitness',
    index: '06',
    title: 'General Fitness',
    focusArea: 'Mobility · Consistency · Active Lifestyle',
    description:
      'Welcoming daily workout floor supporting mobility, weight management, beginner onboarding, and long-term active health in Gadag.',
    image: GENERATED_IMAGES.about,
    alt: 'Coach guiding a member through safe lifting mechanics during general fitness coaching',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Gym Interior',
  'Training Equipment',
  'Strength Training',
  'Workout Environment',
  'Fitness Activities',
];

// Curated architectural showcase items (owner can link verified Gold Gym photos)
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-interior',
    title: 'Main Strength Floor',
    category: 'Gym Interior',
    caption: 'Structured training bays with dedicated lifting platforms and clear floor spacing.',
    image: GENERATED_IMAGES.hero,
    alt: 'Architectural gym interior showing aligned power racks and rubber lifting floor',
  },
  {
    id: 'gal-equipment',
    title: 'Free Weights & Plate Racks',
    category: 'Training Equipment',
    caption: 'Organized dumbbell racks and Olympic weight plates ready for every set.',
    image: GENERATED_IMAGES.weights,
    alt: 'Organized matte black dumbbells and Olympic plates on heavy steel racks',
  },
  {
    id: 'gal-strength',
    title: 'Heavy Barbell Focus',
    category: 'Strength Training',
    caption: 'Focused compound strength work built around discipline and controlled form.',
    image: GENERATED_IMAGES.muscleBuilding,
    alt: 'Focused barbell deadlift preparation under warm overhead lighting',
  },
  {
    id: 'gal-cardio',
    title: 'Conditioning & Cardio Lane',
    category: 'Workout Environment',
    caption: 'Clean, well-lit endurance equipment zone for warm-ups and stamina sessions.',
    image: GENERATED_IMAGES.cardio,
    alt: 'Clean modern cardio conditioning row with treadmills and rowers',
  },
  {
    id: 'gal-coaching',
    title: 'Guided Form & Spotting',
    category: 'Fitness Activities',
    caption: 'Supportive coaching and technique guidance for beginners and seasoned lifters.',
    image: GENERATED_IMAGES.about,
    alt: 'Trainer spotting a lifter during barbell training',
  },
  {
    id: 'gal-turf',
    title: 'Functional Training Lane',
    category: 'Fitness Activities',
    caption: 'Kettlebells, plyometric boxes, and turf space for dynamic conditioning.',
    image: GENERATED_IMAGES.personalTraining,
    alt: 'Turf lane equipped with kettlebells, ropes, and jump boxes',
  },
];
