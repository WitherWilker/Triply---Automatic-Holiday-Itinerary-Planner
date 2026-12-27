// [ADI] Array of objects: daftar kota. Tambah kota = tambah satu objek.
// `region` dipakai untuk filter. `image` boleh '' (akan tampil latar warna `tint`).
// Foto 10 kota baru: Wikimedia Commons (lisensi bebas, mis. CC BY-SA; kredit fotografer ada di halaman file tiap gambar).
// Kalau satu foto gagal dimuat, CityImage otomatis memakai warna `tint`. Ganti `image` kapan saja dengan URL lain.
import { Destination } from '../types';

export const regions: string[] = ['All', 'Java', 'Bali & Nusa Tenggara', 'Sumatra', 'Sulawesi'];

export const destinations: Destination[] = [
  {
    id: 'yogyakarta',
    name: 'Yogyakarta',
    region: 'Java',
    description: 'Culture, heritage, nature, food, and vibrant city experiences.',
    image: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&q=80',
    tint: '#8A4B2A',
  },
  {
    id: 'bali',
    name: 'Bali',
    region: 'Bali & Nusa Tenggara',
    description: 'Beaches, nature, culture, nightlife, and tropical experiences.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    tint: '#0F6B73',
  },
  {
    id: 'malang',
    name: 'Malang',
    region: 'Java',
    description: 'Mountains, nature, city attractions, culinary, and Batu tourism.',
    image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800&q=80',
    tint: '#3E6B4A',
  },
  {
    id: 'jakarta',
    name: 'Jakarta',
    region: 'Java',
    description: 'Capital city with museums, malls, old town, and theme parks.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/The_National_Monument_%28Monas%29%2C_Jakarta_from_afar.jpg?width=800',
    tint: '#35506B',
  },
  {
    id: 'bandung',
    name: 'Bandung',
    region: 'Java',
    description: 'Cool highlands, volcano craters, cafes, and outlet shopping.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kawah_Putih_Bandung_Indonesia.jpg?width=800',
    tint: '#4B6B3A',
  },
  {
    id: 'semarang',
    name: 'Semarang',
    region: 'Java',
    description: 'Colonial old town, temples, hill views, and local food.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lawang_Sewu_in_Semarang_City.jpg?width=800',
    tint: '#7A4A3A',
  },
  {
    id: 'surabaya',
    name: 'Surabaya',
    region: 'Java',
    description: 'Heroes city with heritage, mosques, parks, and street food.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tugu_Pahlawan_Surabaya.jpg?width=800',
    tint: '#2F5D7A',
  },
  {
    id: 'solo',
    name: 'Solo',
    region: 'Java',
    description: 'Royal palaces, batik, traditional markets, and mountain temples.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Keraton_Surakarta_%28Solo%29.jpg?width=800',
    tint: '#6E4B7A',
  },
  {
    id: 'lombok',
    name: 'Lombok',
    region: 'Bali & Nusa Tenggara',
    description: 'Pink beaches, Rinjani trekking, Gili islands, and Sasak culture.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/PANTAI_TANJUNG_AAN.jpg?width=800',
    tint: '#0E7490',
  },
  {
    id: 'labuan-bajo',
    name: 'Labuan Bajo',
    region: 'Bali & Nusa Tenggara',
    description: 'Komodo dragons, Padar sunrise, manta rays, and island hopping.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pulau_Padar.jpg?width=800',
    tint: '#0B5E73',
  },
  {
    id: 'medan',
    name: 'Medan',
    region: 'Sumatra',
    description: 'Palaces, mosques, Lake Toba, orangutans, and Sumatran flavors.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Istana_Maimun%2C_Medan.jpg?width=800',
    tint: '#7A5A2A',
  },
  {
    id: 'makassar',
    name: 'Makassar',
    region: 'Sulawesi',
    description: 'Forts, sunset on Losari, karst valleys, and Bugis seafood.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Losari_Beach%2C_Makassar%2C_Indonesia.jpg?width=800',
    tint: '#8A3F3F',
  },
  {
    id: 'manado',
    name: 'Manado',
    region: 'Sulawesi',
    description: 'Bunaken diving, volcano lakes, wildlife, and Minahasa culture.',
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pulau_Bunaken_dan_Gunung_Manado_Tua.jpg?width=800',
    tint: '#1D6B5A',
  },
];
