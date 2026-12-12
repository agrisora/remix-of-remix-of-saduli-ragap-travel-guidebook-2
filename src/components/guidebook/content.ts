// Guidebook copy lives here so wording, price and contacts change in one place.
export const trip = {
  brand: "Saduli Ragap",
  title: ["City Tour", "Garut"] as const,
  name: "City Tour Garut",
  duration: "2 Hari 1 Malam",
  tagline: "Menyatu dengan keindahan alam Garut: sejuknya pegunungan, jernihnya sungai, dan hijaunya hamparan kebun teh",
  price: "Rp 50.000.000",
  priceUnit: "/ paket",
  participants: "45 pax",
  hotel: "Hotel",
  meals: "Makan 3x",
  whatsapp: "0897-7724-463",
  whatsappLink: "https://wa.me/628977724463",
  instagram: "@saduli.tourism",
  instagramLink: "https://instagram.com/saduli.tourism",
};

export const closingLine =
  "Karena kebersamaan adalah hadiah terbaik. Mari buat momen tak terlupakan penuh tawa, canda, dan keseruan tanpa batas.";

export const pdfCopy = {
  save: "Simpan PDF",
  preparing: "Menyiapkan…",
  error: "Foto atau font belum siap. Periksa koneksi, lalu coba simpan PDF lagi.",
};

export type ScheduleRow = readonly [time: string, activity: string];

export const dayOne: readonly ScheduleRow[] = [
  ["08.00", "Kesiapan armada dan registrasi peserta"],
  ["09.30", "Keberangkatan menuju Garut"],
  ["10.00", "Kunjungan ke SBR Pusat Oleh-Oleh dan santap botram"],
  ["12.00", "Istirahat, sholat, dan makan siang"],
  ["14.00", "Perjalanan menuju hotel"],
  ["14.30", "Check in, ramah tamah, dan waktu bebas"],
  ["19.00", "Persiapan acara malam"],
  ["19.30", "Acara malam dan fun games"],
  ["22.00", "Istirahat malam"],
];

export const dayTwo: readonly ScheduleRow[] = [
  ["04.30", "Jeep sunrise di Gunung Guntur"],
  ["07.00", "Sarapan di hotel"],
  ["08.00", "Fun games dan team building di area hotel"],
  ["10.00", "Check out hotel"],
  ["11.00", "Kunjungan ke sentra oleh-oleh khas Garut"],
  ["12.00", "Makan siang di restoran"],
  ["13.30", "Kunjungan ke sentra kerajinan kulit Sukaregang"],
  ["16.00", "Perjalanan kembali ke Bandung"],
];

export const facilities = [
  {
    heading: "Transportasi & Konsumsi",
    items: ["Big bus 20 seat double legrest", "Driver & co-driver", "BBM, parkir & tol", "Makan 3x", "Coffee break"],
  },
  {
    heading: "Aktivitas & Akomodasi",
    items: ["Jeep sunrise Gunung Guntur", "Fun games", "Hotel 1 malam"],
  },
  {
    heading: "Layanan & Kenang-kenangan",
    items: ["Tour leader profesional", "Documentation service", "Drone service", "Figura 50x70", "Banner"],
  },
  {
    heading: "Keamanan & Lainnya",
    items: ["Asuransi personal accident", "P3K standar", "Tip crew", "Fasilitas lainnya"],
  },
] as const;

export const fleet = {
  seats: "Kursi Double Legrest",
  model: "Jetbus 5 SHD",
  // [label, icon key] — the icon itself is mapped in Guidebook.tsx
  facilities: [
    ["AC", "ac"],
    ["Reclining seat", "seat"],
    ["Dispenser air", "water"],
    ["Bagasi luas", "bagage"],
    ["LED TV", "tv"],
    ["Full audio", "audio"],
    ["USB charging", "usb"],
    ["Toilet", "toilet"],
    ["Bantal & selimut", "bed"],
  ] as const,
  facilitiesNote: "Bantal & selimut sesuai ketersediaan (S&K)",
  specs: [
    ["Armada", "Big Bus 20 Double Legrest Seat — Bagong Pariwisata"],
    ["Type", "Jetbus 5 SHD, Mercedes-Benz OH 1626"],
    ["Keamanan", "Berdokumen lengkap dan berstandar Sistem Manajemen Keselamatan (SMK) Kementerian Perhubungan"],
  ],
} as const;

export type FleetIconKey = (typeof fleet.facilities)[number][1];
