'use client'
import { useState, useCallback, useRef, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { TERRITORIES, TRACKS, VENUES, Venue, getTracksByTerritory } from '@/lib/data'
import { DEPARTMENTS } from '@/lib/departments'
import NavBar from '@/components/NavBar'
import TerritoryPanel from '@/components/TerritoryPanel'
import VenuePopup from '@/components/VenuePopup'
import AddButton from '@/components/AddButton'
import { useMapData } from '@/lib/useMapData'
import TerritoryTooltip from '@/components/TerritoryTooltip'
import FilterBar from '@/components/FilterBar'
import { Dices, Home as HomeIcon } from 'lucide-react'

const Map = dynamic(() => import('@/components/Map'), { ssr: false })

function App() {
  const [activeTerritory, setActiveTerritory] = useState<string | null>(null)
  const [activeVenue, setActiveVenue] = useState<Venue | null>(null)
  const [tooltip, setTooltip] = useState<{ code: string; x: number; y: number } | null>(null)
  const tooltipTimer = useRef<any>(null)
  const mapRef = useRef<any>(null)
  const { venues: liveVenues } = useMapData()
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])

  const toggleGenre = useCallback((genre: string) => {
    setSelectedGenres(prev => prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre])
  }, [])


  const territory = activeTerritory
  ? (TERRITORIES.find(t => t.id === activeTerritory) ?? (() => {
      const code = activeTerritory.replace('dept-', '')
      const dept = DEPARTMENTS.find(d => d.code === code)
      if (!dept) return null
      return { id: activeTerritory, label: dept.name, city: dept.region, lat: dept.lat, lng: dept.lng, zoom: 9 }
    })())
  : null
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
    const currentCode = activeTerritory?.replace('dept-', '')
    const pool = DEPARTMENTS.filter(d => d.code !== currentCode)
    const list = pool.length ? pool : DEPARTMENTS
    const pick = list[Math.floor(Math.random() * list.length)]
    setActiveTerritory(`dept-${pick.code}`)
  }, [activeTerritory])

  const panelOpen = !!activeTerritory
  const btnRight = panelOpen ? 354 : 14

  return (
    <div style={{ display: 'flex', height: '100dvh', overflow: 'hidden', background: 'var(--bg)' }}>
      <NavBar />

      <main style={{ flex: 1, position: 'relative', overflow: 'hidden', background: 'var(--bg)' }} >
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
          selectedGenres={selectedGenres}
          onHover={(code, x, y) => {
            if (tooltipTimer.current) clearTimeout(tooltipTimer.current)
            if (!code) {
              tooltipTimer.current = setTimeout(() => setTooltip(null), 100)
            } else {
              tooltipTimer.current = setTimeout(() => setTooltip({ code, x, y }), 80)
            }
          }}
        />

        

        <FilterBar selected={selectedGenres} onToggle={toggleGenre} right={btnRight} />

        {/* Bouton dé */}
        <button onClick={handleRandomClick} title="Territoire au hasard" style={{
          position: 'absolute', top: 14, right: btnRight,
          transition: 'right 0.25s ease',
          width: 36, height: 36, borderRadius: 8,
          background: 'rgba(8,10,15,0.9)', backdropFilter: 'blur(10px)',
          border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', cursor: 'pointer', zIndex: 25,
        }}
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
          color: '#fff', cursor: 'pointer', zIndex: 25,
        }}
          >
          <HomeIcon size={17} strokeWidth={1.5} />
        </button>

        {tooltip && <TerritoryTooltip code={tooltip.code} x={tooltip.x} y={tooltip.y} selectedGenres={selectedGenres} />}

        {territory && (
          <TerritoryPanel territory={territory} tracks={territoryTracks} onClose={() => setActiveTerritory(null)} selectedGenres={selectedGenres} />
        )}
        {activeVenue && (
          <VenuePopup venue={activeVenue} onClose={() => setActiveVenue(null)} />
        )}
      </main>

    </div>
  )
}

export default function Home() {
  return <><App /><AddButton /></>
}
