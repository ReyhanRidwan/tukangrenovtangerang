/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home as HomeIcon, Wrench, PenTool, Cpu, CheckCircle2, ArrowRight, ShieldCheck, MailOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../data';

export default function Services() {
  const waLink = "https://wa.me/6281388671185?text=Halo%20Tukang%20Renovasi%20Tangerang%2C%20saya%20tertarik%20dengan%20layanan%20konstruksi%20Anda.%20Bisa%20tolong%20jelaskan%20mekanisme%20kerjanya%3F";

  // Dynamic icon mapper matching the icon string name
  const renderIcon = (name: string) => {
    const iconClass = "h-6 w-6 text-orange-500 shrink-0";
    switch (name) {
      case 'Home':
        return <HomeIcon className={iconClass} />;
      case 'Wrench':
        return <Wrench className={iconClass} />;
      case 'PenTool':
        return <PenTool className={iconClass} />;
      case 'Cpu':
        return <Cpu className={iconClass} />;
      default:
        return <HomeIcon className={iconClass} />;
    }
  };

  return (
    <div id="services-page" className="w-full">
      
      {/* 1. Page Header Section */}
      <section className="bg-zinc-950 border-b border-zinc-900 py-16 px-4">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-xs font-mono font-extrabold tracking-widest text-[#EA580C] uppercase">
            LAYANAN SPESIALIS KONSTRUKSI
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            SPESIFIKASI LAYANAN UTAMA KAMI
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-xs text-zinc-400 leading-relaxed font-sans">
            Setiap pengerjaan diawasi langsung oleh Mandor Senior dan Arsitek perencana untuk garansi kekuatan struktur dan kerapihan pengerjaan interior.
          </p>
        </div>
      </section>

      {/* 2. Services Grid Layout (2 columns, elegant card sizes with heavy hover shadows) */}
      <section className="py-24 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {SERVICES.map((srv, index) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-900/15 transition-all duration-300 hover:border-orange-500/45 hover:bg-zinc-900/30 hover:shadow-[0_20px_50px_rgba(234,88,12,0.08)]"
              >
                {/* Image Container with precise aspect ratios & lightweight backgrounds as placeholder before load */}
                <div className="relative aspect-video w-full overflow-hidden bg-zinc-800">
                  <img
                    src={srv.image}
                    alt={`${srv.title} - Tukang Renovasi Tangerang`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent opacity-60" />
                  
                  {/* Floating Action icon wrapper */}
                  <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2.5 rounded-xl bg-zinc-950/95 border border-zinc-800 px-3.5 py-1.5 shadow-lg">
                    {renderIcon(srv.iconName)}
                    <span className="text-[10px] font-mono font-black tracking-widest text-[#EA580C] uppercase">
                      SPESIALISASI {index + 1}
                    </span>
                  </div>
                </div>

                {/* Content Block */}
                <div className="p-6 md:p-8 flex flex-col justify-between flex-1 gap-6">
                  <div className="flex flex-col gap-4">
                    <h2 className="font-display text-xl font-black uppercase text-white tracking-wide">
                      {srv.title}
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                      {srv.description}
                    </p>

                    {/* Features checklist (Bullet Points on Orange colors) */}
                    <div className="border-t border-zinc-900 pt-4 mt-2">
                      <span className="block text-[10px] font-mono font-bold tracking-widest text-zinc-500 uppercase mb-3">
                        STANDAR PENGERJAAN TEKNIS KAMI:
                      </span>
                      <ul className="flex flex-col gap-3">
                        {srv.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300 font-sans leading-relaxed">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-500 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Consulting action tag */}
                  <div className="border-t border-zinc-900/60 pt-5 mt-auto flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4.5 w-4.5 text-orange-500" />
                      <span className="text-[10px] text-zinc-500 tracking-wider">Bergaransi Resmi SPK</span>
                    </div>
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-display font-extrabold uppercase tracking-widest text-[#EA580C] hover:text-orange-400"
                    >
                      KONSULTASI SPESIALIS <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Global Services CTA */}
      <section className="bg-zinc-900/30 py-24 border-t border-zinc-900">
        <div className="mx-auto max-w-4xl px-4 text-center flex flex-col items-center gap-6">
          <MailOpen className="h-10 w-10 text-orange-500" />
          <h2 className="font-display text-2xl font-black uppercase text-white tracking-tight">
            BUTUH PEKERJAAN DESAIN & STRUKTUR KHUSUS?
          </h2>
          <p className="max-w-xl text-xs text-zinc-400 leading-relaxed font-sans">
            Apabila Anda memiliki rincian kerja spesifik dari arsitek lain, kami siap membaca dokumen Gambar Kerja (DED) Anda dan mengkonversi rincian tersebut ke struktur harga terhemat berdasar hitungan harga grosir kami.
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-orange-600 px-8 py-3.5 text-xs font-display font-black uppercase tracking-widest text-white shadow-lg hover:bg-orange-700 transition"
          >
            HUBUNGI ESTIMATOR KAMI NOW →
          </a>
        </div>
      </section>

    </div>
  );
}
