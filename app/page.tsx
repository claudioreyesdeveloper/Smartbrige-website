import type { Metadata } from "next"
import { StudioHome } from "@/components/studio/home"
import { SITE } from "@/lib/site"
import "./studio.css"

const title = "SmartBridge Desktop — Songwriting for Yamaha keyboards"
const description = "Explore SmartBridge Desktop’s latest songwriting features, from 70 song templates and section-by-section arranging to vocal harmonies, instrumental solos and full-song MIDI for Cubase."
const image = { url: "/studio/keyboard.webp", width: 1914, height: 822, alt: "A musician playing a keyboard in the studio" }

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
