"use client"

import React, { useState, useEffect } from "react"
import {
  Award,
  Plus,
  Trash2,
  ExternalLink,
  Edit2,
  Check,
  X,
  RefreshCw,
  Copy,
  AlertCircle,
  Sparkles,
} from "lucide-react"
import { toast } from "react-hot-toast"
import {
  SponsorService,
  type Sponsor,
  SPONSOR_TIERS,
} from "@/features/sponsors/services/sponsor.service"
import { SURFACE_GLASS_CARD_CLASS } from "@/shared/styles"

export default function AdminSponsorsPage() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  // Form State
  const [name, setName] = useState("")
  const [logoUrl, setLogoUrl] = useState("")
  const [websiteUrl, setWebsiteUrl] = useState("")
  const [tier, setTier] = useState<string>("Official Partner")
  const [description, setDescription] = useState("")
  const [displayOrder, setDisplayOrder] = useState<number>(0)
  const [isActive, setIsActive] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const loadSponsors = async () => {
    setLoading(true)
    try {
      const data = await SponsorService.getAllSponsors()
      setSponsors(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSponsors()
  }, [])

  const resetForm = () => {
    setEditingId(null)
    setName("")
    setLogoUrl("")
    setWebsiteUrl("")
    setTier("Official Partner")
    setDescription("")
    setDisplayOrder(0)
    setIsActive(true)
  }

  const handleOpenAdd = () => {
    resetForm()
    setModalOpen(true)
  }

  const handleOpenEdit = (s: Sponsor) => {
    setEditingId(s.id)
    setName(s.name)
    setLogoUrl(s.logo_url)
    setWebsiteUrl(s.website_url || "")
    setTier(s.tier || "Official Partner")
    setDescription(s.description || "")
    setDisplayOrder(s.display_order || 0)
    setIsActive(s.is_active)
    setModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !logoUrl.trim()) {
      toast.error("Nama dan Logo URL wajib diisi")
      return
    }

    setSubmitting(true)
    try {
      if (editingId) {
        const { error } = await SponsorService.updateSponsor(editingId, {
          name: name.trim(),
          logo_url: logoUrl.trim(),
          website_url: websiteUrl.trim() || null,
          tier,
          description: description.trim() || null,
          display_order: Number(displayOrder) || 0,
          is_active: isActive,
        })
        if (error) throw error
        toast.success("Sponsor berhasil diperbarui")
      } else {
        const { error } = await SponsorService.createSponsor({
          name: name.trim(),
          logo_url: logoUrl.trim(),
          website_url: websiteUrl.trim() || null,
          tier,
          description: description.trim() || null,
          display_order: Number(displayOrder) || 0,
          is_active: isActive,
        })
        if (error) throw error
        toast.success("Sponsor baru berhasil ditambahkan")
      }
      setModalOpen(false)
      resetForm()
      loadSponsors()
    } catch (err: any) {
      toast.error(err.message || "Gagal menyimpan sponsor")
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id: string, sponsorName: string) => {
    if (!confirm(`Hapus sponsor "${sponsorName}"?`)) return
    try {
      const { error } = await SponsorService.deleteSponsor(id)
      if (error) throw error
      toast.success("Sponsor dihapus")
      loadSponsors()
    } catch (err: any) {
      toast.error(err.message || "Gagal menghapus sponsor")
    }
  }

  const handleToggleActive = async (s: Sponsor) => {
    try {
      const { error } = await SponsorService.updateSponsor(s.id, {
        is_active: !s.is_active,
      })
      if (error) throw error
      toast.success(s.is_active ? "Sponsor dinonaktifkan" : "Sponsor diaktifkan")
      loadSponsors()
    } catch (err: any) {
      toast.error(err.message || "Gagal mengubah status")
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-500" />
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Allies of the Arena (Sponsors &amp; Partners)
            </h1>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Kelola logo official partners dan sponsor yang tampil di section Allies of the Arena halaman Home.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={loadSponsors}
            disabled={loading}
            className="p-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            title="Refresh list"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-semibold text-sm shadow-md transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Sponsor</span>
          </button>
        </div>
      </div>

      {/* SQL Migration Helper Banner */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-sm">
        <Sparkles className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="font-semibold text-amber-900 dark:text-amber-200">
            Pastikan Tabel Supabase `sponsors` Sudah Dibuat
          </p>
          <p className="text-xs text-amber-700 dark:text-amber-300/80 mt-0.5">
            File query migrasi SQL telah tersedia di <code className="font-mono bg-amber-950/40 px-1.5 py-0.5 rounded text-amber-300">db/sponsors.sql</code>. Jalankan di SQL Editor Supabase untuk mengaktifkan RLS dan tabel sponsors.
          </p>
        </div>
      </div>

      {/* Sponsors List Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-44 rounded-2xl bg-gray-100 dark:bg-gray-900 animate-pulse" />
          ))}
        </div>
      ) : sponsors.length === 0 ? (
        <div className={`p-12 text-center ${SURFACE_GLASS_CARD_CLASS}`}>
          <div className="w-12 h-12 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mx-auto mb-3 text-amber-500">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Belum Ada Sponsor</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto mt-1 mb-4">
            Tambahkan mitra pertama Anda atau jalankan query `db/sponsors.sql` di Supabase jika tabel belum tersedia.
          </p>
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-semibold text-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Sekarang</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sponsors.map((s) => (
            <div
              key={s.id}
              className={`p-5 rounded-2xl flex flex-col justify-between border transition-all ${
                s.is_active
                  ? "border-gray-200/80 dark:border-gray-800 bg-white/70 dark:bg-gray-900/60"
                  : "border-red-500/30 bg-red-500/5 opacity-70"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                    {s.tier}
                  </span>
                  <span className="text-[10px] font-mono text-gray-400">Order: {s.display_order}</span>
                </div>

                {/* Logo Preview */}
                <div className="relative w-full h-24 rounded-xl bg-gray-50 dark:bg-black/60 border border-gray-200/50 dark:border-gray-800 flex items-center justify-center p-3 mb-3 overflow-hidden">
                  <img
                    src={s.logo_url}
                    alt={s.name}
                    className="max-h-full max-w-full object-contain"
                    onError={(e) => {
                      ;(e.target as HTMLElement).style.display = "none"
                    }}
                  />
                </div>

                <h3 className="font-bold text-base text-gray-900 dark:text-white line-clamp-1">
                  {s.name}
                </h3>
                {s.description && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mt-1">
                    {s.description}
                  </p>
                )}
              </div>

              {/* Actions Footer */}
              <div className="pt-4 mt-3 border-t border-gray-200/50 dark:border-gray-800/80 flex items-center justify-between text-xs">
                {s.website_url ? (
                  <a
                    href={s.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-500 hover:underline"
                  >
                    <span>Website</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-gray-400">-</span>
                )}

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleToggleActive(s)}
                    className={`px-2 py-1 rounded-md text-[10px] font-bold ${
                      s.is_active
                        ? "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                        : "bg-gray-500/10 text-gray-400 hover:bg-gray-500/20"
                    }`}
                  >
                    {s.is_active ? "Aktif" : "Nonaktif"}
                  </button>
                  <button
                    onClick={() => handleOpenEdit(s)}
                    className="p-1.5 rounded-lg text-gray-500 hover:text-amber-500 hover:bg-amber-500/10 transition-colors"
                    title="Edit sponsor"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(s.id, s.name)}
                    className="p-1.5 rounded-lg text-gray-500 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                    title="Hapus sponsor"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg p-6 rounded-2xl bg-white dark:bg-[#111622] border border-gray-200 dark:border-gray-800 shadow-2xl">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100 dark:border-gray-800">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                {editingId ? "Edit Sponsor" : "Tambah Sponsor Baru"}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-600 dark:text-gray-400 mb-1">
                  Nama Sponsor / Mitra *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: PT Telkom Indonesia, Google Cloud"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-600 dark:text-gray-400 mb-1">
                  Logo Image URL *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://example.com/logo.png atau /assets/sponsor.webp"
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-600 dark:text-gray-400 mb-1">
                    Tingkat Tier
                  </label>
                  <select
                    value={tier}
                    onChange={(e) => setTier(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    {SPONSOR_TIERS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-600 dark:text-gray-400 mb-1">
                    Urutan Display
                  </label>
                  <input
                    type="number"
                    value={displayOrder}
                    onChange={(e) => setDisplayOrder(parseInt(e.target.value) || 0)}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-600 dark:text-gray-400 mb-1">
                  Website URL (Opsional)
                </label>
                <input
                  type="url"
                  placeholder="https://sponsor.com"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-600 dark:text-gray-400 mb-1">
                  Deskripsi / Keterangan (Opsional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Mitra penyedia infrastruktur server kompetisi"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="isActiveCheck"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400"
                />
                <label htmlFor="isActiveCheck" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Tampilkan di Landing Page (Aktif)
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-sm font-semibold rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 text-sm font-bold rounded-xl bg-amber-500 hover:bg-amber-600 text-black shadow-md transition-all disabled:opacity-50"
                >
                  {submitting ? "Menyimpan..." : editingId ? "Perbarui" : "Simpan Sponsor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
