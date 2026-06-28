'use client'
import { Track, Territory, getArtistsByTerritory } from '@/lib/data'
import { usePlayer } from '@/lib/player-context'
import { X, Play, Pause, Radio, MapPin } from 'lucide-react'
import Link from 'next/link'
import { useLiveTracks } from '@/lib/useTerritory'

type Props = { territory: Territory; tracks: Track[]; onClose: () => void }

export default function TerritoryPanel({ territory, tracks: staticTracks, onClose }: Props) {
  const { track: activeTrack, isPlaying, play, pause, resume, queue } = usePlayer()
  const artists = getArtistsByTerritory(territory.id)
  const { tracks: liveTracks } = useLiveTracks(territory.id)
  const isThisRadio = queue.length > 0 && queue[0]?.territory_id === territory.id

  const allTracks = [
    ...liveTracks.map(t => ({
      id: t.id, title: t.title, artist_id: t.artist_id, artist_name: t.artist_name,
      genre: t.genre || '', audio_url: t.audio_url, cover_url: t.cover_url,
      territory_id: t.territory_id, territory_label: t.territory_label,
      play_count: t.play_count, created_at: t.created_at,
    })),
    ...staticTracks,
  ]

  const toggleRadio = () => {
    if (!isThisRadio) { if (allTracks.length) play(allTracks[0], allTracks, territory.label); return }
    isPlaying ? pause() : resume()
  }

  return (
    <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 320, background: 'var(--bg-1)', borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column', animation: 'fadeUp 0.2s ease', zIndex: 20 }}>
      <div style={{ padding: '18px 18px 14px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 9, color: 'var(--txt-3)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 5 }}>Territoire</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--txt)', letterSpacing: '-0.02em' }}>{territory.label}</div>
          <div style={{ fontSize: 11, color: 'var(--txt-2)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
            <MapPin size={10} strokeWidth={1.5} />
            {allTracks.length} son{allTracks.length !== 1 ? 's' : ''} · Radio 24/7
          </div>
        </div>
        <button onClick={onClose} style={{ width: 28, height: 28, borderRadius: 6, background: 'var(--bg-2)', border: '1px solid var(--border)', color: 'var(--txt-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <X size={13} strokeWidth={1.5} />
        </button>
      </div>

      <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
        <button onClick={toggleRadio} style={{ width: '100%', padding: '11px 16px', background: isThisRadio && isPlaying ? 'var(--green)' : 'var(--purple)', border: 'none', borderRadius: 8, color: isThisRadio && isPlaying ? '#080A0F' : 'white', fontSize: 13, fontWeight: 700, fontFamily: 'var(--font)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          {isThisRadio && isPlaying ? <><Pause size={14} strokeWidth={2} />Pause</> : <><Radio size={14} strokeWidth={1.5} />{isThisRadio ? 'Reprendre' : `Radio ${territory.label}`}</>}
        </button>
        {isThisRadio && isPlaying && activeTrack && (
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', background: 'var(--bg-2)', borderLeft: '2px solid var(--purple)', borderRadius: '0 6px 6px 0' }}>
            <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end', height: 12 }}>
              {[1,2,3].map(i => <span key={i} style={{ width: 2, borderRadius: 1, background: 'var(--purple)', display: 'block', animation: `eq${i} 0.8s ease-in-out infinite`, animationDelay: `${(i-1)*0.15}s` }} />)}
            </div>
            <span style={{ fontSize: 11, color: 'var(--purple-3)', fontWeight: 600 }}>{activeTrack.artist_name} — {activeTrack.title}</span>
          </div>
        )}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 80 }}>
        <div style={{ padding: '10px 18px 6px', fontSize: 9, color: 'var(--txt-3)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Artistes du territoire
        </div>

        {/* Live tracks */}
        {liveTracks.map(t => {
          const isActive = activeTrack?.id === t.id
          const playing = isActive && isPlaying
          const converted = allTracks.find(at => at.id === t.id)!
          return (
            <div key={t.id} style={{ borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 18px' }}>
                <button onClick={() => converted && (isActive ? (isPlaying ? pause() : resume()) : play(converted, allTracks, territory.label))}
                  style={{ width: 38, height: 38, borderRadius: 6, flexShrink: 0, background: isActive ? 'rgba(139,111,245,0.15)' : 'var(--bg-2)', border: `1px solid ${isActive ? 'var(--purple)' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: isActive ? 'var(--purple-3)' : 'var(--txt-3)' }}>
                  {playing ? <Pause size={13} strokeWidth={2} /> : <Play size={13} strokeWidth={1.5} />}
                </button>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: isActive ? 'var(--purple-3)' : 'var(--txt)', letterSpacing: '-0.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.title}</div>
                  <div style={{ fontSize: 10, color: 'var(--txt-3)', marginTop: 2, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{t.artist_name} · {t.genre || 'Musique'}</div>
                </div>
              </div>
            </div>
          )
        })}

        {/* Artistes statiques */}
        {artists.map(artist => {
          const t = staticTracks.find(tr => tr.artist_id === artist.id)
          const isActive = t && activeTrack?.id === t.id
          const playing = isActive && isPlaying
          return (
            <div key={artist.id} style={{ borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 18px' }}>
                <button onClick={() => t && (isActive ? (isPlaying ? pause() : resume()) : play(t, allTracks, territory.label))}
                  style={{ width: 38, height: 38, borderRadius: 6, flexShrink: 0, background: isActive ? 'rgba(139,111,245,0.15)' : 'var(--bg-2)', border: `1px solid ${isActive ? 'var(--purple)' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: isActive ? 'var(--purple-3)' : 'var(--txt-3)' }}>
                  {playing ? <Pause size={13} strokeWidth={2} /> : <Play size={13} strokeWidth={1.5} />}
                </button>
                <Link href={`/artist/${artist.id}`} style={{ flex: 1, minWidth: 0, textDecoration: 'none' }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: isActive ? 'var(--purple-3)' : 'var(--txt)', letterSpacing: '-0.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{artist.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--txt-3)', marginTop: 2, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{artist.genre}</div>
                </Link>
                <Link href={`/artist/${artist.id}`} style={{ color: 'var(--txt-3)', textDecoration: 'none', fontSize: 18, lineHeight: 1 }}>›</Link>
              </div>
            </div>
          )
        })}

        {allTracks.length === 0 && (
          <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--txt-3)', fontSize: 13, lineHeight: 1.6 }}>
            Aucun artiste dans ce territoire.<br />
            <span style={{ fontSize: 11 }}>Sois le premier à ajouter ta musique.</span>
          </div>
        )}
      </div>
    </div>
  )
}
