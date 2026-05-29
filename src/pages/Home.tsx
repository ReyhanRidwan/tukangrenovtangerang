/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ArrowRight, Calculator, CheckCircle2, ShieldCheck, Quote, HelpCircle, Phone, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PageId } from '../types';
import { IMAGES } from '../constants/images';
import { SERVICES, TESTIMONIALS, FAQS } from '../data';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

interface HomeProps {
  setActivePage: (p: PageId) => void;
}

export default function Home({ setActivePage }: HomeProps) {
  // Hero Carousel Slide states
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = [IMAGES.home.hero1, IMAGES.home.hero2];

  // Auto fade effect for Hero Carousel
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setActiveSlide((prev) => (prev === 0 ? 1 : 0));
    }, 5000); // Shift every 5 seconds nicely
    return () => clearInterval(slideInterval);
  }, []);

  // Cost Calculator states
  const [luas, setLuas] = useState(100);
  const [lantai, setLantai] = useState<1 | 2 | 3>(1);
  const [material, setMaterial] = useState<'standar' | 'medium' | 'premium'>('medium');

  // FAQ expanded states (First 3 for Home Preview)
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  // Cost calculation function
  const calculateRAB = () => {
    let ratePerMeter = 4800000; // Default Medium
    if (material === 'standar') ratePerMeter = 3800000;
    if (material === 'premium') ratePerMeter = 6500000;

    // A smart structural overhead factor for taller structures (extra steel, columns, soil work, scaffolding)
    const factorLantai = lantai === 1 ? 1 : lantai === 2 ? 1.08 : 1.15;
    const totalArea = luas * lantai;

    const totalCost = totalArea * ratePerMeter * factorLantai;
    const durationMonths = material === 'standar' ? (lantai === 1 ? '3' : lantai === 2 ? '4' : '5') : material === 'medium' ? (lantai === 1 ? '3.5' : lantai === 2 ? '5' : '6') : (lantai === 1 ? '4' : lantai === 2 ? '6' : '7');

    return {
      rate: ratePerMeter * factorLantai,
      total: totalCost,
      totalArea,
      duration: durationMonths,
      breakdown: {
        pondasi: totalCost * 0.15,
        struktur: totalCost * 0.28,
        pasangan: totalCost * 0.22,
        atap: totalCost * 0.15,
        lantai: totalCost * 0.12,
        listrikSaniter: totalCost * 0.08,
      }
    };
  };

  const rab = calculateRAB();

  const formattedWAUrl = (text: string) => {
    return `https://wa.me/6281388671185?text=${encodeURIComponent(text)}`;
  };

  const currentRABWhatsAppText = `Halo Tukang Renovasi Tangerang, saya menggunakan Kalkulator RAB di website Anda.\n\nDetail Rencana Proyek:\n- Luas Lantai: ${luas} m²\n- Jumlah Lantai: ${lantai} Lantai\n- Total Luas Bangunan: ${rab.totalArea} m²\n- Kualitas Material: ${material.toUpperCase()}\n- Estimasi Kasar RAB: Rp ${rab.total.toLocaleString('id-ID')}\n\nSaya ingin konsultasi lebih lanjut dan melakukan survei lapangan gratis.`;

  return (
    <div id="home-page" className="w-full">
      
      {/* 1. HERO SECTION (Carousel using FADE effects, text overlays, specific layout) */}
      <section className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden">
        
        {/* Background Image Carousel with absolute FADE transition in-place */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              className="absolute inset-0 h-full w-full bg-zinc-950"
            >
              <img
                src={slides[activeSlide]}
                alt="Jasa Tukang Konstruksi Profesional Tangerang"
                className="h-full w-full object-cover object-center transform scale-102 transition-transform duration-[5000ms]"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </AnimatePresence>

          {/* Solid 70% Overlying Translucent Dark Mask for maximum readability contrast */}
          <div className="absolute inset-0 bg-zinc-950/70 backdrop-brightness-[0.85]" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-zinc-950 to-transparent" />
        </div>

        {/* Hero Text Contents Centered & Spacious */}
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          
          {/* Top Badge: Capsule Pill transparent blur */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/20 bg-zinc-900/40 px-3 py-1.5 backdrop-blur-md mb-6"
          >
            <span className="animate-pulse h-1.5 w-1.5 rounded-full bg-orange-500" />
            <span className="text-[9px] sm:text-[10px] font-display font-black uppercase tracking-widest text-[#EA580C]">
              KOKOH, PRESISI, DAN DIBANGUN UNTUK GENERASI.
            </span>
          </motion.div>

          {/* Primary Title (Standard Size Limits - Non-Gigantic) */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display text-xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight text-white leading-tight"
          >
            “Wujudkan Rumah Impian Anda dari Nol Hingga Sempurna.”
          </motion.h1>

          {/* Soft Description Text (Small, Gray, Italic) */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mx-auto mt-5 max-w-2xl text-xs md:text-sm italic leading-relaxed text-zinc-400"
          >
            “Kami percaya struktur yang kuat berawal dari perencanaan yang matang. Dari bangun baru hingga renovasi total, kami hadir memastikan setiap sudut hunian Anda kokoh, fungsional, dan bernilai tinggi.”
          </motion.p>

          {/* Elegant Capsule Button (Thin white boundary, hover transitions to amber/golden glow) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <a
              href={formattedWAUrl("Halo Tukang Renovasi Tangerang, saya ingin konsultasi awal mengenai rencana proyek saya.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/95 px-7 py-3 py-3.5 text-xs font-display font-extrabold uppercase tracking-widest text-white transition-all duration-300 hover:border-amber-500 hover:text-amber-500 hover:shadow-lg hover:shadow-amber-500/10 hover:scale-[1.02]"
            >
              Mulai Konsultasi Proyek →
            </a>
            
            <button
              onClick={() => setActivePage('services')}
              className="inline-flex items-center gap-2 rounded-full border border-transparent bg-orange-600 px-7 py-3 px-7 py-3.5 text-xs font-display font-extrabold uppercase tracking-widest text-white hover:bg-orange-700 transition-colors shadow-md shadow-orange-950/35 cursor-pointer"
            >
              Lihat Layanan
            </button>
          </motion.div>

        </div>
      </section>

      {/* 2. SERVICES INSTANT HIGHLIGHTS (Grid 4-columns) */}
      <section className="relative bg-zinc-950 py-24 border-y border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <p className="text-xs font-mono tracking-widest text-orange-500 uppercase font-semibold">TATA KELOLA KINERJA PRIMA</p>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-black uppercase text-white tracking-tight">
              4 LAYANAN SPESIALIS KONSTRUKSI
            </h2>
            <div className="mx-auto mt-4 h-1 w-12 bg-orange-600 rounded-full" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((it, idx) => (
              <motion.div
                key={it.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="group flex flex-col justify-between rounded-xl border border-zinc-900 bg-zinc-900/30 p-6 transition-all duration-300 hover:border-orange-500/40 hover:bg-zinc-900/60 shadow-lg"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-600/10 border border-orange-500/20 text-orange-500 mb-5 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300 font-mono font-bold">
                    {idx + 1}
                  </div>
                  <h3 className="font-display text-sm font-extrabold uppercase text-white tracking-wide mb-3">
                    {it.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                    {it.description}
                  </p>
                </div>
                <button
                  onClick={() => setActivePage('services')}
                  className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-orange-500 group-hover:text-orange-400 cursor-pointer"
                >
                  BACA SELENGKAPNYA <ArrowRight className="h-3 w-3" />
                </button>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. PROJECT SHORTCUT & BEFORE-AFTER SLIDER (Live comparison tool) */}
      <section className="bg-zinc-950 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-mono tracking-widest text-orange-500 uppercase font-semibold">PORTOFOLIO TERBARU</span>
              <h2 className="mt-2 font-display text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                BANYAK DETAIL SEBELUM VS SESUDAH
              </h2>
            </div>
            <button
              onClick={() => setActivePage('projects')}
              className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-widest text-[#EA580C] hover:text-orange-400 group cursor-pointer"
            >
              Lihat Semua Proyek 
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side: Drag slider */}
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeSrc={IMAGES.home.before}
                afterSrc={IMAGES.home.after}
                id="home-ba-tool"
              />
            </div>

            {/* Right side: Information block */}
            <div className="lg:col-span-5 flex flex-col justify-center gap-5">
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-orange-600/10 text-orange-500 border border-orange-500/20 font-bold text-xs">
                ★
              </div>
              <h3 className="font-display text-lg font-black uppercase text-white tracking-wide">
                TRANSFORMASI RENOVASI FISIK NYATA
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Tampilan di atas adalah hasil pengerjaan renovasi total rumah tinggal di daerah Tangerang. Kami menyulap tampak bangunan kusam yang penuh rembesan jamur dinding menjadi hunian berestetika tinggi yang kokoh, berfasad modern tropis, dan aman jaminan anti-bocor jangka panjang.
              </p>
              <ul className="flex flex-col gap-2.5 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-orange-500 shrink-0" />
                  <span>Rangka Atap diganti kanal baja ringan berstandar SNI</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-orange-500 shrink-0" />
                  <span>Dinding baru dilapis waterproof penangkal air hujan deras</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-orange-500 shrink-0" />
                  <span>Facade dipasang kaca temper & motif kayu modern mewah</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* 4. KALKULATOR BIAYA BANGUN (RAB KASAR) */}
      <section className="bg-zinc-900/30 py-24 border-y border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <div className="inline-flex p-3 rounded-full bg-orange-600/10 text-orange-500 mb-3 border border-orange-500/20">
              <Calculator className="h-6 w-6" />
            </div>
            <p className="text-xs font-mono tracking-widest text-orange-500 uppercase font-semibold">INTELLIGENT BUDGETING ESTIMATOR</p>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-black uppercase text-white tracking-tight">
              KALKULATOR PREVIEW RAB BANGUN RUMAH
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-xs text-zinc-400 leading-relaxed">
              Kalkulator ini menghitung estimasi harga acuan per meter persegi berdasar total luas, jumlah lantai struktural, dan pilihan paket kualitas bahan baku material.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Box: Controls (Zinc/White UI elements) */}
            <div className="lg:col-span-5 rounded-2xl bg-zinc-900 border border-zinc-800/80 p-6 flex flex-col justify-between gap-6 shadow-xl">
              
              {/* Luas */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs font-mono font-medium">
                  <span className="text-zinc-400 uppercase font-display tracking-widest font-bold">Luas Bangunan</span>
                  <span className="text-orange-500 font-bold">{luas} m²</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="400"
                  step="5"
                  value={luas}
                  onChange={(e) => setLuas(Number(e.target.value))}
                  className="w-full accent-orange-600 bg-zinc-800 rounded-lg cursor-pointer h-2"
                />
                <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
                  <span>30 m²</span>
                  <span>400 m²</span>
                </div>
              </div>

              {/* Jumlah Lantai */}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-display tracking-widest font-bold text-zinc-400 uppercase">Jumlah Lantai</span>
                <div className="grid grid-cols-3 gap-2">
                  {([1, 2, 3] as const).map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setLantai(num)}
                      className={`py-2.5 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                        lantai === num
                          ? 'bg-orange-600 border-orange-500 text-white shadow-lg shadow-orange-950/20'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white'
                      }`}
                    >
                      {num} Lantai
                    </button>
                  ))}
                </div>
              </div>

              {/* Kualitas Material */}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-display tracking-widest font-bold text-zinc-400 uppercase">Kualitas Material & Finishing</span>
                <div className="flex flex-col gap-2">
                  
                  {/* Standar */}
                  <button
                    type="button"
                    onClick={() => setMaterial('standar')}
                    className={`p-3 text-left border rounded-lg transition-all flex items-center justify-between cursor-pointer ${
                      material === 'standar'
                        ? 'border-orange-500 bg-orange-600/5 text-white'
                        : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    <div>
                      <span className="block text-xs font-bold text-white uppercase font-display">Paket Hemat / Standar</span>
                      <span className="block text-[10px] text-zinc-400">Rp 3.800.000 / m². Bata Ringan, Keramik Roman, Rangka Galvanis.</span>
                    </div>
                    {material === 'standar' && <span className="h-2 w-2 rounded-full bg-orange-500" />}
                  </button>

                  {/* Medium */}
                  <button
                    type="button"
                    onClick={() => setMaterial('medium')}
                    className={`p-3 text-left border rounded-lg transition-all flex items-center justify-between cursor-pointer ${
                      material === 'medium'
                        ? 'border-orange-500 bg-orange-600/5 text-white'
                        : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    <div>
                      <span className="block text-xs font-bold text-white uppercase font-display">Paket Premium / Medium</span>
                      <span className="block text-[10px] text-zinc-400">Rp 4.800.000 / m². Bata Merah, Granite Tile 60x60, Cat Dulux.</span>
                    </div>
                    {material === 'medium' && <span className="h-2 w-2 rounded-full bg-orange-500" />}
                  </button>

                  {/* Premium */}
                  <button
                    type="button"
                    onClick={() => setMaterial('premium')}
                    className={`p-3 text-left border rounded-lg transition-all flex items-center justify-between cursor-pointer ${
                      material === 'premium'
                        ? 'border-orange-500 bg-orange-600/5 text-white'
                        : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    <div>
                      <span className="block text-xs font-bold text-white uppercase font-display">Paket Luxury / Premium</span>
                      <span className="block text-[10px] text-zinc-400">Rp 6.500.000 / m². Besi WF Mezzanine, Marmer/Granite 80x80, Kohler.</span>
                    </div>
                    {material === 'premium' && <span className="h-2 w-2 rounded-full bg-orange-500" />}
                  </button>

                </div>
              </div>

            </div>

            {/* Right Box: Estimation Outputs (Gold styled breakdown layout) */}
            <div className="lg:col-span-7 rounded-2xl border border-orange-500/20 bg-zinc-900/60 p-6 md:p-8 flex flex-col justify-between gap-6 backdrop-blur-sm self-stretch shadow-orange-950/5">
              
              <div>
                <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-orange-500 font-bold uppercase mb-4">
                  <Sparkles className="h-4 w-4" />
                  HASIL PERHITUNGAN KASAR RAB
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-zinc-950/60 rounded-xl border border-zinc-800">
                    <span className="block text-[10px] text-zinc-400 uppercase tracking-widest font-bold">TOTAL LUAS BANGUNAN</span>
                    <span className="block text-xl font-display font-black text-white mt-1">{rab.totalArea} m²</span>
                  </div>
                  <div className="p-4 bg-zinc-950/60 rounded-xl border border-zinc-800">
                    <span className="block text-[10px] text-zinc-400 uppercase tracking-widest font-bold">ESTIMASI DURASI</span>
                    <span className="block text-xl font-display font-black text-white mt-1">± {rab.duration} Bulan</span>
                  </div>
                </div>

                <div className="p-5 bg-orange-600/10 border-l-4 border-[#EA580C] rounded-r-xl mb-6">
                  <span className="block text-[10px] tracking-wider text-orange-400 font-bold uppercase">TOTAL ESTIMASI BIAYA KONSTRUKSI</span>
                  <span className="block text-2xl sm:text-3xl font-display font-black text-orange-500 mt-2">
                    Rp {Math.round(rab.total).toLocaleString('id-ID')}
                  </span>
                  <span className="block text-[10px] text-zinc-400 italic mt-1.5">*Harga acuan kasar daerah Tangerang Selatan & sekitarnya, sudah termasuk upah tukang dan material pokok.</span>
                </div>

                {/* Vertical Cost Progress bars breakdown */}
                <span className="block text-[10px] font-mono tracking-widest font-bold text-zinc-400 mb-3.5 uppercase">PROPORSI RINCIAN BIAYA (PEKERJAAN UTAMA)</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
                  
                  {/* Item 1 */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between text-[10px] text-zinc-400">
                      <span>Pondasi & Angkur Galian (15%)</span>
                      <span className="font-mono text-white">Rp {Math.round(rab.breakdown.pondasi).toLocaleString('id-ID')}</span>
                    </div>
                    <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-orange-500 h-full rounded-full" style={{ width: '15%' }} />
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between text-[10px] text-zinc-400">
                      <span>Struktur Cor Beton & Kolom (28%)</span>
                      <span className="font-mono text-white">Rp {Math.round(rab.breakdown.struktur).toLocaleString('id-ID')}</span>
                    </div>
                    <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-orange-500 h-full rounded-full" style={{ width: '28%' }} />
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between text-[10px] text-zinc-400">
                      <span>Dinding Bata, Plester, Acian (22%)</span>
                      <span className="font-mono text-white">Rp {Math.round(rab.breakdown.pasangan).toLocaleString('id-ID')}</span>
                    </div>
                    <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-orange-500 h-full rounded-full" style={{ width: '22%' }} />
                    </div>
                  </div>

                  {/* Item 4 */}
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between text-[10px] text-zinc-400">
                      <span>Rangka Baja & Genteng Atap (15%)</span>
                      <span className="font-mono text-white">Rp {Math.round(rab.breakdown.atap).toLocaleString('id-ID')}</span>
                    </div>
                    <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-orange-500 h-full rounded-full" style={{ width: '15%' }} />
                    </div>
                  </div>

                </div>

              </div>

              {/* Direct Send RAB to WA Action */}
              <a
                href={formattedWAUrl(currentRABWhatsAppText)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-4 text-xs font-display font-black uppercase tracking-widest text-white shadow-lg shadow-orange-950/30 hover:bg-orange-700 transition-colors"
              >
                <Phone className="h-4 w-4" />
                Dapatkan Penawaran Resmi WA →
              </a>

            </div>

          </div>

        </div>
      </section>

      {/* 5. CLIENT TESTIMONIAL PANEL (Stacks vertically on mobile) */}
      <section className="bg-zinc-950 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono tracking-widest text-orange-500 uppercase font-semibold">REPUTASI & KEPERCAYAAN</span>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
              APA KATA PEMILIK HUNIAN?
            </h2>
            <div className="mx-auto mt-4 h-1 w-12 bg-orange-600 rounded-full" />
          </div>

          {/* Testimonial container stacked vertically on mobile, and standard row or grids on desktop */}
          <div id="home-testimonis" className="flex flex-col gap-6 md:grid md:grid-cols-3">
            {TESTIMONIALS.map((testi, idx) => (
              <motion.div
                key={testi.id}
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative bg-zinc-900/40 border border-zinc-900 rounded-xl p-6 flex flex-col justify-between shadow-md"
              >
                <Quote className="absolute top-4 right-4 h-8 w-8 text-orange-600/10 pointer-events-none" />
                <div className="flex flex-col gap-4">
                  <div className="flex text-orange-500 gap-0.5">
                    {Array.from({ length: testi.rating }).map((_, rIdx) => (
                      <span key={rIdx} className="text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed italic">
                    "{testi.text}"
                  </p>
                </div>
                <div className="border-t border-zinc-900 mt-6 pt-4 flex flex-col gap-0.5">
                  <span className="text-xs font-display font-extrabold text-white uppercase">{testi.name}</span>
                  <span className="text-[10px] text-zinc-500">{testi.role}</span>
                  <span className="inline-block mt-1 bg-orange-500/10 border border-orange-500/20 text-[9px] font-bold text-orange-500 uppercase rounded px-2 py-0.5 w-fit">
                    Proyek: {testi.project}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. HOME FAQ SECTION ACCORDION PREVIEW */}
      <section className="bg-zinc-950 py-24 border-t border-zinc-900">
        <div className="mx-auto max-w-4xl px-4">
          
          <div className="text-center mb-16">
            <span className="text-xs font-mono tracking-widest text-orange-500 uppercase font-semibold">INFORMASI UMUM</span>
            <h2 className="mt-2 font-display text-2xl md:text-3xl font-black uppercase text-white tracking-tight">
              TANYA JAWAB PRA-SAMPEL
            </h2>
            <div className="mx-auto mt-4 h-1 w-12 bg-orange-600 rounded-full" />
          </div>

          <div className="flex flex-col gap-3">
            {FAQS.slice(0, 3).map((faq) => {
              const isExpanded = expandedFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-lg border border-zinc-900 bg-zinc-900/20 hover:border-orange-500/20 transition-colors"
                >
                  <button
                    onClick={() => setExpandedFaq(isExpanded ? null : faq.id)}
                    className="w-full flex items-center justify-between p-5 text-left text-sm font-bold text-white uppercase font-display cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <HelpCircle className="h-4.5 w-4.5 text-orange-500 shrink-0" />
                      {faq.question}
                    </span>
                    <span className="text-xs text-orange-500 ml-4 font-mono font-black">
                      {isExpanded ? '[-]' : '[+]'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden border-t border-zinc-900 bg-zinc-950/40"
                      >
                        <p className="p-5 text-xs text-zinc-400 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => setActivePage('faq')}
              className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-widest text-[#EA580C] hover:text-orange-400 cursor-pointer"
            >
              Lihat Tanya Jawab Lengkap Kami →
            </button>
          </div>

        </div>
      </section>

      {/* 7. HOME CTA SECTION */}
      <section className="relative overflow-hidden bg-zinc-950 py-24 border-t border-zinc-900">
        
        {/* Abstract design nodes matching construction vibes */}
        <div className="absolute right-0 top-0 -mr-24 -mt-24 h-96 w-96 rounded-full bg-orange-600/5 blur-3xl pointer-events-none" />
        <div className="absolute left-0 bottom-0 -ml-24 -mb-24 h-96 w-96 rounded-full bg-orange-600/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <ShieldCheck className="mx-auto h-12 w-12 text-[#EA580C] mb-6" />
          <h2 className="font-display text-2xl md:text-3xl font-black uppercase text-white tracking-tight">
            KAMI SIAP MELAKUKAN SURVEI GRATIS KE RUMAH ANDA!
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-xs md:text-sm text-zinc-400 leading-relaxed font-sans">
            Tim Tukang Renovasi Tangerang melayani survey pengukuran m2 presisi, konsultasi struktur slab lantai, dan pengajuan detail RAB transparan tanpa dipungut sepeserpun biaya untuk seluruh wilayah Tangerang Selatan.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={formattedWAUrl("Halo admin, saya ingin jadwalkan kunjungan survey lapangan untuk mengukur rumah saya.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-8 py-3.5 text-xs font-display font-black uppercase tracking-widest text-white shadow-lg shadow-orange-950/40 hover:bg-orange-700 transition-colors"
            >
              <Phone className="h-4.5 w-4.5" />
              HUBUNGI ADMIN SURVEI
            </a>
            <button
              onClick={() => setActivePage('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-8 py-3.5 text-xs font-display font-black uppercase tracking-widest text-white hover:border-zinc-700 hover:bg-zinc-950 transition-colors cursor-pointer"
            >
              Isi Form Online
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
