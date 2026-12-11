// Guidebook copy lives here so wording, price and contacts change in one place.
export const trip = {
  brand: "Saduli Ragap",
  title: ["City Tour", "Garut"] as const,
  name: "City Tour Garut",
  duration: "2 Hari 1 Malam",
  tagline: "Menyatu dengan keindahan alam Garut: sejuknya pegunungan, jernihnya sungai, dan hijaunya hamparan kebun teh",
  price: "Rp 1.100.000",
  whatsapp: "0897-7724-463",
  whatsappLink: "https://wa.me/628977724463",
  instagram: "@saduli.tourism",
  instagramLink: "https://instagram.com/saduli.tourism",
};

export const closingLine =
  "Karena kebersamaan adalah hadiah terbaik. Mari buat momen tak terlupakan penuh tawa, canda, dan keseruan tanpa batas.";

export type ScheduleRow = readonly [time: string, activity: string];

export const dayOne: readonly ScheduleRow[] = [
  ["05.00 – 06.00", "Peserta berkumpul / stand by di lokasi yang sudah ditentukan"],
  ["06.00 – 09.00", "Berangkat menuju Bandung"],
  ["09.00 – 10.00", "Tiba dan makan siang di resto lokal"],
  ["10.00 – 11.00", "Melanjutkan perjalanan menuju basecamp rafting Pangalengan"],
  ["11.00 – 12.00", "Tiba dan persiapan rafting"],
  ["12.00 – 14.00", "Wisata rafting Sungai Palayangan"],
  ["14.00 – 15.00", "Selesai rafting dan persiapan check in cottage"],
  ["15.00", "Check in cottage"],
  ["15.00 – 18.30", "Acara bebas"],
  ["18.30 – 19.30", "Persiapan makan malam dan barbeque"],
  ["19.30 – 21.00", "Makan malam dan barbeque"],
  ["21.00 – 22.00", "Api unggun"],
  ["22.00 – 06.00", "Acara bebas / istirahat"],
];

export const dayTwo: readonly ScheduleRow[] = [
  ["06.00 – 07.00", "Sarapan (breakfast)"],
  ["07.00 – 09.00", "Fun games"],
  ["09.00 – 10.00", "Persiapan explore Riung Gunung menggunakan jeep"],
  ["10.00 – 12.00", "Wisata fun off road Riung Gunung"],
  ["12.00 – 13.00", "Selesai off road dan persiapan check out cottage"],
  ["13.00", "Check out cottage"],
  ["13.00 – 13.30", "Perjalanan menuju sentra oleh-oleh"],
  ["13.30 – 14.30", "Wisata belanja di sentra oleh-oleh"],
  ["14.30 – 15.30", "Perjalanan menuju Resto Pawon Bu Sri"],
  ["15.30 – 16.30", "Makan siang menjelang sore di Pawon Bu Sri"],
  ["16.30 – 19.00", "Perjalanan pulang menuju Garut"],
  ["19.00", "Tiba di Garut dengan lancar, aman, dan selamat"],
];

export const facilities = [
  {
    heading: "Transportasi & Konsumsi",
    items: ["Big bus 20 seat double legrest", "Driver & co-driver", "BBM, parkir & tol", "Makan 4x", "Coffee break"],
  },
  {
    heading: "Aktivitas & Akomodasi",
    items: ["Rafting Palayangan River", "Off road Land Rover", "Fun games", "Cottage, 1 unit share 10 orang", "Barbeque & api unggun"],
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
  seats: "20 Seat Double Legrest",
  model: "Jetbus 5 SHD",
  specs: [
    ["Armada", "Big Bus 20 Double Legrest Seat — Bagong Pariwisata"],
    ["Type", "Jetbus 5 SHD, Mercedes-Benz OH 1626"],
    ["Fasilitas", "AC, reclining seat, dispenser air, bagasi luas, LED TV entertainment, full audio entertainment, USB charging port, bantal & selimut (S&K)"],
    ["Keamanan", "Berdokumen lengkap dan berstandar Sistem Manajemen Keselamatan (SMK) Kementerian Perhubungan"],
  ],
} as const;
