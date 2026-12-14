"use client"

import { useEffect, useRef, useState } from "react"
import {
  AudioLines, BookOpen, CirclePlay, Download, Maximize2,
  MicVocal, MonitorSpeaker, Music2, Piano, Play, X, Youtube,
} from "lucide-react"
import { KEYBOARDS, SITE, VIDEO_LIBRARY } from "@/lib/site"
import { Listen } from "./listen"
import { ArrangerPreview, Community } from "./studio-notes"

type Video = { youtubeId: string; title: string; start?: number }
type Media = { image: string; title: string } | Video
const processVideo = { youtubeId: "ctLWs9sFJMM", title: "Making Rumba Flamenco", start: 42 }
const songs = [
  { title: "Rumba Flamenco", youtubeId: "P_iXbDO85mk", image: "rumba", style: "Flamenco" },
  { title: "Super Funk", youtubeId: "yHg5hfcN97g", image: "funk", style: "Funk" },
  { title: "Wrangler Rocker", youtubeId: "cFPhbApshQs", image: "rock", style: "Rock" },
]
const steps = [
  {
    label: "Start with chords", icon: Piano, slug: "song-and-chords",
    body: "Play a progression, import a ChordPro chart or pick a song from the library. Loop a verse and try different Yamaha styles over the same changes.",
    image: "27_jam_player_song_chords", screen: "Jam Player showing the song sections and chord grid",
    video: VIDEO_LIBRARY.jamPlayerShowcase,
  },
  {
    label: "Build the groove", icon: AudioLines, slug: "performance-library",
    body: "Audition a new bass line against the drums. Bring in a guitar part that follows the chords, then compare how the two instruments play together.",
    image: "29_bass_performance", screen: "Bass Performance library with a list of playable phrases",
    video: { youtubeId: "3sdlCinzr-w", title: "Matching guitar and bass with MegaVoice", start: 977 },
  },
  {
    label: "Write a solo", icon: Music2, slug: "phrase-riff-editor",
    body: "Choose a phrase and open the piano roll. Stretch the last note, add a bend or make room for a short lick before the chorus.",
    image: "38_piano_roll_editor", screen: "Piano Roll Editor showing MIDI notes and velocity",
    video: VIDEO_LIBRARY.soloPhrases80s,
  },
  {
    label: "Add voices and horns", icon: MicVocal, slug: "harmony-orchestration",
    body: "Turn a trumpet line into a brass section or build backing vocals around your lead. Send the vocal parts to Synthesizer V with the same chords and timing.",
    image: "39_brass_harmonizer", screen: "Brass Harmonizer with separate parts for the ensemble",
    video: { ...VIDEO_LIBRARY.brassStringsSynthV, start: 339 },
  },
  {
    label: "Finish in Cubase", icon: MonitorSpeaker, slug: "yamaha-cubase",
    body: "Drag the MIDI parts into Cubase. Sync track names with the voices on your Yamaha, save the mix and recall it when you come back to the song.",
    image: "24_genos_mixer_v15", screen: "Genos Mixer showing the Yamaha channels and voice assignments",
    video: { ...VIDEO_LIBRARY.cubase, start: 395 },
  },
]

function Viewer({ item, close }: { item: Media; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    const returnTo = document.activeElement
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    dialog.showModal()
    return () => {
      dialog.close()
      document.body.style.overflow = previous
      if (returnTo instanceof HTMLElement) returnTo.focus({ preventScroll: true })
    }
  }, [])

  const start = "start" in item && item.start ? item.start : 0
  return (
    <dialog className="sb-viewer" aria-label={item.title} ref={ref}
      onCancel={event => { event.preventDefault(); close() }}
      onClick={event => { if (event.target === event.currentTarget) close() }}>
      <div>
        <div className="sb-view-head">
          <strong>{item.title}</strong>
          <button aria-label="Close viewer" onClick={close}><X size={23}/></button>
        </div>
        {"youtubeId" in item ? (
          <>
            <iframe title={item.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
              src={"https://www.youtube-nocookie.com/embed/" + item.youtubeId + "?rel=0&autoplay=1&start=" + start} />
            <a className="sb-link" target="_blank" rel="noopener noreferrer"
              href={"https://www.youtube.com/watch?v=" + item.youtubeId + (start ? "&t=" + start + "s" : "")}>
              <Youtube size={20} /> Open on YouTube
            </a>
          </>
        ) : <img alt={item.title} src={item.image}/>}
      </div>
    </dialog>
  )
}

function Workflow({ show }: { show: (item: Media) => void }) {
  const [selected, setSelected] = useState(0)
  const current = steps[selected]
  const image = "/images/desktop-v15/" + current.image + ".png"
  return (
    <section className="sb-block sb-work" id="workflow" aria-labelledby="sb-work-title">
      <div className="sb-wrap">
        <p className="sb-tag">How it works</p>
        <div className="sb-heading">
          <h2 id="sb-work-title">From the first chord <em>to Cubase.</em></h2>
          <a className="sb-link" href="/manual"><BookOpen size={18}/> Desktop manual</a>
        </div>
        <div className="sb-process">
          <div className="sb-steps">
            {steps.map(({ label, icon: Icon }, index) => (
              <div key={label} data-chosen={index === selected}>
                <h3>
                  <button aria-pressed={index === selected} aria-controls="sb-screen"
                    onClick={() => setSelected(index)}>
                    <Icon size={22} />{label}
                  </button>
                </h3>
                {index === selected && (
                  <div className="sb-step-body">
                    <p>{current.body}</p>
                    <div className="sb-step-links">
                      <button className="sb-link" onClick={() => show(current.video)}>
                        <CirclePlay size={18}/>Watch demo
                      </button>
                      <a className="sb-link" href={"/explore/" + current.slug}>Feature details</a>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <figure id="sb-screen" aria-live="polite">
            <button type="button" className="sb-screen" aria-label={"Enlarge " + current.screen}
              onClick={() => show({ image, title: current.screen })}>
              <img src={image} alt={current.screen} key={image} loading="lazy" decoding="async" />
              <span><Maximize2 size={18}/></span>
            </button>
            <figcaption>{current.screen}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function Recordings({ play }: { play: (video: Video) => void }) {
  return (
    <section className="sb-block sb-records" id="songs" aria-labelledby="sb-song-title">
      <div className="sb-wrap">
        <p className="sb-tag">Made with SmartBridge</p>
        <div className="sb-heading">
          <h2 id="sb-song-title">Hear the <em>finished songs.</em></h2>
          <a className="sb-link" href="https://www.youtube.com/@claudio-reyes/videos">
            <Youtube size={21} /> All videos
          </a>
        </div>
        <div className="sb-releases">
          {songs.map(song => (
            <button key={song.youtubeId} aria-label={"Play " + song.title}
              onClick={() => play({ title: song.title, youtubeId: song.youtubeId })}>
              <span className="sb-cover">
                <img alt="" src={"/studio/" + song.image + ".jpg"} loading="lazy" width="480" height="360" />
                <span><Play size={19} fill="currentColor" /></span>
              </span>
              <strong>{song.title}</strong>
              <span>{song.style}</span>
            </button>
          ))}
        </div>
        <div className="sb-behind">
          <p>In <strong>Rumba Flamenco</strong>, Claudio switches from Main B to the quieter Main A to leave room for the singer. Hear the change in the original session.</p>
          <button className="sb-link" onClick={() => play(processVideo)}>
            <CirclePlay size={21} /> Watch the making of Rumba Flamenco
          </button>
        </div>
      </div>
    </section>
  )
}

export function StudioHome() {
  const [media, setMedia] = useState<Media | null>(null)
  return (
    <div className="sb sb-home">
      <section id="overview" className="sb-hero" tabIndex={-1} aria-labelledby="sb-title">
        <div className="sb-photo" />
        <div className="sb-wrap">
          <div className="sb-intro">
            <p className="sb-tag">Songwriting for Yamaha keyboards</p>
            <h1 id="sb-title">Your chords.<br/><em>A full band.</em></h1>
            <p className="sb-lead">SmartBridge turns the chords you play into a full arrangement with bass, drums, guitar and harmonies. Take every part into Cubase as editable MIDI.</p>
            <div className="sb-actions">
              <button className="sb-btn sb-primary" aria-label="Watch demo of the Rumba Flamenco arrangement" onClick={() => setMedia(processVideo)}>
                <Play size={17} fill="currentColor" />Watch demo
              </button>
              <a className="sb-btn sb-secondary" href="#workflow">Explore features</a>
            </div>
          </div>
          <Listen suspended={!!media}/>
        </div>
      </section>

      <aside className="sb-rig" aria-label="Yamaha keyboards"><div className="sb-wrap"><span>Works with</span>{KEYBOARDS.map(model => <strong key={model}>{model}</strong>)}</div></aside>
      <Workflow show={setMedia} />
      <Recordings play={setMedia} />
      <ArrangerPreview />
      <Community />

      <section className="sb-download sb-block" id="download" aria-labelledby="sb-download-title">
        <div className="sb-wrap">
          <p className="sb-tag">SmartBridge Desktop</p>
          <h2 id="sb-download-title">Try it with <em>your Yamaha.</em></h2>
          <p>Choose the demo installer for your Mac or PC. For the private beta, request an invitation from Claudio.</p>
          <div className="sb-actions">
            <a className="sb-btn sb-primary" href={SITE.setupUrl} target="_blank" rel="noopener noreferrer">
              <Download size={18}/>Download installers
            </a>
            <a className="sb-btn sb-secondary" href="/beta">Request beta access</a>
          </div>
          <p className="sb-platforms">macOS on Apple silicon · Windows x64 · Standalone &amp; VST3</p>
        </div>
      </section>
      {media && <Viewer item={media} close={() => setMedia(null)} />}
    </div>
  )
}
