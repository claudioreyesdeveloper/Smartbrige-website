import { Download, Youtube } from "lucide-react"
import { SITE } from "@/lib/site"

// The recordings predate the new guided workflow. Each caption describes
// what is actually heard or shown at that point in the original session.
type Clip = { id: string; caption: string; start?: number; image?: string }
const superGroove = { id: "iH_3ZFzr1ik", start: 35, caption: "Finding the SuperGroove style" }
const superFunk = { id: "yHg5hfcN97g", caption: "Hear Super Funk on YouTube" }

// Classic Funk in SmartBridge Desktop's CompositionTemplateCatalogue.
const form = [
  ["Intro", 4], ["Groove A", 16], ["Hook", 8], ["Groove B", 16],
  ["Breakdown", 8], ["Solo", 16], ["Hook return", 8], ["Outro", 4],
] as const

type Feature = {
  photo: string
  label: string
  title: string
  accent: string
  copy: string
  clip: Clip
  related?: Clip
}

const arranging: Feature[] = [
  {
    label: "Arranger", photo: "flamenco",
    title: "Give the singer",
    accent: "some space.",
    copy: "Record the Yamaha style sections you need. The Song wizard reuses matching passages when the chords repeat. Lower the energy under the vocal, bring the band back for the chorus and place a fill on the exact bar you choose.",
    clip: { id: "P_iXbDO85mk", image: "rumba.jpg", caption: "Hear the finished Rumba Flamenco" },
    related: { id: "ctLWs9sFJMM", start: 42, caption: "How the backing changes under the vocal" },
  },
  {
    label: "Band & MegaVoice", photo: "rhythm",
    title: "A second verse with",
    accent: "a different feel.",
    copy: "Freeze the bass line you like while you try a different guitar rhythm over a few bars. SmartBridge checks which techniques your Yamaha voice can play and suggests alternatives for details like slap and pop on bass.",
    clip: { id: "3sdlCinzr-w", image: "band.webp", start: 1166, caption: "Choosing articulations for a Yamaha voice" },
    related: { id: "4CBxXFReUNU", start: 662, caption: "Comparing drum fills" },
  },
  {
    label: "Guided melody", photo: "songwriter",
    title: "Build a chorus from",
    accent: "a two-bar hook.",
    copy: "Play a short motif or take a phrase from a MIDI file. Develop it across the verse, pre-chorus and chorus. Audition up to three takes with the band, keep the opening you like and try another ending.",
    clip: { id: "xYyOHHWvj-M", image: "motif.webp", start: 334, caption: "A motif and its answer in a Latin song" },
    related: { id: "CZwvmuexGHQ", start: 58, caption: "Shaping a guitar phrase in the piano roll" },
  },
]

const twoLeads = {
  label: "Vocal & instrumental versions",
  title: "One song,",
  accent: "two leads.",
  copy: "Give the melody to a singer in one version and a saxophonist in another. Set the singer’s range and check where the phrase needs a breath. Each version keeps its own takes and instrument settings.",
  clip: { id: "kilRowWmPP0", start: 748, caption: "From an instrumental phrase to a vocal line" },
} satisfies Omit<Feature, "photo">

const production: Feature[] = [
  {
    label: "Ensembles & backing vocals", photo: "horns",
    title: "Let the horns",
    accent: "answer the lead.",
    copy: "Start with saxes for Classic Funk or strings for a Pop Ballad. Build harmony around the melody and let the ensemble answer between phrases. Bring in the backing singers only when the hook returns, or choose individual notes to harmonize.",
    clip: { id: "LN3JklYfcrY", image: "brass.webp", start: 339, caption: "Turning one trumpet line into a brass section" },
    related: { id: "azqq3VBnTQw", start: 806, caption: "Stacking voices in Synthesizer V" },
  },
  {
    label: "Cubase & MIDI", photo: "console",
    title: "Take the whole song",
    accent: "into Cubase.",
    copy: "Drag the full arrangement into Cubase as editable MIDI, with the tracks in order. If you only need the chorus, drag that section’s performance or its chords separately. Send vocal MIDI with saved lyrics to Synthesizer V.",
    clip: { id: "gFQmxucBSio", image: "cubase.webp", start: 395, caption: "Matching Cubase track names to Genos voices" },
  },
]

function ClipLink({ clip, hero = false }: { clip: Clip; hero?: boolean }) {
  const { id, start, caption, image } = clip
  const time = start && Math.floor(start / 60) + ":" + String(start % 60).padStart(2, "0")
  const href = "https://www.youtube.com/watch?v=" + id + (start ? "&t=" + start + "s" : "")
  const style = hero ? "sb-btn sb-primary" : image ? "sb-clip" : "sb-reference"
  return (
    <a className={style} href={href} target="_blank" rel="noopener noreferrer"
      aria-label={caption + (time ? " at " + time : "") + (hero ? "" : " on YouTube")}>
      {image && (
        <span className="sb-still">
          <img src={"/studio/" + image} alt="" width={image === "rumba.jpg" ? 480 : 920} height={image === "rumba.jpg" ? 360 : 518} loading="lazy" decoding="async" />
        </span>
      )}
      <span className="sb-caption">
        <Youtube size={hero ? 20 : 19} aria-hidden="true" />
        <span>{caption}</span>
        {time && <span className="sb-timestamp">{time}</span>}
      </span>
    </a>
  )
}

function TemplateStory() {
  const bars = form.reduce((total, [, count]) => total + count, 0)
  return (
    <section className="sb-featured" aria-labelledby="template-title">
      <div className="sb-wrap">
        <div className="sb-edition">
          <p className="sb-tag">Latest desktop features</p>
          <p>In development · The videos show earlier SmartBridge sessions.</p>
        </div>
        <div className="sb-intemplate">
          <div>
            <p className="sb-label">Template Studio</p>
            <h2 id="template-title">Start with one of <em>70 song templates.</em></h2>
            <p className="sb-copy">Search by song or artist to find a Yamaha style. Each template sets out the sections, tempo and feel. SmartBridge suggests chord progressions from your library that fit the groove.</p>
            <ClipLink clip={superGroove} />
          </div>
          <figure className="sb-chart">
            <figcaption>
              <strong>Classic Funk</strong>
              <span>105 BPM &nbsp;·&nbsp; 4/4 &nbsp;·&nbsp; {bars} bars</span>
            </figcaption>
            <ol>
              {form.map(([label, count]) => (
                <li key={label}>
                  <span>{label}</span>
                  <span className="sb-measures" aria-hidden="true">
                    {Array.from({ length: count / 4 }, (_, n) => <i key={n}/>)}
                  </span>
                  <span>{count} bars</span>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </div>
    </section>
  )
}

function FeatureStory({ feature }: { feature: Feature }) {
  const { label, title, accent, copy, clip, related, photo } = feature
  return (
    <section className="sb-story">
      <div className="sb-description">
        <p className="sb-label">{label}</p>
        <h2>{title} <em>{accent}</em></h2>
        <p className="sb-copy">{copy}</p>
        <div className="sb-clips">
          <ClipLink clip={clip} />
          {related && <ClipLink clip={related} />}
        </div>
      </div>
      <img className="sb-scene" src={"/studio/" + photo + ".webp"} alt="" width="1280" height="853" loading="lazy" decoding="async" />
    </section>
  )
}

export function StudioHome() {
  return (
    <div className="sb sb-home">
      <section id="overview" className="sb-hero" tabIndex={-1} aria-labelledby="sb-title">
        <div className="sb-photo" />
        <div className="sb-wrap">
          <div className="sb-intro">
            <p className="sb-tag">Songwriting for Yamaha keyboards</p>
            <h1 id="sb-title">Your chords.<br/><em>A full band.</em></h1>
            <p className="sb-lead">Start with a Yamaha style and your own chords. Arrange the band, develop a melody and take the whole song into Cubase with SmartBridge Desktop.</p>
            <ClipLink clip={superFunk} hero />
          </div>
        </div>
      </section>
      <TemplateStory />
      <div className="sb-paper">
        <div className="sb-wrap">{arranging.map(feature => <FeatureStory key={feature.label} feature={feature}/>)}</div>
      </div>
      <section className="sb-leads">
        <div className="sb-wrap">
          <div className="sb-description">
            <p className="sb-label">{twoLeads.label}</p>
            <h2>{twoLeads.title} <em>{twoLeads.accent}</em></h2>
            <p className="sb-copy">{twoLeads.copy}</p>
            <ClipLink clip={twoLeads.clip} />
          </div>
        </div>
      </section>
      <div className="sb-wrap">{production.map(feature => <FeatureStory key={feature.label} feature={feature}/>)}</div>
      <section className="sb-download">
        <div className="sb-wrap">
          <div>
            <h2>SmartBridge <em>Desktop</em></h2>
            <p>Standalone and VST3 for macOS on Apple silicon and Windows x64.</p>
          </div>
          <a className="sb-btn sb-primary" href={SITE.setupUrl}><Download size={18}/>Download current release</a>
        </div>
      </section>
    </div>
  )
}
