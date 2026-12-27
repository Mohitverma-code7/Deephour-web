import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "DeepHour — Make time for what matters. An Android app for tasks, focus and progress.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const mark = await readFile(join(process.cwd(), "public", "brand", "deephour-mark.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          backgroundColor: "#f7f5ef",
          color: "#20211f",
          fontFamily: "sans-serif",
          padding: "68px 84px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain img elements inside ImageResponse */}
            <img src={markSrc} width={54} height={54} alt="" />
            <span style={{ fontSize: 34, fontWeight: 600, letterSpacing: -1.4 }}>DeepHour</span>
          </div>
          <div
            style={{
              display: "flex",
              border: "1px solid #d8d6ce",
              padding: "10px 18px",
              fontSize: 15,
              letterSpacing: 3,
              color: "#666761",
            }}
          >
            ANDROID · V1.0.0
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <div style={{ display: "flex", fontSize: 16, letterSpacing: 4.4, color: "#666761" }}>
            01 — DEEPHOUR
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              marginTop: 26,
              fontSize: 88,
              fontWeight: 500,
              lineHeight: 1.02,
              letterSpacing: -3.6,
            }}
          >
            <span>Make time for what&nbsp;</span>
            <span style={{ color: "#315f40" }}>matters.</span>
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 24, color: "#666761" }}>
            Organize tasks. Build better focus habits. Track progress.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #d8d6ce",
            paddingTop: 22,
            fontSize: 15,
            letterSpacing: 2.4,
            color: "#666761",
          }}
        >
          <span>FOCUS TIMER · TASKS · INSIGHTS</span>
          <span>LOCAL-FIRST · NO ACCOUNT NEEDED</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
