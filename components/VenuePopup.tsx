'use client'
import { Venue } from '@/lib/data'
import { X, MapPin } from 'lucide-react'
import Link from 'next/link'

type Props = { venue: Venue; onClose: () => void }

export default function VenuePopup({ venue, onClose }: Props) {
  return (
    <div style={{
      position: 'absolute', bottom: 90, left: '50%', transform: 'translateX(-50%)',
      width: 280, background: 'var(--bg-1)',
      border: '1px solid var(--border-2)', borderRadius: 10, padding: 16,
      zIndex: 30, animation: 'fadeUp 0.2s ease',
      boxShadow: '0 16px 48px rgba(0,0,0,0.6)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 9, color: 'var(--purple-3)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 4 }}>
            Salle de concert
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--txt)', letterSpacing: '-0.02em' }}>{venue.name}</div>
        </div>
        <button onClick={onClose} style={{ width: 24, height: 24, borderRadius: 5, border: '1px solid var(--border)', background: 'var(--bg-2)', color: 'var(--txt-2)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <X size={12} strokeWidth={1.5} />
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--txt-2)', marginBottom: 8 }}>
        <MapPin size={11} color="var(--purple)" strokeWidth={1.5} />
        {venue.address} · {venue.neighborhood}
      </div>

      {venue.upcoming_shows.length > 0 && (
        <div style={{ fontSize: 11, color: 'var(--txt-2)', marginBottom: 10, padding: '6px 8px', background: 'var(--bg-2)', borderRadius: 5 }}>
          <span style={{ color: 'var(--green)', fontWeight: 600 }}>{venue.upcoming_shows.length}</span> concert{venue.upcoming_shows.length > 1 ? 's' : ''} à venir
        </div>
      )}

      <Link href={`/venue/${venue.id}`} style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '9px 12px', background: 'var(--purple-2)',
        border: '1px solid rgba(139,111,245,0.25)', borderRadius: 7,
        fontSize: 12, color: 'var(--purple-3)', textDecoration: 'none', fontWeight: 600,
      }}>
        Voir la fiche
        <span style={{ fontSize: 16, lineHeight: 1 }}>›</span>
      </Link>
    </div>
  )
}
