import { ImageResponse } from "next/og";

export const alt = "Gawa Solutions — Modern Software Development Agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function garamond(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=EB+Garamond:wght@500&display=swap",
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((r) => r.text());

    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;

    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function Image() {
  const heading = await garamond();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f5f5f5",
          padding: 80,
          fontFamily: heading ? "EB Garamond" : "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#292524",
              color: "#ffffff",
              fontSize: 30,
              fontWeight: 700,
              fontFamily: "sans-serif",
            }}
          >
            G
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              fontSize: 30,
              fontFamily: "sans-serif",
            }}
          >
            <span style={{ color: "#0c0a09", fontWeight: 700 }}>Gawa</span>
            <span style={{ color: "#6b6a63" }}>Solutions</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 84,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#0c0a09",
            }}
          >
            <span>Build Better Software.</span>
            <span>Grow Faster.</span>
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#4e4e4e",
              fontFamily: "sans-serif",
              maxWidth: 900,
            }}
          >
            Custom web apps, SaaS platforms, and business automation for startups
            and enterprises.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 3, background: "#3567a0" }} />
          <div style={{ fontSize: 24, color: "#6b6a63", fontFamily: "sans-serif" }}>
            Discovery → Design → Development → Deployment → Support
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: heading
        ? [{ name: "EB Garamond", data: heading, style: "normal", weight: 500 }]
        : [],
    },
  );
}
