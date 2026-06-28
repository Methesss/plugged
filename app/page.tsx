'use client'
import { useState, useCallback, useRef, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { TERRITORIES, TRACKS, VENUES, Venue, getTracksByTerritory } from '@/lib/data'
import { PlayerProvider } from '@/lib/player-context'
import NavBar from '@/components/NavBar'
import TerritoryPanel from '@/components/TerritoryPanel'
import VenuePopup from '@/components/VenuePopup'
import Player from '@/components/Player'
import AddButton from '@/components/AddButton'
import { useMapData } from '@/lib/useMapData'
import { Dices, Home as HomeIcon } from 'lucide-react'

const Map = dynamic(() => import('@/components/Map'), { ssr: false })

function App() {
  const [activeTerritory, setActiveTerritory] = useState<string | null>(null)
  const [activeVenue, setActiveVenue] = useState<Venue | null>(null)
  const mapRef = useRef<any>(null)
  const { venues: liveVenues } = useMapData()

  useEffect(() => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(pos => {
      const { latitude: lat, longitude: lng } = pos.coords
      const tryFly = () => {
        if (mapRef.current) mapRef.current.flyTo({ center: [lng, lat], zoom: 12, duration: 1200 })
        else setTimeout(tryFly, 200)
      }
      tryFly()
    }, () => {})
  }, [])

  const territory = TERRITORIES.find(t => t.id === activeTerritory) ?? null
  const territoryTracks = activeTerritory ? getTracksByTerritory(activeTerritory) : []

  const handleTerritoryClick = useCallback((id: string) => {
    setActiveVenue(null)
    setActiveTerritory(prev => prev === id ? null : id)
  }, [])

  const handleVenueClick = useCallback((venue: Venue) => {
    setActiveVenue(prev => prev?.id === venue.id ? null : venue)
  }, [])

  const handleRandomClick = useCallback(() => {
    setActiveVenue(null)
    const pool = TERRITORIES.filter(t => t.id !== activeTerritory)
    const list = pool.length ? pool : TERRITORIES
    const pick = list[Math.floor(Math.random() * list.length)]
    setActiveTerritory(pick.id)
  }, [activeTerritory])

  const panelOpen = !!activeTerritory
  const btnRight = panelOpen ? 334 : 14

  return (
    <div style={{ display: 'flex', height: '100dvh', overflow: 'hidden', background: 'var(--bg)' }}>
      <NavBar />

      <main style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <Map
          venues={[...VENUES, ...liveVenues.filter(v => v.lat && v.lng).map(v => ({
            id: v.id, name: v.name, address: v.address, city: v.city,
            neighborhood: v.neighborhood || '', lat: v.lat!, lng: v.lng!,
            type: 'salle' as const, genres: [], description: v.bio || '',
            photo_url: v.photo_url, website: v.website || undefined,
            upcoming_shows: [], affiliated_artists: [],
          }))]}
          territories={TERRITORIES}
          activeTerritory={activeTerritory}
          onTerritoryClick={handleTerritoryClick}
          onVenueClick={handleVenueClick}
          onMapReady={(map) => { mapRef.current = map }}
        />

        {/* Compteur */}
        <div style={{
          position: 'absolute', top: 14, left: 14,
          background: 'rgba(8,10,15,0.9)', backdropFilter: 'blur(10px)',
          border: '1px solid var(--border)', borderRadius: 20,
          padding: '5px 12px', fontSize: 10, color: 'var(--txt-3)',
          fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
          display: 'flex', alignItems: 'center', gap: 6, pointerEvents: 'none',
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', display: 'block', animation: 'pulse 2s ease-in-out infinite' }} />
          {TRACKS.length} artistes · {TERRITORIES.length} zones · {VENUES.length} salles
        </div>

        {/* Bouton dé */}
        <button onClick={handleRandomClick} title="Territoire au hasard" style={{
          position: 'absolute', top: 14, right: btnRight,
          transition: 'right 0.25s ease',
          width: 36, height: 36, borderRadius: 8,
          background: 'rgba(8,10,15,0.9)', backdropFilter: 'blur(10px)',
          border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--purple-3)', cursor: 'pointer', zIndex: 25,
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--purple)'; e.currentTarget.style.background = 'var(--purple-2)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'rgba(8,10,15,0.9)' }}
        >
          <Dices size={17} strokeWidth={1.5} />
        </button>

        {/* Bouton maison */}
        <button onClick={() => {
          if (!navigator.geolocation || !mapRef.current) return
          navigator.geolocation.getCurrentPosition(pos => {
            mapRef.current.flyTo({ center: [pos.coords.longitude, pos.coords.latitude], zoom: 13, duration: 1200 })
          })
        }} title="Ma position" style={{
          position: 'absolute', top: 58, right: btnRight,
          transition: 'right 0.25s ease',
          width: 36, height: 36, borderRadius: 8,
          background: 'rgba(8,10,15,0.9)', backdropFilter: 'blur(10px)',
          border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--purple-3)', cursor: 'pointer', zIndex: 25,
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--purple)'; e.currentTarget.style.background = 'var(--purple-2)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'rgba(8,10,15,0.9)' }}
        >
          <HomeIcon size={17} strokeWidth={1.5} />
        </button>

        {territory && (
          <TerritoryPanel territory={territory} tracks={territoryTracks} onClose={() => setActiveTerritory(null)} />
        )}
        {activeVenue && (
          <VenuePopup venue={activeVenue} onClose={() => setActiveVenue(null)} />
        )}
      </main>

      <Player />
    </div>
  )
}

export default function Home() {
  return <PlayerProvider><App /><AddButton /></PlayerProvider>
}
