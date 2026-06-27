"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PRODUCT_IMG } from "@/data/productImages";
import {
  Sparkles,
  ShieldCheck,
  Truck,
  Headphones,
  Star,
  ArrowRight,
  Smartphone,
  Zap,
  BadgeCheck,
  Menu,
  X,
} from "lucide-react";

const logo = "/logo.png";

// 3D dirender hanya di client (hindari akses window/document saat SSR)
const Device3D = dynamic(() => import("@/components/Device3D"), { ssr: false });
const SpaceBg3D = dynamic(() => import("@/components/SpaceBg3D"), { ssr: false });
const CursorEffect = dynamic(() => import("@/components/CursorEffect"), { ssr: false });

const HERO_DEVICES = ["/products/1.png", "/products/7.jpg", "/products/11.jpg", "/products/15.png"];
const FEATURED_IDS = [1, 3, 7, 11, 15, 16, 17, 18];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "100% Bergaransi",
    desc: "Setiap unit lolos seleksi & quality check. Bukan asal jual — kamu dapat barang yang benar-benar layak.",
    color: "from-emerald-500/20 to-emerald-500/5",
    ring: "text-emerald-500",
  },
  {
    icon: BadgeCheck,
    title: "Original & Tersortir",
    desc: "iPhone & gadget pilihan yang sudah diverifikasi keasliannya. Transparan, no tipu-tipu.",
    color: "from-blue-500/20 to-blue-500/5",
    ring: "text-blue-500",
  },
  {
    icon: Truck,
    title: "Pengiriman Aman",
    desc: "Dikemas rapi & dikirim cepat ke seluruh Indonesia dengan packing anti-benturan.",
    color: "from-violet-500/20 to-violet-500/5",
    ring: "text-violet-500",
  },
  {
    icon: Headphones,
    title: "Konsultasi Gratis",
    desc: "Bingung pilih gadget? Tim kami bantu carikan yang paling pas dengan kebutuhan & budget-mu.",
    color: "from-amber-500/20 to-amber-500/5",
    ring: "text-amber-500",
  },
];

const STATS = [
  { value: "1.2K+", label: "Pelanggan Puas" },
  { value: "4.9", label: "Rating Toko" },
  { value: "100%", label: "Bergaransi" },
  { value: "24/7", label: "Fast Response" },
];

/** Tambahkan class `visible` ke elemen .sr saat masuk viewport */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".sr, .sr-left, .sr-right");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));

    // Scroll progress bar
    const bar = document.getElementById("scroll-progress");
    const onScroll = () => {
      if (!bar) return;
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}

export default function Landing() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [deviceIdx, setDeviceIdx] = useState(0);
  const [deviceVisible, setDeviceVisible] = useState(true);
  const rotateRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useScrollReveal();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-ganti device hero dengan crossfade
  useEffect(() => {
    rotateRef.current = setInterval(() => {
      setDeviceVisible(false);
      setTimeout(() => {
        setDeviceIdx((i) => (i + 1) % HERO_DEVICES.length);
        setDeviceVisible(true);
      }, 400);
    }, 4000);
    return () => {
      if (rotateRef.current) clearInterval(rotateRef.current);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground" style={{ isolation: "isolate" }}>
      <CursorEffect />
      <div id="scroll-progress" />

      {/* ───────── Navbar ───────── */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "filter-glass border-b border-border/60 py-3 shadow-sm" : "bg-transparent py-5"
        }`}
      >
        <nav className="container mx-auto flex items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-2.5">
            <img src={logo} alt="Iku Gadget" className="h-9 w-9 rounded-xl shadow-md shadow-primary/30" />
            <span className="text-lg font-extrabold tracking-tight">
              Iku Gadget<span className="text-primary"> & Stuff</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#produk" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Produk</a>
            <a href="#keunggulan" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Keunggulan</a>
            <a href="#pengalaman" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">Pengalaman</a>
            <Link href="/login">
              <Button size="sm" className="rounded-full px-5 font-semibold shadow-md shadow-primary/25 transition-transform hover:-translate-y-0.5">
                Staff Login
              </Button>
            </Link>
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {menuOpen && (
          <div className="container mx-auto mt-3 flex flex-col gap-1 px-5 md:hidden">
            <a href="#produk" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted">Produk</a>
            <a href="#keunggulan" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted">Keunggulan</a>
            <a href="#pengalaman" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted">Pengalaman</a>
            <Link href="/login" className="mt-1">
              <Button size="sm" className="w-full rounded-full font-semibold">Staff Login</Button>
            </Link>
          </div>
        )}
      </header>

      {/* ───────── Hero ───────── */}
      <section id="top" className="relative isolate flex min-h-screen items-center pt-28 pb-16">
        {/* Aurora glow background */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute left-1/3 top-1/4 h-72 w-72 rounded-full bg-violet-500/10 blur-[100px]" />
        </div>

        <div className="container mx-auto grid items-center gap-10 px-5 lg:grid-cols-2">
          {/* Left copy */}
          <div className="text-center lg:text-left">
            <Badge variant="secondary" className="mb-5 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Gadget Pilihan, Bukan Asal Jual
            </Badge>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Bosen Gadget Lemot?
              <br />
              Saatnya <span className="text-aurora">Naik Level.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground lg:mx-0 lg:text-lg">
              Di <span className="font-semibold text-foreground">Iku Gadget &amp; Stuff</span>, kamu dapetin iPhone &amp;
              gadget pilihan yang udah lolos seleksi — original, bergaransi, dan benar-benar layak dipakai.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start lg:justify-start">
              <a href="#produk">
                <Button size="lg" className="group rounded-full px-7 text-sm font-semibold shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5">
                  Lihat Koleksi
                  <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
              <a href="#keunggulan">
                <Button size="lg" variant="outline" className="rounded-full px-7 text-sm font-semibold">
                  Kenapa Kami?
                </Button>
              </a>
            </div>

            {/* Mini trust row */}
            <div className="mt-9 flex items-center justify-center gap-6 lg:justify-start">
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-sm font-semibold">4.9/5</span>
              </div>
              <div className="h-5 w-px bg-border" />
              <span className="text-sm text-muted-foreground">
                Dipercaya <span className="font-semibold text-foreground">1.200+</span> pelanggan
              </span>
            </div>
          </div>

          {/* Right 3D device */}
          <div className="relative mx-auto h-[22rem] w-full max-w-md sm:h-[28rem]">
            <div className="absolute inset-0 -z-10 m-auto h-64 w-64 rounded-full bg-primary/20 blur-[90px] glow-pulse" />
            <div
              className="h-full w-full transition-opacity duration-500 ease-in-out"
              style={{ opacity: deviceVisible ? 1 : 0 }}
            >
              {mounted ? (
                <Device3D src={HERO_DEVICES[deviceIdx]} className="h-full w-full" />
              ) : (
                <img src={HERO_DEVICES[0]} alt="Gadget" className="h-full w-full object-contain" />
              )}
            </div>
            {/* Floating badges */}
            <div className="absolute left-2 top-6 hidden animate-[iku-float_3.5s_ease-in-out_infinite] rounded-2xl border border-border bg-card/90 px-4 py-2.5 shadow-xl backdrop-blur sm:block">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                <div>
                  <p className="text-xs font-bold leading-none">Bergaransi</p>
                  <p className="text-[10px] text-muted-foreground">Quality checked</p>
                </div>
              </div>
            </div>
            <div className="absolute bottom-8 right-0 hidden animate-[iku-float_3.5s_ease-in-out_infinite_0.8s] rounded-2xl border border-border bg-card/90 px-4 py-2.5 shadow-xl backdrop-blur sm:block">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-amber-500" />
                <div>
                  <p className="text-xs font-bold leading-none">Performa Ngebut</p>
                  <p className="text-[10px] text-muted-foreground">Tersortir & teruji</p>
                </div>
              </div>
            </div>
            <p className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[11px] text-muted-foreground">
              ↺ Geser untuk memutar
            </p>
          </div>
        </div>
      </section>

      {/* ───────── Stats bar ───────── */}
      <section className="border-y border-border bg-card/40">
        <div className="container mx-auto grid grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className={`sr sr-d${i + 1} text-center`}>
              <p className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── Featured products ───────── */}
      <section id="produk" className="container mx-auto px-5 py-20 sm:py-28">
        <div className="sr mx-auto mb-12 max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4 rounded-full px-4 py-1.5 text-xs font-semibold">Koleksi Pilihan</Badge>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Gadget yang Lolos Seleksi</h2>
          <p className="mt-3 text-muted-foreground">
            Setiap unit dipilih dengan teliti. Geser-geser dan temukan yang paling pas buatmu.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {FEATURED_IDS.map((id, i) => (
            <div
              key={id}
              className={`product-card sr sr-d${(i % 4) + 1} group relative overflow-hidden rounded-3xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10`}
            >
              <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-muted/60 to-muted/20">
                <img
                  src={PRODUCT_IMG[id]}
                  alt={`Gadget ${id}`}
                  loading="lazy"
                  className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-110"
                />
                <Badge className="absolute left-2.5 top-2.5 rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
                  Ready
                </Badge>
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <div>
                  <p className="text-sm font-bold">Gadget Pilihan</p>
                  <p className="text-xs text-muted-foreground">Original • Bergaransi</p>
                </div>
                <Smartphone className="h-4 w-4 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </div>
          ))}
        </div>

        <div className="sr mt-12 text-center">
          <Link href="/login">
            <Button size="lg" variant="outline" className="rounded-full px-8 font-semibold">
              Tanya Ketersediaan
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* ───────── Keunggulan ───────── */}
      <section id="keunggulan" className="relative overflow-hidden py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
        </div>
        <div className="container mx-auto px-5">
          <div className="sr mx-auto mb-14 max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4 rounded-full px-4 py-1.5 text-xs font-semibold">Kenapa Iku Gadget?</Badge>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Belanja Gadget Tanpa Drama</h2>
            <p className="mt-3 text-muted-foreground">
              Kami serius soal kualitas. Berikut alasan kenapa pelanggan balik lagi.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className={`sr sr-d${i + 1} group rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl`}
                >
                  <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${f.color} transition-transform group-hover:scale-110`}>
                    <Icon className={`h-7 w-7 ${f.ring}`} />
                  </div>
                  <h3 className="mb-2 text-lg font-bold">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── 3D Galaxy showcase ───────── */}
      <section id="pengalaman" className="relative isolate min-h-[36rem] overflow-hidden">
        {mounted && <SpaceBg3D />}
        <div className="absolute inset-0 -z-[1] bg-[#04040a]" />
        <div className="relative z-10 mx-auto flex min-h-[36rem] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center">
          <Badge className="mb-5 rounded-full border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur">
            ✦ Pengalaman Baru
          </Badge>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            Belanja Gadget yang
            <br />
            <span className="text-aurora">Beda dari Biasanya</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Bukan cuma jual gadget — kami kasih pengalaman yang seru, transparan, dan bikin kamu yakin sebelum beli.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#produk">
              <Button size="lg" className="rounded-full px-8 font-semibold shadow-lg shadow-primary/40">
                Mulai Jelajahi
              </Button>
            </a>
            <Link href="/login">
              <Button size="lg" variant="outline" className="rounded-full border-white/30 bg-white/5 px-8 font-semibold text-white hover:bg-white/15 hover:text-white">
                Staff Login
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="container mx-auto px-5 py-20 sm:py-28">
        <div className="shine-host sr relative overflow-hidden rounded-[2rem] border border-primary/20 p-10 text-center sm:p-16">
          <div className="aurora-strong absolute inset-0 -z-10 opacity-90" />
          <div className="absolute inset-0 -z-10 bg-black/10" />
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            Siap Upgrade Gadget-mu Hari Ini?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/90">
            Konsultasi gratis, tanpa ribet. Tim kami siap bantu carikan gadget yang paling pas buatmu.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#produk">
              <Button size="lg" className="rounded-full bg-white px-8 font-bold text-primary shadow-xl hover:bg-white/90">
                Lihat Koleksi
              </Button>
            </a>
            <Link href="/login">
              <Button size="lg" variant="outline" className="rounded-full border-white/60 bg-transparent px-8 font-semibold text-white hover:bg-white/15 hover:text-white">
                Masuk Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Footer ───────── */}
      <footer className="border-t border-border bg-card/40">
        <div className="container mx-auto px-5 py-12">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2.5">
              <img src={logo} alt="Iku Gadget" className="h-9 w-9 rounded-xl shadow-md shadow-primary/30" />
              <span className="text-lg font-extrabold tracking-tight">
                Iku Gadget<span className="text-primary"> & Stuff</span>
              </span>
            </div>
            <div className="flex items-center gap-7 text-sm text-muted-foreground">
              <a href="#produk" className="transition-colors hover:text-primary">Produk</a>
              <a href="#keunggulan" className="transition-colors hover:text-primary">Keunggulan</a>
              <Link href="/login" className="transition-colors hover:text-primary">Staff Login</Link>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Iku Gadget &amp; Stuff. Gadget pilihan, bukan asal jual.
          </div>
        </div>
      </footer>
    </div>
  );
}
