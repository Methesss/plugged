'use client'
import { Venue, getArtistById } from '@/lib/data'
import Link from 'next/link'
import { MapPin, ExternalLink, ArrowLeft, Heart } from 'lucide-react'
import NavBar from '@/components/NavBar'
import { useLikes } from '@/lib/useLikes'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

const TYPE_LABELS: Record<string, string> = {
  salle: 'SALLE DE SPECTACLE', bar: 'BAR CONCERT', festival: 'FESTIVAL', squat: 'FRICHE / SQUAT',
}

function VenueContent({ venue }: { venue: Venue }) {
  const affiliatedArtists = venue.affiliated_artists.map(id => getArtistById(id)).filter(Boolean)
  const { isLiked, toggle } = useLikes()
  return (
    <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 80 }}>
      <div style={{ borderBottom: '2px solid var(--txt)', position: 'relative', padding: '20px 24px 24px' }}>
        <Link href="/" style={{
          width: 36, height: 36, border: '2px solid var(--txt)', background: 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--txt)',
          textDecoration: 'none', marginBottom: 20,
        }}>
          <ArrowLeft size={16} strokeWidth={2} />
        </Link>

        <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>
          // {TYPE_LABELS[venue.type]}
        </div>
        <h1 style={{ fontSize: 48, fontFamily: 'var(--font-display)', color: 'var(--txt)', margin: 0, letterSpacing: '0.03em', lineHeight: 0.95 }}>
          {venue.name.toUpperCase()}
        </h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 14, fontSize: 11, color: 'var(--txt-2)', fontFamily: 'var(--font-mono)' }}>
          <MapPin size={12} color="var(--txt)" strokeWidth={1.5} />{venue.address}, {venue.neighborhood}
        </div>

        <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {venue.genres.map(g => (
            <span key={g} style={{ fontSize: 9, padding: '3px 8px', border: '1px solid var(--txt)', color: 'var(--txt)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{g}</span>
          ))}
        </div>
      </div>

      <div style={{ padding: '24px' }}>
        <p style={{ fontSize: 13, color: 'var(--txt-2)', lineHeight: 1.8, paddingLeft: 14, borderLeft: '3px solid var(--txt)', fontFamily: 'var(--font-mono)' }}>
          {venue.description}
        </p>

        {venue.website && (
          <a href={venue.website} target="_blank" rel="noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 16,
            fontSize: 10, color: 'var(--txt)', textDecoration: 'none', fontFamily: 'var(--font-mono)',
            letterSpacing: '0.05em', border: '2px solid var(--txt)', padding: '8px 14px',
          }}>
            <ExternalLink size={12} strokeWidth={1.5} />{venue.website.replace('https://', '').toUpperCase()}
          </a>
        )}

        {venue.upcoming_shows.length > 0 && (
          <div style={{ marginTop: 32 }}>
            <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 14 }}>
              // PROCHAINES DATES
            </div>
            {venue.upcoming_shows.map(show => (
              <div key={show.id} style={{ marginBottom: 10 }}>
                <Link href={`/artist/${show.artist_id}`} style={{ textDecoration: 'none', display: 'block' }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '14px 16px', border: '2px solid var(--txt)' }}>
                    <div style={{
                      width: 48, height: 48, flexShrink: 0, border: '2px solid var(--txt)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--font-display)', fontSize: 15, color: 'var(--txt)', letterSpacing: '0.03em', overflow: 'hidden',
                    }}>
                      {show.artist_photo ? <img src={show.artist_photo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : show.artist_name.slice(0, 2).toUpperCase()}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--txt)' }}>{show.artist_name}</div>
                      {show.genre && <div style={{ fontSize: 9, color: 'var(--txt-3)', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)' }}>{show.genre}</div>}
                      <div style={{ fontSize: 20, fontFamily: 'var(--font-display)', color: 'var(--txt)', marginTop: 6, letterSpacing: '0.03em' }}>{formatDate(show.date).toUpperCase()}</div>
                    </div>
                    <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(show.id) }} style={{
                      width: 40, height: 40, flexShrink: 0, background: isLiked(show.id) ? 'var(--txt)' : 'transparent',
                      border: '2px solid var(--txt)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                    }}>
                      <Heart size={16} strokeWidth={2} color={isLiked(show.id) ? 'var(--bg)' : 'var(--txt)'} fill={isLiked(show.id) ? 'var(--bg)' : 'none'} />
                    </button>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}

        {affiliatedArtists.length > 0 && (
          <div style={{ marginTop: 32 }}>
            <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 14 }}>
              // ARTISTES AFFILIÉS
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {affiliatedArtists.map(a => a && (
                <Link key={a.id} href={`/artist/${a.id}`} style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 74 }}>
                  <div style={{
                    width: 60, height: 60, border: '2px solid var(--txt)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 16, fontFamily: 'var(--font-display)', color: 'var(--txt)', letterSpacing: '0.04em', overflow: 'hidden',
                  }}>
                    {a.photo_url ? <img src={a.photo_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : a.name.slice(0, 2).toUpperCase()}
                  </div>
                  <span style={{ fontSize: 9, color: 'var(--txt-2)', textAlign: 'center', width: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)', letterSpacing: '0.03em' }}>{a.name.toUpperCase()}</span>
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
    <div style={{ display: 'flex', height: '100dvh', overflow: 'hidden' }}>
      <NavBar />
      <div style={{
        flex: 1, overflow: 'hidden',
        background: 'var(--bg)',
        backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
        padding: '32px 24px',
      }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: 640, height: 'calc(100dvh - 64px)' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'var(--bg-1)', border: '2px solid var(--txt)', transform: 'translate(10px, 10px)', zIndex: 1 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'var(--bg-1)', border: '2px solid var(--txt)', transform: 'translate(5px, 5px)', zIndex: 2 }} />
          <div style={{
            position: 'relative', zIndex: 3, height: '100%',
            background: 'var(--bg-1)', border: '2px solid var(--txt)',
            boxShadow: '0 12px 32px rgba(0,0,0,0.18)',
            display: 'flex', flexDirection: 'column', overflow: 'hidden',
          }}>
            <VenueContent venue={venue} />
          </div>
        </div>
      </div>
    </div>
  )
}
