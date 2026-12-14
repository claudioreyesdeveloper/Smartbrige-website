import { BookOpen, Download, Youtube } from "lucide-react"
import { SITE } from "@/lib/site"

function Brand() {
  return (
    <span className="sb-brand">
      <svg width="40" height="36" viewBox="0 0 42 36" aria-hidden="true">
        <path d="M3 16v8M9 10v17M15 4v26M21 13v10M27 6v26M33 9v17M39 13v7"
          stroke="currentColor" fill="none" strokeWidth="4.3" strokeLinecap="round" />
      </svg>
      SmartBridge
    </span>
  )
}

export function StudioHeader() {
  return (
    <header className="sb sb-nav">
      <a href="#overview" className="sb-skip">Skip to content</a>
      <div className="sb-wrap sb-bar">
        <Brand />
        <nav aria-label="SmartBridge resources">
          <a className="sb-resource" href="/manual"><BookOpen size={17} />Desktop manual</a>
          <a className="sb-resource" href="https://www.youtube.com/@claudio-reyes/videos"><Youtube size={20} />YouTube</a>
          <a className="sb-btn sb-get" href={SITE.setupUrl}><Download size={17} />Download</a>
        </nav>
      </div>
    </header>
  )
}

export function StudioFooter() {
  return (
    <footer className="sb sb-foot">
      <div className="sb-wrap">
        <div className="sb-byline">
          <img alt="" src="/images/claudio-reyes-studio.jpg" width="56" height="56" loading="lazy" />
          <div><strong>Claudio Reyes</strong><span>Musician and creator of SmartBridge</span></div>
        </div>
        <div className="sb-links">
          <a href="/manual">Desktop manual</a>
          <a href="https://www.youtube.com/@claudio-reyes/videos">YouTube</a>
          <a href={"mailto:" + SITE.email}>Contact</a>
        </div>
        <div className="sb-legal">
          <span>© {new Date().getFullYear()} SmartBridge by Claudio Reyes</span>
          <span>Independent software. No affiliation with Yamaha Corporation.</span>
        </div>
      </div>
    </footer>
  )
}
