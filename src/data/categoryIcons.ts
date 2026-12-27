// [UI] Ikon untuk tiap kategori di chip planner. Key = id di categories.ts.
import { Ionicons } from '@expo/vector-icons';

export const categoryIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
  nature: 'leaf',
  beach: 'sunny',
  city: 'business',
  culture: 'library',
  history: 'time',
  culinary: 'restaurant',
  shopping: 'bag',
  entertainment: 'musical-notes',
  sunset: 'partly-sunny',
  cafe: 'cafe',
  adventure: 'trail-sign',
  family: 'people',
  instagrammable: 'camera',
};
