/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MapPin, Mail, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  setActivePage: (p: PageId) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const address = "Pamulang, Jl. Rajawali No.29 Blok B3, RT.003/RW.09, Bakti Jaya, Kec. Setu, Kota Tangerang Selatan, Banten 15315";
  const phone = "+62 813-8867-1185";
  const waLink = "https://wa.me/6281388671185?text=Halo%20Tukang%20Renovasi%20Tangerang%2C%20saya%20tertarik%20untuk%20konsultasi%20mengenai%20proyek%20konstruksi.";
  
  const quickLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Proyek Portofolio' },
    { id: 'services', label: 'Layanan Konstruksi' },
    { id: 'about', label: 'Tentang Kami' },
    { id: 'faq', label: 'Tanya Jawab (FAQ)' },
    { id: 'contact', label: 'Hubungi Kontak' }
  ];

  return (
    <footer className="border-t border-zinc-900 bg-zinc-950 text-zinc-400 font-sans">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          
          {/* Col 1: Brand & Promo */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <button
              onClick={() => setActivePage('home')}
              className="text-left font-display group focus:outline-none"
            >
              <span className="text-xl font-black uppercase tracking-wider text-white">
                TUKANG<span className="text-orange-500">RENOVASI</span>
              </span>
              <span className="block text-xs font-mono tracking-widest text-zinc-500">
                TANGERANG SELATAN
              </span>
            </button>
            <p className="text-sm leading-relaxed text-zinc-400">
              Mitra konstruksi terbaik Anda di Pamulang & Tangerang Selatan. Kami dipercaya untuk mewujudkan proyek bangun baru, renovasi rumah tinggal, arsitektur interior, serta pekerjaan sipil berkualitas tinggi dengan garansi pemeliharaan resmi, presisi tinggi, dan ketepatan timeline.
            </p>
            <div className="flex items-center gap-2 text-xs text-zinc-300 font-semibold bg-zinc-900 border border-zinc-800 rounded-lg p-3 w-fit">
              <ShieldCheck className="h-4.5 w-4.5 text-orange-500" />
              <span>GARANSI HASIL KONSTRUKSI 100% AMAN & RAWAN KEBOCORAN</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-white">
              Navigasi Cepat
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => setActivePage(link.id)}
                    className="flex items-center gap-1.5 text-zinc-400 hover:text-orange-500 transition-colors focus:outline-none text-left"
                  >
                    <ArrowRight className="h-3 w-3 text-orange-600" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-widest text-white">
              Sekretariat Kantor
            </h3>
            <ul className="flex flex-col gap-4 text-sm leading-relaxed">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-orange-500 mt-0.5" />
                <span className="text-xs text-zinc-400">
                  {address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-orange-500 shrink-0" />
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-500 transition-colors font-mono font-semibold text-zinc-200 text-xs"
                >
                  {phone} (Hubungi via WA)
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-orange-500 shrink-0" />
                <span className="font-mono text-xs">kontak@tukangrenovasitangerang.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-orange-500 shrink-0" />
                <span className="text-xs">Senin - Sabtu: 08:00 - 17:00 WIB</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <p>© {currentYear} Tukang Renovasi Tangerang. Hak Cipta Dilindungi Undang-Undang.</p>
          <p className="flex items-center gap-1.5 text-zinc-500">
            <span>Built by Google AI Studio Build</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
