'use client'
import { Track, Territory, getArtistsByTerritory } from '@/lib/data'
import { usePlayer } from '@/lib/player-context'
import { X, Play, Pause, Radio, Shuffle, User } from 'lucide-react'
import Link from 'next/link'
import { useLiveTracks } from '@/lib/useTerritory'
import { getGenreColor } from '@/lib/genreColors'

type Props = { territory: Territory; tracks: Track[]; onClose: () => void; selectedGenres?: string[] }

export default function TerritoryPanel({ territory, tracks: staticTracks, onClose, selectedGenres = [] }: Props) {
  const { track: activeTrack, isPlaying, play, pause, resume, queue } = usePlayer()
  const artists = getArtistsByTerritory(territory.id)
  const { tracks: liveTracks } = useLiveTracks(territory.id)
  const isThisRadio = queue.length > 0 && queue[0]?.territory_id === territory.id

  const combinedTracks = [
    ...liveTracks.map(t => ({
      id: t.id, title: t.title, artist_id: t.artist_id, artist_name: t.artist_name,
      genre: t.genre || '', audio_url: t.audio_url, cover_url: t.cover_url,
      territory_id: t.territory_id, territory_label: t.territory_label,
      play_count: t.play_count, created_at: t.created_at,
    })),
    ...staticTracks,
  ]

  const allTracks = selectedGenres.length
    ? combinedTracks.filter(t => selectedGenres.includes(t.genre))
    : combinedTracks

  const shuffled = () => [...allTracks].sort(() => Math.random() - 0.5)

  const playRandomTrack = () => {
    const pool = allTracks.length > 1 && isThisRadio && activeTrack
      ? allTracks.filter(t => t.id !== activeTrack.id)
      : allTracks
    if (!pool.length) return
    const pick = pool[Math.floor(Math.random() * pool.length)]
    play(pick, shuffled(), territory.label)
  }

  const toggleRadio = () => {
    if (!isThisRadio) { playRandomTrack(); return }
    isPlaying ? pause() : resume()
  }

  const color = activeTrack ? getGenreColor(activeTrack.genre) : 'var(--txt)'

  return (
    <div style={{
      position: 'absolute', top: 0, right: 0, bottom: 0, width: 340,
      background: 'var(--bg-1)',
      borderLeft: '2px solid var(--txt)',
      display: 'flex', flexDirection: 'column',
      animation: 'fadeUp 0.2s ease', zIndex: 20,
    }}>
      {/* Header */}
      <div style={{
        padding: '0 20px', height: 80,
        borderBottom: '2px solid var(--txt)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>
            // TERRITOIRE
          </div>
          <div style={{ fontSize: 32, fontFamily: 'var(--font-display)', color: 'var(--txt)', letterSpacing: '0.04em', lineHeight: 1 }}>
            {territory.label.toUpperCase()}
          </div>
        </div>
        <button onClick={onClose} style={{
          width: 32, height: 32, background: 'transparent',
          border: '2px solid var(--txt)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--txt)',
        }}>
          <X size={14} strokeWidth={2} />
        </button>
      </div>

      {/* Bouton Radio aveugle */}
      <div style={{ borderBottom: '1px solid var(--border)' }}>
        <button onClick={toggleRadio} style={{
          width: '100%', padding: '40px 20px',
          background: isThisRadio && isPlaying ? 'var(--txt)' : 'transparent',
          border: 'none', borderBottom: '1px solid var(--border)',
          cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
          transition: 'background 0.15s',
        }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%', border: `2px solid ${isThisRadio && isPlaying ? 'var(--bg)' : 'var(--txt)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            animation: !isThisRadio || !isPlaying ? 'radioPulse 1.8s ease-in-out infinite' : 'none',
          }}>
            {isThisRadio && isPlaying
              ? <Pause size={24} strokeWidth={2} color="var(--bg)" />
              : <Radio size={24} strokeWidth={2} color="var(--txt)" />
            }
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 16, fontFamily: 'var(--font-display)', letterSpacing: '0.05em', color: isThisRadio && isPlaying ? 'var(--bg)' : 'var(--txt)', textTransform: 'uppercase'}}>
              {isThisRadio ? 'EN COURS' : `RADIO ${territory.label.toUpperCase()}`}
            </div>
            {!isThisRadio && (
              <div style={{ fontSize: 9, color: 'var(--txt-3)', marginTop: 4, fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>
                ÉCOUTE AVEUGLE — LANCE UN ARTISTE AU HASARD
              </div>
            )}
          </div>
        </button>
      </div>

      {/* Contenu : rien avant le play, l'artiste en cours seulement après */}
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 0, display: 'flex', flexDirection: 'column' }}>
        {!isThisRadio || !activeTrack ? null : (
          <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ width: 3, background: color, height: 20 }} />
            <div>
              <div style={{ fontSize: 8, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>
                // ARTISTE RÉVÉLÉ
              </div>
              <div style={{ fontSize: 24, fontFamily: 'var(--font-display)', color: 'var(--txt)', letterSpacing: '0.03em', lineHeight: 1.1 }}>
                {activeTrack.artist_name}
              </div>
              <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', marginTop: 6 }}>
                {activeTrack.title}
              </div>
              <div style={{ fontSize: 8, padding: '2px 6px', border: `1px solid ${color}`, color, fontFamily: 'var(--font-mono)', letterSpacing: '0.08em', display: 'inline-block', marginTop: 10 }}>
                {activeTrack.genre || 'MUSIC'}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button onClick={() => (isPlaying ? pause() : resume())} style={{
                flex: 1, padding: '10px 0', background: 'transparent', border: '2px solid var(--txt)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                cursor: 'pointer', color: 'var(--txt)', fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>
                {isPlaying ? <Pause size={13} strokeWidth={2} /> : <Play size={13} strokeWidth={2} />}
                {isPlaying ? 'PAUSE' : 'PLAY'}
              </button>
              <button onClick={playRandomTrack} style={{
                flex: 1, padding: '10px 0', background: 'transparent', border: '2px solid var(--txt)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                cursor: 'pointer', color: 'var(--txt)', fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>
                <Shuffle size={13} strokeWidth={2} />
                SUIVANT
              </button>
            </div>

            <Link href={`/artist/${activeTrack.artist_id}`} style={{
              padding: '10px 0', background: 'var(--txt)', border: '2px solid var(--txt)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              cursor: 'pointer', color: 'var(--bg)', fontFamily: 'var(--font-mono)', fontSize: 10,
              letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none',
            }}>
              <User size={13} strokeWidth={2} />
              VOIR LE PROFIL
            </Link>
          </div>
        )}
      </div>

      {/* Stats en bas */}
      <div style={{ display: 'flex', borderTop: '2px solid var(--txt)', marginBottom: 80 }}>
        <div style={{ flex: 1, padding: '10px 20px', borderRight: '1px solid var(--border)' }}>
          <div style={{ fontSize: 20, fontFamily: 'var(--font-display)', color: 'var(--txt)', letterSpacing: '0.04em' }}>{allTracks.length}</div>
          <div style={{ fontSize: 8, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>SONS</div>
        </div>
        <div style={{ flex: 1, padding: '10px 20px' }}>
          <div style={{ fontSize: 20, fontFamily: 'var(--font-display)', color: 'var(--txt)', letterSpacing: '0.04em' }}>{artists.length + liveTracks.length}</div>
          <div style={{ fontSize: 8, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>ARTISTES</div>
        </div>
      </div>
    </div>
  )
}
