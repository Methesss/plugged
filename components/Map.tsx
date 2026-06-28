'use client'
import { useEffect, useRef, useCallback } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { Venue, Territory } from '@/lib/data'

type Props = {
  venues: Venue[]
  territories: Territory[]
  activeTerritory: string | null
  onTerritoryClick: (id: string) => void
  onVenueClick: (venue: Venue) => void
  onMapReady?: (map: any) => void 

}

const TERRITORY_POLYGONS: Record<string, number[][]> = {
  'paris-19': [[2.3588,48.8700],[2.3930,48.8700],[2.3930,48.8920],[2.3588,48.8920],[2.3588,48.8700]],
  'paris-11': [[2.3620,48.8490],[2.3950,48.8490],[2.3950,48.8640],[2.3620,48.8640],[2.3620,48.8490]],
  'lyon-7':   [[4.8200,45.7280],[4.8580,45.7280],[4.8580,45.7480],[4.8200,45.7480],[4.8200,45.7280]],
  'marseille-13': [[5.3950,43.2900],[5.4400,43.2900],[5.4400,43.3180],[5.3950,43.3180],[5.3950,43.2900]],
  'aubenas': [[4.360,44.605],[4.425,44.605],[4.425,44.635],[4.360,44.635],[4.360,44.605]],
}

// Marker SVG inspiré du logo Plugged : note + halo elliptique
const VENUE_MARKER_SVG = `
<svg width="44" height="44" viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg">
  <!-- Halo elliptique (l'onde du logo) -->
  <ellipse cx="22" cy="34" rx="14" ry="5" fill="none" stroke="#8B6FF5" stroke-width="2" opacity="0.7"/>
  <!-- Tête de note -->
  <circle cx="18" cy="28" r="5" fill="#8B6FF5"/>
  <!-- Tige verticale -->
  <line x1="23" y1="28" x2="23" y2="10" stroke="#8B6FF5" stroke-width="2.5" stroke-linecap="round"/>
</svg>
`

export default function Map({ venues, territories, activeTerritory, onTerritoryClick, onVenueClick, onMapReady }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<mapboxgl.Map | null>(null)
  const markersRef = useRef<mapboxgl.Marker[]>([])
  const initialized = useRef(false)

  const init = useCallback(() => {
    if (!containerRef.current || initialized.current) return
    initialized.current = true
    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [2.3522, 46.8], zoom: 5.2,
      minZoom: 4, maxZoom: 17, attributionControl: false,
    })

    map.on('load', () => {
      if (map.getSource(`terr-${territories[0]?.id}`)) return
      if (map.getSource(`terr-${territories[0]?.id}`)) return
      territories.forEach(t => {
        const coords = TERRITORY_POLYGONS[t.id]
        if (!coords) return
        map.addSource(`terr-${t.id}`, {
          type: 'geojson',
          data: { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [coords] } }
        })
        map.addLayer({ id: `fill-${t.id}`, type: 'fill', source: `terr-${t.id}`, paint: { 'fill-color': '#8B6FF5', 'fill-opacity': 0.1 } })
        map.addLayer({ id: `line-${t.id}`, type: 'line', source: `terr-${t.id}`, paint: { 'line-color': '#8B6FF5', 'line-width': 1.5, 'line-opacity': 0.5 } })
        map.addLayer({
          id: `label-${t.id}`, type: 'symbol', source: `terr-${t.id}`,
          layout: { 'text-field': t.label, 'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Bold'], 'text-size': 11 },
          paint: { 'text-color': '#B09DFF', 'text-halo-color': '#080A0F', 'text-halo-width': 2 }
        })
        map.on('click', `fill-${t.id}`, (e) => { e.originalEvent.stopPropagation(); onTerritoryClick(t.id) })
        map.on('mouseenter', `fill-${t.id}`, () => { map.getCanvas().style.cursor = 'pointer' })
        map.on('mouseleave', `fill-${t.id}`, () => { map.getCanvas().style.cursor = '' })
      })
    })

    mapRef.current = map
    if (onMapReady) {
  if (map.isStyleLoaded()) {
    onMapReady(map)
  } else {
    map.on('load', () => onMapReady(map))
  }
}
  }, [territories, onTerritoryClick])

  useEffect(() => {
    init()
    return () => { mapRef.current?.remove(); mapRef.current = null; initialized.current = false }
  }, [init])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    const addMarkers = () => {
      markersRef.current.forEach(m => m.remove())
      markersRef.current = []
      venues.forEach(venue => {
        // Wrapper fixe — Mapbox positionne ce div, on ne le touche PAS
        const el = document.createElement('div')
        el.style.cssText = 'width:44px;height:44px;cursor:pointer;'

        // Inner animable
        const inner = document.createElement('div')
        inner.style.cssText = 'width:44px;height:44px;display:flex;align-items:center;justify-content:center;transition:transform 0.15s;pointer-events:none;'
        inner.innerHTML = VENUE_MARKER_SVG

        el.appendChild(inner)

        el.addEventListener('mouseenter', () => { inner.style.transform = 'scale(1.2)' })
        el.addEventListener('mouseleave', () => { inner.style.transform = 'scale(1)' })
        el.addEventListener('click', (e) => { e.stopPropagation(); onVenueClick(venue) })

        const marker = new mapboxgl.Marker({ element: el, anchor: 'bottom' })
          .setLngLat([venue.lng, venue.lat]).addTo(map)
        markersRef.current.push(marker)
      })
    }
    if (map.isStyleLoaded()) addMarkers()
    else map.on('load', addMarkers)
  }, [venues, onVenueClick])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !map.isStyleLoaded()) return
    territories.forEach(t => {
      if (!map.getLayer(`fill-${t.id}`)) return
      const a = t.id === activeTerritory
      map.setPaintProperty(`fill-${t.id}`, 'fill-opacity', a ? 0.22 : 0.1)
      map.setPaintProperty(`line-${t.id}`, 'line-opacity', a ? 1 : 0.5)
      map.setPaintProperty(`line-${t.id}`, 'line-width', a ? 2 : 1.5)
    })
  }, [activeTerritory, territories])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !activeTerritory) return
    const t = territories.find(x => x.id === activeTerritory)
    if (t) map.flyTo({ center: [t.lng, t.lat], zoom: t.zoom, duration: 900 })
  }, [activeTerritory, territories])

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      <div style={{
        position: 'absolute', bottom: 12, right: 12,
        background: 'rgba(8,10,15,0.9)', backdropFilter: 'blur(8px)',
        border: '1px solid var(--border)', borderRadius: 6,
        padding: '5px 10px', fontSize: 10, color: 'var(--txt-3)',
        fontFamily: 'var(--font-mono)', display: 'flex', gap: 12, alignItems: 'center',
        letterSpacing: '0.06em',
      }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 8, height: 8, background: 'var(--purple)', borderRadius: 2, display: 'block', opacity: 0.7 }} />
          TERRITOIRES
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 8, height: 8, background: 'var(--purple)', borderRadius: '50%', display: 'block' }} />
          SALLES
        </span>
      </div>
    </div>
  )
}
