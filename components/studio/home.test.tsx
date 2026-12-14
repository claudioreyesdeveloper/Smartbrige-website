import { existsSync } from "node:fs"
import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { StudioHome } from "./home"
import { StudioHeader, StudioFooter } from "./chrome"

describe("SmartBridge homepage", () => {
  let root: Root
  let host: HTMLDivElement
  beforeEach(async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ feedback: [] }) }))
    host = document.createElement("div")
    document.body.appendChild(host)
    root = createRoot(host)
    await act(async () => root.render(<><StudioHeader /><StudioHome /><StudioFooter /></>))
  })
  afterEach(async () => {
    await act(async () => root.unmount())
    host.remove()
    vi.unstubAllGlobals()
  })

  it("uses real destinations and defers the video player and audio requests", () => {
    const links = Array.from(host.querySelectorAll("a"), link => link.getAttribute("href")!)
    for (const href of links.filter(value => value.startsWith("#"))) {
      expect(host.querySelector(href), href).toBeTruthy()
    }
    expect(links).toEqual(expect.arrayContaining(["/manual", "/build-with-us", "/beta", "/jam-player", "/style-maker"]))
    expect(host.querySelectorAll(".sb-question")).toHaveLength(6)
    expect(host.querySelector("iframe")).toBeNull()
    expect(vi.mocked(fetch).mock.calls.map(call => call[0])).toEqual(["/api/feedback"])
    for (const mix of ["keys", "band"]) expect(existsSync("public/studio/" + mix + ".mp3")).toBe(true)
  })

  it("connects each of the five steps to the matching screenshot and feature", async () => {
    const buttons = host.querySelectorAll<HTMLButtonElement>(".sb-steps h3 button")
    const features = ["song-and-chords", "performance-library", "phrase-riff-editor", "harmony-orchestration", "yamaha-cubase"]
    expect(buttons.length).toBe(features.length)
    for (const [index, button] of Array.from(buttons).entries()) {
      await act(async () => button.click())
      expect(button.getAttribute("aria-pressed")).toBe("true")
      const image = host.querySelector("#sb-screen img")!.getAttribute("src")
      expect(existsSync("public" + image), String(image)).toBe(true)
      expect(host.querySelector(".sb-step-links a")?.getAttribute("href")).toBe("/explore/" + features[index])
    }
  })

  it("changes the guidance for the chosen section and marks the active mix", async () => {
    const verse = host.querySelectorAll<HTMLButtonElement>(".sb-curve button")[1]
    const keys = host.querySelector<HTMLButtonElement>(".sb-mix button")!
    await act(async () => { verse.click(); keys.click() })
    expect(verse.getAttribute("aria-pressed")).toBe("true")
    expect(host.querySelector("#sb-arrangement-text")?.textContent).toContain("vocal")
    expect(keys.getAttribute("aria-pressed")).toBe("true")
    expect(host.querySelectorAll(".sb-mix button[aria-pressed=true]")).toHaveLength(1)
  })
})
