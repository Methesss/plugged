'use client'
import { Artist, getArtistById } from '@/lib/data'
import Link from 'next/link'
import { MapPin, Music, Play, Pause, ArrowLeft, ExternalLink, Heart, Send, Check } from 'lucide-react'
import { useState, useRef } from 'react'
import NavBar from '@/components/NavBar'
import { useLikes } from '@/lib/useLikes'
import { useContactedArtists } from '@/lib/useContactedArtists'
import { getGenreColor } from '@/lib/genreColors'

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
  return (
    <div style={{ marginTop: 28 }}>
      <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 10 }}>
        // EXTRAIT
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px', border: '2px solid var(--txt)' }}>
        <button onClick={togglePlay} style={{
          width: 44, height: 44, border: '2px solid var(--txt)', background: playing ? 'var(--txt)' : 'transparent',
          color: playing ? 'var(--bg)' : 'var(--txt)', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}>
          {playing ? <Pause size={17} strokeWidth={2} /> : <Play size={17} strokeWidth={2} />}
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ height: 3, background: 'var(--border)', position: 'relative' }}>
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${progress * 100}%`, background: 'var(--txt)', transition: 'width 0.1s linear' }} />
          </div>
        </div>
      </div>
      <audio ref={audioRef} src={url} onTimeUpdate={e => { const a = e.currentTarget; setProgress(a.duration ? a.currentTime / a.duration : 0) }} onEnded={() => setPlaying(false)} />
    </div>
  )
}

function ContactForm({ artistId, artistName }: { artistId: string; artistName: string }) {
  const { hasContacted, markContacted } = useContactedArtists()
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const alreadyContacted = hasContacted(artistId) || sent

  const handleSend = () => {
    if (!message.trim()) return
    // Prototype : aucun email n'est réellement envoyé.
    markContacted(artistId)
    setSent(true)
  }

  return (
    <div style={{ marginTop: 36 }}>
      <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 14 }}>
        // CONTACTER {artistName.toUpperCase()}
      </div>

      {alreadyContacted ? (
        <div style={{
          padding: '16px', border: '2px solid var(--txt)', display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Check size={16} strokeWidth={2} color="var(--txt)" />
          <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--txt)', letterSpacing: '0.03em' }}>
            MESSAGE ENVOYÉ. TU NE PEUX ENVOYER QU'UN SEUL MESSAGE PAR ARTISTE.
          </div>
        </div>
      ) : (
        <div>
          <textarea
            placeholder={`Écris ton message à ${artistName}...`}
            value={message}
            onChange={e => setMessage(e.target.value)}
            rows={4}
            style={{
              width: '100%', padding: '14px', background: 'var(--bg-1)', border: '2px solid var(--txt)',
              fontSize: 13, color: 'var(--txt)', fontFamily: 'var(--font-mono)', outline: 'none', resize: 'none',
            }}
          />
          <button onClick={handleSend} disabled={!message.trim()} style={{
            marginTop: 10, padding: '13px 20px', background: message.trim() ? 'var(--txt)' : 'transparent',
            border: '2px solid var(--txt)', color: message.trim() ? 'var(--bg)' : 'var(--txt-3)',
            fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
            cursor: message.trim() ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <Send size={13} strokeWidth={2} />
            ENVOYER
          </button>
        </div>
      )}
    </div>
  )
}

function ArtistContent({ artist }: { artist: Artist }) {
  const affiliated = artist.affiliated.map(id => getArtistById(id)).filter(Boolean) as Artist[]
  const { isLiked, toggle } = useLikes()
  const genreColor = getGenreColor(artist.genre)

  return (
    <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 80 }}>
      {/* Header */}
      <div style={{ borderBottom: '2px solid var(--txt)', position: 'relative', padding: '20px 24px 24px' }}>
        <Link href="/" style={{
          width: 36, height: 36, border: '2px solid var(--txt)', background: 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--txt)',
          textDecoration: 'none', marginBottom: 20,
        }}>
          <ArrowLeft size={16} strokeWidth={2} />
        </Link>

        <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>
          // ARTISTE
        </div>
        <h1 style={{ fontSize: 56, fontFamily: 'var(--font-display)', color: 'var(--txt)', margin: 0, letterSpacing: '0.03em', lineHeight: 0.95 }}>
          {artist.name.toUpperCase()}
        </h1>

        <div style={{ display: 'flex', gap: 20, marginTop: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--txt-2)', fontFamily: 'var(--font-mono)' }}>
            <MapPin size={12} color="var(--txt)" strokeWidth={1.5} />
            {artist.neighborhood}
          </div>
          <div style={{ fontSize: 9, padding: '3px 8px', border: `1px solid ${genreColor}`, color: genreColor, fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>
            {artist.genre || 'MUSIC'}
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div style={{ padding: '24px' }}>
        <p style={{ fontSize: 13, color: 'var(--txt-2)', lineHeight: 1.8, paddingLeft: 14, borderLeft: '3px solid var(--txt)', fontFamily: 'var(--font-mono)' }}>
          {artist.bio}
        </p>

        {artist.audio_preview_url && <AudioPlayer url={artist.audio_preview_url} />}

        {/* Prochaines dates */}
        {artist.upcoming_shows.length > 0 && (
          <div style={{ marginTop: 36 }}>
            <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 14 }}>
              // PROCHAINES DATES
            </div>
            {artist.upcoming_shows.map(show => (
              <div key={show.id} style={{ marginBottom: 10 }}>
                <Link href={`/venue/${show.venue_id}`} style={{ textDecoration: 'none', display: 'block' }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '14px 16px', border: '2px solid var(--txt)' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--txt)' }}>{show.venue_name}</div>
                      <div style={{ fontSize: 9, color: 'var(--txt-3)', marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.1em', fontFamily: 'var(--font-mono)' }}>{show.venue_city}</div>
                      <div style={{ fontSize: 20, fontFamily: 'var(--font-display)', color: 'var(--txt)', marginTop: 6, letterSpacing: '0.03em' }}>
                        {formatDate(show.date).toUpperCase()}
                      </div>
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

        {/* Artistes affiliés */}
        {affiliated.length > 0 && (
          <div style={{ marginTop: 36 }}>
            <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 14 }}>
              // ARTISTES AFFILIÉS
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {affiliated.map(a => (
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

        <ContactForm artistId={artist.id} artistName={artist.name} />
      </div>
    </div>
  )
}

export default function ArtistPageClient({ artist }: { artist: Artist }) {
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
        <div style={{
          position: 'relative', width: '100%', maxWidth: 640, height: 'calc(100dvh - 64px)',
        }}>
          {/* Copies décalées derrière la carte */}
          <div style={{ position: 'absolute', inset: 0, background: 'var(--bg-1)', border: '2px solid var(--txt)', transform: 'translate(10px, 10px)', zIndex: 1 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'var(--bg-1)', border: '2px solid var(--txt)', transform: 'translate(5px, 5px)', zIndex: 2 }} />
          {/* Carte principale */}
          <div style={{
            position: 'relative', zIndex: 3, height: '100%',
            background: 'var(--bg-1)', border: '2px solid var(--txt)',
            boxShadow: '0 12px 32px rgba(0,0,0,0.18)',
            display: 'flex', flexDirection: 'column', overflow: 'hidden',
          }}>
            <ArtistContent artist={artist} />
          </div>
        </div>
      </div>
    </div>
  )
}
