// [ADI] Array of objects: tempat wisata (data dummy/estimasi).
// Harga tiket & jam buka hanya perkiraan; cek lagi sebelum berangkat.
// Tambah kota baru = tambah blok 10 tempat dengan `city` yang sama dengan destinations[].name.
import { Place } from '../types';

export const places: Place[] = [
  // ===== Yogyakarta =====
  { id: 'y1', city: 'Yogyakarta', name: 'Malioboro Street', categories: ['city', 'shopping', 'culinary'], rating: 4.6, cost: 0, duration: 120, openHours: '08:00 - 22:00', description: 'Iconic shopping street with street food and batik.' },
  { id: 'y2', city: 'Yogyakarta', name: 'Keraton Yogyakarta', categories: ['culture', 'city'], rating: 4.6, cost: 15000, duration: 90, openHours: '08:30 - 14:00', description: "The Sultan's palace and royal museum." },
  { id: 'y3', city: 'Yogyakarta', name: 'Prambanan Temple', categories: ['culture', 'sunset'], rating: 4.7, cost: 50000, duration: 150, openHours: '06:30 - 17:00', description: 'Largest Hindu temple complex in Indonesia.' },
  { id: 'y4', city: 'Yogyakarta', name: 'Parangtritis Beach', categories: ['beach', 'nature', 'sunset'], rating: 4.4, cost: 10000, duration: 120, openHours: '06:00 - 19:00', description: 'Famous south coast beach, great for sunset.' },
  { id: 'y5', city: 'Yogyakarta', name: 'Breksi Cliff', categories: ['nature', 'sunset'], rating: 4.5, cost: 15000, duration: 90, openHours: '07:00 - 21:00', description: 'Carved limestone cliff park.' },
  { id: 'y6', city: 'Yogyakarta', name: 'Taman Sari Water Castle', categories: ['culture', 'history'], rating: 4.5, cost: 15000, duration: 90, openHours: '08:00 - 15:00', description: 'Historic royal garden and bathing complex.' },
  { id: 'y7', city: 'Yogyakarta', name: 'Mount Merapi', categories: ['adventure', 'nature'], rating: 4.6, cost: 0, duration: 240, openHours: '06:00 - 18:00', description: 'Active volcano with hiking tours.' },
  { id: 'y8', city: 'Yogyakarta', name: 'Tugu Yogyakarta', categories: ['city', 'instagrammable'], rating: 4.4, cost: 0, duration: 30, openHours: '24 hours', description: 'Iconic monument in the heart of the city.' },
  { id: 'y9', city: 'Yogyakarta', name: 'Alun-Alun Kidul', categories: ['city', 'family'], rating: 4.3, cost: 0, duration: 60, openHours: '08:00 - 22:00', description: 'Southern square with traditional games and food stalls.' },
  { id: 'y10', city: 'Yogyakarta', name: 'Sewu Temple', categories: ['culture', 'history'], rating: 4.5, cost: 20000, duration: 90, openHours: '08:00 - 17:00', description: 'Ancient Buddhist temple complex.' },

  // ===== Bali =====
  { id: 'b1', city: 'Bali', name: 'Kuta Beach', categories: ['beach', 'sunset'], rating: 4.4, cost: 0, duration: 120, openHours: '06:00 - 20:00', description: 'Lively beach famous for surfing and sunsets.' },
  { id: 'b2', city: 'Bali', name: 'Uluwatu Temple', categories: ['culture', 'nature', 'sunset'], rating: 4.7, cost: 50000, duration: 120, openHours: '09:00 - 18:00', description: 'Cliff-top sea temple with ocean views.' },
  { id: 'b3', city: 'Bali', name: 'Tegallalang Rice Terrace', categories: ['nature'], rating: 4.5, cost: 20000, duration: 120, openHours: '08:00 - 18:00', description: 'Layered rice terraces near Ubud.' },
  { id: 'b4', city: 'Bali', name: 'Melasti Beach', categories: ['beach', 'nature'], rating: 4.6, cost: 15000, duration: 120, openHours: '08:00 - 18:00', description: 'White sand beach below limestone cliffs.' },
  { id: 'b5', city: 'Bali', name: 'Ubud Monkey Forest', categories: ['nature', 'family'], rating: 4.5, cost: 80000, duration: 90, openHours: '08:30 - 18:00', description: 'Sacred forest sanctuary with macaques.' },
  { id: 'b6', city: 'Bali', name: 'Canggu', categories: ['beach', 'cafe'], rating: 4.5, cost: 0, duration: 150, openHours: '08:00 - 22:00', description: 'Surf town with cafes and rice-field views.' },
  { id: 'b7', city: 'Bali', name: 'Jimbaran Bay', categories: ['beach', 'culinary', 'sunset'], rating: 4.5, cost: 150000, duration: 90, openHours: '16:00 - 22:00', description: 'Grilled seafood on the beach at sunset.' },
  { id: 'b8', city: 'Bali', name: 'Besakih Temple', categories: ['culture', 'history'], rating: 4.6, cost: 50000, duration: 120, openHours: '08:00 - 17:00', description: 'Largest and holiest temple in Bali.' },
  { id: 'b9', city: 'Bali', name: 'Nusa Penida', categories: ['adventure', 'nature'], rating: 4.7, cost: 300000, duration: 480, openHours: '06:00 - 18:00', description: 'Island with cliffs, beaches, and snorkeling.' },
  { id: 'b10', city: 'Bali', name: 'Seminyak', categories: ['beach', 'shopping', 'cafe'], rating: 4.5, cost: 0, duration: 180, openHours: '08:00 - 22:00', description: 'Trendy area with beaches, shops, and nightlife.' },

  // ===== Malang =====
  { id: 'm1', city: 'Malang', name: 'Jatim Park 2', categories: ['family', 'entertainment'], rating: 4.5, cost: 130000, duration: 240, openHours: '09:00 - 17:00', description: 'Zoo, museum, and rides in Batu.' },
  { id: 'm2', city: 'Malang', name: 'Museum Angkut', categories: ['culture', 'family'], rating: 4.5, cost: 100000, duration: 150, openHours: '12:00 - 20:00', description: 'Transportation museum with themed zones.' },
  { id: 'm3', city: 'Malang', name: 'Kampung Warna-Warni', categories: ['city', 'instagrammable'], rating: 4.3, cost: 5000, duration: 90, openHours: '08:00 - 17:00', description: 'Colorful riverside village.' },
  { id: 'm4', city: 'Malang', name: 'Coban Rondo Waterfall', categories: ['nature', 'family'], rating: 4.4, cost: 35000, duration: 120, openHours: '08:00 - 17:00', description: 'Waterfall surrounded by pine forest.' },
  { id: 'm5', city: 'Malang', name: 'Paralayang Batu', categories: ['adventure', 'nature'], rating: 4.5, cost: 25000, duration: 120, openHours: '08:00 - 18:00', description: 'Paragliding hill with a wide valley view.' },
  { id: 'm6', city: 'Malang', name: 'Batu Night Spectacular', categories: ['entertainment', 'family'], rating: 4.4, cost: 100000, duration: 120, openHours: '17:00 - 23:00', description: 'Night amusement park with rides and lights.' },
  { id: 'm7', city: 'Malang', name: 'Selecta Recreational Park', categories: ['nature', 'family'], rating: 4.3, cost: 25000, duration: 120, openHours: '08:00 - 17:00', description: 'Flower gardens and swimming pools.' },
  { id: 'm8', city: 'Malang', name: 'Alun-Alun Kota Malang', categories: ['city', 'family'], rating: 4.2, cost: 0, duration: 60, openHours: '08:00 - 22:00', description: 'City square with fountains and playgrounds.' },
  { id: 'm9', city: 'Malang', name: 'Sengkaling Waterpark', categories: ['family', 'entertainment'], rating: 4.3, cost: 40000, duration: 180, openHours: '08:00 - 17:00', description: 'Water park with slides and pools.' },
  { id: 'm10', city: 'Malang', name: 'Candi Singosari', categories: ['culture', 'history'], rating: 4.4, cost: 10000, duration: 60, openHours: '08:00 - 17:00', description: 'Ancient Hindu temple ruins.' },

  // ===== Jakarta =====
  { id: 'j1', city: 'Jakarta', name: 'National Monument (Monas)', categories: ['city', 'history', 'instagrammable'], rating: 4.6, cost: 20000, duration: 90, openHours: '08:00 - 16:00', description: 'Iconic national monument with a view deck over the capital.' },
  { id: 'j2', city: 'Jakarta', name: 'Kota Tua Jakarta', categories: ['history', 'culture', 'cafe', 'instagrammable'], rating: 4.5, cost: 0, duration: 120, openHours: '08:00 - 20:00', description: 'Dutch colonial old town with museums, bikes and cafes.' },
  { id: 'j3', city: 'Jakarta', name: 'Ancol Dreamland', categories: ['family', 'entertainment', 'beach'], rating: 4.4, cost: 35000, duration: 240, openHours: '06:00 - 22:00', description: 'Seaside leisure complex with beaches, rides and an aquarium.' },
  { id: 'j4', city: 'Jakarta', name: 'Taman Mini Indonesia Indah', categories: ['family', 'culture'], rating: 4.4, cost: 20000, duration: 180, openHours: '08:00 - 17:00', description: 'Cultural park showing traditional houses from every province.' },
  { id: 'j5', city: 'Jakarta', name: 'National Museum of Indonesia', categories: ['culture', 'history'], rating: 4.6, cost: 10000, duration: 90, openHours: '08:00 - 16:00', description: 'Large collection of archaeology, ethnography and ancient art.' },
  { id: 'j6', city: 'Jakarta', name: 'Grand Indonesia Mall', categories: ['shopping', 'culinary', 'city'], rating: 4.6, cost: 0, duration: 150, openHours: '10:00 - 22:00', description: 'Big modern mall with fashion, dining and rooftop views.' },
  { id: 'j7', city: 'Jakarta', name: 'Ragunan Zoo', categories: ['family', 'nature'], rating: 4.3, cost: 4000, duration: 180, openHours: '07:00 - 16:00', description: 'Large green zoo in South Jakarta, loved by families.' },
  { id: 'j8', city: 'Jakarta', name: 'Istiqlal Mosque', categories: ['culture', 'city'], rating: 4.8, cost: 0, duration: 60, openHours: '04:00 - 22:00', description: 'Southeast Asia\'s largest mosque, next to the cathedral.' },
  { id: 'j9', city: 'Jakarta', name: 'Dunia Fantasi (Dufan)', categories: ['entertainment', 'family'], rating: 4.3, cost: 250000, duration: 300, openHours: '10:00 - 18:00', description: 'Popular theme park with roller coasters and family rides.' },
  { id: 'j10', city: 'Jakarta', name: 'Sunda Kelapa Harbor', categories: ['history', 'sunset', 'culture'], rating: 4.2, cost: 5000, duration: 75, openHours: '07:00 - 18:00', description: 'Historic port where traditional Phinisi ships still dock.' },

  // ===== Bandung =====
  { id: 'd1', city: 'Bandung', name: 'Tangkuban Perahu', categories: ['nature', 'adventure'], rating: 4.5, cost: 50000, duration: 150, openHours: '08:00 - 17:00', description: 'Active volcano crater with steaming vents and cool air.' },
  { id: 'd2', city: 'Bandung', name: 'Kawah Putih', categories: ['nature', 'instagrammable'], rating: 4.6, cost: 28000, duration: 120, openHours: '07:00 - 17:00', description: 'Turquoise crater lake surrounded by white sand and mist.' },
  { id: 'd3', city: 'Bandung', name: 'Floating Market Lembang', categories: ['family', 'culinary'], rating: 4.3, cost: 30000, duration: 120, openHours: '09:00 - 18:00', description: 'Lakeside market with boats, snacks and games.' },
  { id: 'd4', city: 'Bandung', name: 'Farmhouse Lembang', categories: ['family', 'instagrammable', 'cafe'], rating: 4.3, cost: 30000, duration: 90, openHours: '09:00 - 18:00', description: 'European-style village with photo spots and a small farm.' },
  { id: 'd5', city: 'Bandung', name: 'Dusun Bambu', categories: ['nature', 'family', 'culinary'], rating: 4.5, cost: 30000, duration: 150, openHours: '08:00 - 20:00', description: 'Bamboo village with lake, rice fields and Sundanese food.' },
  { id: 'd6', city: 'Bandung', name: 'Braga Street', categories: ['city', 'cafe', 'culture'], rating: 4.5, cost: 0, duration: 120, openHours: '09:00 - 23:00', description: 'Art-deco street lined with cafes and heritage buildings.' },
  { id: 'd7', city: 'Bandung', name: 'Gedung Sate', categories: ['history', 'city'], rating: 4.5, cost: 5000, duration: 60, openHours: '09:00 - 15:30', description: 'Landmark government building with a famous skewered roof.' },
  { id: 'd8', city: 'Bandung', name: 'Trans Studio Bandung', categories: ['entertainment', 'family'], rating: 4.3, cost: 250000, duration: 300, openHours: '10:00 - 18:00', description: 'One of Indonesia\'s largest indoor theme parks.' },
  { id: 'd9', city: 'Bandung', name: 'Factory Outlets Riau Street', categories: ['shopping', 'city'], rating: 4.2, cost: 0, duration: 150, openHours: '10:00 - 21:00', description: 'Fashion outlets and bargain shopping along Jalan Riau.' },
  { id: 'd10', city: 'Bandung', name: 'Orchid Forest Cikole', categories: ['nature', 'instagrammable'], rating: 4.5, cost: 50000, duration: 120, openHours: '09:00 - 17:00', description: 'Pine forest with orchids, hanging bridges and lights.' },

  // ===== Semarang =====
  { id: 's1', city: 'Semarang', name: 'Lawang Sewu', categories: ['history', 'culture', 'instagrammable'], rating: 4.6, cost: 40000, duration: 90, openHours: '07:00 - 21:00', description: 'Dutch-era railway office with a thousand doors and stained glass.' },
  { id: 's2', city: 'Semarang', name: 'Sam Poo Kong Temple', categories: ['culture', 'history'], rating: 4.5, cost: 35000, duration: 90, openHours: '06:00 - 22:00', description: 'Grand Chinese temple honoring Admiral Zheng He.' },
  { id: 's3', city: 'Semarang', name: 'Kota Lama Semarang', categories: ['city', 'history', 'cafe', 'instagrammable'], rating: 4.6, cost: 0, duration: 120, openHours: '08:00 - 22:00', description: 'Little Netherlands, a colonial old town full of cafes.' },
  { id: 's4', city: 'Semarang', name: 'Brown Canyon', categories: ['nature', 'instagrammable'], rating: 4.2, cost: 10000, duration: 90, openHours: '07:00 - 17:00', description: 'Brown limestone cliffs, a popular photo spot.' },
  { id: 's5', city: 'Semarang', name: 'Marina Beach', categories: ['beach', 'sunset', 'family'], rating: 4.0, cost: 10000, duration: 90, openHours: '06:00 - 19:00', description: 'Calm waterfront promenade with sunset views.' },
  { id: 's6', city: 'Semarang', name: 'Great Mosque of Central Java', categories: ['culture', 'city'], rating: 4.7, cost: 0, duration: 75, openHours: '06:00 - 21:00', description: 'Mosque with giant umbrellas and a 99-meter tower.' },
  { id: 's7', city: 'Semarang', name: 'Umbul Sidomukti', categories: ['nature', 'adventure', 'family'], rating: 4.4, cost: 25000, duration: 180, openHours: '08:00 - 17:00', description: 'Mountain park with swings, pools and cool weather.' },
  { id: 's8', city: 'Semarang', name: 'Gedong Songo Temple', categories: ['culture', 'nature', 'history'], rating: 4.6, cost: 20000, duration: 150, openHours: '07:00 - 17:00', description: 'Nine hilltop Hindu temples with sweeping mountain views.' },
  { id: 's9', city: 'Semarang', name: 'Simpang Lima', categories: ['city', 'culinary', 'shopping'], rating: 4.3, cost: 0, duration: 90, openHours: '16:00 - 23:00', description: 'Central square busy with night food stalls.' },
  { id: 's10', city: 'Semarang', name: 'Water Blaster Semarang', categories: ['family', 'entertainment'], rating: 4.2, cost: 70000, duration: 240, openHours: '09:00 - 17:00', description: 'Water park with slides and a wave pool.' },

  // ===== Surabaya =====
  { id: 'sb1', city: 'Surabaya', name: 'House of Sampoerna', categories: ['history', 'culture'], rating: 4.6, cost: 0, duration: 75, openHours: '09:00 - 22:00', description: 'Cigarette museum in a colonial building, with free guided tours.' },
  { id: 'sb2', city: 'Surabaya', name: 'Heroes Monument & Museum', categories: ['history', 'city'], rating: 4.5, cost: 10000, duration: 90, openHours: '08:00 - 16:00', description: 'Memorial of the 1945 Battle of Surabaya.' },
  { id: 'sb3', city: 'Surabaya', name: 'Kenjeran Park', categories: ['beach', 'sunset', 'family'], rating: 4.2, cost: 20000, duration: 120, openHours: '07:00 - 18:00', description: 'Seaside park with a giant Buddha and a colorful bridge.' },
  { id: 'sb4', city: 'Surabaya', name: 'Surabaya Zoo', categories: ['family', 'nature'], rating: 4.2, cost: 15000, duration: 180, openHours: '08:00 - 16:00', description: 'One of the oldest and largest zoos in Southeast Asia.' },
  { id: 'sb5', city: 'Surabaya', name: 'Tunjungan Street', categories: ['city', 'culinary', 'shopping'], rating: 4.4, cost: 0, duration: 120, openHours: '09:00 - 22:00', description: 'Historic main road with malls, hotels and street food.' },
  { id: 'sb6', city: 'Surabaya', name: 'Ciputra Waterpark', categories: ['family', 'entertainment'], rating: 4.3, cost: 100000, duration: 240, openHours: '09:00 - 17:00', description: 'Big water park with slides and kid-friendly pools.' },
  { id: 'sb7', city: 'Surabaya', name: 'Bungkul Park', categories: ['city', 'family', 'cafe'], rating: 4.4, cost: 0, duration: 90, openHours: '00:00 - 23:59', description: 'Green city park with skate area and food corner.' },
  { id: 'sb8', city: 'Surabaya', name: 'Al-Akbar Mosque', categories: ['culture', 'city'], rating: 4.7, cost: 0, duration: 60, openHours: '05:00 - 21:00', description: 'Huge blue-domed mosque with a viewing tower.' },
  { id: 'sb9', city: 'Surabaya', name: 'Ampel Mosque & Arab Quarter', categories: ['culture', 'history', 'culinary'], rating: 4.4, cost: 0, duration: 90, openHours: '06:00 - 21:00', description: 'Old Arab district with a 15th-century mosque and sweets.' },
  { id: 'sb10', city: 'Surabaya', name: 'Wonorejo Mangrove', categories: ['nature', 'adventure'], rating: 4.3, cost: 20000, duration: 120, openHours: '07:00 - 17:00', description: 'Boat tour through a quiet mangrove forest.' },

  // ===== Solo =====
  { id: 'so1', city: 'Solo', name: 'Kasunanan Surakarta Palace', categories: ['culture', 'history'], rating: 4.5, cost: 20000, duration: 90, openHours: '09:00 - 14:00', description: 'Royal palace with a museum of Javanese heritage.' },
  { id: 'so2', city: 'Solo', name: 'Mangkunegaran Palace', categories: ['culture', 'history'], rating: 4.5, cost: 30000, duration: 90, openHours: '09:00 - 15:00', description: 'Elegant palace with Javanese pavilion and gamelan.' },
  { id: 'so3', city: 'Solo', name: 'Pasar Gede', categories: ['culinary', 'culture', 'city'], rating: 4.5, cost: 0, duration: 90, openHours: '06:00 - 17:00', description: 'Historic market famous for traditional snacks.' },
  { id: 'so4', city: 'Solo', name: 'Pasar Klewer', categories: ['shopping', 'culture'], rating: 4.2, cost: 0, duration: 90, openHours: '07:00 - 17:00', description: 'Largest textile and batik market in Central Java.' },
  { id: 'so5', city: 'Solo', name: 'Sukuh Temple', categories: ['culture', 'history', 'nature'], rating: 4.5, cost: 20000, duration: 100, openHours: '08:00 - 17:00', description: 'Mysterious pyramid-like temple on Mount Lawu.' },
  { id: 'so6', city: 'Solo', name: 'Grojogan Sewu Waterfall', categories: ['nature', 'adventure'], rating: 4.4, cost: 25000, duration: 150, openHours: '08:00 - 17:00', description: 'Tall waterfall surrounded by a pine forest in Tawangmangu.' },
  { id: 'so7', city: 'Solo', name: 'Solo Safari', categories: ['family', 'nature'], rating: 4.4, cost: 85000, duration: 180, openHours: '09:00 - 17:00', description: 'Drive-through safari and zoo for families.' },
  { id: 'so8', city: 'Solo', name: 'Balekambang Park', categories: ['nature', 'family'], rating: 4.3, cost: 5000, duration: 90, openHours: '07:00 - 17:00', description: 'Quiet green park with ponds and old statues.' },
  { id: 'so9', city: 'Solo', name: 'Ngarsopuro Night Market', categories: ['culinary', 'shopping', 'city'], rating: 4.5, cost: 0, duration: 120, openHours: '18:00 - 23:00', description: 'Night market with street food and local crafts.' },
  { id: 'so10', city: 'Solo', name: 'Danar Hadi Batik Museum', categories: ['culture', 'shopping'], rating: 4.6, cost: 35000, duration: 90, openHours: '09:00 - 16:00', description: 'Batik museum with guided tours and a showroom.' },

  // ===== Lombok =====
  { id: 'l1', city: 'Lombok', name: 'Kuta Mandalika Beach', categories: ['beach', 'sunset'], rating: 4.6, cost: 0, duration: 150, openHours: '06:00 - 18:00', description: 'White sand beach with clear water and rolling hills.' },
  { id: 'l2', city: 'Lombok', name: 'Tanjung Aan Beach', categories: ['beach', 'sunset', 'instagrammable'], rating: 4.6, cost: 0, duration: 150, openHours: '06:00 - 18:00', description: 'Two-tone sand beach with calm turquoise water.' },
  { id: 'l3', city: 'Lombok', name: 'Gili Trawangan', categories: ['beach', 'adventure', 'cafe'], rating: 4.6, cost: 30000, duration: 300, openHours: '24 hours', description: 'Car-free island with snorkeling, bars and sunsets.' },
  { id: 'l4', city: 'Lombok', name: 'Senggigi Beach', categories: ['beach', 'sunset', 'culinary'], rating: 4.4, cost: 0, duration: 120, openHours: '06:00 - 20:00', description: 'Relaxed beach strip with sunset restaurants.' },
  { id: 'l5', city: 'Lombok', name: 'Mount Rinjani', categories: ['adventure', 'nature'], rating: 4.8, cost: 150000, duration: 480, openHours: '05:00 - 17:00', description: 'Lombok\'s active volcano with crater lake and hiking tours.' },
  { id: 'l6', city: 'Lombok', name: 'Sendang Gile Waterfall', categories: ['nature', 'family'], rating: 4.5, cost: 10000, duration: 120, openHours: '07:00 - 17:00', description: 'Easy-to-reach waterfall at the foot of Rinjani.' },
  { id: 'l7', city: 'Lombok', name: 'Pink Beach Lombok', categories: ['beach', 'instagrammable', 'nature'], rating: 4.6, cost: 10000, duration: 150, openHours: '07:00 - 17:00', description: 'Rare pink sand beach in the east of Lombok.' },
  { id: 'l8', city: 'Lombok', name: 'Sade Village', categories: ['culture', 'history'], rating: 4.4, cost: 20000, duration: 75, openHours: '08:00 - 17:00', description: 'Traditional Sasak village with woven crafts.' },
  { id: 'l9', city: 'Lombok', name: 'Merese Hill', categories: ['nature', 'sunset', 'instagrammable'], rating: 4.6, cost: 10000, duration: 90, openHours: '06:00 - 18:00', description: 'Grassy hill with a sweeping view of the south coast.' },
  { id: 'l10', city: 'Lombok', name: 'Lingsar Temple', categories: ['culture', 'history'], rating: 4.3, cost: 10000, duration: 60, openHours: '08:00 - 17:00', description: 'Shared temple of Hindus and Muslims in Lombok.' },

  // ===== Labuan Bajo =====
  { id: 'lb1', city: 'Labuan Bajo', name: 'Komodo Island', categories: ['adventure', 'nature'], rating: 4.8, cost: 300000, duration: 240, openHours: '07:00 - 15:00', description: 'Home of the Komodo dragon in Komodo National Park.' },
  { id: 'lb2', city: 'Labuan Bajo', name: 'Padar Island', categories: ['adventure', 'nature', 'sunset', 'instagrammable'], rating: 4.8, cost: 150000, duration: 180, openHours: '06:00 - 17:00', description: 'Famous hilltop view of three colorful bays.' },
  { id: 'lb3', city: 'Labuan Bajo', name: 'Pink Beach', categories: ['beach', 'nature', 'instagrammable'], rating: 4.7, cost: 50000, duration: 120, openHours: '07:00 - 17:00', description: 'Beach with pink sand and good snorkeling.' },
  { id: 'lb4', city: 'Labuan Bajo', name: 'Kanawa Island', categories: ['beach', 'adventure'], rating: 4.6, cost: 50000, duration: 150, openHours: '07:00 - 17:00', description: 'Small island with clear water and coral reef.' },
  { id: 'lb5', city: 'Labuan Bajo', name: 'Manta Point', categories: ['adventure', 'nature'], rating: 4.7, cost: 100000, duration: 120, openHours: '07:00 - 14:00', description: 'Snorkel with manta rays in open water.' },
  { id: 'lb6', city: 'Labuan Bajo', name: 'Batu Cermin Cave', categories: ['nature', 'adventure'], rating: 4.3, cost: 50000, duration: 60, openHours: '07:00 - 16:00', description: 'Cave where sunlight reflects on mirror-like walls.' },
  { id: 'lb7', city: 'Labuan Bajo', name: 'Sylvia Hill', categories: ['nature', 'sunset'], rating: 4.5, cost: 10000, duration: 60, openHours: '05:00 - 18:00', description: 'Easy hill walk with a view over the harbor.' },
  { id: 'lb8', city: 'Labuan Bajo', name: 'Kelor Island', categories: ['nature', 'adventure', 'sunset'], rating: 4.5, cost: 30000, duration: 120, openHours: '06:00 - 18:00', description: 'Small island with a short trek and a sweeping sunset.' },
  { id: 'lb9', city: 'Labuan Bajo', name: 'Waecicu Beach', categories: ['beach', 'sunset', 'cafe'], rating: 4.3, cost: 0, duration: 120, openHours: '07:00 - 19:00', description: 'Beach cafes with a relaxed view of the Flores Sea.' },
  { id: 'lb10', city: 'Labuan Bajo', name: 'Rinca Island', categories: ['adventure', 'nature'], rating: 4.7, cost: 150000, duration: 240, openHours: '07:00 - 15:00', description: 'Komodo dragons and savannah trekking trails.' },

  // ===== Medan =====
  { id: 'md1', city: 'Medan', name: 'Maimun Palace', categories: ['culture', 'history', 'instagrammable'], rating: 4.5, cost: 5000, duration: 60, openHours: '08:00 - 17:30', description: 'Malay sultanate palace with yellow-gold interior.' },
  { id: 'md2', city: 'Medan', name: 'Great Mosque of Medan', categories: ['culture', 'city'], rating: 4.7, cost: 0, duration: 60, openHours: '08:00 - 17:00', description: 'Ornate mosque built in 1906 with Moorish style.' },
  { id: 'md3', city: 'Medan', name: 'Tjong A Fie Mansion', categories: ['history', 'culture'], rating: 4.6, cost: 35000, duration: 75, openHours: '09:00 - 17:00', description: 'Preserved mansion of a Chinese-Malay tycoon.' },
  { id: 'md4', city: 'Medan', name: 'Kesawan Old Town', categories: ['city', 'history', 'culinary', 'cafe'], rating: 4.4, cost: 0, duration: 120, openHours: '09:00 - 23:00', description: 'Colonial old town with heritage cafes and street food.' },
  { id: 'md5', city: 'Medan', name: 'Lake Toba', categories: ['nature', 'family', 'sunset'], rating: 4.8, cost: 10000, duration: 360, openHours: '24 hours', description: 'World\'s largest volcanic lake, with Samosir Island.' },
  { id: 'md6', city: 'Medan', name: 'Gundaling Hill (Berastagi)', categories: ['nature', 'family', 'sunset'], rating: 4.4, cost: 15000, duration: 120, openHours: '08:00 - 18:00', description: 'Cool highland hill with views of Mount Sibayak.' },
  { id: 'md7', city: 'Medan', name: 'Sipiso-Piso Waterfall', categories: ['nature', 'instagrammable'], rating: 4.6, cost: 20000, duration: 90, openHours: '07:00 - 18:00', description: 'Tall waterfall dropping into the northern end of Toba.' },
  { id: 'md8', city: 'Medan', name: 'Bukit Lawang', categories: ['adventure', 'nature', 'family'], rating: 4.7, cost: 100000, duration: 300, openHours: '07:00 - 17:00', description: 'Rainforest trekking and wild orangutan watching.' },
  { id: 'md9', city: 'Medan', name: 'Merdeka Walk', categories: ['culinary', 'entertainment', 'city'], rating: 4.2, cost: 0, duration: 120, openHours: '10:00 - 23:00', description: 'Open-air food court and nightlife in the city center.' },
  { id: 'md10', city: 'Medan', name: 'Sibayak Volcano', categories: ['adventure', 'nature'], rating: 4.5, cost: 15000, duration: 300, openHours: '05:00 - 16:00', description: 'Hike to a steaming crater with hot springs.' },

  // ===== Makassar =====
  { id: 'mk1', city: 'Makassar', name: 'Fort Rotterdam', categories: ['history', 'culture', 'city'], rating: 4.6, cost: 10000, duration: 90, openHours: '08:00 - 17:00', description: 'Dutch fort turned museum, with Bugis maritime exhibits.' },
  { id: 'mk2', city: 'Makassar', name: 'Losari Beach', categories: ['beach', 'sunset', 'culinary'], rating: 4.4, cost: 0, duration: 120, openHours: '00:00 - 23:59', description: 'Popular waterfront promenade famed for its sunsets.' },
  { id: 'mk3', city: 'Makassar', name: 'Trans Studio Makassar', categories: ['entertainment', 'family'], rating: 4.3, cost: 250000, duration: 300, openHours: '10:00 - 18:00', description: 'Indoor theme park in the heart of Makassar.' },
  { id: 'mk4', city: 'Makassar', name: 'Rammang-Rammang', categories: ['nature', 'adventure', 'instagrammable'], rating: 4.7, cost: 30000, duration: 240, openHours: '07:00 - 17:00', description: 'Karst forest with river boat trips and limestone cliffs.' },
  { id: 'mk5', city: 'Makassar', name: 'Bantimurung Waterfall', categories: ['nature', 'family'], rating: 4.4, cost: 25000, duration: 150, openHours: '08:00 - 17:00', description: 'Famous waterfall known as the kingdom of butterflies.' },
  { id: 'mk6', city: 'Makassar', name: 'Samalona Island', categories: ['beach', 'adventure'], rating: 4.5, cost: 20000, duration: 240, openHours: '08:00 - 17:00', description: 'Small island with clear water and coral snorkeling.' },
  { id: 'mk7', city: 'Makassar', name: 'Paotere Harbor', categories: ['culture', 'sunset'], rating: 4.2, cost: 5000, duration: 75, openHours: '06:00 - 18:00', description: 'Traditional port with Phinisi boats.' },
  { id: 'mk8', city: 'Makassar', name: 'Amirul Mukminin Mosque', categories: ['culture', 'city', 'instagrammable'], rating: 4.7, cost: 0, duration: 60, openHours: '05:00 - 21:00', description: 'The 99 Domes Mosque, floating beside Losari Bay.' },
  { id: 'mk9', city: 'Makassar', name: 'Leang-Leang Prehistoric Park', categories: ['history', 'culture', 'nature'], rating: 4.4, cost: 10000, duration: 90, openHours: '08:00 - 17:00', description: 'Limestone caves with prehistoric hand paintings.' },
  { id: 'mk10', city: 'Makassar', name: 'Somba Opu Culinary Street', categories: ['culinary', 'shopping'], rating: 4.4, cost: 0, duration: 120, openHours: '10:00 - 22:00', description: 'Famous for Coto Makassar, Pisang Epe and local souvenirs.' },

  // ===== Manado =====
  { id: 'mn1', city: 'Manado', name: 'Bunaken Marine Park', categories: ['adventure', 'nature', 'beach'], rating: 4.8, cost: 50000, duration: 300, openHours: '07:00 - 17:00', description: 'World-class diving and snorkeling with coral walls.' },
  { id: 'mn2', city: 'Manado', name: 'Lake Linow', categories: ['nature', 'instagrammable'], rating: 4.4, cost: 20000, duration: 90, openHours: '07:00 - 17:00', description: 'Color-changing volcanic lake in Tomohon.' },
  { id: 'mn3', city: 'Manado', name: 'Bukit Kasih', categories: ['culture', 'nature', 'history'], rating: 4.5, cost: 10000, duration: 90, openHours: '07:00 - 18:00', description: 'Hilltop of interfaith worship places with sulfur springs.' },
  { id: 'mn4', city: 'Manado', name: 'Tangkoko Nature Reserve', categories: ['adventure', 'nature'], rating: 4.6, cost: 100000, duration: 240, openHours: '06:00 - 17:00', description: 'Rainforest to spot tarsiers and black macaques.' },
  { id: 'mn5', city: 'Manado', name: 'Manado Boulevard', categories: ['city', 'culinary', 'sunset'], rating: 4.3, cost: 0, duration: 120, openHours: '00:00 - 23:59', description: 'Seaside promenade full of cafes and seafood restaurants.' },
  { id: 'mn6', city: 'Manado', name: 'Mount Lokon', categories: ['adventure', 'nature'], rating: 4.5, cost: 25000, duration: 300, openHours: '05:00 - 15:00', description: 'Active volcano with hiking trail near Tomohon.' },
  { id: 'mn7', city: 'Manado', name: 'Likupang Beach', categories: ['beach', 'instagrammable', 'sunset'], rating: 4.5, cost: 10000, duration: 150, openHours: '07:00 - 18:00', description: 'White sand beach with clear water in North Minahasa.' },
  { id: 'mn8', city: 'Manado', name: 'Waruga Sawangan', categories: ['culture', 'history'], rating: 4.2, cost: 10000, duration: 60, openHours: '08:00 - 17:00', description: 'Ancient stone burial chambers of the Minahasa people.' },
  { id: 'mn9', city: 'Manado', name: 'Siladen Island', categories: ['beach', 'adventure', 'nature'], rating: 4.6, cost: 50000, duration: 240, openHours: '07:00 - 17:00', description: 'Quiet small island next to Bunaken with clear water.' },
  { id: 'mn10', city: 'Manado', name: 'Mahawu Crater', categories: ['nature', 'adventure'], rating: 4.3, cost: 15000, duration: 150, openHours: '06:00 - 16:00', description: 'Easy hike to a crater with panoramic views.' },
];
