"use client"

import { useState } from "react"
import { MessageCircle, MessagesSquare, SlidersHorizontal } from "lucide-react"
import { CommunityPreview } from "@/components/community/community-preview"

const parts = [
  { title: "Intro", level: 29, body: "Open with a few bars of keys. Let the listener hear the hook before the rhythm section comes in." },
  { title: "Verse", level: 45, body: "Bring in bass and drums. Leave gaps in the guitar part so the vocal has space." },
  { title: "Build", level: 67, body: "Add movement under the last vocal line. Put a short drum fill in the last bar before the chorus." },
  { title: "Chorus", level: 96, body: "Bring the full band in. Let the horns answer the hook and bring in the backing voices on its return." },
  { title: "Outro", level: 38, body: "Bring the keys back to the front. Repeat the opening hook as the band drops away." },
]

export function ArrangerPreview() {
  const [selected, setSelected] = useState(3)
  return (
    <section className="sb-block sb-next" id="arranger" aria-labelledby="sb-new-title">
      <div className="sb-wrap sb-columns">
        <div>
          <p className="sb-tag">In development</p>
          <h2 id="sb-new-title">Shape the energy <em>of a song.</em></h2>
          <p className="sb-body">The new Arranger starts with a song form. Pick one of 70 templates, record the Yamaha style sections and choose where the band should hold back or build.</p>
          <p className="sb-body">Keep the chords and try two versions of the song. In one, leave space for a singer. In the other, give the melody to a soloist.</p>
          <a className="sb-link" href="/build-with-us"><MessageCircle size={18} /> Discuss the Arranger</a>
        </div>
        <div className="sb-arrangement">
          <h3><SlidersHorizontal size={19}/> Example energy curve</h3>
          <div className="sb-curve" role="group" aria-label="Choose a song section">
            <svg viewBox="0 0 500 125" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="sb-energy" x1="0" x2="0" y1="0" y2="1">
                  <stop stopColor="currentColor" stopOpacity=".38" />
                  <stop offset="1" stopColor="currentColor" stopOpacity=".025" />
                </linearGradient>
              </defs>
              <path d="M0 94 L50 81 L150 65 L250 43 L350 14 L450 72 L500 91 V125 H0Z" fill="url(#sb-energy)" />
              <path d="M0 94 L50 81 L150 65 L250 43 L350 14 L450 72 L500 91" stroke="currentColor" fill="none" strokeWidth="2.5"/>
            </svg>
            {parts.map(({ title, level }, i) => (
              <button key={title} aria-pressed={i === selected} aria-controls="sb-arrangement-text" onClick={() => setSelected(i)}>
                <span><i style={{ top: (110 - level) * .8 + "%" }} /></span>{title}
              </button>
            ))}
          </div>
          <p aria-live="polite" id="sb-arrangement-text">{parts[selected].body}</p>
        </div>
      </div>
    </section>
  )
}

const questions = [
  ["chord-intelligence", "Which chord suggestions would you keep?"],
  ["performance-library", "Can you find the right bass or drum part?"],
  ["solo-studio", "How much control do you want over a solo?"],
  ["phrase-riff-editor", "What would make a riff easier to edit?"],
  ["vocal-composer", "Where does writing a vocal slow you down?"],
  ["yamaha-cubase", "What is missing between Yamaha and Cubase?"],
]

export function Community() {
  return (
    <section className="sb-block sb-community" id="community" aria-labelledby="sb-community-title">
      <div className="sb-wrap">
        <div className="sb-columns">
          <div>
            <p className="sb-tag">Community</p>
            <h2 id="sb-community-title">What would <em>you change?</em></h2>
            <p className="sb-body">I’m Claudio Reyes, the musician behind SmartBridge. Pick a question and leave a comment at the exact moment in the video. You can also vote on other musicians’ ideas and follow my replies.</p>
            <div className="sb-signature">
              <img alt="" src="/images/claudio-reyes-studio.jpg" width="60" height="60" loading="lazy" />
              <div><strong>Claudio Reyes</strong><a href="/about">The story behind SmartBridge</a></div>
            </div>
          </div>
          <div id="features-needing-input">
            {questions.map(([slug, label]) => (
              <a className="sb-question" href={"/explore/" + slug} key={slug}>
                <span>{label}</span><MessageCircle size={19} />
              </a>
            ))}
          </div>
        </div>
        <CommunityPreview hideWhenEmpty />
        <a className="sb-link" href="/build-with-us"><MessagesSquare size={19} />Visit the community board</a>
      </div>
    </section>
  )
}
