"use client"

import { useEffect, useRef, useState } from "react"
import { AudioLines, LoaderCircle, Pause, Piano, Play } from "lucide-react"
import waveform from "./waveform.json"

const duration = 19.5
const tracks = ["keys", "band"] as const
const format = (seconds: number) => "0:" + String(Math.floor(seconds)).padStart(2, "0")

// Start the two recordings against one audio clock. Changing the mix only
// crossfades gains, so the drum downbeat stays lined up with the keyboard.
class Comparison {
  private context = new AudioContext()
  private levels = tracks.map(() => this.context.createGain())
  private loaded?: Promise<AudioBuffer[]>
  private sources: AudioBufferSourceNode[] = []
  private started = 0
  private cursor = 0
  private request = 0

  constructor(band: boolean) {
    this.levels.forEach((level, index) => {
      level.gain.value = index === Number(band) ? 1 : 0
      level.connect(this.context.destination)
    })
  }

  mix(band: boolean) {
    this.levels.forEach((level, index) =>
      level.gain.setTargetAtTime(index === Number(band) ? 1 : 0, this.context.currentTime, .014))
  }

  get time() {
    return this.sources.length ? Math.min(duration, Math.max(0, this.context.currentTime - this.started)) : this.cursor
  }

  stop() {
    this.request++
    this.cursor = this.time
    this.sources.forEach(node => { node.stop(); node.disconnect() })
    this.sources = []
  }

  close() {
    this.stop()
    void this.context.close()
  }

  async play(offset: number) {
    this.stop()
    const active = this.request
    this.cursor = offset
    await this.context.resume()
    if (active !== this.request) return false
    this.loaded ??= Promise.all(tracks.map(async name => {
      const file = await fetch("/studio/" + name + ".mp3")
      if (!file.ok) throw new Error("Audio unavailable")
      return this.context.decodeAudioData(await file.arrayBuffer())
    }))
    const buffers = await this.loaded
    if (active !== this.request) return false
    const when = this.context.currentTime + 0.015
    this.started = when - offset
    this.sources = buffers.map((buffer, index) => {
      const source = this.context.createBufferSource()
      source.buffer = buffer
      source.connect(this.levels[index])
      source.start(when, offset)
      return source
    })
    return true
  }
}

export function Listen({ suspended }: { suspended: boolean }) {
  const engine = useRef<Comparison | null>(null)
  const [mix, setMix] = useState(true)
  const [time, setTime] = useState(0)
  const [state, setState] = useState<"idle" | "loading" | "playing" | "error">("idle")
  const playing = state === "playing"
  const loading = state === "loading"

  function pause() {
    engine.current?.stop()
    setState("idle")
  }
  useEffect(() => {
    if (suspended) pause()
  }, [suspended])
  useEffect(() => {
    window.addEventListener("pagehide", pause)
    return () => {
      window.removeEventListener("pagehide", pause)
      engine.current?.close()
      engine.current = null
    }
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      const cursor = engine.current?.time || 0
      if (cursor >= duration) {
        pause()
        setTime(0)
      } else setTime(cursor)
    }, 65)
    return () => window.clearInterval(timer)
  }, [playing])

  async function play(offset: number) {
    try {
      setState("loading")
      const player = engine.current ??= new Comparison(mix)
      if (await player.play(offset >= duration ? 0 : offset)) setState("playing")
    } catch {
      engine.current?.close()
      engine.current = null
      setState("error")
    }
  }

  return (
    <section className="sb-listen" aria-label="Compare keys and full band in Studio Funk">
      <div className="sb-track">
        <svg className="sb-album" aria-hidden="true" viewBox="0 0 64 64">
          <rect width="64" height="64" fill="#c6f17a" />
          {Array.from({ length: 25 }, (_, k) => (
            <ellipse key={k} cx="32" cy="33" rx="33" ry={6 + k * .56} transform={"rotate(" + (k * 5 - 90) + " 32 33)"}
              stroke="#1b2c10" strokeWidth="1.15" fill="none" />
          ))}
        </svg>
        <div><h2>Studio Funk</h2><p>110 BPM <span>·</span> A minor</p></div>
      </div>
      <button className="sb-play" onClick={() => playing || loading ? pause() : void play(time)}
        aria-label={loading ? "Cancel loading" : playing ? "Pause Studio Funk" : "Play Studio Funk"}>
        {loading ? <LoaderCircle className="sb-spin" /> : playing ? <Pause size={21} fill="currentColor" />
          : <Play size={21} fill="currentColor" style={{ marginLeft: 3 }} />}
      </button>
      <div className="sb-timeline">
        <div className="sb-wave">
          <svg aria-hidden="true" viewBox="0 0 624 100" preserveAspectRatio="none">
            {waveform.map((volume, i) => {
              const h = Math.max(6, (volume / 100) ** 2 * 98)
              return <rect key={i} x={i*4} y={50-h/2} width="2.5" height={h} rx="1.25"
                fill={i / waveform.length < time / duration ? "var(--lime)" : "currentColor"} />
            })}
          </svg>
          <input type="range" min="0" max={duration} step="0.05" value={time}
            aria-label="Seek in Studio Funk" aria-valuetext={format(time) + " of " + format(duration)}
            onChange={event => {
              const value = Number(event.target.value)
              setTime(value)
              if (playing || loading) void play(value)
            }} />
        </div>
        <span className="sb-time">{format(time)} <span>/ {format(duration)}</span></span>
      </div>
      <div className="sb-mix" role="group" aria-label="Choose what to hear">
        {tracks.map((name, i) => (
          <button key={name} aria-pressed={mix === !!i} onClick={() => {
            setMix(!!i)
            engine.current?.mix(!!i)
          }}>
            {i ? <AudioLines size={18} /> : <Piano size={17} />}{i ? "Full band" : "Keys only"}
          </button>
        ))}
      </div>
      {state === "error" && (
        <p className="sb-error" role="alert">Playback is unavailable. Try again or open the recordings directly.{" "}
          <a href="/studio/keys.mp3">Keys only</a> · <a href="/studio/band.mp3">Full band</a>
        </p>
      )}
    </section>
  )
}
