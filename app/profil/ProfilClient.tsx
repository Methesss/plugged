'use client'
import { useState } from 'react'
import NavBar from '@/components/NavBar'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/lib/useAuth'
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, MapPin, Globe, Music, LogOut } from 'lucide-react'

type Step = 'landing' | 'choose_type' | 'signup_form' | 'login' | 'profile'
type AccountType = 'artiste' | 'lieu'

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '13px 13px 13px 40px', background: 'var(--bg-1)',
  border: '2px solid var(--txt)', fontSize: 13, color: 'var(--txt)',
  fontFamily: 'var(--font-mono)', outline: 'none',
}

function Field({ icon, placeholder, value, onChange, type = 'text' }: {
  icon: React.ReactNode; placeholder: string; value: string
  onChange: (v: string) => void; type?: string
}) {
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      <span style={{ position: 'absolute', left: 13, color: 'var(--txt-3)', display: 'flex', pointerEvents: 'none' }}>{icon}</span>
      <input
        type={type} placeholder={placeholder} value={value}
        onChange={e => onChange(e.target.value)}
        style={inputStyle}
      />
    </div>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--txt-3)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 20 }}>
      // {children}
    </div>
  )
}

function BackLink({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} style={{
      background: 'none', border: 'none', color: 'var(--txt-3)', cursor: 'pointer',
      fontSize: 10, fontFamily: 'var(--font-mono)', marginBottom: 28, padding: 0,
      letterSpacing: '0.12em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 6,
    }}>← RETOUR</button>
  )
}

function PrimaryButton({ onClick, disabled, children }: { onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      padding: '15px', background: 'var(--txt)', border: '2px solid var(--txt)',
      color: 'var(--bg)', fontSize: 13, fontFamily: 'var(--font-mono)', fontWeight: 700,
      letterSpacing: '0.1em', textTransform: 'uppercase', cursor: disabled ? 'wait' : 'pointer',
      opacity: disabled ? 0.6 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    }}>
      {children}
    </button>
  )
}

function ProfileView({ profile, onSignOut }: { profile: any; onSignOut: () => void }) {
  return (
    <div style={{ flex: 1, padding: '40px 32px', maxWidth: 440, margin: '0 auto', width: '100%' }}>
      <SectionLabel>MON PROFIL</SectionLabel>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28, padding: '20px', border: '2px solid var(--txt)' }}>
        <div style={{
          width: 56, height: 56, border: '2px solid var(--txt)', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, fontFamily: 'var(--font-display)', letterSpacing: '0.05em', color: 'var(--txt)',
        }}>
          {profile.name.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <div style={{ fontSize: 24, fontFamily: 'var(--font-display)', color: 'var(--txt)', letterSpacing: '0.03em', lineHeight: 1.1 }}>{profile.name.toUpperCase()}</div>
          <div style={{ fontSize: 9, color: 'var(--txt-3)', marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.12em', fontFamily: 'var(--font-mono)' }}>
            {profile.type === 'artiste' ? 'ARTISTE' : 'LIEU / STRUCTURE'}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
        {profile.genre && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: 'var(--txt-2)', fontFamily: 'var(--font-mono)' }}>
            <Music size={13} color="var(--txt)" strokeWidth={1.5} />{profile.genre}
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: 'var(--txt-2)', fontFamily: 'var(--font-mono)' }}>
          <MapPin size={13} color="var(--txt)" strokeWidth={1.5} />
          {profile.type === 'artiste' ? profile.city : profile.address}
        </div>
        {profile.website && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: 'var(--txt-2)', fontFamily: 'var(--font-mono)' }}>
            <Globe size={13} color="var(--txt)" strokeWidth={1.5} />{profile.website}
          </div>
        )}
        {profile.bio && (
          <p style={{ fontSize: 12, color: 'var(--txt-2)', lineHeight: 1.7, borderLeft: '3px solid var(--txt)', paddingLeft: 12, marginTop: 6, fontFamily: 'var(--font-mono)' }}>{profile.bio}</p>
        )}
      </div>

      <div style={{ padding: '14px 16px', border: '2px solid var(--txt)', fontSize: 11, color: 'var(--txt)', fontFamily: 'var(--font-mono)', letterSpacing: '0.02em', marginBottom: 28, textTransform: 'uppercase' }}>
        {profile.type === 'artiste'
          ? `TA MUSIQUE APPARAÎT DANS LA RADIO ${(profile.territory_id?.replace('-', ' ') || profile.city).toUpperCase()}`
          : `TON LIEU EST VISIBLE SUR LA CARTE À ${profile.city.toUpperCase()}`
        }
      </div>

      <button onClick={onSignOut} style={{
        display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: '2px solid var(--txt)',
        padding: '12px 18px', color: 'var(--txt)', fontSize: 11, cursor: 'pointer',
        fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', textTransform: 'uppercase',
      }}>
        <LogOut size={13} strokeWidth={1.5} /> SE DÉCONNECTER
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

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [bio, setBio] = useState('')
  const [genre, setGenre] = useState('')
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

      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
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
          <div style={{ display: 'flex', height: '100dvh', background: 'var(--bg)' }}>
        <NavBar />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 20, height: 20, border: '2px solid var(--border)', borderTopColor: 'var(--txt)', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
        </div>
      </div>
  )

  return (
          <div style={{ display: 'flex', height: '100dvh', background: 'var(--bg)', overflow: 'hidden' }}>
        <NavBar />
        <div style={{ flex: 1, overflowY: 'auto' }}>

          {user && profile && (
            <ProfileView profile={profile} onSignOut={signOut} />
          )}

          {!user && step === 'landing' && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100%', padding: '0 24px', gap: 16 }}>
              <img src="/logo.svg" alt="Plugged" style={{ width: 48, height: 48, marginBottom: 8, filter: 'invert(1) brightness(0)' }} />
              <div style={{ fontSize: 40, fontFamily: 'var(--font-display)', color: 'var(--txt)', letterSpacing: '0.03em', textAlign: 'center', lineHeight: 1 }}>
                TON TERRITOIRE.<br />TA MUSIQUE.
              </div>
              <div style={{ fontSize: 12, color: 'var(--txt-2)', textAlign: 'center', lineHeight: 1.6, maxWidth: 280, marginBottom: 8, fontFamily: 'var(--font-mono)' }}>
                REJOINS LA SCÈNE LOCALE. CRÉE TON PROFIL ARTISTE OU STRUCTURE.
              </div>
              <button onClick={() => setStep('choose_type')} style={{
                width: '100%', maxWidth: 320, padding: '15px 20px', background: 'var(--txt)', border: '2px solid var(--txt)',
                color: 'var(--bg)', fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-mono)', letterSpacing: '0.1em',
                textTransform: 'uppercase', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}>
                CRÉER UN COMPTE <ArrowRight size={15} strokeWidth={2} />
              </button>
              <button onClick={() => setStep('login')} style={{
                width: '100%', maxWidth: 320, padding: '15px 20px', background: 'transparent', border: '2px solid var(--txt)',
                color: 'var(--txt)', fontSize: 13, fontWeight: 700, fontFamily: 'var(--font-mono)', letterSpacing: '0.1em',
                textTransform: 'uppercase', cursor: 'pointer',
              }}>
                J'AI DÉJÀ UN COMPTE
              </button>
            </div>
          )}

          {!user && step === 'choose_type' && (
            <div style={{ display: 'flex', flexDirection: 'column', padding: '40px 32px', maxWidth: 440, margin: '0 auto', width: '100%' }}>
              <BackLink onClick={() => setStep('landing')} />
              <div style={{ fontSize: 28, fontFamily: 'var(--font-display)', color: 'var(--txt)', letterSpacing: '0.03em', marginBottom: 6 }}>TU ES...</div>
              <div style={{ fontSize: 11, color: 'var(--txt-3)', marginBottom: 24, fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>CHOISIS LE TYPE DE TON COMPTE</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {(['artiste', 'lieu'] as AccountType[]).map(t => (
                  <button key={t} onClick={() => { setAccountType(t); setStep('signup_form') }} style={{
                    padding: '18px 20px', background: 'transparent', border: '2px solid var(--txt)',
                    color: 'var(--txt)', fontSize: 14, fontFamily: 'var(--font-mono)', fontWeight: 700, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'background 0.1s',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--txt)'; e.currentTarget.style.color = 'var(--bg)' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--txt)' }}
                  >
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ letterSpacing: '0.05em', textTransform: 'uppercase' }}>{t === 'artiste' ? 'ARTISTE / COLLECTIF' : 'LIEU / STRUCTURE'}</div>
                      <div style={{ fontSize: 10, marginTop: 4, fontWeight: 400, opacity: 0.7, textTransform: 'none' }}>
                        {t === 'artiste' ? 'Ajoute ta musique dans la radio de ton quartier' : 'Publie tes événements et apparais sur la carte'}
                      </div>
                    </div>
                    <ArrowRight size={16} strokeWidth={1.5} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {!user && step === 'signup_form' && (
            <div style={{ display: 'flex', flexDirection: 'column', padding: '40px 32px', maxWidth: 440, margin: '0 auto', width: '100%' }}>
              <BackLink onClick={() => setStep('choose_type')} />
              <div style={{ fontSize: 28, fontFamily: 'var(--font-display)', color: 'var(--txt)', letterSpacing: '0.03em', marginBottom: 6 }}>
                {accountType === 'artiste' ? 'PROFIL ARTISTE' : 'PROFIL STRUCTURE'}
              </div>
              <div style={{ fontSize: 10, color: 'var(--txt-3)', marginBottom: 24, fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>TOUS LES CHAMPS MARQUÉS * SONT OBLIGATOIRES</div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Field icon={<User size={13} strokeWidth={1.5} />} placeholder={accountType === 'artiste' ? "Nom d'artiste *" : 'Nom du lieu *'} value={name} onChange={setName} />
                <Field icon={<Mail size={13} strokeWidth={1.5} />} placeholder="Email *" value={email} onChange={setEmail} type="email" />
                <div style={{ position: 'relative' }}>
                  <Field icon={<Lock size={13} strokeWidth={1.5} />} placeholder="Mot de passe *" value={password} onChange={setPassword} type={showPwd ? 'text' : 'password'} />
                  <button onClick={() => setShowPwd(s => !s)} style={{ position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--txt-3)', cursor: 'pointer', display: 'flex' }}>
                    {showPwd ? <EyeOff size={13} strokeWidth={1.5} /> : <Eye size={13} strokeWidth={1.5} />}
                  </button>
                </div>

                <div style={{ height: 2, background: 'var(--txt)', margin: '8px 0' }} />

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
                  style={{ padding: '13px', background: 'var(--bg-1)', border: '2px solid var(--txt)', fontSize: 13, color: 'var(--txt)', fontFamily: 'var(--font-mono)', outline: 'none', resize: 'none' }}
                />

                {accountType === 'artiste' && (
                  <div style={{ fontSize: 10, color: 'var(--txt-3)', padding: '10px 12px', border: '1px solid var(--border)', lineHeight: 1.6, fontFamily: 'var(--font-mono)' }}>
                    TON ADRESSE NE SERA JAMAIS AFFICHÉE. ELLE SERT UNIQUEMENT À T'ASSOCIER À LA RADIO DE TON TERRITOIRE.
                  </div>
                )}

                {error && (
                  <div style={{ fontSize: 11, color: '#E8002D', padding: '10px 12px', border: '2px solid #E8002D', fontFamily: 'var(--font-mono)' }}>{error.toUpperCase()}</div>
                )}

                <div style={{ marginTop: 4 }}>
                  <PrimaryButton onClick={handleSignup} disabled={submitting}>
                    {submitting
                      ? <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'var(--bg)', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'block' }} />
                      : 'CRÉER MON COMPTE'
                    }
                  </PrimaryButton>
                </div>
              </div>
            </div>
          )}

          {!user && step === 'login' && (
            <div style={{ display: 'flex', flexDirection: 'column', padding: '40px 32px', maxWidth: 440, margin: '0 auto', width: '100%' }}>
              <BackLink onClick={() => setStep('landing')} />
              <div style={{ fontSize: 28, fontFamily: 'var(--font-display)', color: 'var(--txt)', letterSpacing: '0.03em', marginBottom: 24 }}>CONNEXION</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Field icon={<Mail size={13} strokeWidth={1.5} />} placeholder="Email" value={email} onChange={setEmail} type="email" />
                <div style={{ position: 'relative' }}>
                  <Field icon={<Lock size={13} strokeWidth={1.5} />} placeholder="Mot de passe" value={password} onChange={setPassword} type={showPwd ? 'text' : 'password'} />
                  <button onClick={() => setShowPwd(s => !s)} style={{ position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--txt-3)', cursor: 'pointer', display: 'flex' }}>
                    {showPwd ? <EyeOff size={13} strokeWidth={1.5} /> : <Eye size={13} strokeWidth={1.5} />}
                  </button>
                </div>
                {error && (
                  <div style={{ fontSize: 11, color: '#E8002D', padding: '10px 12px', border: '2px solid #E8002D', fontFamily: 'var(--font-mono)' }}>{error.toUpperCase()}</div>
                )}
                <div style={{ marginTop: 4 }}>
                  <PrimaryButton onClick={handleLogin} disabled={submitting}>
                    {submitting
                      ? <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'var(--bg)', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'block' }} />
                      : 'SE CONNECTER'
                    }
                  </PrimaryButton>
                </div>
                <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--txt-3)', marginTop: 4, fontFamily: 'var(--font-mono)' }}>
                  PAS ENCORE DE COMPTE ?{' '}
                  <button onClick={() => setStep('choose_type')} style={{ background: 'none', border: 'none', color: 'var(--txt)', cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, textDecoration: 'underline' }}>CRÉER UN COMPTE</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
  )
}
