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
  ["08.00", "Bus standby, persiapan peserta gathering"],
  ["09.30", "Berangkat menuju Garut"],
  ["10.00", "Tiba di SBR pusat oleh-oleh, botram bersama"],
  ["12.00", "Istirahat, sholat, makan (ISOMA)"],
  ["14.00", "Menuju kabin/hotel"],
  ["14.30", "Ramah tamah dan acara bebas"],
  ["19.00", "Persiapan acara dan fun games"],
  ["19.30", "Acara malam dan fun games"],
  ["22.00", "Istirahat"],
];

export const dayTwo: readonly ScheduleRow[] = [
  ["04.30", "Ngejeep sunrise di Gunung Guntur"],
  ["07.00", "Sarapan di hotel"],
  ["08.00", "Acara bebas di hotel"],
  ["10.00", "Check out hotel"],
  ["11.00", "Menuju sentra oleh-oleh khas Garut"],
  ["12.00", "Makan siang di resto"],
  ["13.30", "Sentra pengrajin kulit Sukaregang"],
  ["16.00", "Perjalanan pulang, tiba di Bandung dengan aman dan selamat"],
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
