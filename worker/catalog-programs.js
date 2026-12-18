// Guide services and education trips added to the catalog, plus price details for the
// earlier sample tours. Prices and programs are samples until the admin edits them.

const s = (status, note = '') => ({ status, note });

export const programTours = [
  {
    id: 'gid-termiz-shahar', category: 'guide', title: 'Termiz bo‘ylab shahar sayri', location: 'Termiz',
    days: 1, price: 420000, price_mode: 'group', audience: '1–6 kishilik guruh',
    summary: 'Termiz arxeologiya muzeyi yoki shahar markazi bo‘ylab 3 soatgacha ekskursiya.',
    itinerary: '3 soatgacha · Termiz arxeologiya muzeyi yoki shahar markazi bo‘ylab gid hamrohligida sayr.',
    included: '',
    services: { guide: s('included', 'Mahalliy gid, 3 soatgacha'), transport: s('extra', 'Kerak bo‘lsa alohida buyurtma qilinadi'), tickets: s('extra', 'Muzey chiptasi'), meals: s('none'), hotel: s('none') },
    translations: {
      en: { title: 'Termez City Walk', location: 'Termez', summary: 'A guided tour of up to 3 hours through the Termez Archaeological Museum or the city center.', itinerary: 'Up to 3 hours · Guided walk through the Termez Archaeological Museum or the city center.', included: '' },
      de: { title: 'Stadtrundgang durch Termiz', location: 'Termiz', summary: 'Eine bis zu dreistündige Führung durch das Archäologische Museum oder das Stadtzentrum von Termiz.', itinerary: 'Bis zu 3 Stunden · Führung durch das Archäologische Museum oder das Stadtzentrum.', included: '' },
    },
  },
  {
    id: 'gid-tarixiy-obidalar', category: 'guide', title: 'Tarixiy obidalar bo‘ylab gid', location: 'Termiz',
    days: 1, price: 650000, price_mode: 'group', audience: '1–6 kishilik guruh',
    summary: 'Fayoztepa, Sulton Saodat yoki Qirqqizdan tanlangan yo‘nalish bo‘yicha 6 soatgacha gid xizmati.',
    itinerary: '6 soatgacha · Fayoztepa, Sulton Saodat yoki Qirqqizdan tanlangan obidalar bo‘ylab gid hamrohligi.',
    included: '',
    services: { guide: s('included', 'Mahalliy gid, 6 soatgacha'), transport: s('extra', 'Kerak bo‘lsa alohida buyurtma qilinadi'), tickets: s('extra', 'Yodgorlik chiptalari'), meals: s('none'), hotel: s('none') },
    translations: {
      en: { title: 'Guide to the Historic Sites', location: 'Termez', summary: 'Up to 6 hours with a guide on a route of your choice: Fayaz Tepe, Sultan Saodat or Kyrk Kyz.', itinerary: 'Up to 6 hours · A guide accompanies you to the sites you choose: Fayaz Tepe, Sultan Saodat or Kyrk Kyz.', included: '' },
      de: { title: 'Führung zu den historischen Stätten', location: 'Termiz', summary: 'Bis zu 6 Stunden mit Reiseleitung auf einer Route Ihrer Wahl: Fayaz Tepe, Sultan Saodat oder Kyrk Kyz.', itinerary: 'Bis zu 6 Stunden · Reiseleitung zu den Stätten Ihrer Wahl: Fayaz Tepe, Sultan Saodat oder Kyrk Kyz.', included: '' },
    },
  },
  {
    id: 'gid-tog-tabiat', category: 'guide', title: 'Tog‘ va tabiat yo‘nalishlari', location: 'Boysun · Sariosiyo',
    days: 1, price: 780000, price_mode: 'group', audience: '1–6 kishilik guruh',
    summary: 'Boysun, Darband yoki Sangardakda 8 soatgacha mahalliy gid hamrohligi.',
    itinerary: '8 soatgacha · Boysun, Darband yoki Sangardakdagi piyoda yo‘laklar va manzarali joylar.',
    included: '',
    services: { guide: s('included', 'Mahalliy gid, 8 soatgacha'), transport: s('extra', 'Termizdan transport alohida kelishiladi'), meals: s('extra', 'Tushlik'), tickets: s('none'), hotel: s('none') },
    translations: {
      en: { title: 'Mountain and Nature Routes', location: 'Boysun · Sariosiyo', summary: 'Up to 8 hours with a local guide in Boysun, Darband or Sangardak.', itinerary: 'Up to 8 hours · Walking trails and viewpoints in Boysun, Darband or Sangardak.', included: '' },
      de: { title: 'Berg- und Naturrouten', location: 'Boysun · Sariosiyo', summary: 'Bis zu 8 Stunden mit ortskundiger Reiseleitung in Boysun, Darband oder Sangardak.', itinerary: 'Bis zu 8 Stunden · Wanderwege und Aussichtspunkte in Boysun, Darband oder Sangardak.', included: '' },
    },
  },
  {
    id: 'talim-universitetlar', category: 'education', title: 'Universitetlarga tanishuv tashrifi', location: 'Toshkent',
    days: 3, price: 0, price_mode: 'request', audience: 'Talabalar va o‘qituvchilar guruhlari',
    summary: 'Yetakchi universitetlar, laboratoriyalar va kutubxonalar bilan tanishuv, talabalar bilan uchrashuv.',
    itinerary: '1-kun · Toshkentga yetib kelish va joylashish.\n2-kun · Universitet kampuslari, laboratoriyalar va kutubxonalarga tashrif.\n3-kun · Talabalar va professor-o‘qituvchilar bilan uchrashuv, qaytish.',
    included: 'Tashriflarni universitetlar bilan oldindan kelishish',
    services: { transport: s('included', 'Dastur bo‘yicha transport'), guide: s('included', 'Guruh bilan kuzatuvchi'), hotel: s('included', 'Hamyonbop mehmonxona yoki yotoqxona'), meals: s('extra', 'Kunlik ovqatlanish'), tickets: s('extra', 'Muzey va ko‘rgazma chiptalari') },
    translations: {
      en: { title: 'University Study Visit', location: 'Tashkent', summary: 'Visit leading universities, laboratories and libraries and meet local students.', itinerary: 'Day 1 · Arrive in Tashkent and check in.\nDay 2 · Tour university campuses, laboratories and libraries.\nDay 3 · Meet students and faculty, then travel home.', included: 'Visits arranged with the universities in advance' },
      de: { title: 'Studienbesuch an Universitäten', location: 'Taschkent', summary: 'Besuche führender Universitäten, Labore und Bibliotheken sowie Treffen mit Studierenden.', itinerary: 'Tag 1 · Anreise nach Taschkent und Unterkunft.\nTag 2 · Besuch von Campus, Laboren und Bibliotheken.\nTag 3 · Treffen mit Studierenden und Lehrenden, Rückreise.', included: 'Besuche werden vorab mit den Universitäten abgestimmt' },
    },
  },
  {
    id: 'talim-seminar-konferensiya', category: 'education', title: 'Seminar va konferensiya safari', location: 'Toshkent · Samarqand',
    days: 2, price: 0, price_mode: 'request', audience: 'O‘qituvchilar, ilmiy xodimlar va magistrantlar',
    summary: 'Ilmiy seminar yoki konferensiyada qatnashish uchun yo‘l, joylashuv va dastur tashkil etiladi.',
    itinerary: '1-kun · Yo‘lga chiqish, ro‘yxatdan o‘tish va konferensiya dasturi.\n2-kun · Seksiya yig‘ilishlari, tajriba almashish va qaytish.',
    included: 'Ro‘yxatdan o‘tishda yordam',
    services: { transport: s('included', 'Borib-kelish yo‘li'), hotel: s('included', 'Konferensiya yaqinidagi mehmonxona'), guide: s('none'), meals: s('extra', 'Dasturda ko‘rsatilmagan ovqatlar'), tickets: s('extra', 'Konferensiya badali') },
    translations: {
      en: { title: 'Seminar and Conference Trip', location: 'Tashkent · Samarkand', summary: 'We arrange travel, accommodation and logistics for an academic seminar or conference.', itinerary: 'Day 1 · Travel, registration and conference program.\nDay 2 · Sessions, networking and return.', included: 'Help with registration' },
      de: { title: 'Seminar- und Konferenzreise', location: 'Taschkent · Samarkand', summary: 'Wir organisieren Anreise, Unterkunft und Ablauf für ein Fachseminar oder eine Konferenz.', itinerary: 'Tag 1 · Anreise, Anmeldung und Konferenzprogramm.\nTag 2 · Sitzungen, Austausch und Rückreise.', included: 'Hilfe bei der Anmeldung' },
    },
  },
  {
    id: 'talim-kasbiy-ekskursiya', category: 'education', title: 'Kasbiy ekskursiya', location: 'Surxondaryo',
    days: 1, price: 0, price_mode: 'request', audience: 'Kollej va oliy ta’lim talabalari',
    summary: 'Mutaxassislik bo‘yicha ishlab chiqarish va xizmat ko‘rsatish joylarida bir kunlik amaliy ekskursiya.',
    itinerary: 'Ertalab · Tanlangan korxona yoki tashkilotga yo‘l.\nKunduzi · Ish jarayoni bilan tanishuv va mutaxassislar bilan suhbat.\nKechqurun · Qaytish.',
    included: 'Korxona bilan tashrifni kelishish',
    services: { transport: s('included', 'Borib-kelish transporti'), guide: s('included', 'Guruh bilan kuzatuvchi'), meals: s('extra', 'Tushlik'), tickets: s('none'), hotel: s('none') },
    translations: {
      en: { title: 'Professional Field Trip', location: 'Surkhandarya', summary: 'A one-day practical visit to production and service sites related to your field of study.', itinerary: 'Morning · Travel to the selected company or organization.\nAfternoon · Learn about the work process and talk with specialists.\nEvening · Return.', included: 'Visit arranged with the company' },
      de: { title: 'Fachexkursion', location: 'Surxondaryo', summary: 'Ein praxisnaher Tagesbesuch in Betrieben und Einrichtungen Ihres Fachgebiets.', itinerary: 'Vormittags · Fahrt zum ausgewählten Betrieb.\nNachmittags · Einblick in die Arbeitsabläufe und Gespräche mit Fachleuten.\nAbends · Rückfahrt.', included: 'Besuch wird mit dem Betrieb abgestimmt' },
    },
  },
  {
    id: 'talim-korxonalar', category: 'education', title: 'Korxonalarga tanishuv tashrifi', location: 'Toshkent · Navoiy',
    days: 2, price: 0, price_mode: 'request', audience: 'Talabalar, o‘qituvchilar va yosh tadbirkorlar',
    summary: 'Yirik korxonalar, texnoparklar va biznes markazlarida tanishuv tashriflari va uchrashuvlar.',
    itinerary: '1-kun · Yo‘lga chiqish va birinchi korxonaga tashrif.\n2-kun · Texnopark yoki biznes markaz bilan tanishuv, qaytish.',
    included: 'Korxonalar bilan tashriflarni kelishish',
    services: { transport: s('included', 'Dastur bo‘yicha transport'), hotel: s('included', '1 kecha mehmonxonada'), guide: s('included', 'Guruh bilan kuzatuvchi'), meals: s('extra', 'Kunlik ovqatlanish'), tickets: s('none') },
    translations: {
      en: { title: 'Company Visit Program', location: 'Tashkent · Navoi', summary: 'Visits and meetings at major companies, technology parks and business centers.', itinerary: 'Day 1 · Travel and first company visit.\nDay 2 · Technology park or business center visit, then return.', included: 'Visits arranged with the companies' },
      de: { title: 'Unternehmensbesuche', location: 'Taschkent · Navoiy', summary: 'Besuche und Gespräche in großen Unternehmen, Technologieparks und Geschäftszentren.', itinerary: 'Tag 1 · Anreise und erster Unternehmensbesuch.\nTag 2 · Besuch eines Technologieparks oder Geschäftszentrums, Rückreise.', included: 'Besuche werden mit den Unternehmen abgestimmt' },
    },
  },
];

// Price details for the earlier sample tours. They are applied only while the row still has
// no service details, so the admin's edits are kept.
export const sampleTourDetails = {
  boysun: { services: { transport: s('included', 'Marshrut bo‘yicha transport'), guide: s('included', 'Mahalliy gid'), hotel: s('included', 'Mehmon uyida 1 kecha'), meals: s('extra', 'Tushlik va kechki ovqat'), tickets: s('none') } },
  termiz: { services: { transport: s('included', 'Marshrut bo‘yicha transport'), guide: s('included', 'Mahalliy gid'), tickets: s('extra', 'Muzey va yodgorlik chiptalari'), meals: s('extra', 'Tushlik'), hotel: s('none') } },
  sangardak: { services: { transport: s('included', 'Marshrut bo‘yicha transport'), guide: s('included', 'Mahalliy gid'), meals: s('extra', 'Tushlik'), tickets: s('none'), hotel: s('none') } },
  istanbul: { services: { hotel: s('included', 'Mehmonxonada 3 kecha'), guide: s('included', 'Shahar bo‘ylab ekskursiya'), transport: s('included', 'Aeroport transferi'), meals: s('extra', 'Kunlik ovqatlanish'), tickets: s('extra', 'Muzey va kirish chiptalari') }, excluded: 'Aviachiptalar' },
  tbilisi: { services: { hotel: s('included', 'Mehmonxonada 3 kecha'), guide: s('included', 'Ekskursiya va gid'), transport: s('included', 'Aeroport transferi'), meals: s('extra', 'Kunlik ovqatlanish'), tickets: s('extra', 'Kirish chiptalari') }, excluded: 'Aviachiptalar' },
  'termiz-6-yonalish': { services: { transport: s('included', 'Mehmonxonadan olib ketish va qaytarish'), guide: s('included', 'Mahalliy gid'), meals: s('extra', 'Tushlik'), tickets: s('extra', 'Yodgorlik chiptalari'), hotel: s('none') } },
  'termiz-buddaviy-meros': { services: { transport: s('included', 'Termizdan borib-kelish'), guide: s('included', 'Mahalliy gid'), tickets: s('extra', 'Muzey va yodgorlik chiptalari'), meals: s('extra', 'Tushlik'), hotel: s('none') } },
  'termiz-ziyorat': { services: { transport: s('included', 'Termizdan borib-kelish'), guide: s('included', 'Mahalliy gid'), meals: s('extra', 'Tushlik'), tickets: s('none'), hotel: s('none') } },
  'kampirtepa-qirq-qiz': { services: { transport: s('included', 'Termizdan borib-kelish'), guide: s('included', 'Mahalliy gid'), tickets: s('extra', 'Yodgorlik chiptalari'), meals: s('extra', 'Tushlik'), hotel: s('none') } },
  'denov-dalvarzintepa': { services: { transport: s('included', 'Termizdan borib-kelish'), guide: s('included', 'Mahalliy gid'), meals: s('extra', 'Tushlik'), tickets: s('extra', 'Muzey chiptasi'), hotel: s('none') } },
  'darband-omonxona': { services: { transport: s('included', 'Termizdan borib-kelish'), guide: s('included', 'Mahalliy gid'), meals: s('extra', 'Tushlik'), tickets: s('none'), hotel: s('none') } },
  'topalang-sariosiyo': { services: { transport: s('included', 'Termizdan borib-kelish'), guide: s('included', 'Mahalliy gid'), meals: s('extra', 'Tushlik'), tickets: s('none'), hotel: s('none') } },
};
