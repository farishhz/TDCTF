import type { Step } from 'react-joyride'
import type { VisualNovelStepData } from '../components/tour/VisualNovelTourTooltip'

export const CHALLENGE_TOUR_VERSION = 5
export const CHALLENGE_TOUR_RESTART_EVENT = 'challenge-tour-restart'

export type TourStepWithVN = Step & {
  data?: VisualNovelStepData
}

export function buildChallengeTourSteps(): TourStepWithVN[] {
  return [
    {
      target: 'body',
      title: 'Gerbang Tantangan Terbuka',
      content:
        'Salam, kesatria siber! Aku Sri Rama, penjaga busur sakti Pinaka. Selamat datang di arena pertarungan TDCTF. Izinkan aku memandumu mengenali setiap sudut gelanggang ini sebelum kau mulai bertempur!',
      placement: 'center',
      disableBeacon: true,
      data: {
        speaker: 'Sri Rama',
        speakerRole: 'Guardian of Pinaka',
        avatar: '/assets/dialogchar/rama_welcome.webp',
        theme: 'rama',
      },
    },
    {
      target: '[data-tour="challenge-page-tabs"]',
      title: 'Navigasi Mode Arena',
      content:
        'Di sini kamu dapat beralih antara Challenges (latihan bebas) dan Events khusus dengan batas waktu. Panel ini akan tetap mengikutimu saat layar digulir.',
      placement: 'right',
      data: {
        speaker: 'Sri Rama',
        speakerRole: 'Guardian of Pinaka',
        avatar: '/assets/dialogchar/rama_explain.webp',
        theme: 'rama',
      },
    },
    {
      target: '[data-tour="challenge-event-selector"]',
      title: 'Pemilihan Gelanggang',
      content:
        'Pilih medan pertempuranmu: All, Main, atau turnamen tertentu. Gunakan tombol panah di samping jika terdapat banyak gelanggang aktif.',
      placement: 'bottom',
      data: {
        speaker: 'Sri Rama',
        speakerRole: 'Guardian of Pinaka',
        avatar: '/assets/dialogchar/rama_explain.webp',
        theme: 'rama',
      },
    },
    {
      target: '[data-tour="challenge-filter-bar"]',
      title: 'Pusat Kendali Arena',
      content:
        'Bilah atas ini memudahkanmu menata arena: pilah event di sisi kiri, serta tombol clear, sort urutan, dan pengaturan tampilan di sisi kanan.',
      placement: 'bottom',
      data: {
        speaker: 'Sri Rama',
        speakerRole: 'Guardian of Pinaka',
        avatar: '/assets/dialogchar/rama_explain.webp',
        theme: 'rama',
      },
    },
    {
      target: '[data-tour="challenge-sidebar-filters"]',
      title: 'Sidebar Penyaring Taktis',
      content:
        'Sidebar ini adalah kompas strategimu. Gunakan untuk pencarian instan, filter status solve, jenis fitur, tingkat kesulitan, hingga kategori soal.',
      placement: 'right',
      data: {
        speaker: 'Sri Rama',
        speakerRole: 'Guardian of Pinaka',
        avatar: '/assets/dialogchar/rama_focused.webp',
        theme: 'rama',
      },
    },
    {
      target: '[data-tour="challenge-sidebar-search-filter"]',
      title: 'Pencarian Secepat Kilat',
      content:
        'Cari tantangan berdasarkan judul atau kata kunci di sini. Tip kesatria: tekan tombol "/" di keyboard kapan saja untuk membuka pencarian kilat!',
      placement: 'right',
      data: {
        speaker: 'Sri Rama',
        speakerRole: 'Guardian of Pinaka',
        avatar: '/assets/dialogchar/rama_focused.webp',
        theme: 'rama',
      },
    },
    {
      target: '[data-tour="challenge-sidebar-status-filter"]',
      title: 'Status Penaklukan',
      content:
        'Pilah tantangan antara Unsolved (belum terpecahkan) atau Solved (telah kamu taklukkan) dengan satu sentuhan tanpa perlu membuka dropdown.',
      placement: 'right',
      data: {
        speaker: 'Sri Rama',
        speakerRole: 'Guardian of Pinaka',
        avatar: '/assets/dialogchar/rama_focused.webp',
        theme: 'rama',
      },
    },
    {
      target: '[data-tour="challenge-sidebar-feature-filter"]',
      title: 'Fitur Khusus Tantangan',
      content:
        'Saring tantangan berdasarkan mekanisme unik: Tasks berantai, Service container aktif, Flag dinamis, hingga tantangan koordinat Geo.',
      placement: 'right',
      data: {
        speaker: 'Sri Rama',
        speakerRole: 'Guardian of Pinaka',
        avatar: '/assets/dialogchar/rama_explain.webp',
        theme: 'rama',
      },
    },
    {
      target: '[data-tour="challenge-sidebar-difficulty-filter"]',
      title: 'Tingkat Bahaya Tantangan',
      content:
        'Ukur batas kemampuanmu! Mulai dari Easy untuk pemanasan, taklukkan Medium, hingga tantang Hard dan tingkat Impossible.',
      placement: 'right',
      data: {
        speaker: 'Sri Rama',
        speakerRole: 'Guardian of Pinaka',
        avatar: '/assets/dialogchar/rama_focused.webp',
        theme: 'rama',
      },
    },
    {
      target: '[data-tour="challenge-sort-toggle"]',
      title: 'Pengurutan Waktu',
      content:
        'Ubah urutan penyajian antara urutan bawaan atau urutan rilis terbaru (Newest First) agar tidak ketinggalan soal baru.',
      placement: 'bottom',
      data: {
        speaker: 'Sri Rama',
        speakerRole: 'Guardian of Pinaka',
        avatar: '/assets/dialogchar/rama_explain.webp',
        theme: 'rama',
      },
    },
    {
      target: '[data-tour="challenge-layout-toggle"]',
      title: 'Formasi Tampilan Grid',
      content:
        'Sesuaikan formasi layar sesuai seleramu: mode grup per kategori, mode ringkas, atau tata letak padat (compact).',
      placement: 'bottom',
      data: {
        speaker: 'Sri Rama',
        speakerRole: 'Guardian of Pinaka',
        avatar: '/assets/dialogchar/rama_explain.webp',
        theme: 'rama',
      },
    },
    {
      target: '[data-tour="challenge-filter-settings"]',
      title: 'Konfigurasi Lanjutan',
      content:
        'Buka menu ini untuk menyembunyikan soal maintenance, menyalakan tanda solve tim, atau mengulang kembali panduan Visual Novel ini kapan pun.',
      placement: 'bottom',
      data: {
        speaker: 'Sri Rama',
        speakerRole: 'Guardian of Pinaka',
        avatar: '/assets/dialogchar/rama_impressed.webp',
        theme: 'rama',
      },
    },
    {
      target: '[data-tour="challenge-card"]',
      title: 'Benteng Alengka Menantangmu!',
      content:
        'Hahaha! Berani sekali kau melangkah sejauh ini, fana! Buka kartu tantangan ini, serahkan benderamu, dan buktikan apakah kau pantas berdiri di hadapanku!',
      placement: 'top',
      spotlightClicks: true,
      data: {
        speaker: 'Rahwana (Ravana)',
        speakerRole: 'Overlord of Alengka',
        avatar: '/assets/dialogchar/ravana_boss.webp',
        theme: 'ravana',
      },
    },
  ]
}

export function getAvailableChallengeTourSteps(steps: TourStepWithVN[]): TourStepWithVN[] {
  if (typeof document === 'undefined') return []

  return steps.filter((step) => {
    if (step.target === 'body') return true
    if (typeof step.target !== 'string') return false
    return Boolean(document.querySelector(step.target))
  })
}
