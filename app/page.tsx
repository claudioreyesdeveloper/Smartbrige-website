import type { Metadata } from "next"
import { StudioHome } from "@/components/studio/home"
import { SITE } from "@/lib/site"
import "./studio.css"

const title = "SmartBridge — Songwriting for Yamaha keyboards"
const description = "Hear a keyboard part become a full band. Arrange your own chords, add vocals and solos, and take editable MIDI into Cubase with SmartBridge Desktop."
const image = { url: "/og-desktop.png", width: 1200, height: 630, alt: "SmartBridge Desktop" }

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: SITE.url },
  openGraph: { title, description, url: SITE.url, siteName: SITE.name, type: "website", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
}

export default function HomePage() {
  return <StudioHome />
}
