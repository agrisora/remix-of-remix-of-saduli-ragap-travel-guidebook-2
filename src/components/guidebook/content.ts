// Guidebook copy lives here so wording, price and contacts change in one place.
export const trip = {
  brand: "Saduli Ragap",
  title: ["City Tour", "Garut"] as const,
  name: "City Tour Garut",
  duration: "2 Hari 1 Malam",
  tagline: "Menyatu dengan keindahan alam Garut: sejuknya pegunungan, jernihnya sungai, dan hijaunya hamparan kebun teh",
  price: "Rp 1.100.000",
  hotel: "Hotel",
  meals: "Makan 3x",
  whatsapp: "0897-7724-463",
  whatsappLink: "https://wa.me/628977724463",
  instagram: "@saduli.tourism",
  instagramLink: "https://instagram.com/saduli.tourism",
};

export const closingLine =
  "Karena kebersamaan adalah hadiah terbaik. Mari buat momen tak terlupakan penuh tawa, canda, dan keseruan tanpa batas.";

export type ScheduleRow = readonly [time: string, activity: string];

export const dayOne: readonly ScheduleRow[] = [
  ["05.00", "Peserta berkumpul di lokasi yang sudah ditentukan"],
  ["06.00", "Perjalanan menuju Garut"],
  ["11.00", "Tiba di Garut, makan siang di resto lokal"],
  ["13.00", "Fun Offroad Lava Gunung Guntur"],
  ["17.00", "Check in hotel, acara bebas"],
  ["19.00", "Makan malam bersama, lalu istirahat"],
];

export const dayTwo: readonly ScheduleRow[] = [
  ["06.30", "Sarapan di hotel"],
  ["08.00", "Fun games"],
  ["10.30", "Bersih-bersih dan check out hotel"],
  ["12.00", "Wisata belanja oleh-oleh khas Garut"],
  ["13.30", "Perjalanan pulang, tiba kembali dengan selamat"],
];

export const facilities = [
  {
    heading: "Transportasi & Konsumsi",
    items: ["Big bus 20 seat double legrest", "Driver & co-driver", "BBM, parkir & tol", "Makan 3x", "Coffee break"],
  },
  {
    heading: "Aktivitas & Akomodasi",
    items: ["Fun Offroad Lava Gunung Guntur", "Fun games", "Hotel 1 malam"],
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
  specs: [
    ["Armada", "Big Bus 20 Double Legrest Seat — Bagong Pariwisata"],
    ["Type", "Jetbus 5 SHD, Mercedes-Benz OH 1626"],
    ["Fasilitas", "AC, reclining seat, dispenser air, bagasi luas, LED TV entertainment, full audio entertainment, USB charging port, bantal & selimut (S&K)"],
    ["Keamanan", "Berdokumen lengkap dan berstandar Sistem Manajemen Keselamatan (SMK) Kementerian Perhubungan"],
  ],
} as const;
