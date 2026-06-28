'use client'
import { useState } from 'react'
import NavBar from '@/components/NavBar'
import { PlayerProvider } from '@/lib/player-context'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/lib/useAuth'
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, MapPin, Globe, Music, LogOut } from 'lucide-react'

type Step = 'landing' | 'choose_type' | 'signup_form' | 'login' | 'profile'
type AccountType = 'artiste' | 'lieu'

function Field({ icon, placeholder, value, onChange, type = 'text' }: {
  icon: React.ReactNode; placeholder: string; value: string
  onChange: (v: string) => void; type?: string
}) {
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      <span style={{ position: 'absolute', left: 12, color: 'var(--txt-3)', display: 'flex', pointerEvents: 'none' }}>{icon}</span>
      <input
        type={type} placeholder={placeholder} value={value}
        onChange={e => onChange(e.target.value)}
        style={{ width: '100%', padding: '12px 12px 12px 38px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 9, fontSize: 13, color: 'var(--txt)', fontFamily: 'var(--font)', outline: 'none' }}
        onFocus={e => e.currentTarget.style.borderColor = 'var(--purple)'}
        onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
      />
    </div>
  )
}

function ProfileView({ profile, onSignOut }: { profile: any; onSignOut: () => void }) {
  return (
    <div style={{ flex: 1, padding: '32px 24px', maxWidth: 400, margin: '0 auto', width: '100%' }}>
      <div style={{ fontSize: 9, color: 'var(--txt-3)', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20 }}>Mon profil</div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28, padding: '16px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 10 }}>
        <div style={{ width: 52, height: 52, borderRadius: 10, background: 'var(--purple-2)', border: '1px solid var(--purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 900, color: 'var(--purple-3)' }}>
          {profile.name.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 900, color: 'var(--txt)', letterSpacing: '-0.02em' }}>{profile.name}</div>
          <div style={{ fontSize: 10, color: 'var(--txt-3)', marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {profile.type === 'artiste' ? 'Artiste' : 'Lieu / Structure'}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
        {profile.genre && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--txt-2)' }}>
            <Music size={12} color="var(--purple)" strokeWidth={1.5} />{profile.genre}
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--txt-2)' }}>
          <MapPin size={12} color="var(--purple)" strokeWidth={1.5} />
          {profile.type === 'artiste' ? profile.city : profile.address}
        </div>
        {profile.website && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--txt-2)' }}>
            <Globe size={12} color="var(--purple)" strokeWidth={1.5} />{profile.website}
          </div>
        )}
        {profile.bio && (
          <p style={{ fontSize: 12, color: 'var(--txt-2)', lineHeight: 1.7, borderLeft: '2px solid var(--border-2)', paddingLeft: 10, marginTop: 4 }}>{profile.bio}</p>
        )}
      </div>

      <div style={{ padding: '10px 14px', background: 'var(--green-2)', border: '1px solid rgba(0,232,150,0.2)', borderRadius: 8, fontSize: 12, color: 'var(--green)', marginBottom: 28 }}>
        {profile.type === 'artiste'
          ? `Ta musique apparaît dans la radio ${profile.territory_id?.replace('-', ' ') || profile.city}`
          : `Ton lieu est visible sur la carte à ${profile.city}`
        }
      </div>

      <button onClick={onSignOut} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 16px', color: 'var(--txt-3)', fontSize: 12, cursor: 'pointer', fontFamily: 'var(--font)' }}>
        <LogOut size={13} strokeWidth={1.5} /> Se déconnecter
      </button>
    </div>
  )
}

export default function ProfilClient() {
  const { user, profile, loading, signOut, refetchProfile } = useAuth()
  const [step, setStep] = useState<Step>('landing')
  const [accountType, setAccountType] = useState<AccountType>('artiste')
  const [showPwd, setShowPwd] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  // Champs communs
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [bio, setBio] = useState('')
  // Artiste
  const [genre, setGenre] = useState('')
  // Lieu
  const [website, setWebsite] = useState('')

  const geocode = async (fullAddress: string) => {
    try {
      const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN
      const res = await fetch(`https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(fullAddress)}.json?language=fr&country=fr&access_token=${token}`)
      const data = await res.json()
      const feature = data.features?.[0]
      if (!feature) return null
      const [lng, lat] = feature.center
      const neighborhood = feature.context?.find((c: any) => c.id.startsWith('neighborhood'))?.text || ''
      const cityName = feature.context?.find((c: any) => c.id.startsWith('place'))?.text || city
      const department = feature.context?.find((c: any) => c.id.startsWith('region'))?.text || ''
      // Détermine le territory_id
      const arrMatch = fullAddress.match(/(\d{1,2})[eè]/i)
      const arr = arrMatch ? arrMatch[1].padStart(2, '0') : null
      const cityLower = cityName.toLowerCase()
      let territory_id = null
      if (cityLower.includes('paris') && arr) territory_id = `paris-${arr}`
      else if (cityLower.includes('lyon') && arr) territory_id = `lyon-${arr}`
      else if (cityLower.includes('marseille') && arr) territory_id = `marseille-${arr}`
      return { lat, lng, neighborhood, city: cityName, department, territory_id }
    } catch { return null }
  }

  const handleSignup = async () => {
    if (!email || !password || !name || !address || !city) { setError('Remplis tous les champs obligatoires'); return }
    setSubmitting(true); setError('')
    try {
      const { data: authData, error: authErr } = await supabase.auth.signUp({ email, password })
      if (authErr) throw authErr
      if (!authData.user) throw new Error('Erreur création compte')

      // Attend que la session soit active
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        // Force la session avec les credentials
        await supabase.auth.signInWithPassword({ email, password })
      }

      const geo = await geocode(`${address}, ${city}, France`)

      const { error: profileErr } = await supabase.from('profiles').insert({
        id: authData.user.id,
        type: accountType,
        name, bio: bio || null,
        genre: accountType === 'artiste' ? genre || null : null,
        address, city: geo?.city || city,
        neighborhood: geo?.neighborhood || null,
        department: geo?.department || null,
        lat: geo?.lat || null, lng: geo?.lng || null,
        territory_id: geo?.territory_id || null,
        website: accountType === 'lieu' ? website || null : null,
      })
      if (profileErr) throw profileErr
      refetchProfile()
    } catch (e: any) {
      setError(e.message)
    }
    setSubmitting(false)
  }

  const handleLogin = async () => {
    if (!email || !password) { setError('Remplis tous les champs'); return }
    setSubmitting(true); setError('')
    const { error: err } = await supabase.auth.signInWithPassword({ email, password })
    if (err) setError(err.message)
    setSubmitting(false)
  }

  if (loading) return (
    <PlayerProvider>
      <div style={{ display: 'flex', height: '100dvh', background: 'var(--bg)' }}>
        <NavBar />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 20, height: 20, border: '2px solid var(--border)', borderTopColor: 'var(--purple)', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
        </div>
      </div>
    </PlayerProvider>
  )

  return (
    <PlayerProvider>
      <div style={{ display: 'flex', height: '100dvh', background: 'var(--bg)', overflow: 'hidden' }}>
        <NavBar />
        <div style={{ flex: 1, overflowY: 'auto' }}>

          {/* Si connecté → profil */}
          {user && profile && (
            <ProfileView profile={profile} onSignOut={signOut} />
          )}

          {/* Landing */}
          {!user && step === 'landing' && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100%', padding: '0 24px', gap: 12 }}>
              <img src="/logo.svg" alt="Plugged" style={{ width: 52, height: 52, marginBottom: 8 }} />
              <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--txt)', letterSpacing: '-0.03em', textAlign: 'center', lineHeight: 1.1 }}>
                Ton territoire.<br />Ta musique.
              </div>
              <div style={{ fontSize: 13, color: 'var(--txt-2)', textAlign: 'center', lineHeight: 1.6, maxWidth: 280, marginBottom: 8 }}>
                Rejoins la scène locale. Crée ton profil artiste ou structure.
              </div>
              <button onClick={() => setStep('choose_type')} style={{ width: '100%', maxWidth: 320, padding: '13px 20px', background: 'var(--purple)', border: 'none', borderRadius: 10, color: 'white', fontSize: 14, fontWeight: 700, fontFamily: 'var(--font)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                Créer un compte <ArrowRight size={15} strokeWidth={2} />
              </button>
              <button onClick={() => setStep('login')} style={{ width: '100%', maxWidth: 320, padding: '13px 20px', background: 'transparent', border: '1px solid var(--border-2)', borderRadius: 10, color: 'var(--txt-2)', fontSize: 14, fontWeight: 600, fontFamily: 'var(--font)', cursor: 'pointer' }}>
                J'ai déjà un compte
              </button>
            </div>
          )}

          {/* Choix du type */}
          {!user && step === 'choose_type' && (
            <div style={{ display: 'flex', flexDirection: 'column', padding: '32px 24px', maxWidth: 400, margin: '0 auto', width: '100%' }}>
              <button onClick={() => setStep('landing')} style={{ background: 'none', border: 'none', color: 'var(--txt-3)', cursor: 'pointer', fontSize: 11, fontFamily: 'var(--font)', marginBottom: 28, padding: 0, letterSpacing: '0.06em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 5 }}>← Retour</button>
              <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--txt)', letterSpacing: '-0.03em', marginBottom: 6 }}>Tu es...</div>
              <div style={{ fontSize: 12, color: 'var(--txt-3)', marginBottom: 24 }}>Choisis le type de ton compte</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {(['artiste', 'lieu'] as AccountType[]).map(t => (
                  <button key={t} onClick={() => { setAccountType(t); setStep('signup_form') }} style={{
                    padding: '16px 18px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 10,
                    color: 'var(--txt)', fontSize: 14, fontWeight: 700, fontFamily: 'var(--font)', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'border-color 0.15s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--purple)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                  >
                    <div style={{ textAlign: 'left' }}>
                      <div>{t === 'artiste' ? 'Artiste / Collectif' : 'Lieu / Structure'}</div>
                      <div style={{ fontSize: 11, color: 'var(--txt-3)', marginTop: 3, fontWeight: 400 }}>
                        {t === 'artiste' ? 'Ajoute ta musique dans la radio de ton quartier' : 'Publie tes événements et apparais sur la carte'}
                      </div>
                    </div>
                    <ArrowRight size={15} color="var(--txt-3)" strokeWidth={1.5} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Formulaire inscription */}
          {!user && step === 'signup_form' && (
            <div style={{ display: 'flex', flexDirection: 'column', padding: '32px 24px', maxWidth: 400, margin: '0 auto', width: '100%' }}>
              <button onClick={() => setStep('choose_type')} style={{ background: 'none', border: 'none', color: 'var(--txt-3)', cursor: 'pointer', fontSize: 11, fontFamily: 'var(--font)', marginBottom: 28, padding: 0, letterSpacing: '0.06em', textTransform: 'uppercase' }}>← Retour</button>
              <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--txt)', letterSpacing: '-0.03em', marginBottom: 6 }}>
                {accountType === 'artiste' ? 'Profil artiste' : 'Profil structure'}
              </div>
              <div style={{ fontSize: 11, color: 'var(--txt-3)', marginBottom: 24 }}>Tous les champs marqués * sont obligatoires</div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Field icon={<User size={13} strokeWidth={1.5} />} placeholder={accountType === 'artiste' ? 'Nom d\'artiste *' : 'Nom du lieu *'} value={name} onChange={setName} />
                <Field icon={<Mail size={13} strokeWidth={1.5} />} placeholder="Email *" value={email} onChange={setEmail} type="email" />
                <div style={{ position: 'relative' }}>
                  <Field icon={<Lock size={13} strokeWidth={1.5} />} placeholder="Mot de passe *" value={password} onChange={setPassword} type={showPwd ? 'text' : 'password'} />
                  <button onClick={() => setShowPwd(s => !s)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--txt-3)', cursor: 'pointer', display: 'flex' }}>
                    {showPwd ? <EyeOff size={13} strokeWidth={1.5} /> : <Eye size={13} strokeWidth={1.5} />}
                  </button>
                </div>

                <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }} />

                <Field icon={<MapPin size={13} strokeWidth={1.5} />} placeholder="Adresse *" value={address} onChange={setAddress} />
                <Field icon={<MapPin size={13} strokeWidth={1.5} />} placeholder="Ville *" value={city} onChange={setCity} />

                {accountType === 'artiste' && (
                  <Field icon={<Music size={13} strokeWidth={1.5} />} placeholder="Genre musical" value={genre} onChange={setGenre} />
                )}
                {accountType === 'lieu' && (
                  <Field icon={<Globe size={13} strokeWidth={1.5} />} placeholder="Site web" value={website} onChange={setWebsite} />
                )}

                <textarea
                  placeholder="Bio / description"
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                  rows={3}
                  style={{ padding: '12px', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 9, fontSize: 13, color: 'var(--txt)', fontFamily: 'var(--font)', outline: 'none', resize: 'none' }}
                  onFocus={e => e.currentTarget.style.borderColor = 'var(--purple)'}
                  onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                />

                {accountType === 'artiste' && (
                  <div style={{ fontSize: 10, color: 'var(--txt-3)', padding: '8px 10px', background: 'var(--bg-2)', borderRadius: 7, lineHeight: 1.6 }}>
                    Ton adresse ne sera jamais affichée. Elle sert uniquement à t'associer à la radio de ton territoire.
                  </div>
                )}

                {error && (
                  <div style={{ fontSize: 12, color: 'var(--red)', padding: '8px 12px', background: 'rgba(255,77,106,0.08)', border: '1px solid rgba(255,77,106,0.2)', borderRadius: 7 }}>{error}</div>
                )}

                <button onClick={handleSignup} disabled={submitting} style={{ padding: '13px', background: 'var(--purple)', border: 'none', borderRadius: 10, color: 'white', fontSize: 14, fontWeight: 700, fontFamily: 'var(--font)', cursor: submitting ? 'wait' : 'pointer', opacity: submitting ? 0.7 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 4 }}>
                  {submitting
                    ? <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'block' }} />
                    : 'Créer mon compte'
                  }
                </button>
              </div>
            </div>
          )}

          {/* Login */}
          {!user && step === 'login' && (
            <div style={{ display: 'flex', flexDirection: 'column', padding: '32px 24px', maxWidth: 400, margin: '0 auto', width: '100%' }}>
              <button onClick={() => setStep('landing')} style={{ background: 'none', border: 'none', color: 'var(--txt-3)', cursor: 'pointer', fontSize: 11, fontFamily: 'var(--font)', marginBottom: 28, padding: 0, letterSpacing: '0.06em', textTransform: 'uppercase' }}>← Retour</button>
              <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--txt)', letterSpacing: '-0.03em', marginBottom: 24 }}>Connexion</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Field icon={<Mail size={13} strokeWidth={1.5} />} placeholder="Email" value={email} onChange={setEmail} type="email" />
                <div style={{ position: 'relative' }}>
                  <Field icon={<Lock size={13} strokeWidth={1.5} />} placeholder="Mot de passe" value={password} onChange={setPassword} type={showPwd ? 'text' : 'password'} />
                  <button onClick={() => setShowPwd(s => !s)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--txt-3)', cursor: 'pointer', display: 'flex' }}>
                    {showPwd ? <EyeOff size={13} strokeWidth={1.5} /> : <Eye size={13} strokeWidth={1.5} />}
                  </button>
                </div>
                {error && (
                  <div style={{ fontSize: 12, color: 'var(--red)', padding: '8px 12px', background: 'rgba(255,77,106,0.08)', border: '1px solid rgba(255,77,106,0.2)', borderRadius: 7 }}>{error}</div>
                )}
                <button onClick={handleLogin} disabled={submitting} style={{ padding: '13px', background: 'var(--purple)', border: 'none', borderRadius: 10, color: 'white', fontSize: 14, fontWeight: 700, fontFamily: 'var(--font)', cursor: submitting ? 'wait' : 'pointer', opacity: submitting ? 0.7 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 4 }}>
                  {submitting
                    ? <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'block' }} />
                    : 'Se connecter'
                  }
                </button>
                <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--txt-3)', marginTop: 4 }}>
                  Pas encore de compte ?{' '}
                  <button onClick={() => setStep('choose_type')} style={{ background: 'none', border: 'none', color: 'var(--purple-3)', cursor: 'pointer', fontFamily: 'var(--font)', fontSize: 12, fontWeight: 600 }}>Créer un compte</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </PlayerProvider>
  )
}
