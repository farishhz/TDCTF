"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, HelpCircle, ShieldAlert } from "lucide-react"

interface FaqItem {
  question: string
  answer: string
  category?: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    category: "PARTISIPASI",
    question: "Siapa saja yang berhak mengikuti kompetisi TDCTF?",
    answer:
      "TDCTF terbuka untuk pelajar (SMA/SMK), mahasiswa, dan komunitas keamanan siber di seluruh Indonesia. Kompetisi ini bertujuan mengasah keterampilan praktis ethical hacking dalam lingkungan yang kompetitif, aman, dan edukatif.",
  },
  {
    category: "TIM & ANGGOTA",
    question: "Berapa jumlah anggota dalam satu tim?",
    answer:
      "Peserta dapat bertanding secara solo (1 orang) atau membentuk tim hingga maksimal 3 orang anggota. Satu akun hanya boleh terdaftar dalam satu tim selama kompetisi berlangsung.",
  },
  {
    category: "INFRASTRUKTUR",
    question: "Bagaimana cara kerja container on-demand (tdctl)?",
    answer:
      "Untuk tantangan kategori Web Exploitation, Pwn, atau Cloud, platform menyediakan tombol 'Spawn Instance'. Sistem orkestrasi tdctl akan membuat sandbox container terisolasi secara otomatis dengan batas waktu tertentu, menjamin lingkungan target yang bersih dan tidak terganggu peserta lain.",
  },
  {
    category: "FLAG FORMAT",
    question: "Apa format flag resmi kompetisi TDCTF?",
    answer:
      "Format flag standar adalah TDCTF{s0m3_s3cr3t_fl4g_h3r3}. Flag bersifat case-sensitive. Pastikan memasukkan seluruh teks flag termasuk kurung kurawal tanpa menambahkan spasi atau karakter tak terlihat di awal/akhir.",
  },
  {
    category: "ETIKA & RULES",
    question: "Apakah diperbolehkan melakukan brute-force atau DDoS?",
    answer:
      "DILARANG KERAS. Segala bentuk serangan DoS/DDoS terhadap infrastruktur platform, automated aggressive brute-force tanpa petunjuk soal, pembagian flag antar tim (collusion), atau penyerangan terhadap instansiasi peserta lain akan dikenai sanksi diskualifikasi permanen.",
  },
  {
    category: "WRITEUP",
    question: "Apakah peserta diwajibkan mengumpulkan writeup solusi?",
    answer:
      "Ya, tim peringkat atas (Top Scoreboard) wajib mengirimkan laporan writeup pemecahan soal setelah waktu kompetisi berakhir. Laporan harus memuat metodologi, payload, dan konsep eksploitasi yang digunakan sebagai syarat validasi skor akhir.",
  },
  {
    category: "BIAYA",
    question: "Apakah partisipasi di TDCTF dipungut biaya pendaftaran?",
    answer:
      "Tidak! TDCTF diselenggarakan oleh SMK Negeri 8 Jakarta secara GRATIS (100% Free of Charge) sebagai bentuk pengabdian dan kontribusi nyata terhadap akselerasi talenta keamanan siber muda Indonesia.",
  },
]

export default function PinakaFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-24">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/40 border border-amber-500/30 mb-3">
            <span className="font-cinzel text-xs tracking-[0.25em] text-amber-300 font-bold uppercase">
              IV. RULES OF ENGAGEMENT
            </span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-5xl font-black tracking-widest text-gold-gradient uppercase mb-4">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-4" />
          <p className="font-garamond italic text-base sm:text-xl text-amber-200/80 max-w-2xl mx-auto">
            Segala informasi penting mengenai regulasi, mekanisme target, dan tata tertib arena pertarungan TDCTF.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="overflow-hidden rounded-2xl bg-[#0f0a06]/90 border border-amber-600/30 transition-all duration-300 hover:border-amber-500/60 shadow-md"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <span className="font-cinzel text-xs font-bold text-amber-400/80 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/40">
                      Q{index + 1}
                    </span>
                    <span className="font-cinzel text-sm sm:text-base font-bold text-amber-100 tracking-wide">
                      {item.question}
                    </span>
                  </div>
                  <div
                    className={`w-7 h-7 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? "rotate-180 bg-amber-500/30 text-amber-200" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-amber-900/30 text-xs sm:text-sm text-amber-200/75 leading-relaxed font-sans">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
