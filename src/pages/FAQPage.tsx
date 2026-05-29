/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { HelpCircle, Sparkles, Phone, ArrowUpRight, ChevronDown, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<'semua' | 'layanan' | 'biaya' | 'waktu'>('semua');
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  const categories = [
    { id: 'semua', label: 'SEMUA PERTANYAAN' },
    { id: 'layanan', label: 'LAYANAN & SURVEI' },
    { id: 'biaya', label: 'BIAYA & PEMBAYARAN' },
    { id: 'waktu', label: 'WAKTU & GARANSI' }
  ];

  const filteredFAQS = FAQS.filter(faq => {
    if (activeCategory === 'semua') return true;
    return faq.category === activeCategory;
  });

  const toggleFaq = (id: string) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  const waLink = "https://wa.me/6281388671185?text=Halo%20Tukang%20Renovasi%20Tangerang%2C%20saya%20punya%20pertanyaan%20spesifik%20mengenai%20pengerjaan%20proyek%20saya.";

  return (
    <div id="faq-page" className="w-full">
      
      {/* 1. Header Section */}
      <section className="bg-zinc-950 border-b border-zinc-900 py-16 px-4">
        <div className="mx-auto max-w-7xl text-center">
          <span className="text-xs font-mono font-extrabold tracking-widest text-[#EA580C] uppercase">
            TANYA JAWAB UMUM
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            FAQ & PANDUAN KERJA
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-xs text-zinc-400 leading-relaxed font-sans">
            Temukan jawaban cepat atas pertanyaan mendasar mengenai survei, rincian pembayaran, durasi konstruksi, hingga klaim garansi retensi kami.
          </p>
        </div>
      </section>

      {/* 2. Main FAQ Filter Content */}
      <section className="py-24 bg-zinc-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          
          {/* Filtering buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id as any);
                  setExpandedFaq(null); // Close active when category shifts
                }}
                className={`px-4 py-2 text-[10px] font-display font-extrabold tracking-wider rounded-lg border transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'border-orange-500 bg-orange-600/10 text-orange-500'
                    : 'border-zinc-900 bg-zinc-900/30 text-zinc-400 hover:text-white hover:border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Accordion List */}
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="popLayout">
              {filteredFAQS.map((faq, idx) => {
                const isOpen = expandedFaq === faq.id;
                return (
                  <motion.div
                    key={faq.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="rounded-xl border border-zinc-900 bg-zinc-900/10 transition-colors"
                  >
                    <button
                      id={`faq-btn-${faq.id}`}
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full flex items-center justify-between p-5 text-left text-xs sm:text-sm font-display font-black uppercase text-white tracking-wide cursor-pointer focus:outline-none focus:text-orange-500 group"
                    >
                      <span className="flex items-center gap-3">
                        <HelpCircle className="h-4 w-4 text-orange-500 shrink-0" />
                        <span>{faq.question}</span>
                      </span>
                      <ChevronDown
                        className={`h-4.5 w-4.5 text-orange-500 shrink-0 ml-4 transition-transform ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="overflow-hidden border-t border-zinc-900 bg-zinc-950/40"
                        >
                          <div className="p-5 text-xs text-zinc-400 leading-relaxed font-sans">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {filteredFAQS.length === 0 && (
              <div className="text-center py-12 border border-dashed border-zinc-850 rounded-xl text-zinc-500 text-xs font-mono">
                Tidak ada pertanyaan dengan kategori ini.
              </div>
            )}
          </div>

          {/* Prompt Box */}
          <div className="mt-16 bg-zinc-900/30 border border-orange-500/10 rounded-2xl p-6 md:p-8 text-center flex flex-col items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-widest text-[#EA580C] uppercase">
              <Sparkles className="h-4.5 w-4.5" />
              PERTANYAAN ANDA BELUM TERDAFTAR?
            </span>
            <p className="max-w-md text-xs text-zinc-400 leading-relaxed font-sans">
              Jangan ragu untuk menanyakan kendala khusus, estimasi m2 ruko, renovasi kolam renang privat, atau tantangan tanah urukan langsung kepada tim technical support kami.
            </p>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-600/10 px-6 py-3 text-xs font-display font-bold uppercase tracking-widest text-orange-500 hover:bg-orange-600 hover:text-white hover:border-[#EA580C] transition-all"
            >
              KIRIM WA LANGSUNG KE MANDOR
              <ArrowUpRight className="h-4.5 w-4.5" />
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}
