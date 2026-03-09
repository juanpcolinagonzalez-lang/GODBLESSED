export interface Service {
  id: number;
  name: string;
  description: string;
  duration: string;
  price: number;
  image: string;
  category: string;
  featured: boolean;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  external_link: string;
  status: string;
  featured: boolean;
}

export interface Settings {
  whatsapp: string;
  instagram: string;
  tiktok: string;
  booking_url: string;
  hero_video: string;
  hero_title: string;
  hero_subtitle: string;
  vision_image: string;
  social_post_1: string;
  social_post_2: string;
  social_post_3: string;
  social_post_4: string;
  social_post_5: string;
  social_post_6: string;
  social_tagline: string;
  studio_video: string;
  address: string;
  google_maps_embed: string;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  date: string;
  image?: string;
}

export interface GiftCard {
  id: number;
  name: string;
  description: string;
  value: number;
  image: string;
  active: boolean;
}
