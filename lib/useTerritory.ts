import { useState, useEffect } from 'react'
import { supabase } from './supabase'

export type LiveTrack = {
  id: string
  title: string
  artist_name: string
  audio_url: string
  cover_url: string | null
  territory_id: string
  territory_label: string
  genre: string | null
  play_count: number
  created_at: string
  artist_id: string
}

export function useLiveTracks(territory_id: string) {
  const [tracks, setTracks] = useState<LiveTrack[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      // Récupère les profils artistes du territoire
      const { data: artists } = await supabase
        .from('profiles')
        .select('id, name, genre, territory_id')
        .eq('type', 'artiste')
        .eq('territory_id', territory_id)

      if (!artists?.length) { setLoading(false); return }

      const ids = artists.map(a => a.id)

      // Récupère leurs tracks
      const { data: trackData } = await supabase
        .from('tracks')
        .select('*')
        .in('user_id', ids)

      if (!trackData) { setLoading(false); return }

      const liveTracks: LiveTrack[] = trackData.map(t => {
        const artist = artists.find(a => a.id === t.user_id)
        return {
          id: t.id,
          title: t.title,
          artist_name: artist?.name || 'Artiste',
          audio_url: t.audio_url,
          cover_url: t.cover_url,
          territory_id,
          territory_label: territory_id.replace('-', ' '),
          genre: artist?.genre || null,
          play_count: t.play_count,
          created_at: t.created_at,
          artist_id: t.user_id,
        }
      })

      setTracks(liveTracks)
      setLoading(false)
    }

    fetch()
  }, [territory_id])

  return { tracks, loading }
}
