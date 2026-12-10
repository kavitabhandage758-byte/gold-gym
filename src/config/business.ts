export const BUSINESS_INFO = {
  name: 'Gold Gym',
  category: 'Gym & Fitness Center',
  tagline: 'Built Through Discipline. Defined By Strength.',
  googleRatingFallback: 4.9,
  googleReviewCountFallback: 43,
  address: 'CMP5+27, Betageri, Vidya Nagar, Gadag, Karnataka 582101',
  locality: 'Betageri, Vidya Nagar, Gadag',
  phoneDisplay: '+91 88840 94325',
  phoneHref: 'tel:+918884094325',
  whatsappNumber: '918884094325',
  instagramHandle: '@gold_gym_gdg',
  instagramUrl: 'https://www.instagram.com/gold_gym_gdg/',
  // Approximate center of Betageri / Vidya Nagar, Gadag for map viewport centering
  coordinates: {
    lat: 15.4315,
    lng: 75.6355,
  },
  adminEmail: 'kavitabhandage758@gmail.com',
} as const;

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hero_gold_gym_1796903304807.jpg',
  about: '/src/assets/images/about_gym_coaching_1796903305067.jpg',
  weights: '/src/assets/images/facility_strength_weights_1796903305778.jpg',
  cardio: '/src/assets/images/facility_cardio_zone_1796903305156.jpg',
  personalTraining: '/src/assets/images/facility_personal_training_1796903305303.jpg',
  muscleBuilding: '/src/assets/images/gallery_muscle_building_1796903306481.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleMapsDirectionsUrl(placeId?: string): string {
  const destination = encodeURIComponent(
    `${BUSINESS_INFO.name}, ${BUSINESS_INFO.address}`,
  );
  if (placeId) {
    return `https://www.google.com/maps/dir/?api=1&destination=${destination}&destination_place_id=${encodeURIComponent(placeId)}`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
}

export function buildGoogleMapsSearchUrl(): string {
  const query = encodeURIComponent(
    `${BUSINESS_INFO.name} ${BUSINESS_INFO.address}`,
  );
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function buildGoogleWriteReviewUrl(placeId?: string): string | null {
  if (!placeId || !placeId.trim()) return null;
  return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId.trim())}`;
}
