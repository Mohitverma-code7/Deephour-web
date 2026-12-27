import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "DeepHour — Own your time. Find your focus. A calmer Android app for tasks, focus sessions, and reflection.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const mark = await readFile(join(process.cwd(), "public", "brand", "deephour-mark.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          backgroundColor: "#151714",
          color: "#f6f5f0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -170,
            display: "flex",
            width: 640,
            height: 640,
            borderRadius: 9999,
            backgroundColor: "#32493c",
            opacity: 0.8,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 36,
            top: 24,
            display: "flex",
            width: 470,
            height: 470,
            borderRadius: 9999,
            border: "1px solid rgba(246,245,240,0.10)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 116,
            top: 104,
            display: "flex",
            width: 310,
            height: 310,
            borderRadius: 9999,
            border: "1px solid rgba(200,220,192,0.16)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -180,
            bottom: -230,
            display: "flex",
            width: 520,
            height: 520,
            borderRadius: 9999,
            backgroundColor: "#232d27",
            opacity: 0.8,
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "64px 76px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain img elements inside ImageResponse */}
              <img src={markSrc} width={58} height={58} alt="" />
              <span style={{ fontSize: 38, fontWeight: 600, letterSpacing: -1.8 }}>DeepHour</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "10px 20px",
                borderRadius: 9999,
                border: "1px solid rgba(246,245,240,0.14)",
                backgroundColor: "rgba(246,245,240,0.05)",
                fontSize: 17,
                letterSpacing: 2.8,
                color: "rgba(246,245,240,0.62)",
              }}
            >
              ANDROID · V1.0.0
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 920 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontSize: 18,
                letterSpacing: 5,
                color: "#a8bf9e",
              }}
            >
              <span
                style={{
                  display: "flex",
                  width: 9,
                  height: 9,
                  borderRadius: 9999,
                  backgroundColor: "#a8bf9e",
                }}
              />
              OWN YOUR TIME. FIND YOUR FOCUS.
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 22,
                fontSize: 92,
                fontWeight: 600,
                lineHeight: 0.98,
                letterSpacing: -5.2,
              }}
            >
              <span>Make every hour</span>
              <span style={{ color: "#c4d5bc" }}>count.</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              fontSize: 17,
              letterSpacing: 2.6,
              color: "rgba(246,245,240,0.48)",
            }}
          >
            <span>FOCUS TIMER</span>
            <span style={{ color: "#8fa585" }}>·</span>
            <span>TASKS &amp; PROJECTS</span>
            <span style={{ color: "#8fa585" }}>·</span>
            <span>INSIGHTS &amp; REFLECTIONS</span>
            <span style={{ color: "#8fa585" }}>·</span>
            <span>LOCAL-FIRST</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
