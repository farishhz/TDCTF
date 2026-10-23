export interface DefaultCategory {
  name: string
  description: string
  icon: string
  color: string
  sort_order: number
}

export interface DefaultSubCategory {
  name: string
  description: string
  sort_order: number
}

export const DEFAULT_DB_CATEGORIES: DefaultCategory[] = [
  { name: 'Intro', description: 'Pengenalan dan tutorial dasar platform.', icon: 'Lightbulb', color: 'gray', sort_order: 1 },
  { name: 'Linux', description: 'Tantangan terkait command line Linux dan administrasi sistem.', icon: 'Terminal', color: 'blue', sort_order: 2 },
  { name: 'Boot To Root', description: 'Tantangan penetrasi dan rooting sistem target.', icon: 'Shield', color: 'red', sort_order: 3 },
  { name: 'Web', description: 'Exploitasi kerentanan aplikasi web (SQLi, XSS, RCE, dll).', icon: 'Globe', color: 'blue', sort_order: 4 },
  { name: 'Forensics', description: 'Analisis paket jaringan, memory dump, file header, dan log.', icon: 'Search', color: 'cyan', sort_order: 5 },
  { name: 'AI', description: 'Prompt injection, jailbreaking, dan eksploitasi model ML.', icon: 'Brain', color: 'indigo', sort_order: 6 },
  { name: 'Osint', description: 'Pencarian informasi berbasis open-source intelligence.', icon: 'Eye', color: 'orange', sort_order: 7 },
  { name: 'Crypto', description: 'Pemecahan sandi, analisis cipher, dan kriptografi.', icon: 'Lock', color: 'yellow', sort_order: 8 },
  { name: 'Reverse', description: 'Analisis binary, decompiling, dan memahami logika aplikasi.', icon: 'Cpu', color: 'purple', sort_order: 9 },
  { name: 'Pwn', description: 'Eksploitasi memory corruption, buffer overflow, dll.', icon: 'Bomb', color: 'red', sort_order: 10 },
  { name: 'Stegnography', description: 'Menemukan informasi tersembunyi di dalam media gambar/audio.', icon: 'Image', color: 'pink', sort_order: 11 },
  { name: 'Misc', description: 'Tantangan umum yang tidak masuk ke kategori khusus.', icon: 'FolderOpen', color: 'emerald', sort_order: 12 },
  { name: 'Blockchain', description: 'Kerentanan smart contract dan ekosistem blockchain.', icon: 'Coins', color: 'yellow', sort_order: 13 },
  { name: 'Network', description: 'Analisis protokol jaringan dan penetrasi server.', icon: 'Network', color: 'blue', sort_order: 14 },
]

export const DEFAULT_DB_SUBCATEGORIES: DefaultSubCategory[] = [
  { name: 'fundamentals', description: 'Konsep dasar dan pengenalan.', sort_order: 1 },
  { name: 'intro', description: 'Tutorial dan walkthrough pengenalan.', sort_order: 2 },
  { name: 'user', description: 'Tantangan level akses user.', sort_order: 3 },
  { name: 'root', description: 'Privilege escalation ke root.', sort_order: 4 },
]

export const DEFAULT_CATEGORY_NAMES: string[] = DEFAULT_DB_CATEGORIES.map(c => c.name)
export const DEFAULT_SUBCATEGORY_NAMES: string[] = DEFAULT_DB_SUBCATEGORIES.map(s => s.name)
