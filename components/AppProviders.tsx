'use client'
import { PlayerProvider } from '@/lib/player-context'
import Player from '@/components/Player'

export default function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <PlayerProvider>
      {children}
      <Player />
    </PlayerProvider>
  )
}
