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
    // Howler global volume
    if (typeof window !== 'undefined') {
      const Howler = (window as any).Howler
      if (Howler) Howler.volume(v)
    }
  }

  const toggleMute = () => {
    if (muted) { handleVolume(volume || 0.7) } else { handleVolume(0) }
    setMuted(!muted)
  }

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, height: 'var(--player-h)',
      background: 'rgba(8,10,15,0.97)', backdropFilter: 'blur(24px)',
      borderTop: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px',
      zIndex: 100, animation: 'fadeUp 0.3s ease',
    }}>
      {/* Cover */}
      <div style={{ width: 40, height: 40, borderRadius: 6, background: 'var(--bg-2)', border: '1px solid var(--border-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--purple-3)', flexShrink: 0, fontWeight: 700, overflow: 'hidden' }}>
        {track.cover_url
          ? <img src={track.cover_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : track.artist_name.slice(0, 2).toUpperCase()
        }
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--txt)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', letterSpacing: '-0.01em' }}>{track.title}</div>
        <div style={{ fontSize: 10, color: 'var(--txt-2)', marginTop: 2, display: 'flex', gap: 6, alignItems: 'center', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          {track.artist_name}
          {territoryLabel && <>
            <span style={{ color: 'var(--txt-3)' }}>·</span>
            <span style={{ color: 'var(--green)' }}>Radio {territoryLabel}</span>
          </>}
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={prev} style={btnStyle}><SkipBack size={14} strokeWidth={1.5} /></button>
        <button onClick={isPlaying ? pause : resume} style={{ ...btnStyle, width: 36, height: 36, background: 'var(--purple)', border: 'none', color: 'white' }}>
          {isPlaying ? <Pause size={14} strokeWidth={2} /> : <Play size={14} strokeWidth={2} />}
        </button>
        <button onClick={next} style={btnStyle}><SkipForward size={14} strokeWidth={1.5} /></button>
      </div>

      {/* Progress */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: 180, flexShrink: 0 }}>
        <span style={{ fontSize: 9, color: 'var(--txt-3)', fontFamily: 'var(--font-mono)', minWidth: 28 }}>{fmt(progress * duration)}</span>
        <div onClick={e => { const r = (e.target as HTMLElement).getBoundingClientRect(); seek((e.clientX - r.left) / r.width) }}
          style={{ flex: 1, height: 2, background: 'var(--bg-3)', borderRadius: 2, cursor: 'pointer' }}>
          <div style={{ height: '100%', width: `${progress * 100}%`, background: 'var(--purple)', borderRadius: 2, transition: 'width 0.1s linear' }} />
        </div>
        <span style={{ fontSize: 9, color: 'var(--txt-3)', fontFamily: 'var(--font-mono)', minWidth: 28 }}>{fmt(duration)}</span>
      </div>

      {/* Volume */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        <button onClick={toggleMute} style={{ ...btnStyle, border: 'none', background: 'transparent', color: muted ? 'var(--txt-3)' : 'var(--txt-2)' }}>
          {muted || volume === 0 ? <VolumeX size={14} strokeWidth={1.5} /> : <Volume2 size={14} strokeWidth={1.5} />}
        </button>
        <input
          type="range" min={0} max={1} step={0.01} value={muted ? 0 : volume}
          onChange={e => handleVolume(parseFloat(e.target.value))}
          style={{ width: 72, accentColor: 'var(--purple)', cursor: 'pointer' }}
        />
      </div>
    </div>
  )
}

const btnStyle: React.CSSProperties = {
  width: 30, height: 30, borderRadius: 6,
  background: 'transparent', border: '1px solid var(--border-2)',
  color: 'var(--txt-2)', display: 'flex', alignItems: 'center', justifyContent: 'center',
  cursor: 'pointer',
}
