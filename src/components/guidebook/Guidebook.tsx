import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Armchair,
  BatteryCharging,
  Bus,
  Camera,
  Check,
  Download,
  BedDouble,
  GlassWater,
  Home,
  Luggage,
  MapPin,
  MessageCircle,
  AtSign,
  Snowflake,
  Toilet,
  Tv,
  Utensils,
  Mountain,
  PartyPopper,
  LoaderCircle,
  Volume2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import logo from "@/assets/saduli-logo.png.asset.json";
import cover from "@/assets/jeep-lava.jpg.asset.json";
import fungames from "@/assets/fungames.jpg.asset.json";
import offroad from "@/assets/jeep-shower.jpg.asset.json";
import hotel from "@/assets/hotel-cottage-danau.jpg.asset.json";
import hotelRoom from "@/assets/hotel-cottage-hutan.jpg.asset.json";
import armadaCabin from "@/assets/armada-cabin.jpg.asset.json";
import armadaExterior from "@/assets/armada-tampak-luar.jpg.asset.json";
import armadaSeatDouble from "@/assets/armada-seat-double.jpg.asset.json";
import lake from "@/assets/lake.jpg.asset.json";
import {
  closingLine,
  dayOne,
  dayTwo,
  facilities,
  fleet,
  pdfCopy,
  trip,
  type FleetIconKey,
  type ScheduleRow,
} from "./content";
import { printGuidebook } from "./print";

const TOTAL = 9;
const pad = (n: number) => String(n).padStart(2, "0");

const FLEET_ICONS: Record<FleetIconKey, typeof Snowflake> = {
  ac: Snowflake,
  seat: Armchair,
  water: GlassWater,
  bagage: Luggage,
  tv: Tv,
  audio: Volume2,
  usb: BatteryCharging,
  toilet: Toilet,
  bed: BedDouble,
};

const FLEET_COLORS = ["gb-c-blue", "gb-c-teal", "gb-c-orange", "gb-c-violet", "gb-c-magenta", "gb-c-blue"];

function LogoChip({ size = 64 }: { size?: number }) {
  return (
    <div
      className="flex w-fit shrink-0 items-center rounded-2xl bg-paper px-4 shadow-lg"
      style={{ height: size }}
    >
      <img src={logo.url} alt="Saduli Ragap" style={{ height: size * 0.78 }} className="w-auto" />
    </div>
  );
}

function Sheet({
  n,
  label,
  paper = false,
  children,
}: {
  n: number;
  label: string;
  paper?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="gb-sheet" aria-label={`Halaman ${n}: ${label}`} id={`hal-${n}`}>
      <div
        className={
          "gb-sheet-inner " +
          (paper ? "bg-paper text-ink" : "bg-background text-foreground")
        }
      >
        {children}
        <footer className="absolute inset-x-0 bottom-0">
          <div className="flex items-center justify-between px-[60px] pb-6">
            <LogoChip size={58} />
            <div className="flex items-center gap-6 text-[17px] font-semibold">
              <span className="flex items-center gap-2">
                <MessageCircle className="size-[18px]" /> {trip.whatsapp}
              </span>
              <span className="flex items-center gap-2">
                <AtSign className="size-[18px]" /> {trip.instagram.replace("@", "")}
              </span>
              <span className="font-display text-[22px] tracking-wide opacity-80">
                {pad(n)} / {pad(TOTAL)}
              </span>
            </div>
          </div>
          <div className="gb-rainbow h-[10px]" />
        </footer>
      </div>
    </section>
  );
}

function TopBar({ section }: { section: string }) {
  return (
    <div className="absolute inset-x-0 top-0 flex items-center justify-between px-[60px] pt-[48px]">
      <span className="gb-kicker">{trip.name}</span>
      <span className="gb-kicker opacity-70">{section}</span>
    </div>
  );
}

function ActivitySheet({
  n,
  kicker,
  title,
  chips,
  body,
  photo,
  alt,
  icon,
  position = "object-top",
}: {
  n: number;
  kicker: string;
  title: string;
  chips: readonly [string, string];
  body: string;
  photo: string;
  alt: string;
  icon: ReactNode;
  position?: string;
}) {
  return (
    <Sheet n={n} label={title}>
      <img src={photo} alt={alt} className={"absolute inset-x-0 top-0 h-[900px] w-full object-cover " + position} />
      <div className="absolute inset-x-0 top-0 h-[902px] bg-linear-to-b from-background/65 via-transparent via-30% to-background" />
      <TopBar section="Aktivitas" />
      <div className="absolute inset-x-[60px] bottom-[130px]">
        <span className="gb-icon3d gb-c-orange">
          {icon}
        </span>
        <p className="gb-kicker mt-6 text-brand-teal">{kicker}</p>
        <h2 className="gb-display mt-3 text-[92px]">{title}</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <span className="gb-chip bg-paper text-ink">{chips[0]}</span>
          <span className="gb-chip gb-rainbow text-ink">{chips[1]}</span>
        </div>
        <p className="mt-6 max-w-[760px] text-[22px] leading-[1.45] font-medium">{body}</p>
        <p className="mt-4 max-w-[760px] text-[18px] leading-[1.5] text-muted-foreground">
          {closingLine}
        </p>
      </div>
    </Sheet>
  );
}

function Schedule({ day, title, rows, tone }: { day: string; title: string; rows: readonly ScheduleRow[]; tone: string }) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className={`gb-chip text-ink ${tone}`}>{day}</span>
        <span className="text-[17px] font-extrabold tracking-[0.05em] uppercase">{title}</span>
      </div>
      <ol className="mt-4 ml-5 border-l-[3px] border-ink/15">
        {rows.map(([time, activity]) => (
          <li key={time + activity} className="relative flex gap-5 py-[4px] pl-7 text-[16.5px] leading-[1.35]">
            <span className={`absolute top-[10px] -left-[8px] size-[13px] rounded-full ${tone}`} />
            <span className="w-[80px] shrink-0 font-bold tabular-nums">{time}</span>
            <span className="font-medium">{activity}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const toc = [
  "Jeep Sunrise Gunung Guntur",
  "Fun Games",
  "Menginap di Hotel",
  "Armada Bus",
  "Itinerary",
  "Fasilitas & Harga",
  "Hubungi Kami",
] as const;

export function Guidebook() {
  const rootRef = useRef<HTMLDivElement>(null);
  const printingRef = useRef(false);
  const [printing, setPrinting] = useState(false);
  const [printError, setPrintError] = useState(false);

  const savePdf = async () => {
    const root = rootRef.current;
    if (!root || printingRef.current) return;
    printingRef.current = true;
    setPrinting(true);
    setPrintError(false);
    try {
      await printGuidebook(root);
    } catch {
      setPrintError(true);
    } finally {
      printingRef.current = false;
      setPrinting(false);
    }
  };

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const fit = () => {
      const s = Math.min(1, (el.clientWidth - 24) / 1000);
      el.style.setProperty("--s", String(s));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="gb-chrome sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-[900px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 py-2.5">
          <div className="flex min-w-0 items-center gap-3">
            <LogoChip size={40} />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">Guidebook {trip.name}</p>
              <p className="truncate text-xs text-muted-foreground">Panduan penawaran · A4</p>
            </div>
          </div>
          <Button size="sm" className="min-w-[130px] shrink-0" disabled={printing} aria-busy={printing} onClick={savePdf}>
            {printing ? <LoaderCircle className="animate-spin motion-reduce:animate-none" /> : <Download />} {printing ? pdfCopy.preparing : pdfCopy.save}
          </Button>
        </div>
        {printError && <p role="alert" className="mx-auto max-w-[900px] px-3 pb-3 text-sm text-primary">{pdfCopy.error}</p>}
      </header>

      <main
        ref={rootRef}
        className="gb-root mx-auto flex w-full max-w-[900px] flex-col gap-4 px-3 py-4 sm:gap-8 sm:py-8"
      >
        {/* 1 — Sampul */}
        <Sheet n={1} label="Sampul">
          <img src={cover.url} alt="Dua peserta berdiri di atap jeep melintasi jalur lava dengan Gunung Guntur di belakang" className="gb-photo" fetchPriority="high" />
          <div className="gb-shade" />
          <div className="absolute inset-x-[60px] top-[52px] flex items-center justify-between">
            <LogoChip size={92} />
            <span className="gb-chip border-2 border-foreground/70">Penawaran Gathering</span>
          </div>
          <div className="absolute inset-x-[60px] bottom-[130px]">
            <p className="gb-chip bg-primary text-[18px] text-primary-foreground shadow-lg">Preference Trip · {trip.brand}</p>
            <h1 className="gb-display mt-4 text-[168px]">
              {trip.title[0]}
              <br />
              <span className="gb-text-warm">{trip.title[1]}</span>
            </h1>
            <p className="mt-5 max-w-[720px] text-[22px] leading-[1.45] font-semibold">{trip.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="gb-chip bg-paper text-ink">Full Trip</span>
              <span className="gb-chip gb-rainbow text-ink">{trip.duration}</span>
            </div>
            <div className="mt-7 grid grid-cols-4 gap-4">
              {(
                [
                  [<Bus key="i" />, "Big Bus Legrest", "Kursi lapang"],
                  [<Home key="i" />, "Hotel", "Menginap"],
                  [<Utensils key="i" />, "Makan", "Pagi, siang, malam"],
                  [<Camera key="i" />, "Dokumentasi", "Foto & drone"],
                ] as const
              ).map(([icon, a, b], i) => (
                <div key={a} className="min-w-0 rounded-2xl border border-foreground/25 bg-background/55 px-4 py-4 backdrop-blur-sm">
                  <span className={"gb-icon3d sm " + ["gb-c-blue","gb-c-teal","gb-c-orange","gb-c-magenta"][i]}>{icon}</span>
                  <p className="mt-4 text-[17px] leading-[1.2] font-extrabold uppercase">{a}</p>
                  <p className="mt-1 text-[15px] leading-[1.35] text-muted-foreground">{b}</p>
                </div>
              ))}
            </div>
            <p className="gb-kicker mt-6 max-w-full text-[14px] leading-[1.6] tracking-[0.16em] opacity-90">Jeep Sunrise Gunung Guntur · Malam Fun Games · Menginap di Hotel</p>
          </div>
        </Sheet>

        {/* 2 — Sekilas & daftar isi */}
        <Sheet n={2} label="Sekilas perjalanan" paper>
          <TopBar section="Sekilas" />
          <div className="absolute inset-x-[60px] top-[118px]">
            <h2 className="gb-display text-[96px]">
              Sekilas
              <br />
              <span className="gb-text-warm">Perjalanan</span>
            </h2>
            <p className="mt-5 max-w-[780px] text-[22px] leading-[1.5] font-medium">
              Saatnya lepaskan penat dari rutinitas dan satukan energi. Dua hari penuh keseruan
              untuk tim Anda: malam fun games yang bikin kompak, jeep sunrise di Gunung Guntur,
              dan istirahat nyaman di hotel.
            </p>
            <div className="mt-9 grid grid-cols-4 gap-4">
              {(
                [
                  [<Bus />, "Bus legrest", "Perjalanan nyaman"],
                  [<Mountain />, "Jeep sunrise", "Gunung Guntur"],
                  [<PartyPopper />, "Fun games", "Bikin tim kompak"],
                  [<BedDouble />, "Hotel", "Tidur nyenyak"],
                ] as const
              ).map(([icon, big, small], i) => (
                <div key={big} className="min-w-0 rounded-2xl bg-ink px-5 py-5 text-paper">
                  <span className={"gb-icon3d sm " + ["gb-c-blue","gb-c-orange","gb-c-magenta","gb-c-teal"][i]}>{icon}</span>
                  <p className="gb-display mt-4 text-[30px] leading-none">{big}</p>
                  <p className="mt-2 text-[15px] leading-[1.3] font-bold tracking-wide uppercase">{small}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-[1fr_300px] gap-10">
              <div>
                <p className="gb-kicker text-brand-blue">Isi Guidebook</p>
                <ul className="mt-4">
                  {toc.map((t) => (
                    <li key={t} className="flex items-center gap-4 border-b border-ink/15 py-[7px] text-[20px] font-bold">
                      <span className="gb-rainbow h-[3px] w-[24px] shrink-0 rounded-full" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-4 pt-[44px]">
                {[offroad.url, fungames.url, hotel.url].map((src) => (
                  <img key={src} src={src} alt="" className="h-[140px] w-full rounded-2xl object-cover" />
                ))}
              </div>
            </div>
          </div>
        </Sheet>

        <ActivitySheet
          n={3}
          kicker="Berburu matahari terbit dengan jeep"
          title="Jeep Sunrise Guntur"
          chips={["Pagi buta", "Gunung Guntur, Garut"]}
          body="Subuh di hari kedua, rombongan naik jeep 4x4 menyusuri jalur lava Gunung Guntur untuk menyambut matahari terbit. Udara sejuk, langit keemasan, pemandangan gunung yang gagah, plus shower bambu di tengah jalur yang bikin rombongan teriak senang."
          photo={offroad.url}
          alt="Dua peserta berdiri di atap jeep tertawa saat melewati shower bambu di jalur offroad Garut"
          icon={<Mountain />}
          position="object-center"
        />

        <ActivitySheet
          n={4}
          kicker="Capacity building"
          title="Fun Games"
          chips={["Penuh tawa", "Bikin kompak"]}
          body="Malam pertama jadi puncak keseruan: lepaskan penat dan satukan energi lewat acara malam dan fun games. Rangkaian games kelompok yang bikin tim makin kompak dan penuh tawa."
          photo={fungames.url}
          alt="Peserta bermain fun games dengan bubuk warna"
          icon={<PartyPopper />}
        />

        {/* 5 — Hotel */}
        <Sheet n={5} label="Menginap di hotel">
          <img src={hotel.url} alt="Deretan cottage kayu di tepi danau dengan perahu dan bunga teratai" className="absolute inset-x-0 top-0 h-[640px] w-full object-cover" />
          <div className="absolute inset-x-0 top-0 h-[640px] bg-linear-to-b from-background/60 via-transparent to-background" />
          <TopBar section="Akomodasi" />
          <img
            src={hotelRoom.url}
            alt="Cottage kayu di tengah rimbun hutan pakis"
            className="absolute top-[470px] right-[60px] h-[330px] w-[440px] rounded-3xl border-[6px] border-paper object-cover shadow-2xl"
          />
          <div className="absolute inset-x-[60px] bottom-[130px]">
            <span className="gb-icon3d gb-c-violet">
              <BedDouble />
            </span>
            <p className="gb-kicker mt-6 text-brand-teal">Istirahat nyaman di</p>
            <h2 className="gb-display mt-3 text-[92px]">Menginap di Hotel</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="gb-chip bg-paper text-ink">{trip.hotel}</span>
              <span className="gb-chip gb-rainbow text-ink">{trip.meals}</span>
            </div>
            <p className="mt-6 max-w-[760px] text-[22px] leading-[1.45] font-medium">
              Rombongan beristirahat satu malam di hotel: ramah tamah, malam fun games, tidur nyenyak,
              lalu jeep sunrise dan sarapan di hotel sebelum check out.
            </p>
            <p className="mt-4 max-w-[760px] text-[18px] leading-[1.5] text-muted-foreground">{closingLine}</p>
          </div>
        </Sheet>

        {/* 6 — Armada */}
        <Sheet n={6} label="Armada bus" paper>
          <TopBar section="Armada" />
          <div className="absolute inset-x-[60px] top-[122px]">
            <p className="gb-kicker text-brand-blue">Perjalanan nyaman dengan</p>
            <h2 className="gb-display mt-3 text-[92px]">
              Big Bus <span className="gb-text-warm">Legrest</span>
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="gb-chip bg-ink text-paper">{fleet.seats}</span>
              <span className="gb-chip gb-rainbow text-ink">{fleet.model}</span>
            </div>
            <div className="mt-6 grid grid-cols-[1fr_330px] gap-4">
              <img src={armadaCabin.url} alt="Kabin bus dengan kursi legrest biru" className="h-[468px] w-full rounded-3xl object-cover object-bottom" />
              <div className="flex flex-col gap-4">
                <img src={armadaExterior.url} alt="Tampak luar bus Jetbus 5 SHD" className="h-[226px] w-full rounded-3xl object-cover object-bottom" />
                <img src={armadaSeatDouble.url} alt="Kursi double legrest" className="h-[226px] w-full rounded-3xl object-cover object-bottom" />
              </div>
            </div>
            <div className="mt-6 rounded-3xl bg-ink px-7 py-6 text-paper">
              <p className="gb-kicker text-[15px] text-brand-yellow">Fasilitas di dalam bus</p>
              <div className="mt-5 grid grid-cols-3 gap-x-6 gap-y-4">
                {fleet.facilities.map(([label, key], i) => {
                  const Icon = FLEET_ICONS[key];
                  return (
                    <div key={label} className="flex min-w-0 items-center gap-3">
                      <span className={"gb-icon3d xs " + FLEET_COLORS[i % FLEET_COLORS.length]}>
                        <Icon />
                      </span>
                      <span className="text-[16px] leading-[1.15] font-bold">{label}</span>
                    </div>
                  );
                })}
              </div>
              <dl className="mt-5 border-t border-paper/15 pt-4">
                {fleet.specs.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[110px_minmax(0,1fr)] gap-3 py-[6px] text-[16px] leading-[1.35]">
                    <dt className="font-extrabold tracking-wide text-brand-yellow uppercase">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-[13px] text-paper/60">{fleet.facilitiesNote}</p>
            </div>
          </div>
        </Sheet>

        {/* 7 — Itinerary */}
        <Sheet n={7} label="Itinerary" paper>
          <TopBar section="Jadwal" />
          <div className="absolute inset-x-[60px] top-[108px]">
            <div className="flex items-end justify-between">
              <h2 className="gb-display text-[72px]">Itinerary</h2>
              <p className="mb-2 flex max-w-[520px] items-center justify-end gap-2 text-right text-[16px] leading-[1.35] font-bold">
                <MapPin className="size-6 text-brand-magenta" /> Meeting point: lokasi yang sudah ditentukan
              </p>
            </div>
            <div className="mt-5 flex flex-col gap-5">
              <Schedule day="Hari 1" title="Keberangkatan, oleh-oleh, malam fun games" rows={dayOne} tone="bg-brand-teal" />
              <Schedule day="Hari 2" title="Jeep sunrise, fun games, wisata belanja" rows={dayTwo} tone="bg-brand-orange" />
            </div>
            <p className="mt-4 rounded-2xl bg-ink/7 px-6 py-3 text-[16px] leading-[1.45] font-medium">
              Jadwal dapat berubah sewaktu-waktu, baik waktu maupun tempat, menyesuaikan kondisi di
              lapangan. Jadwal belum termasuk waktu istirahat lain yang bersifat situasional.
            </p>
          </div>
        </Sheet>

        {/* 8 — Fasilitas & harga */}
        <Sheet n={8} label="Fasilitas dan harga">
          <img src={lake.url} alt="Danau dataran tinggi saat matahari terbit" className="absolute inset-x-0 top-0 h-[560px] w-full object-cover" />
          <div className="absolute inset-x-0 top-0 h-[560px] bg-linear-to-b from-background/70 via-background/20 to-background" />
          <TopBar section="Harga" />
          <div className="absolute inset-x-[60px] top-[150px]">
            <h2 className="gb-display text-[84px]">Trip {trip.name}</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <span className="gb-chip bg-paper text-ink">Full Trip</span>
              <span className="gb-chip gb-rainbow text-ink">{trip.duration}</span>
            </div>
            <div className="mt-9 rounded-3xl bg-paper px-10 py-8 text-ink shadow-2xl">
              <p className="gb-kicker text-brand-blue">All include start from</p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="gb-display text-[106px]">{trip.price}</span>
                <span className="text-[28px] font-extrabold">{trip.priceUnit}</span>
              </p>
              <p className="mt-3 text-[22px] font-bold">{trip.participants}</p>
            </div>
            <h3 className="gb-display mt-9 text-[38px] leading-[1.05]">
              Fasilitas yang <span className="gb-text-warm">pasti kamu dapat</span>
            </h3>
            <div className="mt-6 grid grid-cols-2 gap-x-10 gap-y-7">
              {facilities.map((g) => (
                <div key={g.heading}>
                  <p className="text-[16px] font-extrabold tracking-[0.1em] text-brand-teal uppercase">{g.heading}</p>
                  <ul className="mt-3 flex flex-col gap-[9px]">
                    {g.items.map((it) => (
                      <li key={it} className="flex items-start gap-3 text-[18.5px] leading-[1.35] font-semibold">
                        <Check className="mt-[3px] size-5 shrink-0 text-brand-yellow" strokeWidth={3} />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Sheet>

        {/* 9 — Penutup */}
        <Sheet n={9} label="Hubungi kami">
          <img src={cover.url} alt="" className="gb-photo" />
          <div className="absolute inset-0 bg-background/80" />
          <TopBar section="Kontak" />
          <div className="absolute inset-x-[60px] top-[190px]">
            <LogoChip size={150} />
            <p className="gb-kicker mt-10 text-brand-teal">Kalau jadi ikut</p>
            <h2 className="gb-display mt-3 text-[120px]">
              Sampai jumpa
              <br />
              di <span className="gb-text-warm">Garut</span>
            </h2>
            <p className="mt-6 text-[22px] leading-[1.45] font-semibold">
              Kalau nggak jadi ikut, sampai jumpa di status WhatsApp.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-5">
              <a href={trip.whatsappLink} className="min-w-0 rounded-3xl bg-paper px-7 py-6 text-ink">
                <span className="gb-icon3d sm gb-c-teal"><MessageCircle /></span>
                <p className="gb-kicker mt-4 text-[15px] opacity-70">WhatsApp Admin</p>
                <p className="gb-display mt-2 text-[44px] break-all">{trip.whatsapp}</p>
              </a>
              <a href={trip.instagramLink} className="min-w-0 rounded-3xl bg-paper px-7 py-6 text-ink">
                <span className="gb-icon3d sm gb-c-magenta"><AtSign /></span>
                <p className="gb-kicker mt-4 text-[15px] opacity-70">Instagram</p>
                <p className="gb-display mt-2 text-[44px] normal-case break-all">{trip.instagram}</p>
              </a>
            </div>
            <p className="mt-9 max-w-[800px] text-[19px] leading-[1.5] text-muted-foreground">{closingLine}</p>
          </div>
        </Sheet>
      </main>
    </div>
  );
}
