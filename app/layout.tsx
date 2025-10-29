import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ClinicFlow - Agenda Inteligente y Seguimiento Clínico",
  description:
    "Gestioná turnos, historia clínica y recordatorios automatizados sin planillas ni llamadas. Software para profesionales de la salud y clínicas.",
  generator: "v0.app",
  keywords: [
    "agenda de pacientes",
    "turnos online",
    "software para clínicas",
    "gestión clínica",
    "historia clínica digital",
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
