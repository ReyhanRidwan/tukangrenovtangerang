/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Quote, Eye, Target, Sparkles, Building, HardHat, ShieldAlert, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGES } from '../constants/images';

export default function AboutUs() {
  const visionMissionVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (custom: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: custom * 0.2, duration: 0.5, ease: 'easeOut' }
    })
  };

  return (
    <div id="about-page" className="w-full">
      
      {/* 1. Page Header Section */}
      <section className="bg-zinc-950 border-b border-zinc-900 py-16 px-4">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-xs font-mono font-extrabold tracking-widest text-[#EA580C] uppercase">
            INTEGRITAS KAMI
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            TENTANG TUKANG RENOVASI TANGERANG
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-xs text-zinc-400 leading-relaxed font-sans">
            Mengenal komitmen kami terhadap setiap bata yang dipasang dan setiap fondasi yang kami galian.
          </p>
        </div>
      </section>

      {/* 2. CEO & Founder Profil Section (1 person focus as requested) */}
      <section className="py-24 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Foto Founder artistik (Kiri lg) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-5 relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 shadow-xl"
            >
              <img
                src={IMAGES.about.founder}
                alt="Ir. Hendra Wijaya - CEO & Founder Tukang Renovasi Tangerang"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center transform transition-transform duration-700 hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
              
              {/* Overlay brand badge */}
              <div className="absolute bottom-6 left-6 right-6 z-10 rounded-xl bg-zinc-950/90 border border-zinc-800 p-4 backdrop-blur-md">
                <span className="block text-[10px] font-mono font-black tracking-widest text-orange-500 uppercase">FOUNDER & CEO</span>
                <span className="block text-sm font-display font-black text-white uppercase mt-0.5">Ir. Hendra Wijaya, S.T.</span>
                <span className="block text-[10px] text-zinc-500 mt-1">Ikatan Arsitek Indonesia (IAI) & Sipil</span>
              </div>
            </motion.div>

            {/* Quote dan rincian visi pribadi (Kanan lg) */}
            <div className="lg:col-span-7 flex flex-col justify-center gap-6">
              <span className="text-xs font-mono font-extrabold tracking-widest text-orange-500 uppercase">PESAN UTAMA FOUNDER</span>
              <h2 className="font-display text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                "DI SINI, KAMI TIDAK SEKERDAR MENUMPANG BATA."
              </h2>
              
              <div className="relative bg-zinc-900/30 border-l-4 border-orange-600 rounded-r-xl p-5 md:p-6 shadow-md">
                <Quote className="absolute top-4 right-4 h-10 w-10 text-orange-600/5 pointer-events-none" />
                <p className="text-xs sm:text-sm text-zinc-300 italic leading-relaxed font-sans">
                  "Sebuah rumah bukan hanya pelindung dari hujan dan panas bumi. Rumah adalah tempat tumbuh kembang generasi, benteng kedamaian jiwa tempat Anda berteduh melepas penat lelah harian. Karena itu, pilar struktur kolom beton, keakuratan tulangan angkur baja, hingga rembesan terkecil plafon kami perlakukan sebagai taruhan reputasi seumur hidup."
                </p>
                <span className="block mt-4 text-xs font-mono font-bold text-orange-500">— Ir. Hendra Wijaya</span>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Sejak didirikan di Pamulang, Tangerang Selatan, kami telah bertumbuh dari tim pengerjaan borongan renovasi skala kecil hingga mengelola puluhan pembangunan rumah komprehensif dua lantai dan mezzanine dengan komitmen kerja sipil tak tertandingi. Seluruh tim tukang kami dilatih memiliki kedisiplinan kerja, kejujuran bahan, dan kerapihan finishing.
              </p>

              {/* Founder metrics */}
              <div className="grid grid-cols-3 gap-4 border-t border-zinc-900 pt-6 mt-2">
                <div>
                  <span className="block text-2xl font-display font-black text-white">15+</span>
                  <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Tahun Pengalaman</span>
                </div>
                <div>
                  <span className="block text-2xl font-display font-black text-white">180+</span>
                  <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Rumah Kokoh</span>
                </div>
                <div>
                  <span className="block text-2xl font-display font-black text-white">100%</span>
                  <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Garansi Puas AMAN</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 3. Visi & Misi Section (Animated Icons appearing one by one) */}
      <section className="py-24 bg-zinc-900/20 border-y border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Visual team image on the left with fixed ratio placeholder */}
            <div className="lg:col-span-5 relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-800 border border-zinc-900">
              <img
                src={IMAGES.about.team}
                alt="Tim Sipil Konstruksi Tukang Renovasi Tangerang di Lapangan"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-50" />
            </div>

            {/* Misi items rendered cleanly utilizing stagger index variants */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              <div className="mb-4">
                <span className="text-xs font-mono font-extrabold tracking-widest text-[#EA580C] uppercase">PRINSIP KERJA METODIK</span>
                <h2 className="mt-1 font-display text-2xl font-black uppercase text-white tracking-tight">
                  TATA INTEGRITAS VISI & MISI KAMI
                </h2>
              </div>

              {/* Visi Block */}
              <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-orange-500 font-extrabold uppercase mb-2">
                  <Eye className="h-4 w-4" />
                  VISI UTAMA:
                </span>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  Menjadi kontraktor spesialis bangun baru dan renovasi perumahan sipil terbaik serta paling diandalkan di seluruh wilayah Tangerang Selatan, dengan komitmen pada hasil struktural kokoh bergaransi resmi dan estetika tata ruang modern yang fungsional.
                </p>
              </div>

              {/* Misi List with structured incremental delay indices */}
              <div className="flex flex-col gap-3">
                <span className="block text-[10px] font-mono tracking-widest font-bold text-zinc-500 uppercase mt-2">
                  MISI KONSTRUKSI (STAGGERED):
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  
                  {/* Misi item 1 */}
                  <motion.div
                    custom={1}
                    variants={visionMissionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="p-4 bg-zinc-950 border border-zinc-900 rounded-lg flex gap-3 items-start hover:border-orange-500/10 transition-colors"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-orange-600/10 border border-orange-500/20 text-orange-500 font-mono text-xs font-bold">
                      1
                    </div>
                    <div>
                      <span className="block text-xs font-display font-extrabold text-white uppercase mb-1">Akurasi Struktural Sipil</span>
                      <span className="block text-[11px] text-zinc-400 leading-relaxed">Pondasi cakar ayam ganda galian presisi murni tanpa mark-up ketebalan besi besi ulir SNI.</span>
                    </div>
                  </motion.div>

                  {/* Misi item 2 */}
                  <motion.div
                    custom={2}
                    variants={visionMissionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="p-4 bg-zinc-950 border border-zinc-900 rounded-lg flex gap-3 items-start hover:border-orange-500/10 transition-colors"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-orange-600/10 border border-orange-500/20 text-orange-500 font-mono text-xs font-bold">
                      2
                    </div>
                    <div>
                      <span className="block text-xs font-display font-extrabold text-white uppercase mb-1">Transparansi Penawaran</span>
                      <span className="block text-[11px] text-zinc-400 leading-relaxed">Penyusunan Rincian Anggaran Biaya (RAB) terbuka m2 detail tanpa biaya tidak terduga.</span>
                    </div>
                  </motion.div>

                  {/* Misi item 3 */}
                  <motion.div
                    custom={3}
                    variants={visionMissionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="p-4 bg-zinc-950 border border-zinc-900 rounded-lg flex gap-3 items-start hover:border-orange-500/10 transition-colors"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-orange-600/10 border border-orange-500/20 text-orange-500 font-mono text-xs font-bold">
                      3
                    </div>
                    <div>
                      <span className="block text-xs font-display font-extrabold text-white uppercase mb-1">Keandalan Lapangan</span>
                      <span className="block text-[11px] text-zinc-400 leading-relaxed">Disiplin timeline Kurva-S dengan dukungan update progress berkala foto lewat WhatsApp harian.</span>
                    </div>
                  </motion.div>

                  {/* Misi item 4 */}
                  <motion.div
                    custom={4}
                    variants={visionMissionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="p-4 bg-zinc-950 border border-zinc-900 rounded-lg flex gap-3 items-start hover:border-orange-500/10 transition-colors"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-orange-600/10 border border-orange-500/20 text-orange-500 font-mono text-xs font-bold">
                      4
                    </div>
                    <div>
                      <span className="block text-xs font-display font-extrabold text-white uppercase mb-1">Inovasi Energi Hijau</span>
                      <span className="block text-[11px] text-zinc-400 leading-relaxed">Penerapan rancang cross ventilation udara sejuk serta tata masuk pantulan sinar matahari alami.</span>
                    </div>
                  </motion.div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
