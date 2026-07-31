import { ImageResponse } from "next/og";

export const alt = "Background Startup — Build Something You Own.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        background: "#fdf9f3",
        color: "#033355",
        padding: "64px 72px",
        fontFamily: "Georgia, serif",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "720px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", fontFamily: "Arial, sans-serif", fontSize: "20px", fontWeight: 700, letterSpacing: "3px" }}>
          <div style={{ display: "flex", width: "38px", height: "42px", border: "2px solid #033355", borderRadius: "9px", alignItems: "center", justifyContent: "center", color: "#ff7d00" }}>↗</div>
          <span>BACKGROUND STARTUP</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", color: "#ff7d00", fontFamily: "Arial, sans-serif", fontSize: "18px", fontWeight: 700, letterSpacing: "4px", marginBottom: "22px" }}>FROM EMPLOYEE TO OWNER</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: "92px", lineHeight: .92, letterSpacing: "-5px" }}>
            <div style={{ display: "flex" }}>Build Something</div>
            <div style={{ display: "flex" }}><span style={{ color: "#ff7d00" }}>You</span><span>&nbsp;Own.</span></div>
          </div>
        </div>
        <div style={{ display: "flex", fontFamily: "Arial, sans-serif", color: "#52636e", fontSize: "20px" }}>Select. Build. Launch. Grow.</div>
      </div>
      <div style={{ position: "absolute", display: "flex", width: "520px", height: "520px", right: "-100px", top: "55px", border: "2px solid rgba(3,51,85,.24)", borderRadius: "50%" }} />
      <div style={{ position: "absolute", display: "flex", width: "340px", height: "340px", right: "-10px", top: "145px", border: "2px solid rgba(3,51,85,.14)", borderRadius: "50%" }} />
      <svg aria-hidden="true" width="620" height="330" viewBox="0 0 620 330" style={{ position: "absolute", right: "-55px", top: "165px" }}>
        <path d="M10 210C95 35 280 25 374 118C455 199 394 303 270 271C157 243 171 142 280 114C390 87 522 137 610 251" fill="none" stroke="#ff7d00" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>,
    size,
  );
}