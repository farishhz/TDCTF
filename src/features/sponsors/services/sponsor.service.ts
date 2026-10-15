import { supabase } from "@/lib/supabase/client"

export interface Sponsor {
  id: string
  name: string
  logo_url: string
  website_url?: string | null
  tier: string
  description?: string | null
  display_order: number
  is_active: boolean
  created_at: string
}

export type CreateSponsorInput = Omit<Sponsor, "id" | "created_at">

export const SPONSOR_TIERS = [
  "Title Sponsor",
  "Institutional Partner",
  "Platinum Partner",
  "Gold Partner",
  "Silver Partner",
  "Community Partner",
  "Official Partner",
] as const

export const SponsorService = {
  async getActiveSponsors(): Promise<Sponsor[]> {
    try {
      const { data, error } = await (supabase as any)
        .from("sponsors")
        .select("*")
        .eq("is_active", true)
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: true })

      if (error) {
        // If table doesn't exist yet, gracefully return empty array
        return []
      }
      return (data as Sponsor[]) || []
    } catch {
      return []
    }
  },

  async getAllSponsors(): Promise<Sponsor[]> {
    try {
      const { data, error } = await (supabase as any)
        .from("sponsors")
        .select("*")
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: false })

      if (error) {
        console.warn("Sponsors query error:", error.message)
        return []
      }
      return (data as Sponsor[]) || []
    } catch {
      return []
    }
  },

  async createSponsor(input: CreateSponsorInput): Promise<{ data: Sponsor | null; error: Error | null }> {
    try {
      const { data, error } = await (supabase as any)
        .from("sponsors")
        .insert([input])
        .select()
        .single()

      if (error) return { data: null, error: new Error(error.message) }
      return { data, error: null }
    } catch (err: any) {
      return { data: null, error: err }
    }
  },

  async updateSponsor(id: string, updates: Partial<CreateSponsorInput>): Promise<{ error: Error | null }> {
    try {
      const { error } = await (supabase as any)
        .from("sponsors")
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq("id", id)

      if (error) return { error: new Error(error.message) }
      return { error: null }
    } catch (err: any) {
      return { error: err }
    }
  },

  async deleteSponsor(id: string): Promise<{ error: Error | null }> {
    try {
      const { error } = await (supabase as any)
        .from("sponsors")
        .delete()
        .eq("id", id)

      if (error) return { error: new Error(error.message) }
      return { error: null }
    } catch (err: any) {
      return { error: err }
    }
  },
}
