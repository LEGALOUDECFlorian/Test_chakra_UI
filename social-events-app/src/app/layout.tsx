import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Provider } from "@/components/providers/chakra-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Social Events - Connectez-vous autour d'événements",
  description: "Créez votre profil, organisez des événements et rencontrez des personnes",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <Provider>{children}</Provider>
      </body>
    </html>
  )
}