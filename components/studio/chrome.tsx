"use client"

import { useEffect, useRef, useState } from "react"
import { BookOpen, Download, Menu, X } from "lucide-react"
import { SITE } from "@/lib/site"

const navigation = [
  ["Overview", "#overview"],
  ["How it works", "#workflow"],
  ["Songs", "#songs"],
  ["What's next", "#arranger"],
  ["Community", "#community"],
]

function Brand() {
  return (
    <a className="sb-brand" href="#overview" aria-label="SmartBridge home">
      <svg width="40" height="36" viewBox="0 0 42 36" aria-hidden="true">
        <path d="M3 16v8M9 10v17M15 4v26M21 13v10M27 6v26M33 9v17M39 13v7"
          stroke="currentColor" fill="none" strokeWidth="4.3" strokeLinecap="round" />
      </svg>
      SmartBridge
    </a>
  )
}

export function StudioHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("#overview")
  const menu = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const sections = navigation.map(([, id]) => document.querySelector(id))
    const download = document.getElementById("download")
    const update = () => {
      let current = 0
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.32) current = index
      })
      const atDownload = download && download.getBoundingClientRect().top <= window.innerHeight * 0.32
      setActive(atDownload ? "#download" : navigation[current][1])
      header.current?.classList.toggle("sb-scrolled", window.scrollY > 24)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  useEffect(() => {
    if (!open) return
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        menu.current?.focus()
      }
    }
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", escape)
    document.addEventListener("pointerdown", outside)
    document.addEventListener("focusin", outside)
    return () => {
      document.removeEventListener("keydown", escape)
      document.removeEventListener("pointerdown", outside)
      document.removeEventListener("focusin", outside)
    }
  }, [open])

  return (
    <header className="sb sb-nav" ref={header} data-open={open}
      onClick={event => { if ((event.target as Element).closest("a")) setOpen(false) }}>
      <a className="sb-skip" href="#overview">Skip to content</a>
      <div className="sb-wrap sb-bar">
        <Brand />
        <button ref={menu} className="sb-toggle" aria-expanded={open} aria-controls="sb-menu"
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="sb-menu" aria-label="Main navigation">
          {navigation.map(([label, href]) =>
            <a key={href} href={href} aria-current={active === href ? "location" : undefined}>{label}</a>
          )}
          <a className="sb-mobile" href="/manual">Desktop manual</a>
          <a className="sb-mobile" href="/beta">Beta access</a>
        </nav>
        <a className="sb-btn sb-get" href="#download" aria-current={active === "#download" ? "location" : undefined}>
          <Download size={17} />Download
        </a>
      </div>
    </header>
  )
}

export function StudioFooter() {
  return (
    <footer className="sb sb-foot">
      <div className="sb-wrap">
        <div className="sb-footlinks">
          <Brand />
          <div>
            <h2>Desktop</h2>
            <a href="/explore">Explore features</a>
            <a href="/manual"><BookOpen size={16}/> Manual</a>
            <a href="/beta">Beta access</a>
          </div>
          <div>
            <h2>In your browser</h2>
            <a href="/jam-player">Jam Player</a>
            <a href="/style-maker">Style Maker</a>
            <a href="https://www.youtube.com/@claudio-reyes">YouTube channel</a>
          </div>
          <div>
            <h2>SmartBridge</h2>
            <a href="/about">About Claudio</a>
            <a href="/build-with-us">Community board</a>
            <a href={"mailto:" + SITE.email}>Contact</a>
          </div>
        </div>
        <div className="sb-legal">
          <span>© {new Date().getFullYear()} SmartBridge by Claudio Reyes</span>
          <span>Independent software. No affiliation with Yamaha Corporation.</span>
        </div>
      </div>
    </footer>
  )
}
