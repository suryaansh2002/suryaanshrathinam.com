import { ImageResponse } from "next/og"

export const alt = "Suryaansh Rathinam, Senior AI Engineer. Agents and LLM infrastructure: serving, guardrails and evals."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#14100B", color: "#F0E9D8" }}>
        <div style={{ fontSize: 30, color: "#B5A88F" }}>Senior AI Engineer, Singapore</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88 }}>Suryaansh Rathinam</div>
          <div style={{ fontSize: 42, color: "#D49A6A", marginTop: 20 }}>Agents and LLM infrastructure: serving, guardrails and evals.</div>
        </div>
        <div style={{ fontSize: 28, color: "#B5A88F" }}>suryaanshrathinam.com</div>
      </div>
    ),
    size,
  )
}
