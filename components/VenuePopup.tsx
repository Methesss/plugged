'use client'
import { Venue } from '@/lib/data'
import { X, MapPin } from 'lucide-react'
import Link from 'next/link'

type Props = { venue: Venue; onClose: () => void }

export default function VenuePopup({ venue, onClose }: Props) {
  return (
    <div style={{
      position: 'absolute', bottom: 90, left: '50%', transform: 'translateX(-50%)',
      width: 300, background: 'var(--bg-1)',
      border: '2px solid var(--txt)',
      zIndex: 30, animation: 'fadeUp 0.2s ease',
    }}>
      {/* Header */}
      <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 8, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>
            // SALLE DE CONCERT
          </div>
          <div style={{ fontSize: 22, fontFamily: 'var(--font-display)', color: 'var(--txt)', letterSpacing: '0.04em', lineHeight: 1 }}>
            {venue.name.toUpperCase()}
          </div>
        </div>
        <button onClick={onClose} style={{ width: 28, height: 28, background: 'transparent', border: '2px solid var(--txt)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <X size={12} strokeWidth={2} color="var(--txt)" />
        </button>
      </div>

      {/* Adresse */}
      <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--txt-2)', letterSpacing: '0.05em' }}>
        <MapPin size={10} strokeWidth={2} color="var(--txt-3)" />
        {venue.address} — {venue.neighborhood}
      </div>

      {/* Concerts */}
      {venue.upcoming_shows.length > 0 && (
        <div style={{ padding: '8px 14px', borderBottom: '1px solid var(--border)', fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          {venue.upcoming_shows.length} CONCERT{venue.upcoming_shows.length > 1 ? 'S' : ''} À VENIR
        </div>
      )}

      {/* Lien */}
      <Link href={`/venue/${venue.id}`} style={{ textDecoration: 'none', display: 'block' }}>
        <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', background: 'transparent', transition: 'background 0.1s' }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--bg-2)'}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
        >
          <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--txt)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            VOIR LA FICHE →
          </span>
        </div>
      </Link>
    </div>
  )
}
