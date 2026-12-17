import { ImageResponse } from "next/og";
export const alt = "Mohsin Behzad, Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#0b0f0e", color: "#eef5f1", position: "relative" }}>
      <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute" }}>
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${820 + i * 75} 630V${230 + i * 55}L${1520 + i * 75} ${-155 + i * 55}V630Z`} fill={`rgb(${12 + i}, ${40 + i * 12}, ${31 + i * 9})`} stroke="#34d399" strokeOpacity="0.5" />)}
      </svg>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px" }}>
        <div style={{ fontSize: 100, fontWeight: 700, letterSpacing: -4 }}>Mohsin Behzad</div>
        <div style={{ fontSize: 42, color: "#34d399", marginTop: 12 }}>Software Engineer</div>
        <div style={{ fontSize: 32, color: "#a0b3aa", marginTop: 18 }}>Full-stack products and AI workflows</div>
      </div>
    </div>, size);
}
