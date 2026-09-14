'use client'
import { usePlayer } from '@/lib/player-context'
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react'
import { useState } from 'react'

export default function Player() {
  const { track, isPlaying, progress, duration, territoryLabel, pause, resume, seek, next, prev } = usePlayer()
  const [volume, setVolume] = useState(1)
  const [muted, setMuted] = useState(false)

  if (!track) return null

  const fmt = (s: number) => `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`

  const handleVolume = (v: number) => {
    setVolume(v)
    setMuted(v === 0)
    if (typeof window !== 'undefined') {
      const H = (window as any).Howler
      if (H) H.volume(v)
    }
  }

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      height: 'var(--player-h)',
      background: 'var(--txt)',
      borderTop: '2px solid var(--txt)',
      display: 'flex', alignItems: 'center', gap: 0,
      zIndex: 100,
    }}>
      {/* Cover / initiales */}
      <div style={{
        width: 68, height: '100%', flexShrink: 0,
        background: 'var(--bg-3)',
        borderRight: '2px solid var(--bg)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-display)', fontSize: 18,
        color: 'var(--txt)', letterSpacing: '0.05em',
        overflow: 'hidden',
      }}>
        {track.cover_url
          ? <img src={track.cover_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : (
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 20 }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{
                  width: 4, background: 'var(--txt)', borderRadius: 1,
                  height: isPlaying ? undefined : '30%',
                  animation: isPlaying ? `eqBar ${0.6 + i * 0.15}s ease-in-out infinite ${i * 0.12}s` : 'none',
                }} />
              ))}
            </div>
          )
        }
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0, padding: '0 16px', borderRight: '1px solid rgba(255,255,255,0.15)' }}>
        <div style={{ fontSize: 13, fontFamily: 'var(--font-display)', color: 'var(--bg)', letterSpacing: '0.06em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {track.title}
        </div>
        <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', marginTop: 2, display: 'flex', gap: 8, alignItems: 'center', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
          {track.artist_name}
          {territoryLabel && <>
            <span>·</span>
            <span style={{ color: 'rgba(255,255,255,0.7)' }}>RADIO {territoryLabel.toUpperCase()}</span>
          </>}
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', height: '100%', borderRight: '1px solid rgba(255,255,255,0.15)' }}>
        <button onClick={prev} style={ctrlBtn}>
          <SkipBack size={14} strokeWidth={2} />
        </button>
        <button onClick={isPlaying ? pause : resume} style={{
          ...ctrlBtn,
          width: 68, background: 'var(--bg)',
          borderLeft: '1px solid rgba(255,255,255,0.15)',
          borderRight: '1px solid rgba(255,255,255,0.15)',
          color: 'var(--txt)',
        }}>
          {isPlaying ? <Pause size={16} strokeWidth={2} /> : <Play size={16} strokeWidth={2} />}
        </button>
        <button onClick={next} style={ctrlBtn}>
          <SkipForward size={14} strokeWidth={2} />
        </button>
      </div>

      {/* Progress */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', width: 200, flexShrink: 0, borderRight: '1px solid rgba(255,255,255,0.15)' }}>
        <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-mono)', minWidth: 28 }}>
          {fmt(progress * duration)}
        </span>
        <div
          onClick={e => { const r = (e.target as HTMLElement).getBoundingClientRect(); seek((e.clientX - r.left) / r.width) }}
          style={{ flex: 1, height: 2, background: 'rgba(255,255,255,0.2)', cursor: 'pointer' }}
        >
          <div style={{ height: '100%', width: `${progress * 100}%`, background: 'var(--bg)', transition: 'width 0.1s linear' }} />
        </div>
        <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-mono)', minWidth: 28 }}>
          {fmt(duration)}
        </span>
      </div>

      {/* Volume */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px', flexShrink: 0 }}>
        <button onClick={() => handleVolume(muted ? volume || 0.7 : 0)} style={{ ...ctrlBtn, border: 'none' }}>
          {muted ? <VolumeX size={13} strokeWidth={2} /> : <Volume2 size={13} strokeWidth={2} />}
        </button>
        <input
          type="range" min={0} max={1} step={0.01}
          value={muted ? 0 : volume}
          onChange={e => handleVolume(parseFloat(e.target.value))}
          style={{ width: 64, accentColor: 'var(--bg)', cursor: 'pointer' }}
        />
      </div>
    </div>
  )
}

const ctrlBtn: React.CSSProperties = {
  width: 44, height: '100%',
  background: 'transparent', border: 'none',
  color: 'rgba(255,255,255,0.7)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  cursor: 'pointer',
}
