import { existsSync } from "node:fs"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { StudioHeader, StudioFooter } from "./chrome"
import { StudioHome } from "./home"

function page() {
  const root = document.createElement("div")
  root.innerHTML = renderToStaticMarkup(<><StudioHeader /><StudioHome /><StudioFooter /></>)
  return root
}

describe("SmartBridge Desktop presentation", () => {
  it("shows everything in the initial document, without a player or interactive controls", () => {
    const root = page()
    expect(root.querySelector("button, dialog, input, video, audio, iframe, details, [hidden]")).toBeNull()
    expect(root.innerHTML).not.toMatch(/jam[\s-]*player|\/api\/feedback|Studio Funk|\.mp3/i)
    expect(root.querySelector("a[href='/manual']")).toBeTruthy()
    expect(root.querySelector("a[href*='smartbridge-setup/releases/latest']")).toBeTruthy()
    for (const image of root.querySelectorAll("img")) {
      expect(existsSync("public" + image.getAttribute("src"))).toBe(true)
    }
  })

  it("pairs the desktop features with direct, timestamped YouTube examples", () => {
    const root = page()
    const videos = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[href^="https://www.youtube.com/watch"]'))
    const timed = videos.filter(link => /^\d+s$/.test(new URL(link.href).searchParams.get("t") ?? ""))
    expect(new Set(videos.map(link => new URL(link.href).searchParams.get("v"))).size).toBe(12)
    expect(timed).toHaveLength(10)
    const features = root.querySelectorAll(".sb-story, .sb-leads, .sb-intemplate")
    expect(features).toHaveLength(7)
    for (const feature of features) {
      expect(timed.some(link => feature.contains(link))).toBe(true)
    }
    for (const link of videos) {
      expect(link.getAttribute("href")).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}(&t=\d+s)?$/)
      expect(link.hasAttribute("aria-label")).toBe(true)
    }
  })

  it("presents the Classic Funk template in the original order and bar lengths", () => {
    const root = page()
    expect(root.querySelector(".sb-chart figcaption")?.textContent).toContain("80 bars")
    const counts = Array.from(root.querySelectorAll(".sb-chart li"), li => li.lastElementChild?.textContent)
    expect(counts).toEqual([4, 16, 8, 16, 8, 16, 8, 4].map(count => count + " bars"))
  })
})
