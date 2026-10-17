# Visual Novel Tour SFX (Sound Effects)

Folder ini menyimpan seluruh aset audio sound effect untuk panduan Visual Novel (VN) di halaman Challenges. Semua phase dialog kini telah memiliki efek suara tematiknya masing-masing:

| Phase | File Audio | Sumber | Deskripsi & Trigger |
| :---: | :--- | :--- | :--- |
| **01** | `welcome1.mp3` | User Asset | Sambutan agung Sri Rama membuka gerbang arena TDCTF |
| **02** | `scrollopen2.mp3` | User Asset | Membuka gulungan / navigasi tab Challenges & Events |
| **03** | `flag3.mp3` | User Asset | Menancapkan bendera gelanggang pertempuran (Event Selector) |
| **04** | `vn_explain.wav` | Generated | Tactile HUD switch pusat kendali arena (Sort & settings) |
| **05** | `vn_compass.wav` | Generated | Radar sonar ping kompas taktis (Sidebar filters) |
| **06** | `vn_swift.wav` | Generated | Swift lightning slash (Pencarian kilat shortcut `/`) |
| **07** | `vn_unlock.wav` | Generated | Mechanical shield & lock snap (Status penaklukan Solved) |
| **08** | `vn_cyber.wav` | Generated | Digital terminal cyber pulse (Fitur Docker/Tasks/Geo) |
| **09** | `vn_danger.wav` | Generated | Deep threat battle horn (Tingkat bahaya Easy-Impossible) |
| **10** | `vn_clock.wav` | Generated | Magic hourglass tick (Pengurutan waktu rilis soal) |
| **11** | `vn_grid.wav` | Generated | Tactical formation snap (Tampilan formasi grid layout) |
| **12** | `vn_impressed.wav` | Generated | Golden level-up talisman sparkle (Konfigurasi lanjutan) |
| **13** | `sukuna-laugh-made-with-Voicemod.mp3` | User Asset | **Sukuna Evil Laugh** — Kemunculan Boss Rahwana di kartu tantangan! |

### Cara Mengganti File Audio:
- Jika di masa mendatang ingin mengganti salah satu efek suara di atas, kamu cukup menimpa file bersangkutan dengan file baru bertipe `.mp3` atau `.wav` dengan nama yang sama.
- Pengaturan mapping dan volume terpusat di `src/features/challenges/lib/vn-sounds.ts`.
