'use client'
import { Artist, getArtistById } from '@/lib/data'
import Link from 'next/link'
import { MapPin, Music, Play, Pause, ArrowLeft, Calendar, ExternalLink, Heart } from 'lucide-react'
import { useState, useRef } from 'react'
import NavBar from '@/components/NavBar'
import { PlayerProvider } from '@/lib/player-context'
import { useLikes } from '@/lib/useLikes'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

function AudioPlayer({ url }: { url: string }) {
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)
  const togglePlay = () => {
    const a = audioRef.current
    if (!a) return
    if (playing) { a.pause(); setPlaying(false) } else { a.play(); setPlaying(true) }
  }
  const bars = Array.from({ length: 28 }, (_, i) => 3 + Math.abs(Math.sin(i * 0.8)) * 14)
  return (
    <div style={{ marginTop: 20, padding: '14px 16px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 10 }}>
      <div style={{ fontSize: 9, color: 'var(--txt-3)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>Extrait</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={togglePlay} style={{ width: 36, height: 36, borderRadius: 6, border: 'none', background: 'var(--purple)', color: 'white', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          {playing ? <Pause size={14} strokeWidth={2} /> : <Play size={14} strokeWidth={2} />}
        </button>
        <div style={{ flex: 1, display: 'flex', gap: 2, alignItems: 'center', height: 24, overflow: 'hidden' }}>
          {bars.map((h, i) => (
            <div key={i} style={{ flex: 1, height: h, maxHeight: 24, borderRadius: 2, minWidth: 2, background: playing && i < progress * 28 ? 'var(--purple)' : 'var(--bg-3)', transition: 'background 0.1s' }} />
          ))}
        </div>
      </div>
      <audio ref={audioRef} src={url} onTimeUpdate={e => { const a = e.currentTarget; setProgress(a.duration ? a.currentTime / a.duration : 0) }} onEnded={() => setPlaying(false)} />
    </div>
  )
}

function ArtistContent({ artist }: { artist: Artist }) {
  const affiliated = artist.affiliated.map(id => getArtistById(id)).filter(Boolean) as Artist[]
  const { isLiked, toggle } = useLikes()
  return (
    <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 80 }}>
      <div style={{ height: 220, background: 'var(--bg-2)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(139,111,245,0.15) 0%, rgba(0,232,150,0.05) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.5 }} />
        {artist.photo_url
          ? <img src={artist.photo_url} alt={artist.name} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
          : <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 80, height: 80, borderRadius: 12, background: 'rgba(139,111,245,0.15)', border: '1px solid var(--purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 900, color: 'var(--purple-3)', letterSpacing: '-0.04em' }}>
                {artist.name.slice(0, 2).toUpperCase()}
              </div>
            </div>
        }
        <Link href="/" style={{ position: 'absolute', top: 14, left: 14, width: 32, height: 32, borderRadius: 6, background: 'rgba(8,10,15,0.8)', backdropFilter: 'blur(8px)', border: '1px solid var(--border-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--txt)', textDecoration: 'none' }}>
          <ArrowLeft size={15} strokeWidth={1.5} />
        </Link>
        <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(8,10,15,0.8)', backdropFilter: 'blur(8px)', border: '1px solid rgba(139,111,245,0.3)', borderRadius: 4, padding: '4px 10px', fontSize: 9, color: 'var(--purple-3)', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          {artist.territory_id.replace('-', ' ')}
        </div>
      </div>

      <div style={{ padding: '20px 20px 0' }}>
        <h1 style={{ fontSize: 32, fontWeight: 900, color: 'var(--txt)', margin: 0, letterSpacing: '-0.03em', lineHeight: 1 }}>{artist.name}</h1>
        <div style={{ display: 'flex', gap: 16, marginTop: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--txt-2)' }}><MapPin size={11} color="var(--purple)" strokeWidth={1.5} />{artist.neighborhood}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--txt-2)' }}><Music size={11} color="var(--purple)" strokeWidth={1.5} />{artist.genre}</div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--txt-2)', lineHeight: 1.7, marginTop: 14, borderLeft: '2px solid var(--border-2)', paddingLeft: 12 }}>{artist.bio}</p>
        {artist.audio_preview_url && <AudioPlayer url={artist.audio_preview_url} />}

        {artist.upcoming_shows.length > 0 && (
          <div style={{ marginTop: 28 }}>
            <div style={{ fontSize: 9, color: 'var(--txt-3)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Calendar size={10} strokeWidth={2} /> Prochaines dates
            </div>
            {artist.upcoming_shows.map(show => (
              <div key={show.id} style={{ marginBottom: 8 }}>
                <Link href={`/venue/${show.venue_id}`} style={{ textDecoration: 'none', display: 'block' }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '12px 14px', background: 'var(--bg-2)', borderRadius: 8, border: '1px solid var(--border)' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 8, flexShrink: 0, background: 'var(--bg-3)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img src="/logo.svg" alt="" style={{ width: 24, height: 24, objectFit: 'contain', opacity: 0.4 }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--txt)', letterSpacing: '-0.01em' }}>{show.venue_name}</div>
                      <div style={{ fontSize: 10, color: 'var(--txt-3)', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{show.venue_city}</div>
                      <div style={{ fontSize: 16, fontWeight: 900, color: 'var(--purple-3)', marginTop: 4, letterSpacing: '-0.02em' }}>{formatDate(show.date)}</div>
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

        {affiliated.length > 0 && (
          <div style={{ marginTop: 28, marginBottom: 20 }}>
            <div style={{ fontSize: 9, color: 'var(--txt-3)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>Artistes affiliés</div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {affiliated.map(a => (
                <Link key={a.id} href={`/artist/${a.id}`} style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 68 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 10, background: 'var(--bg-2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 900, color: 'var(--purple-3)', letterSpacing: '-0.03em', overflow: 'hidden' }}>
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

export default function ArtistPageClient({ artist }: { artist: Artist }) {
  return (
    <PlayerProvider>
      <div style={{ display: 'flex', height: '100dvh', background: 'var(--bg)', overflow: 'hidden' }}>
        <NavBar />
        <ArtistContent artist={artist} />
      </div>
    </PlayerProvider>
  )
}
