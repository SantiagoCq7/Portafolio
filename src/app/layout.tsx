import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Portafolio | Desarrollador Web Full Stack',
  description: 'Portafolio profesional de desarrollo web. Especializado en React, Next.js, Node.js y más tecnologías modernas.',
  keywords: ['desarrollador web', 'full stack', 'react', 'nextjs', 'nodejs', 'portfolio'],
  authors: [{ name: 'Tu Nombre' }],
  openGraph: {
    title: 'Portafolio | Desarrollador Web Full Stack',
    description: 'Portafolio profesional de desarrollo web',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
