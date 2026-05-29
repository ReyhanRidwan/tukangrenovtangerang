/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CornerDownRight, CheckCircle2, Building, Calendar, Wallet, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS } from '../data';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import ProjectCarousel from '../components/ProjectCarousel';

export default function Projects() {
  const waLink = "https://wa.me/6281388671185?text=Halo%20Tukang%20Renovasi%20Tangerang%2C%20saya%20melihat%20portofolio%20proyek%20Anda%20dan%20tertarik%20bertanya%20mengenai%20layanan%20konstruksi.";

  return (
    <div id="projects-page" className="w-full">
      
      {/* 1. Header: Full orange background (#EA580C) with glowing blur effects */}
      <section className="relative overflow-hidden bg-[#EA580C] py-20 px-4">
        
        {/* Glow nodes */}
        <div className="absolute top-1/2 left-1/3 h-72 w-72 -translate-y-1/2 rounded-full bg-amber-400 opacity-30 blur-3xl pointer-events-none" />
        <div className="absolute right-10 bottom-0 h-48 w-48 rounded-full bg-black opacity-20 blur-2xl pointer-events-none" />
        
        <div className="relative z-10 mx-auto max-w-7xl text-center">
          <span className="text-xs font-mono font-black tracking-widest text-zinc-950 uppercase bg-white/20 px-3 py-1 rounded-full">
            REALISASI PEMBANGUNAN NYATA
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
            PORTOFOLIO PROYEK TERPILIH
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-xs sm:text-sm text-amber-50 leading-relaxed font-medium">
            Membangun rasa aman dengan transparansi hasil kerja. Lihat perbandingan langsung kondisi lapangan sebelum vs sesudah pengerjaan struktural kami.
          </p>
        </div>
      </section>

      {/* 2. Daftar proyek (3 Projects with specified Left Info / Right Visual layout) */}
      <section className="py-24 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col gap-32">
            {PROJECTS.map((project, idx) => {
              const isEven = idx % 2 === 1; // We can keep uniform left/right or slight offset for rhythm, but the prompt says: "Info Proyek (Kiri/Desktop) dan Visual (Kanan/Desktop)" so we'll enforce that layout!
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.7 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
                >
                  
                  {/* LEFT COLUMN: Info Proyek (Desktop) */}
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    
                    {/* Project Category Tag */}
                    <div className="flex items-center gap-2">
                      <span className="inline-block h-2 w-2 rounded-full bg-orange-500" />
                      <span className="text-xs font-mono tracking-widest text-[#EA580C] font-extrabold uppercase">
                        {project.category}
                      </span>
                    </div>

                    {/* Project Title */}
                    <h2 className="font-display text-xl sm:text-2xl font-black uppercase text-white tracking-tight">
                      {project.name}
                    </h2>

                    {/* Metadata boxes */}
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      <div className="flex items-center gap-2 rounded-lg bg-zinc-900 border border-zinc-800 p-3">
                        <MapPin className="h-4 w-4 text-orange-500 shrink-0" />
                        <div className="overflow-hidden">
                          <span className="block text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Lokasi</span>
                          <span className="text-[11px] text-white font-semibold truncate block">{project.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-zinc-900 border border-zinc-800 p-3">
                        <Wallet className="h-4 w-4 text-orange-500 shrink-0" />
                        <div>
                          <span className="block text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Nilai Kontrak</span>
                          <span className="text-[11px] text-white font-semibold block">{project.cost}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-zinc-900 border border-zinc-800 p-3">
                        <Calendar className="h-4 w-4 text-orange-500 shrink-0" />
                        <div>
                          <span className="block text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Durasi Kerja</span>
                          <span className="text-[11px] text-white font-semibold block">{project.duration}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-zinc-900 border border-zinc-800 p-3">
                        <Building className="h-4 w-4 text-orange-500 shrink-0" />
                        <div>
                          <span className="block text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Struktur</span>
                          <span className="text-[11px] text-white font-semibold block">Selesai 100%</span>
                        </div>
                      </div>
                    </div>

                    {/* Challenge & Solution (MUST be short and italicised) */}
                    <div className="flex flex-col gap-4 border-l-2 border-orange-600/30 pl-4 mt-2">
                      <div>
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-zinc-500 font-bold uppercase mb-1">
                          <CornerDownRight className="h-3 w-3 text-orange-500" />
                          Tantangan Lapangan:
                        </span>
                        <p className="text-xs text-zinc-400 italic leading-relaxed">
                          "{project.challenge}"
                        </p>
                      </div>

                      <div>
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-[#EA580C] font-bold uppercase mb-1">
                          <CheckCircle2 className="h-3 w-3 text-[#EA580C]" />
                          Solusi Cerdas Kami:
                        </span>
                        <p className="text-xs text-zinc-300 italic leading-relaxed">
                          "{project.solution}"
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* RIGHT COLUMN: Visual Proyek (Before-After & Auto-Slide Carousel stacked) */}
                  <div className="lg:col-span-7 flex flex-col gap-6 w-full">
                    
                    {/* Before after sliding comparison */}
                    <div>
                      <span className="block text-[10px] font-mono font-bold tracking-widest text-zinc-500 uppercase mb-2">
                        I. Geser Perbandingan Sebelum & Sesudah:
                      </span>
                      <BeforeAfterSlider
                        beforeSrc={project.beforeImg}
                        afterSrc={project.afterImg}
                        id={`projects-ba-${project.id}`}
                      />
                    </div>

                    {/* Auto-Slide Carousel gallery */}
                    <div>
                      <span className="block text-[10px] font-mono font-bold tracking-widest text-[#EA580C] uppercase mb-2">
                        II. Detil Sudut Pengerjaan Finishing (Auto-Slide 3s):
                      </span>
                      <ProjectCarousel
                        images={project.gallery}
                        id={`projects-carousel-${project.id}`}
                      />
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3. CTA Section dipaling bawah */}
      <section className="relative overflow-hidden bg-zinc-950 py-24 border-t border-zinc-900">
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#EA580C_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <span className="text-xs font-mono font-extrabold tracking-widest text-orange-500 uppercase">
            MULAI PROYEK ANDA SEBELUM TAHAP SELANJUTNYA
          </span>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl font-black uppercase text-white tracking-tight leading-tight">
            INGIN RUMAH ANDA SEBAGUS DAN SEKUAT PORTOFOLIO DI ATAS?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
            Komitmen kami adalah keandalan struktural dan hasil akhir estetis berkelas tinggi. Amankan antrean tanggal survei gratis Anda sekarang bersama arsitek lapangan kami.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-orange-600 px-8 py-4 text-xs font-display font-black uppercase tracking-widest text-white shadow-lg shadow-orange-950/30 hover:bg-orange-700 transition"
            >
              <Phone className="h-4.5 w-4.5" />
              HUBUNGI TIM TEKNIS KAMI
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
