import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Profile = {
  id: string
  type: 'artiste' | 'lieu'
  name: string
  bio: string | null
  genre: string | null
  address: string
  city: string
  neighborhood: string | null
  department: string | null
  lat: number | null
  lng: number | null
  territory_id: string | null
  photo_url: string | null
  website: string | null
  created_at: string
}

export type Track = {
  id: string
  user_id: string
  title: string
  audio_url: string
  cover_url: string | null
  play_count: number
  created_at: string
}

export type Show = {
  id: string
  venue_id: string
  artist_name: string
  genre: string | null
  date: string
  description: string | null
  created_at: string
}
