import { useState, useEffect } from 'react'
import { supabase, Profile, Track } from './supabase'

export function useMapData() {
  const [artists, setArtists] = useState<(Profile & { track?: Track })[]>([])
  const [venues, setVenues] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()

    // Realtime — nouveaux profils apparaissent sans refresh
    const channel = supabase
      .channel('map-data')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, () => fetchData())
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tracks' }, () => fetchData())
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [])

  const fetchData = async () => {
    const { data: profiles } = await supabase
      .from('profiles')
      .select('*')

    if (!profiles) { setLoading(false); return }

    const artistProfiles = profiles.filter(p => p.type === 'artiste')
    const venueProfiles = profiles.filter(p => p.type === 'lieu')

    // Charge les tracks des artistes
    const { data: tracks } = await supabase.from('tracks').select('*')

    const artistsWithTracks = artistProfiles.map(a => ({
      ...a,
      track: tracks?.find(t => t.user_id === a.id)
    }))

    setArtists(artistsWithTracks)
    setVenues(venueProfiles)
    setLoading(false)
  }

  return { artists, venues, loading }
}
