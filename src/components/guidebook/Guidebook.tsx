import { useEffect, useRef, type ReactNode } from "react";
import {
  Bus,
  Camera,
  Check,
  Download,
  Flame,
  Home,
  MapPin,
  MessageCircle,
  AtSign,
  Utensils,
  Waves,
  Mountain,
  PartyPopper,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import logo from "@/assets/saduli-logo.png.asset.json";
import rafting from "@/assets/rafting.jpg.asset.json";
import rafting2 from "@/assets/rafting2.jpg.asset.json";
import fungames from "@/assets/fungames.jpg.asset.json";
import offroad from "@/assets/offroad.jpg.asset.json";
import cottage from "@/assets/cottage.jpg.asset.json";
import bbq from "@/assets/bbq.jpg.asset.json";
import armadaCabin from "@/assets/armada-cabin.jpg.asset.json";
import armadaExterior from "@/assets/armada-tampak-luar.jpg.asset.json";
import armadaSeatDouble from "@/assets/armada-seat-double.jpg.asset.json";
import armadaSeatSingle from "@/assets/armada-seat-single.jpg.asset.json";
import armadaTv from "@/assets/armada-tv.jpg.asset.json";
import armadaDispenser from "@/assets/armada-dispenser.jpg.asset.json";
import armadaToilet from "@/assets/armada-toilet.jpg.asset.json";
import lake from "@/assets/lake.jpg.asset.json";
import { closingLine, dayOne, dayTwo, facilities, fleet, trip, type ScheduleRow } from "./content";

const TOTAL = 10;
const pad = (n: number) => String(n).padStart(2, "0");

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
            <div className="flex items-center gap-7 text-[19px] font-semibold">
              <span className="flex items-center gap-2">
                <MessageCircle className="size-5" /> {trip.whatsapp}
              </span>
              <span className="flex items-center gap-2">
                <AtSign className="size-5" /> {trip.instagram.replace("@", "")}
              </span>
              <span className="font-display text-[26px] tracking-wide opacity-80">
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
  num,
  kicker,
  title,
  chips,
  body,
  photo,
  alt,
  icon,
}: {
  n: number;
  num: string;
  kicker: string;
  title: string;
  chips: readonly [string, string];
  body: string;
  photo: string;
  alt: string;
  icon: ReactNode;
}) {
  return (
    <Sheet n={n} label={title}>
      <img src={photo} alt={alt} className="absolute inset-x-0 top-0 h-[900px] w-full object-cover object-top" />
      <div className="absolute inset-x-0 top-0 h-[902px] bg-linear-to-b from-background/65 via-transparent via-30% to-background" />
      <TopBar section="Aktivitas" />
      <div className="absolute inset-x-[60px] bottom-[130px]">
        <div className="flex items-end gap-6">
          <span className="gb-outline-num">{num}</span>
          <span className="mb-3 flex size-[68px] items-center justify-center rounded-full bg-primary text-primary-foreground">
            {icon}
          </span>
        </div>
        <p className="gb-kicker mt-7 text-brand-teal">{kicker}</p>
        <h2 className="gb-display mt-3 text-[112px]">{title}</h2>
        <div className="mt-6 flex gap-3">
          <span className="gb-chip bg-paper text-ink">{chips[0]}</span>
          <span className="gb-chip gb-rainbow text-ink">{chips[1]}</span>
        </div>
        <p className="mt-7 max-w-[760px] text-[25px] leading-[1.45] font-medium">{body}</p>
        <p className="mt-4 max-w-[760px] text-[20px] leading-[1.5] text-muted-foreground">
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
        <span className="text-[20px] font-extrabold tracking-[0.06em] uppercase">{title}</span>
      </div>
      <ol className="mt-4 ml-5 border-l-[3px] border-ink/15">
        {rows.map(([time, activity]) => (
          <li key={time + activity} className="relative flex gap-5 py-[4px] pl-7 text-[18.5px] leading-[1.3]">
            <span className={`absolute top-[10px] -left-[8px] size-[13px] rounded-full ${tone}`} />
            <span className="w-[150px] shrink-0 font-bold tabular-nums">{time}</span>
            <span className="font-medium">{activity}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const toc = [
  ["03", "Rafting Palayangan"],
  ["04", "Cottage & BBQ"],
  ["05", "Fun Games"],
  ["06", "Offroad Land Rover"],
  ["07", "Armada Bus"],
  ["08", "Itinerary"],
  ["09", "Fasilitas & Harga"],
  ["10", "Hubungi Kami"],
] as const;

export function Guidebook() {
  const rootRef = useRef<HTMLDivElement>(null);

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
              <p className="truncate text-xs text-muted-foreground">{TOTAL} halaman · A4</p>
            </div>
          </div>
          <Button size="sm" className="shrink-0" onClick={() => window.print()}>
            <Download /> Simpan PDF
          </Button>
        </div>
      </header>

      <main
        ref={rootRef}
        className="gb-root mx-auto flex w-full max-w-[900px] flex-col gap-4 px-3 py-4 sm:gap-8 sm:py-8"
      >
        {/* 1 — Sampul */}
        <Sheet n={1} label="Sampul">
          <img src={rafting.url} alt="Peserta gathering arung jeram di sungai" className="gb-photo" fetchPriority="high" />
          <div className="gb-shade" />
          <div className="absolute inset-x-[60px] top-[52px] flex items-center justify-between">
            <LogoChip size={92} />
            <span className="gb-chip border-2 border-foreground/70">Penawaran Gathering</span>
          </div>
          <div className="absolute inset-x-[60px] bottom-[130px]">
            <p className="gb-chip bg-primary text-[22px] text-primary-foreground shadow-lg">Preference Trip · {trip.brand}</p>
            <h1 className="gb-display mt-4 text-[210px]">
              {trip.title[0]}
              <br />
              <span className="gb-text-warm">{trip.title[1]}</span>
            </h1>
            <p className="mt-5 max-w-[720px] text-[26px] leading-[1.4] font-semibold">{trip.tagline}</p>
            <div className="mt-7 flex gap-3">
              <span className="gb-chip bg-paper text-ink">Full Trip</span>
              <span className="gb-chip gb-rainbow text-ink">{trip.duration}</span>
            </div>
            <div className="mt-8 grid grid-cols-4 gap-4">
              {(
                [
                  [<Bus key="i" className="size-9" />, "Big Bus Legrest", "20 seat"],
                  [<Home key="i" className="size-9" />, "Cottage / Villa", "1 malam"],
                  [<Utensils key="i" className="size-9" />, "Makan 4x", "Selama trip"],
                  [<Camera key="i" className="size-9" />, "Dokumentasi", "Eksekutif + drone"],
                ] as const
              ).map(([icon, a, b]) => (
                <div key={a} className="rounded-2xl border border-foreground/25 bg-background/55 px-5 py-5 backdrop-blur-sm">
                  <span className="text-brand-yellow">{icon}</span>
                  <p className="mt-3 text-[21px] leading-tight font-extrabold uppercase">{a}</p>
                  <p className="mt-1 text-[18px] text-muted-foreground">{b}</p>
                </div>
              ))}
            </div>
            <p className="gb-kicker mt-7 text-[17px] whitespace-nowrap opacity-90">Rafting · Fun Games · Jeep Land Rover · Cottage & BBQ</p>
          </div>
        </Sheet>

        {/* 2 — Sekilas & daftar isi */}
        <Sheet n={2} label="Sekilas perjalanan" paper>
          <TopBar section="Sekilas" />
          <div className="absolute inset-x-[60px] top-[118px]">
            <h2 className="gb-display text-[120px]">
              Sekilas
              <br />
              <span className="gb-text-warm">Perjalanan</span>
            </h2>
            <p className="mt-6 max-w-[780px] text-[25px] leading-[1.5] font-medium">
              Saatnya lepaskan penat dari rutinitas dan satukan energi. Dua hari penuh petualangan
              untuk tim Anda: arung jeram, off road, permainan seru, dan malam hangat di cottage.
            </p>
            <div className="mt-9 grid grid-cols-4 gap-4">
              {(
                [
                  ["2", "Hari 1 malam"],
                  ["20", "Seat legrest"],
                  ["4x", "Makan"],
                  ["3", "Aktivitas utama"],
                ] as const
              ).map(([big, small]) => (
                <div key={small} className="rounded-2xl bg-ink px-5 py-6 text-paper">
                  <p className="gb-display gb-text-warm text-[84px]">{big}</p>
                  <p className="mt-2 text-[19px] font-bold tracking-wide uppercase">{small}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-[1fr_300px] gap-10">
              <div>
                <p className="gb-kicker text-brand-blue">Isi Guidebook</p>
                <ul className="mt-4">
                  {toc.map(([p, t]) => (
                    <li key={p} className="flex items-baseline gap-4 border-b border-ink/15 py-[6px] text-[24px] font-bold">
                      <span className="font-display w-[52px] text-[30px] text-brand-magenta">{p}</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-4 pt-[44px]">
                {[rafting2.url, offroad.url, cottage.url].map((src) => (
                  <img key={src} src={src} alt="" className="h-[140px] w-full rounded-2xl object-cover" />
                ))}
              </div>
            </div>
          </div>
        </Sheet>

        <ActivitySheet
          n={3}
          num="01"
          kicker="Basah-basahan di"
          title="Rafting Palayangan"
          chips={["Situ Cileunca", "Palayangan River Side"]}
          body="Taklukkan jeram Sungai Palayangan bersama satu tim, satu perahu, satu teriakan. Dimulai dari tenangnya Situ Cileunca, lalu meluncur di antara tebing hijau Pangalengan."
          photo={rafting2.url}
          alt="Rombongan mengangkat dayung di atas perahu karet"
          icon={<Waves className="size-9" />}
        />

        {/* 4 — Cottage & BBQ */}
        <Sheet n={4} label="Cottage & BBQ">
          <img src={cottage.url} alt="Deretan cottage kayu di tepi danau" className="absolute inset-x-0 top-0 h-[640px] w-full object-cover" />
          <div className="absolute inset-x-0 top-0 h-[640px] bg-linear-to-b from-background/60 via-transparent to-background" />
          <TopBar section="Akomodasi" />
          <img
            src={bbq.url}
            alt="Barbeque dan api unggun malam hari"
            className="absolute top-[470px] right-[60px] h-[330px] w-[440px] rounded-3xl border-[6px] border-paper object-cover shadow-2xl"
          />
          <div className="absolute inset-x-[60px] bottom-[130px]">
            <div className="flex items-end gap-6">
              <span className="gb-outline-num">02</span>
              <span className="mb-3 flex size-[68px] items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Flame className="size-9" />
              </span>
            </div>
            <p className="gb-kicker mt-7 text-brand-teal">1 malam dengan</p>
            <h2 className="gb-display mt-3 text-[112px]">Cottage & BBQ</h2>
            <div className="mt-6 flex gap-3">
              <span className="gb-chip bg-paper text-ink">1 Cottage</span>
              <span className="gb-chip gb-rainbow text-ink">Isi / Share 10</span>
            </div>
            <p className="mt-7 max-w-[760px] text-[25px] leading-[1.45] font-medium">
              Lepas penat selepas rafting dengan beristirahat di cottage, lalu tutup malam dengan
              barbeque dan api unggun. Rasanya seperti semua menjadi sempurna.
            </p>
            <p className="mt-4 max-w-[760px] text-[20px] leading-[1.5] text-muted-foreground">{closingLine}</p>
          </div>
        </Sheet>

        <ActivitySheet
          n={5}
          num="03"
          kicker="Capacity building"
          title="Fun Games"
          chips={["Durasi", "Estimasi 2 jam lebih"]}
          body="Saatnya lepaskan penat dari rutinitas dan satukan energi di arena permainan. Rangkaian games kelompok yang bikin tim makin kompak dan penuh tawa."
          photo={fungames.url}
          alt="Peserta bermain fun games dengan bubuk warna"
          icon={<PartyPopper className="size-9" />}
        />

        <ActivitySheet
          n={6}
          num="04"
          kicker="Ekspedisi lembah menggunakan"
          title="Land Rover"
          chips={["Explore Hutan", "Riung Gunung"]}
          body="Naik jeep Land Rover klasik menembus jalur tanah, hutan, dan hamparan kebun teh Riung Gunung. Off road seru yang aman dinikmati bersama rombongan."
          photo={offroad.url}
          alt="Jeep Land Rover merah melintasi jalur berlumpur"
          icon={<Mountain className="size-9" />}
        />

        {/* 7 — Armada */}
        <Sheet n={7} label="Armada bus" paper>
          <TopBar section="Armada" />
          <div className="absolute inset-x-[60px] top-[122px]">
            <p className="gb-kicker text-brand-blue">Perjalanan nyaman dengan</p>
            <h2 className="gb-display mt-3 text-[112px]">
              Big Bus <span className="gb-text-warm">Legrest</span>
            </h2>
            <div className="mt-5 flex gap-3">
              <span className="gb-chip bg-ink text-paper">{fleet.seats}</span>
              <span className="gb-chip gb-rainbow text-ink">{fleet.model}</span>
            </div>
            <div className="mt-7 grid grid-cols-[1fr_330px] gap-4">
              <img src={armadaCabin.url} alt="Kabin bus dengan kursi legrest biru" className="h-[400px] w-full rounded-3xl object-cover object-bottom" />
              <div className="flex flex-col gap-4">
                <img src={armadaExterior.url} alt="Tampak luar bus Jetbus 5 SHD" className="h-[192px] w-full rounded-3xl object-cover object-bottom" />
                <img src={armadaSeatDouble.url} alt="Kursi double legrest" className="h-[192px] w-full rounded-3xl object-cover object-bottom" />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-4">
              {(
                [
                  [armadaSeatSingle.url, "Kursi legrest"],
                  [armadaTv.url, "LED TV"],
                  [armadaDispenser.url, "Dispenser air"],
                  [armadaToilet.url, "Toilet"],
                ] as const
              ).map(([src, cap]) => (
                <figure key={cap} className="relative h-[170px] overflow-hidden rounded-2xl">
                  <img src={src} alt={cap} className="h-full w-full object-cover object-bottom" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-ink/80 px-4 py-2 text-[17px] font-bold text-paper">
                    {cap}
                  </figcaption>
                </figure>
              ))}
            </div>
            <dl className="mt-4 rounded-3xl bg-ink px-8 py-5 text-[19px] leading-[1.35] text-paper">
              {fleet.specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[130px_1fr] gap-3 border-b border-paper/15 py-[8px] last:border-0">
                  <dt className="font-extrabold tracking-wide text-brand-yellow uppercase">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Sheet>

        {/* 8 — Itinerary */}
        <Sheet n={8} label="Itinerary" paper>
          <TopBar section="Jadwal" />
          <div className="absolute inset-x-[60px] top-[108px]">
            <div className="flex items-end justify-between">
              <h2 className="gb-display text-[88px]">Itinerary</h2>
              <p className="mb-3 flex items-center gap-2 text-[19px] font-bold">
                <MapPin className="size-6 text-brand-magenta" /> Meeting point: lokasi yang sudah ditentukan
              </p>
            </div>
            <div className="mt-5 flex flex-col gap-5">
              <Schedule day="Hari 1" title="Keberangkatan, rafting, check in, BBQ" rows={dayOne} tone="bg-brand-teal" />
              <Schedule day="Hari 2" title="Fun games, off road jeep, check out, wisata belanja" rows={dayTwo} tone="bg-brand-orange" />
            </div>
            <p className="mt-4 rounded-2xl bg-ink/7 px-6 py-3 text-[16px] leading-[1.45] font-medium">
              Jadwal dapat berubah sewaktu-waktu, baik waktu maupun tempat, menyesuaikan kondisi di
              lapangan. Jadwal belum termasuk waktu istirahat lain yang bersifat situasional.
            </p>
          </div>
        </Sheet>

        {/* 9 — Fasilitas & harga */}
        <Sheet n={9} label="Fasilitas dan harga">
          <img src={lake.url} alt="Danau dataran tinggi saat matahari terbit" className="absolute inset-x-0 top-0 h-[560px] w-full object-cover" />
          <div className="absolute inset-x-0 top-0 h-[560px] bg-linear-to-b from-background/70 via-background/20 to-background" />
          <TopBar section="Harga" />
          <div className="absolute inset-x-[60px] top-[150px]">
            <h2 className="gb-display text-[104px]">Trip {trip.name}</h2>
            <div className="mt-4 flex gap-3">
              <span className="gb-chip bg-paper text-ink">Full Trip</span>
              <span className="gb-chip gb-rainbow text-ink">{trip.duration}</span>
            </div>
            <div className="mt-9 rounded-3xl bg-paper px-10 py-8 text-ink shadow-2xl">
              <p className="gb-kicker text-brand-blue">All include start from</p>
              <p className="mt-2 flex items-baseline gap-4">
                <span className="gb-display text-[132px]">{trip.price}</span>
                <span className="text-[34px] font-extrabold">/ pax</span>
              </p>
            </div>
            <h3 className="gb-display mt-10 text-[46px]">
              Fasilitas yang <span className="gb-text-warm">pasti kamu dapat</span>
            </h3>
            <div className="mt-6 grid grid-cols-2 gap-x-10 gap-y-7">
              {facilities.map((g) => (
                <div key={g.heading}>
                  <p className="text-[19px] font-extrabold tracking-[0.12em] text-brand-teal uppercase">{g.heading}</p>
                  <ul className="mt-3 flex flex-col gap-[9px]">
                    {g.items.map((it) => (
                      <li key={it} className="flex items-start gap-3 text-[21.5px] leading-[1.3] font-semibold">
                        <Check className="mt-[3px] size-6 shrink-0 text-brand-yellow" strokeWidth={3} />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Sheet>

        {/* 10 — Penutup */}
        <Sheet n={10} label="Hubungi kami">
          <img src={rafting.url} alt="" className="gb-photo" />
          <div className="absolute inset-0 bg-background/80" />
          <TopBar section="Kontak" />
          <div className="absolute inset-x-[60px] top-[190px]">
            <LogoChip size={150} />
            <p className="gb-kicker mt-12 text-brand-teal">Kalau jadi ikut</p>
            <h2 className="gb-display mt-3 text-[150px]">
              Sampai jumpa
              <br />
              di <span className="gb-text-warm">Garut</span>
            </h2>
            <p className="mt-6 text-[26px] leading-[1.45] font-semibold">
              Kalau nggak jadi ikut, sampai jumpa di status WhatsApp.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-5">
              <a href={trip.whatsappLink} className="rounded-3xl bg-paper px-8 py-7 text-ink">
                <MessageCircle className="size-10 text-brand-blue" />
                <p className="gb-kicker mt-4 text-[17px] opacity-70">WhatsApp Admin</p>
                <p className="gb-display mt-2 text-[54px]">{trip.whatsapp}</p>
              </a>
              <a href={trip.instagramLink} className="rounded-3xl bg-paper px-8 py-7 text-ink">
                <AtSign className="size-10 text-brand-magenta" />
                <p className="gb-kicker mt-4 text-[17px] opacity-70">Instagram</p>
                <p className="gb-display mt-2 text-[54px] normal-case">{trip.instagram}</p>
              </a>
            </div>
            <p className="mt-10 max-w-[800px] text-[22px] leading-[1.5] text-muted-foreground">{closingLine}</p>
          </div>
        </Sheet>
      </main>
    </div>
  );
}
