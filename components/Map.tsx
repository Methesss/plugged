'use client'
import { useEffect, useRef, useCallback } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { Venue, Territory } from '@/lib/data'
import { countForGenres, realCountForGenres } from '@/lib/territoryIntensity'
import { supabase } from '@/lib/supabase'
import { DEPARTMENTS } from '@/lib/departments'

type Props = {
  venues: Venue[]
  territories: Territory[]
  activeTerritory: string | null
  onTerritoryClick: (id: string) => void
  onVenueClick: (venue: Venue) => void
  onMapReady?: (map: any) => void
  onHover?: (code: string | null, x: number, y: number) => void
  selectedGenres?: string[]
}



function countToColor(count: number): string {
  if (count === 0) return '#F0F0F2'
  if (count <= 2) return '#C4C4CC'
  if (count <= 4) return '#94949F'
  if (count <= 6) return '#63636F'
  if (count <= 9) return '#38383F'
  return '#1A1A1E'
}

const VENUE_MARKER_SVG = `<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
  <circle cx="12" cy="12" r="3.5" fill="#F5F3FC"/>
  <circle cx="12" cy="12" r="7" fill="none" stroke="#F5F3FC" stroke-width="1.2" opacity="0.35"/>
</svg>`

const CITY_TO_DEPT: Record<string, string> = {
  'aubenas': '07',
  'gap': '05',
  'privas': '07',
  'paris': '75',
  'seine-et-marne': '77',
  'yvelines': '78',
  'essonne': '91',
  'hauts-de-seine': '92',
  'seine-saint-denis': '93',
  'val-de-marne': '94',
  'val-doise': '95',
  'nord': '59',
  'pas-de-calais': '62',
  'aisne': '02',
  'oise': '60',
  'somme': '80',
  'bas-rhin': '67',
  'haut-rhin': '68',
  'moselle': '57',
  'meurthe-et-moselle': '54',
  'marne': '51',
  'ardennes': '08',
  'aube': '10',
  'haute-marne': '52',
  'meuse': '55',
  'vosges': '88',
  'seine-maritime': '76',
  'calvados': '14',
  'eure': '27',
  'manche': '50',
  'orne': '61',
  'ille-et-vilaine': '35',
  'finistere': '29',
  'côtes-darmor': '22',
  'morbihan': '56',
  'loire-atlantique': '44',
  'maine-et-loire': '49',
  'mayenne': '53',
  'sarthe': '72',
  'vendee': '85',
  'indre-et-loire': '37',
  'loiret': '45',
  'eure-et-loir': '28',
  'cher': '18',
  'indre': '36',
  'loir-et-cher': '41',
  'côte-dor': '21',
  'saône-et-loire': '71',
  'nievre': '58',
  'yonne': '89',
  'doubs': '25',
  'jura': '39',
  'haute-saône': '70',
  'territoire de belfort': '90',
  'rhône': '69',
  'isere': '38',
  'savoie': '73',
  'haute-savoie': '74',
  'ain': '01',
  'ardeche': '07',
  'drôme': '26',
  'loire': '42',
  'haute-loire': '43',
  'allier': '03',
  'cantal': '15',
  'puy-de-dôme': '63',
  'gironde': '33',
  'pyrenees-atlantiques': '64',
  'landes': '40',
  'lot-et-garonne': '47',
  'dordogne': '24',
  'haute-vienne': '87',
  'creuse': '23',
  'correze': '19',
  'charente': '16',
  'charente-maritime': '17',
  'deux-sevres': '79',
  'vienne': '86',
  'haute-garonne': '31',
  'herault': '34',
  'bouches-du-rhône': '13',
  'gard': '30',
  'aude': '11',
  'pyrenees-orientales': '66',
  'ariege': '09',
  'aveyron': '12',
  'gers': '32',
  'lot': '46',
  'lozere': '48',
  'hautes-pyrenees': '65',
  'tarn': '81',
  'tarn-et-garonne': '82',
  'alpes-maritimes': '06',
  'var': '83',
  'vaucluse': '84',
  'alpes-de-haute-provence': '04',
  'hautes-alpes': '05',
  'corse-du-sud': '2A',
  'haute-corse': '2B',
}

export default function Map({ venues, territories, activeTerritory, onTerritoryClick, onVenueClick, onMapReady, onHover, selectedGenres = [] }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<mapboxgl.Map | null>(null)
  const markersRef = useRef<mapboxgl.Marker[]>([])
  const initialized = useRef(false)
  const activeCodeRef = useRef<string | null>(null)
  const selectedGenresRef = useRef<string[]>(selectedGenres)

  const init = useCallback(() => {
    if (!containerRef.current || initialized.current) return
    initialized.current = true
    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [2.3522, 46.8], zoom: 5.2,
      minZoom: 4, maxZoom: 12, attributionControl: false,
    })

    map.on('load', async () => {


      const toHide = ['national-park', 'landuse', 'waterway', 'land-structure-polygon', 'land-structure-line', 'aeroway-polygon', 'aeroway-line', 'building', 'tunnel-path-trail', 'tunnel-path-cycleway-piste', 'tunnel-path', 'tunnel-steps', 'tunnel-pedestrian', 'tunnel-simple', 'road-path-trail', 'road-path-cycleway-piste', 'road-path', 'road-steps', 'road-pedestrian', 'road-simple', 'road-rail', 'bridge-path-trail', 'bridge-path-cycleway-piste', 'bridge-path', 'bridge-steps', 'bridge-pedestrian', 'bridge-case-simple', 'bridge-simple', 'bridge-rail', 'road-label-simple', 'waterway-label', 'natural-line-label', 'natural-point-label', 'water-line-label', 'water-point-label', 'poi-label', 'airport-label', 'settlement-subdivision-label', 'settlement-minor-label', 'settlement-major-label', 'state-label', 'country-label', 'continent-label']
      toHide.forEach(id => {
        if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', 'none')
      })
      const { data } = await supabase
        .from('profiles')
        .select('territory_id')
        .eq('type', 'artiste')
        .not('territory_id', 'is', null)

      const territoryToDept: Record<string, string> = {
        'paris-19': '75', 'paris-11': '75', 'paris-18': '75',
        'paris-20': '75', 'paris-13': '75', 'paris-10': '75',
        'lyon-7': '69', 'lyon-1': '69', 'lyon-8': '69',
        'marseille-13': '13', 'marseille-1': '13', 'marseille-6': '13',
        'bordeaux-c': '33', 'bordeaux-s': '33',
        'lille-c': '59', 'lille-w': '59',
        'toulouse-c': '31', 'toulouse-n': '31',
        'nantes-c': '44', 'strasbourg-c': '67',
        'nice-c': '06', 'rennes-c': '35',
        'montpellier-c': '34', 'grenoble-c': '38',
        'aubenas': '07',
      }

      const liveCounts: Record<string, number> = {}
      data?.forEach(p => {
        const dept = territoryToDept[p.territory_id]
        if (dept) liveCounts[dept] = (liveCounts[dept] || 0) + 1
      })

      const res = await fetch('https://raw.githubusercontent.com/gregoiredavid/france-geojson/master/departements-version-simplifiee.geojson')
      const geojson = await res.json()

      geojson.features = geojson.features.map((f: any) => {
        const code = f.properties.code
        const count = countForGenres(code, selectedGenresRef.current)
        return {
          ...f,
          properties: {
            ...f.properties,
            fill_color: countToColor(count),
            count,
          }
        }
      })

      map.addSource('departements', { type: 'geojson', data: geojson, promoteId: 'code' })

      map.addLayer({
        id: 'dept-fill',
        type: 'fill',
        source: 'departements',
        paint: {
          'fill-color': [
            'case',
            ['boolean', ['feature-state', 'active'], false], '#333333',
            ['boolean', ['feature-state', 'hover'], false], '#7c6af7',
            ['get', 'fill_color']
          ],
          'fill-opacity': 1,
          'fill-color-transition': { duration: 350, delay: 0 },
        }
      })

      map.addLayer({
        id: 'dept-active-outline',
        type: 'line',
        source: 'departements',
        paint: {
          'line-color': '#ffffff',
          'line-width': ['case', ['boolean', ['feature-state', 'active'], false], 2.5, 0],
          'line-opacity': ['case', ['boolean', ['feature-state', 'active'], false], 1, 0],
        }
      })

      let hoveredCode: string | null = null

      const isSelectable = (code: string) => {
        const genres = selectedGenresRef.current
        if (!genres.length) return true
        return realCountForGenres(code, genres) > 0
      }

      map.on('mousemove', 'dept-fill', (e) => {
        const code = e.features?.[0]?.properties?.code
        if (!code) return
        if (!isSelectable(code)) {
          map.getCanvas().style.cursor = ''
          if (hoveredCode) { map.setFeatureState({ source: 'departements', id: hoveredCode }, { hover: false }); hoveredCode = null }
          if (onHover) onHover(null, 0, 0)
          return
        }
        map.getCanvas().style.cursor = 'pointer'
        if (code === hoveredCode) return
        if (hoveredCode) map.setFeatureState({ source: 'departements', id: hoveredCode }, { hover: false })
        hoveredCode = code
        map.setFeatureState({ source: 'departements', id: code }, { hover: true })
        if (onHover) onHover(code, e.originalEvent.clientX, e.originalEvent.clientY)
      })

      map.on('mouseleave', 'dept-fill', () => {
        map.getCanvas().style.cursor = ''
        if (hoveredCode) map.setFeatureState({ source: 'departements', id: hoveredCode }, { hover: false })
        hoveredCode = null
        if (onHover) onHover(null, 0, 0)
      })

      map.on('click', 'dept-fill', (e) => {
        e.originalEvent.stopPropagation()
        const code = e.features?.[0]?.properties?.code
        if (code && isSelectable(code)) onTerritoryClick(`dept-${code}`)
      })

      if (onMapReady) onMapReady(map)
    })

    mapRef.current = map
  }, [])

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
      if (!activeTerritory) return
      const activeCode = activeTerritory.replace('dept-', '')
      venues
        .filter(venue => CITY_TO_DEPT[venue.city.toLowerCase()] === activeCode)
        .forEach(venue => {
        const el = document.createElement('div')
        el.style.cssText = 'width:24px;height:24px;cursor:pointer;'
        const inner = document.createElement('div')
        inner.style.cssText = 'width:24px;height:24px;display:flex;align-items:center;justify-content:center;transition:transform 0.15s;pointer-events:none;animation:venuePulse 2.4s ease-in-out infinite;'
        inner.innerHTML = VENUE_MARKER_SVG
        el.appendChild(inner)
        el.addEventListener('mouseenter', () => { inner.style.transform = 'scale(1.4)' })
        el.addEventListener('mouseleave', () => { inner.style.transform = 'scale(1)' })
        el.addEventListener('click', (e) => { e.stopPropagation(); onVenueClick(venue) })
        const marker = new mapboxgl.Marker({ element: el, anchor: 'center' })
          .setLngLat([venue.lng, venue.lat]).addTo(map)
        markersRef.current.push(marker)
      })
    }
    if (map.isStyleLoaded()) addMarkers()
    else map.on('load', addMarkers)
  }, [venues, onVenueClick, activeTerritory])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !map.isStyleLoaded() || !map.getLayer('dept-fill')) return
    if (activeCodeRef.current) {
      map.setFeatureState({ source: 'departements', id: activeCodeRef.current }, { active: false })
    }
    if (!activeTerritory) {
      activeCodeRef.current = null
      return
    }
    const code = activeTerritory.replace('dept-', '')
    activeCodeRef.current = code
    map.setFeatureState({ source: 'departements', id: code }, { active: true })
    const dept = DEPARTMENTS.find(d => d.code === code)
    if (dept) map.flyTo({ center: [dept.lng, dept.lat], zoom: Math.max(map.getZoom(), 7), duration: 700 })
  }, [activeTerritory])

  useEffect(() => {
    selectedGenresRef.current = selectedGenres
    const map = mapRef.current
    if (!map || !map.isStyleLoaded()) return
    const source = map.getSource('departements') as mapboxgl.GeoJSONSource
    if (!source) return
    const data = (source as any)._data
    if (!data) return
    const updated = {
      ...data,
      features: data.features.map((f: any) => {
        const code = f.properties.code
        const count = countForGenres(code, selectedGenres)
        return {
          ...f,
          properties: { ...f.properties, fill_color: countToColor(count), count }
        }
      })
    }
    source.setData(updated)
  }, [selectedGenres])

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
