import type { Metadata } from 'next'
import './globals.css'
import AppProviders from '@/components/AppProviders'

export const metadata: Metadata = {
  title: 'Plugged — La radio de ton territoire',
  description: 'Découvre la musique underground de ton quartier.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fr"><body><AppProviders>{children}</AppProviders></body></html>
}
