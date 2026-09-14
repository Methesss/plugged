'use client'
import { useState, useRef } from 'react'
import { useAuth } from '@/lib/useAuth'
import { usePlayer } from '@/lib/player-context'
import { supabase } from '@/lib/supabase'
import { Plus, X, Upload, Music, Calendar } from 'lucide-react'

export default function AddButton() {
  const { user, profile } = useAuth()
  const { track } = usePlayer()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [title, setTitle] = useState('')
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const audioRef = useRef<HTMLInputElement>(null)
  const [artistName, setArtistName] = useState('')
  const [showGenre, setShowGenre] = useState('')
  const [showDate, setShowDate] = useState('')
  const [showDesc, setShowDesc] = useState('')

  if (!user || !profile) return null

  const reset = () => {
    setTitle(''); setAudioFile(null)
    setArtistName(''); setShowGenre(''); setShowDate(''); setShowDesc('')
    setError(''); setSuccess(false)
  }

  const handleUploadTrack = async () => {
    if (!audioFile || !title) { setError('Titre et fichier audio requis'); return }
    setLoading(true); setError('')
    try {
      const ext = audioFile.name.split('.').pop()
      const path = `${user.id}/${Date.now()}.${ext}`
      const { error: upErr } = await supabase.storage.from('tracks').upload(path, audioFile, { upsert: true })
      if (upErr) throw upErr
      const { data: { publicUrl } } = supabase.storage.from('tracks').getPublicUrl(path)
      const { error: dbErr } = await supabase.from('tracks').upsert({ user_id: user.id, title, audio_url: publicUrl }, { onConflict: 'user_id' })
      if (dbErr) throw dbErr
      setSuccess(true)
    } catch (e: any) { setError(e.message) }
    setLoading(false)
  }

  const handleAddShow = async () => {
    if (!artistName || !showDate) { setError("Nom d'artiste et date requis"); return }
    setLoading(true); setError('')
    try {
      const { error: dbErr } = await supabase.from('shows').insert({ venue_id: user.id, artist_name: artistName, genre: showGenre || null, date: showDate, description: showDesc || null })
      if (dbErr) throw dbErr
      setSuccess(true)
    } catch (e: any) { setError(e.message) }
    setLoading(false)
  }

  return (
    <>
      <style>{`
        .add-btn-fixed {
          position: fixed;
          bottom: ${track ? 'calc(var(--player-h) + 20px)' : '24px'};
          left: calc(80px + 20px);
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: var(--txt);
          border: 2px solid var(--txt);
          color: var(--bg);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 60;
          box-shadow: 0 4px 16px rgba(0,0,0,0.25);
          transition: bottom 0.2s ease;
        }
        @media (max-width: 767px) {
          .add-btn-fixed { bottom: ${track ? 'calc(var(--player-h) + var(--nav-h) + 16px)' : 'calc(var(--nav-h) + 16px)'} !important; left: 16px !important; }
        }
      `}</style>

      <button className="add-btn-fixed" onClick={() => { setOpen(true); reset() }}>
        <Plus size={24} strokeWidth={2} />
      </button>

      {open && (
        <div onClick={e => { if (e.target === e.currentTarget) { setOpen(false); reset() } }}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div style={{ background: 'var(--bg-1)', border: '1px solid var(--border-2)', borderRadius: 14, width: '100%', maxWidth: 400, padding: 24, animation: 'fadeUp 0.2s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 9, color: 'var(--txt-3)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 4 }}>
                  {profile.type === 'artiste' ? 'Mon son' : 'Nouvel événement'}
                </div>
                <div style={{ fontSize: 18, fontWeight: 900, color: 'var(--txt)', letterSpacing: '-0.02em' }}>
                  {profile.type === 'artiste' ? 'Ajouter / Remplacer mon son' : 'Ajouter une date'}
                </div>
              </div>
              <button onClick={() => { setOpen(false); reset() }} style={{ width: 28, height: 28, borderRadius: 7, background: 'var(--bg-2)', border: '1px solid var(--border)', color: 'var(--txt-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <X size={13} strokeWidth={1.5} />
              </button>
            </div>

            {success ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ width: 48, height: 48, borderRadius: 10, background: 'var(--green-2)', border: '1px solid var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4 11l5 5 9-9" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--txt)' }}>{profile.type === 'artiste' ? 'Son publié !' : 'Date ajoutée !'}</div>
                <div style={{ fontSize: 12, color: 'var(--txt-3)', marginTop: 6 }}>
                  {profile.type === 'artiste' ? 'Ta musique est maintenant dans la radio de ton territoire.' : "L'événement apparaît sur ton profil."}
                </div>
                <button onClick={() => { setOpen(false); reset() }} style={{ marginTop: 16, padding: '9px 20px', background: 'var(--txt)', border: 'none', borderRadius: 8, color: 'white', fontSize: 13, fontWeight: 700, fontFamily: 'var(--font)', cursor: 'pointer' }}>Fermer</button>
              </div>
            ) : profile.type === 'artiste' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <input placeholder="Titre du morceau *" value={title} onChange={e => setTitle(e.target.value)}
                  style={{ padding: '11px 14px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, color: 'var(--txt)', fontFamily: 'var(--font)', outline: 'none' }}
                  onFocus={e => e.currentTarget.style.borderColor = 'var(--purple)'}
                  onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'} />
                <div onClick={() => audioRef.current?.click()} style={{ padding: '20px', border: `1.5px dashed ${audioFile ? 'var(--green)' : 'var(--border-2)'}`, borderRadius: 10, cursor: 'pointer', textAlign: 'center', background: audioFile ? 'var(--green-2)' : 'transparent' }}>
                  {audioFile
                    ? <><Music size={18} color="var(--green)" strokeWidth={1.5} /><div style={{ fontSize: 12, color: 'var(--green)', fontWeight: 600, marginTop: 6 }}>{audioFile.name}</div></>
                    : <><Upload size={18} color="var(--txt-3)" strokeWidth={1.5} /><div style={{ fontSize: 12, color: 'var(--txt-3)', marginTop: 6 }}>Clique pour uploader ton son</div><div style={{ fontSize: 10, color: 'var(--txt-3)', marginTop: 3 }}>MP3, WAV, FLAC · max 50 Mo</div></>
                  }
                  <input ref={audioRef} type="file" accept="audio/*" hidden onChange={e => e.target.files?.[0] && setAudioFile(e.target.files[0])} />
                </div>
                <div style={{ fontSize: 10, color: 'var(--txt-3)', padding: '8px 10px', background: 'var(--bg-2)', borderRadius: 7, lineHeight: 1.6 }}>Tu n'as droit qu'à un seul son. Uploader un nouveau son remplacera l'ancien.</div>
                {error && <div style={{ fontSize: 12, color: 'var(--red)', padding: '8px 12px', background: 'rgba(255,77,106,0.08)', border: '1px solid rgba(255,77,106,0.2)', borderRadius: 7 }}>{error}</div>}
                <button onClick={handleUploadTrack} disabled={loading} style={{ padding: '12px', background: 'var(--txt)', border: 'none', borderRadius: 9, color: 'white', fontSize: 13, fontWeight: 700, fontFamily: 'var(--font)', cursor: loading ? 'wait' : 'pointer', opacity: loading ? 0.7 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {loading ? <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'block' }} /> : 'Publier mon son'}
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <input placeholder="Nom de l'artiste *" value={artistName} onChange={e => setArtistName(e.target.value)}
                  style={{ padding: '11px 14px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, color: 'var(--txt)', fontFamily: 'var(--font)', outline: 'none' }}
                  onFocus={e => e.currentTarget.style.borderColor = 'var(--purple)'}
                  onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'} />
                <input placeholder="Genre" value={showGenre} onChange={e => setShowGenre(e.target.value)}
                  style={{ padding: '11px 14px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, color: 'var(--txt)', fontFamily: 'var(--font)', outline: 'none' }}
                  onFocus={e => e.currentTarget.style.borderColor = 'var(--purple)'}
                  onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'} />
                <input type="date" value={showDate} onChange={e => setShowDate(e.target.value)}
                  style={{ padding: '11px 14px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, color: 'var(--txt)', fontFamily: 'var(--font)', outline: 'none' }} />
                <textarea placeholder="Description (optionnel)" value={showDesc} onChange={e => setShowDesc(e.target.value)} rows={3}
                  style={{ padding: '11px 14px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 13, color: 'var(--txt)', fontFamily: 'var(--font)', outline: 'none', resize: 'none' }}
                  onFocus={e => e.currentTarget.style.borderColor = 'var(--purple)'}
                  onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'} />
                {error && <div style={{ fontSize: 12, color: 'var(--red)', padding: '8px 12px', background: 'rgba(255,77,106,0.08)', border: '1px solid rgba(255,77,106,0.2)', borderRadius: 7 }}>{error}</div>}
                <button onClick={handleAddShow} disabled={loading} style={{ padding: '12px', background: 'var(--txt)', border: 'none', borderRadius: 9, color: 'white', fontSize: 13, fontWeight: 700, fontFamily: 'var(--font)', cursor: loading ? 'wait' : 'pointer', opacity: loading ? 0.7 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  {loading ? <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'block' }} /> : <><Calendar size={14} strokeWidth={2} />Ajouter la date</>}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
