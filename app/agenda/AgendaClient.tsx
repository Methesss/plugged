'use client'
import { useState, useEffect } from 'react'
import NavBar from '@/components/NavBar'
import { PlayerProvider } from '@/lib/player-context'
import { ARTISTS, VENUES } from '@/lib/data'
import Link from 'next/link'
import { Heart, MapPin, Calendar } from 'lucide-react'

type Show = {
  id: string
  artist_id: string
  artist_name: string
  venue_id: string
  venue_name: string
  venue_city: string
  date: string
  genre?: string
}

// Collecte tous les concerts depuis les artistes
const ALL_SHOWS: Show[] = ARTISTS.flatMap(a => a.upcoming_shows)
  .filter((s, i, arr) => arr.findIndex(x => x.id === s.id) === i) // déduplique
  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

function formatDateShort(iso: string) {
  const d = new Date(iso)
  return {
    day: d.toLocaleDateString('fr-FR', { day: '2-digit' }),
    month: d.toLocaleDateString('fr-FR', { month: 'short' }).toUpperCase(),
    year: d.getFullYear(),
  }
}

function ShowCard({ show, liked, onToggle }: { show: Show; liked: boolean; onToggle: () => void }) {
  const { day, month, year } = formatDateShort(show.date)

  return (
    <div style={{
      display: 'flex', gap: 14, padding: '14px 0',
      borderBottom: '1px solid var(--border)',
      animation: 'fadeUp 0.2s ease',
    }}>
      {/* Date */}
      <div style={{
        width: 48, flexShrink: 0, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        background: 'var(--bg-2)', borderRadius: 8, padding: '8px 4px',
        border: '1px solid var(--border)',
      }}>
        <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--txt)', lineHeight: 1 }}>{day}</div>
        <div style={{ fontSize: 9, color: 'var(--purple-3)', fontWeight: 700, letterSpacing: '0.08em', marginTop: 2 }}>{month}</div>
        <div style={{ fontSize: 9, color: 'var(--txt-3)', marginTop: 1 }}>{year}</div>
      </div>

      {/* Infos */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <Link href={`/artist/${show.artist_id}`} style={{ textDecoration: 'none' }}>
          <div style={{ fontSize: 15, fontWeight: 900, color: 'var(--txt)', letterSpacing: '-0.02em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {show.artist_name}
          </div>
        </Link>
        <Link href={`/venue/${show.venue_id}`} style={{ textDecoration: 'none' }}>
          <div style={{ fontSize: 12, color: 'var(--txt-2)', marginTop: 3, display: 'flex', alignItems: 'center', gap: 4 }}>
            <MapPin size={10} strokeWidth={1.5} color="var(--purple)" />
            {show.venue_name} · {show.venue_city}
          </div>
        </Link>
        {show.genre && (
          <div style={{
            display: 'inline-block', marginTop: 6,
            fontSize: 9, padding: '2px 8px', borderRadius: 4,
            background: 'var(--purple-2)', border: '1px solid rgba(139,111,245,0.2)',
            color: 'var(--purple-3)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
          }}>{show.genre}</div>
        )}
      </div>

      {/* Like */}
      <button
        onClick={onToggle}
        style={{
          width: 36, height: 36, borderRadius: 8, flexShrink: 0,
          background: liked ? 'rgba(255,77,106,0.1)' : 'var(--bg-2)',
          border: `1px solid ${liked ? 'rgba(255,77,106,0.3)' : 'var(--border)'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', transition: 'all 0.15s', alignSelf: 'center',
        }}
      >
        <Heart
          size={15}
          strokeWidth={1.5}
          color={liked ? 'var(--red)' : 'var(--txt-3)'}
          fill={liked ? 'var(--red)' : 'none'}
        />
      </button>
    </div>
  )
}

export default function AgendaClient() {
  const [liked, setLiked] = useState<string[]>([])
  const [filter, setFilter] = useState<'all' | 'liked'>('liked')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('plugged_liked_shows')
    if (saved) setLiked(JSON.parse(saved))
    setMounted(true)
  }, [])

  const toggle = (id: string) => {
    setLiked(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
      localStorage.setItem('plugged_liked_shows', JSON.stringify(next))
      return next
    })
  }

  const displayed = ALL_SHOWS.filter(s => liked.includes(s.id))

  return (
    <PlayerProvider>
      <div style={{ display: 'flex', height: '100dvh', background: 'var(--bg)', overflow: 'hidden' }}>
        <NavBar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>

          {/* Header */}
          <div style={{ padding: '24px 20px 0', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontSize: 9, color: 'var(--txt-3)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 6 }}>
              Agenda
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--txt)', letterSpacing: '-0.03em', marginBottom: 16 }}>
              Concerts
            </div>

            {/* Filtres */}
            <div style={{ fontSize: 12, color: 'var(--txt-3)', paddingBottom: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Heart size={11} color="var(--red)" fill="var(--red)" strokeWidth={1.5} />
              {liked.length} concert{liked.length !== 1 ? 's' : ''} sauvegardé{liked.length !== 1 ? 's' : ''}
            </div>
          </div>

          {/* Liste */}
          <div style={{ flex: 1, padding: '0 20px', paddingBottom: 80 }}>
            {!mounted ? null : displayed.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--txt-3)', fontSize: 13, lineHeight: 1.8 }}>
                {filter === 'liked'
                  ? <>Aucun concert liké.<br /><span style={{ fontSize: 11 }}>Appuie sur ♡ pour sauvegarder des dates.</span></>
                  : 'Aucun concert à venir.'
                }
              </div>
            ) : displayed.map(show => (
              <ShowCard
                key={show.id}
                show={show}
                liked={liked.includes(show.id)}
                onToggle={() => toggle(show.id)}
              />
            ))}
          </div>

        </div>
      </div>
    </PlayerProvider>
  )
}
