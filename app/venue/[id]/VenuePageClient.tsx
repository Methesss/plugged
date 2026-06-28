'use client'
import { Venue, getArtistById } from '@/lib/data'
import Link from 'next/link'
import { MapPin, ExternalLink, ArrowLeft, Calendar, Heart } from 'lucide-react'
import NavBar from '@/components/NavBar'
import { PlayerProvider } from '@/lib/player-context'
import { useLikes } from '@/lib/useLikes'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

const TYPE_LABELS: Record<string, string> = {
  salle: 'Salle de spectacle', bar: 'Bar concert', festival: 'Festival', squat: 'Friche / Squat',
}

function VenueContent({ venue }: { venue: Venue }) {
  const affiliatedArtists = venue.affiliated_artists.map(id => getArtistById(id)).filter(Boolean)
  const { isLiked, toggle } = useLikes()
  return (
    <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 80 }}>
      <div style={{ height: 220, background: 'var(--bg-2)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,232,150,0.1) 0%, rgba(139,111,245,0.05) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.5 }} />
        {venue.photo_url
          ? <img src={venue.photo_url} alt={venue.name} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
          : <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="/logo.svg" alt="" style={{ width: 64, height: 64, objectFit: 'contain', opacity: 0.25 }} />
            </div>
        }
        <Link href="/" style={{ position: 'absolute', top: 14, left: 14, width: 32, height: 32, borderRadius: 6, background: 'rgba(8,10,15,0.8)', backdropFilter: 'blur(8px)', border: '1px solid var(--border-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--txt)', textDecoration: 'none' }}>
          <ArrowLeft size={15} strokeWidth={1.5} />
        </Link>
        <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(8,10,15,0.8)', backdropFilter: 'blur(8px)', border: '1px solid rgba(0,232,150,0.3)', borderRadius: 4, padding: '4px 10px', fontSize: 9, color: 'var(--green)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          {TYPE_LABELS[venue.type]}
        </div>
      </div>

      <div style={{ padding: '20px 20px 0' }}>
        <h1 style={{ fontSize: 32, fontWeight: 900, color: 'var(--txt)', margin: 0, letterSpacing: '-0.03em', lineHeight: 1 }}>{venue.name}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 10, fontSize: 11, color: 'var(--txt-2)' }}>
          <MapPin size={11} color="var(--green)" strokeWidth={1.5} />{venue.address}, {venue.neighborhood}
        </div>
        <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 5 }}>
          {venue.genres.map(g => (
            <span key={g} style={{ fontSize: 9, padding: '3px 8px', borderRadius: 4, background: 'rgba(0,232,150,0.08)', border: '1px solid rgba(0,232,150,0.2)', color: 'var(--green)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{g}</span>
          ))}
        </div>
        <p style={{ fontSize: 13, color: 'var(--txt-2)', lineHeight: 1.7, marginTop: 16, borderLeft: '2px solid var(--border-2)', paddingLeft: 12 }}>{venue.description}</p>
        {venue.website && (
          <a href={venue.website} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 12, fontSize: 11, color: 'var(--purple-3)', textDecoration: 'none', fontWeight: 600 }}>
            <ExternalLink size={11} strokeWidth={1.5} />{venue.website.replace('https://', '')}
          </a>
        )}

        {venue.upcoming_shows.length > 0 && (
          <div style={{ marginTop: 28 }}>
            <div style={{ fontSize: 9, color: 'var(--txt-3)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Calendar size={10} strokeWidth={2} /> Prochaines dates
            </div>
            {venue.upcoming_shows.map(show => (
              <div key={show.id} style={{ marginBottom: 8 }}>
                <Link href={`/artist/${show.artist_id}`} style={{ textDecoration: 'none', display: 'block' }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '12px 14px', background: 'var(--bg-2)', borderRadius: 8, border: '1px solid var(--border)' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 8, flexShrink: 0, background: 'var(--bg-3)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 13, color: 'var(--purple-3)', letterSpacing: '-0.02em', overflow: 'hidden' }}>
                      {show.artist_photo ? <img src={show.artist_photo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : show.artist_name.slice(0, 2)}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--txt)', letterSpacing: '-0.01em' }}>{show.artist_name}</div>
                      {show.genre && <div style={{ fontSize: 9, color: 'var(--txt-3)', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{show.genre}</div>}
                      <div style={{ fontSize: 16, fontWeight: 900, color: 'var(--green)', marginTop: 4, letterSpacing: '-0.02em' }}>{formatDate(show.date)}</div>
                    </div>
                    <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(show.id) }} style={{
                      width: 40, height: 40, borderRadius: 8, flexShrink: 0,
                      background: isLiked(show.id) ? 'rgba(255,77,106,0.12)' : 'transparent',
                      border: `1px solid ${isLiked(show.id) ? 'var(--red)' : 'var(--border)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', transition: 'all 0.15s',
                    }}>
                      <Heart size={18} strokeWidth={2} color={isLiked(show.id) ? 'var(--red)' : 'var(--txt-3)'} fill={isLiked(show.id) ? 'var(--red)' : 'none'} />
                    </button>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}

        {affiliatedArtists.length > 0 && (
          <div style={{ marginTop: 28, marginBottom: 20 }}>
            <div style={{ fontSize: 9, color: 'var(--txt-3)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>Artistes affiliés</div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {affiliatedArtists.map(a => a && (
                <Link key={a.id} href={`/artist/${a.id}`} style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 68 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 10, background: 'var(--bg-2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 900, color: 'var(--green)', letterSpacing: '-0.03em', overflow: 'hidden' }}>
                    {a.photo_url ? <img src={a.photo_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : a.name.slice(0, 2).toUpperCase()}
                  </div>
                  <span style={{ fontSize: 10, color: 'var(--txt-2)', textAlign: 'center', width: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 500 }}>{a.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function VenuePageClient({ venue }: { venue: Venue }) {
  return (
    <PlayerProvider>
      <div style={{ display: 'flex', height: '100dvh', background: 'var(--bg)', overflow: 'hidden' }}>
        <NavBar />
        <VenueContent venue={venue} />
      </div>
    </PlayerProvider>
  )
}
