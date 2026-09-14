import { useState, useEffect } from 'react'

export function useContactedArtists() {
  const [contacted, setContacted] = useState<string[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('plugged_contacted_artists')
    if (saved) setContacted(JSON.parse(saved))
  }, [])

  const markContacted = (artistId: string) => {
    setContacted(prev => {
      if (prev.includes(artistId)) return prev
      const next = [...prev, artistId]
      localStorage.setItem('plugged_contacted_artists', JSON.stringify(next))
      return next
    })
  }

  const hasContacted = (artistId: string) => contacted.includes(artistId)

  return { hasContacted, markContacted }
}
