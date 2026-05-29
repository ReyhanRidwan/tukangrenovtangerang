/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, ArrowUpRight, Send, CheckCircle2, MessageSquare, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  // Form states
  const [nama, setNama] = useState('');
  const [telepon, setTelepon] = useState('');
  const [alamat, setAlamat] = useState('');
  const [layanan, setLayanan] = useState('Renovasi Rumah');
  const [pesan, setPesan] = useState('');
  
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const officeAddress = "Pamulang, Jl. Rajawali No.29 Blok B3, RT.003/RW.09, Bakti Jaya, Kec. Setu, Kota Tangerang Selatan, Banten 15315";
  const mapGoogleUrl = `https://maps.google.com/?q=${encodeURIComponent(officeAddress)}`;
  const waLink = "https://wa.me/6281388671185?text=Halo%20Tukang%20Renovasi%20Tangerang%2C%20saya%20tertarik%20untuk%20konsultasi%20mengenai%20proyek%20konstruksi.";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nama || !telepon || !pesan) return;

    setLoading(true);

    // Simulate sending progress with high fidelity loaders
    setTimeout(() => {
      setLoading(false);
      setIsSuccess(true);
      
      // Generate automatic WhatsApp message to send direct
      const formText = `Halo Tukang Renovasi Tangerang,\n\nSaya telah mengisi formulir kontak di website:\n- Nama: ${nama}\n- WhatsApp/Telepon: ${telepon}\n- Alamat Rencana/Lokasi: ${alamat || '-'}\n- Jenis Kebutuhan: ${layanan}\n- Rincian Pesan/Uraian: ${pesan}`;
      window.open(`https://wa.me/6281388671185?text=${encodeURIComponent(formText)}`, '_blank');

      // Clear fields
      setNama('');
      setTelepon('');
      setAlamat('');
      setPesan('');
    }, 1500);
  };

  return (
    <div id="contact-page" className="w-full">
      
      {/* 1. Header Section */}
      <section className="bg-zinc-950 border-b border-zinc-900 py-16 px-4">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-xs font-mono font-extrabold tracking-widest text-[#EA580C] uppercase">
            HUBUNGI KAMI SEKARANG
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            PINTU UTAMA KONSULTASI
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-xs text-zinc-400 leading-relaxed font-sans">
            Ada pertanyaan atau ingin menjadwalkan kunjungan tim teknis kami ke lokasi rumah Anda? Silakan isi formulir atau kontak kami di bawah.
          </p>
        </div>
      </section>

      {/* 2. Contact Split Screen content */}
      <section className="py-24 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* LEFT COLUMN: Elegantly Styled Zinc-900 Address and Contacts Details Card */}
            <div className="lg:col-span-5 rounded-2xl bg-zinc-900 border border-zinc-850 p-6 md:p-8 flex flex-col justify-between gap-10 shadow-2xl">
              
              <div className="flex flex-col gap-6">
                <div>
                  <span className="text-xs font-mono tracking-widest text-orange-500 font-extrabold uppercase">TUKANG RENOVASI TANGERANG</span>
                  <h2 className="mt-1 font-display text-xl sm:text-2xl font-black text-white uppercase tracking-tight">INFORMASI KANTOR</h2>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  Kantor teknis kami terletak di daerah Pamulang, Tangerang Selatan. Kami menyambut kunjungan Anda untuk membahas denah dan rendering cetak dengan janjian terlebih dahulu.
                </p>

                {/* Info List */}
                <ul className="flex flex-col gap-6 text-xs text-zinc-300">
                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-600/10 text-[#EA580C] border border-orange-500/20">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block font-display font-extrabold text-white text-[11px] uppercase mb-1">Sekretariat Alamat Fisik</span>
                      <span className="block leading-relaxed text-zinc-400">{officeAddress}</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-600/10 text-[#EA580C] border border-orange-500/20">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block font-display font-extrabold text-white text-[11px] uppercase mb-1">Nomor WhatsApp Resmi</span>
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block font-mono font-bold text-zinc-100 hover:text-orange-500 transition-colors text-[13px] tracking-wide mt-0.5"
                      >
                        +62 813-8867-1185
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-600/10 text-[#EA580C] border border-orange-500/20">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block font-display font-extrabold text-white text-[11px] uppercase mb-1">Surel / Email Korespondensi</span>
                      <span className="block font-mono text-zinc-400">kontak@tukangrenovasitangerang.com</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-600/10 text-[#EA580C] border border-orange-500/20">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block font-display font-extrabold text-white text-[11px] uppercase mb-1">Waktu Pelayanan Operasional</span>
                      <span className="block text-zinc-400">Senin - Sabtu: pukul 08.00 WIB - 17.00 WIB</span>
                      <span className="block text-[10px] text-zinc-500 italic mt-0.5">*Pelayanan konsultasi pesan WA dilayani 24/7 non-stop harian.</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Directly Trigger WhatsApp Link */}
              <div className="border-t border-zinc-800 pt-6 flex flex-col gap-3">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3.5 text-center text-xs font-display font-black uppercase tracking-widest text-white shadow-lg hover:bg-orange-700 transition"
                >
                  <MessageSquare className="h-4 w-4" />
                  KONSULTASI CHAT WHATSAPP
                </a>
              </div>

            </div>

            {/* RIGHT COLUMN: Neat clean submission input form */}
            <div className="lg:col-span-7 rounded-2xl bg-zinc-900/30 border border-zinc-900 p-6 md:p-8 flex flex-col justify-between shadow-lg">
              
              <div className="flex flex-col gap-6">
                <div>
                  <span className="text-xs font-mono tracking-widest text-[#EA580C] font-extrabold uppercase">ONLINE SUBMISSION FORM</span>
                  <h2 className="mt-1 font-display text-xl sm:text-2xl font-black text-white uppercase tracking-tight">KIRIM SPESIFIKASI PROYEK</h2>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-sm">
                  
                  {/* Nama */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="form-nama" className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">Nama Lengkap *</label>
                    <input
                      id="form-nama"
                      type="text"
                      required
                      placeholder="Masukkan nama lengkap Anda..."
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-xs text-white placeholder-zinc-650 transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>

                  {/* Telepon */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="form-telepon" className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">No WhatsApp / Telepon *</label>
                    <input
                      id="form-telepon"
                      type="tel"
                      required
                      placeholder="Contoh: 0812XXXXXXXX..."
                      value={telepon}
                      onChange={(e) => setTelepon(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-xs text-white placeholder-zinc-650 transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>

                  {/* Alamat */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="form-alamat" className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">Alamat Pekerjaan / Lokasi Rumah (Opsional)</label>
                    <input
                      id="form-alamat"
                      type="text"
                      placeholder="Contoh: Serpong, Setu, Pamulang, Ciputat..."
                      value={alamat}
                      onChange={(e) => setAlamat(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-xs text-white placeholder-zinc-650 transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
                    />
                  </div>

                  {/* Jenis Kebutuhan */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="form-layanan" className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">Jenis Layanan Utama</label>
                    <select
                      id="form-layanan"
                      value={layanan}
                      onChange={(e) => setLayanan(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-xs text-zinc-300 transition focus:border-orange-500 focus:outline-none cursor-pointer"
                    >
                      <option value="Renovasi Rumah">Renovasi Rumah Tinggal</option>
                      <option value="Bangun Rumah Baru">Bangun Rumah Baru Dari Nol</option>
                      <option value="Arsitektur & Rendering 3D">Arsitektur & Rendering 3D</option>
                      <option value="Canopy & Carport">Pemasangan Canopy & Carport</option>
                      <option value="Pekerjaan Sipil Lainnya">Pekerjaan Sipil Lainnya</option>
                    </select>
                  </div>

                  {/* Detail Pesan */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="form-pesan" className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">Penjelasan Masalah atau Rencana *</label>
                    <textarea
                      id="form-pesan"
                      required
                      rows={4}
                      placeholder="Jelaskan perkiraan luas, plafon retak, atap bocor atau spesifikasi pilar yang diinginkan..."
                      value={pesan}
                      onChange={(e) => setPesan(e.target.value)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-xs text-white placeholder-zinc-650 transition focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none resize-none"
                    />
                  </div>

                  <AnimatePresence>
                    {isSuccess && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="flex items-center gap-2 p-4 bg-orange-600/10 border border-orange-500/20 text-orange-500 rounded-lg text-xs"
                      >
                        <CheckCircle2 className="h-4.5 w-4.5 shrink-0" />
                        <span>Formulir terkirim! Formulir otomatis diubah untuk dibuka langsung lewat aplikasi WhatsApp Anda.</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 w-full flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-4 text-xs font-display font-black uppercase tracking-widest text-white shadow-lg hover:bg-orange-700 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Kirim Form & Lanjut WA
                      </>
                    )}
                  </button>

                </form>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. Static Google Maps Placeholder with interactively pulsing and bouncy Pin marker */}
      <section className="relative w-full overflow-hidden bg-zinc-950 border-t border-zinc-900 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          
          <div className="text-center mb-10 pt-10">
            <span className="text-xs font-mono font-medium tracking-widest text-[#EA580C] uppercase">PREVIEW LOKASI</span>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-black text-white uppercase tracking-tight">KONTROL LOKASI SEKRETARIAT KAMI</h2>
          </div>

          {/* Map Mockup Container */}
          <div className="relative w-full aspect-video md:aspect-[21/9] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl flex items-center justify-center">
            
            {/* Grid Pattern or Minimal Map Background representing coordinates of Pamulang Map */}
            <div className="absolute inset-0 z-0 opacity-15 bg-[radial-gradient(#EA580C_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
            <div className="absolute inset-0 z-0 bg-gradient-to-tr from-zinc-950 via-zinc-900/40 to-zinc-950" />
            
            {/* Minimal schematic map paths representation */}
            <svg className="absolute inset-0 w-full h-full text-zinc-800 opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,50 L800,200 L1200,50 M300,0 L300,500 L800,600 M600,0 L900,400 L0,300" stroke="currentColor" strokeWidth="2" fill="none" />
              <circle cx="450" cy="220" r="140" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="5" />
            </svg>

            {/* Interactive centered pulsing and bouncy Pin location marker */}
            <div className="relative z-10 flex flex-col items-center gap-2 group">
              
              {/* Outer Pulsing circles */}
              <div className="absolute -top-3 h-14 w-14 -translate-y-1/2">
                <span className="absolute inset-0 rounded-full bg-orange-600/35 opacity-75 ring-4 ring-orange-500 animate-ping" />
              </div>

              {/* Bounding hoverable responsive card pin */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="relative flex h-14 w-10 items-center justify-center cursor-pointer"
              >
                <MapPin className="h-10 w-10 text-orange-500 fill-orange-600/25 drop-shadow-lg" />
              </motion.div>

              {/* Holographic Location details overlay popup card */}
              <div className="absolute top-[55px] z-10 w-64 text-center rounded-xl bg-zinc-950 border border-orange-500/20 p-3 shadow-xl backdrop-blur-md">
                <span className="block text-[10px] font-mono font-black text-[#EA580C] uppercase tracking-widest animate-pulse">Lokasi Kantor Fisik</span>
                <span className="block text-xs font-bold text-white uppercase font-display mt-0.5">Tukang Renovasi Tangerang</span>
                <span className="block text-[9px] text-zinc-400 mt-1.5 leading-relaxed">
                  Bakti Jaya, Kec. Setu, Tangerang Selatan, Banten
                </span>
                
                <a
                  href={mapGoogleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3.5 inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-3 py-1.5 text-[10px] font-display font-extrabold text-white uppercase tracking-wider hover:bg-orange-700 transition"
                >
                  <Compass className="h-3 w-3" />
                  BUKA PETA GOOGLE
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
