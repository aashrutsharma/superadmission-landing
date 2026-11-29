import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import fs from "fs/promises";
import path from "path";

const BG_MAP: Record<string, string> = {
  morning: "overview-morning.jpg",
  afternoon: "overview-afternoon.jpg",
  evening: "overview-evening.jpg",
  hero: "overview-hero.jpg",
};

async function loadAssetDataUri(
  fileName: string,
  mime: string,
  reqUrl: string
): Promise<string> {
  try {
    const filePath = path.join(process.cwd(), "public", "images", fileName);
    const buf = await fs.readFile(filePath);
    return `data:${mime};base64,${buf.toString("base64")}`;
  } catch {
    const assetUrl = new URL(`/images/${fileName}`, reqUrl).toString();
    const res = await fetch(assetUrl);
    const ab = await res.arrayBuffer();
    return `data:${mime};base64,${Buffer.from(ab).toString("base64")}`;
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawTitle =
    searchParams.get("title") ||
    "Digital Public Infrastructure for Indian College Admissions";
  const title = rawTitle.slice(0, 110);
  const bgKey = searchParams.get("bg") || "hero";
  const bgFile = BG_MAP[bgKey] || BG_MAP.hero;

  const [bgDataUri, logoDataUri] = await Promise.all([
    loadAssetDataUri(bgFile, "image/jpeg", req.url),
    loadAssetDataUri("logo-wordmark-light.png", "image/png", req.url),
  ]);

  const titleFontSize = title.length > 64 ? 32 : title.length > 40 ? 38 : 44;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0c",
          overflow: "hidden",
        }}
      >
        {/* Full-bleed background overview artwork */}
        <img
          src={bgDataUri}
          alt=""
          width={1200}
          height={630}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "1200px",
            height: "630px",
            objectFit: "cover",
          }}
        />

        {/* Balanced dark scrim for crisp readability */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "1200px",
            height: "630px",
            background:
              "linear-gradient(180deg, rgba(10,10,14,0.44) 0%, rgba(10,10,14,0.62) 55%, rgba(10,10,14,0.78) 100%)",
          }}
        />

        {/* Centered Mintlify-style Wordmark + Page Title */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 88px",
            textAlign: "center",
          }}
        >
          <img
            src={logoDataUri}
            alt="Superadmission"
            width={280}
            height={140}
            style={{
              width: "280px",
              height: "140px",
              objectFit: "contain",
              marginBottom: "8px",
            }}
          />
          <div
            style={{
              color: "#ffffff",
              fontSize: `${titleFontSize}px`,
              fontWeight: 600,
              lineHeight: 1.22,
              letterSpacing: "-0.02em",
              maxWidth: "960px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            {title}
          </div>
        </div>

        {/* Subtle bottom domain watermark */}
        <div
          style={{
            position: "absolute",
            bottom: "32px",
            color: "rgba(255,255,255,0.72)",
            fontSize: "18px",
            fontWeight: 500,
            letterSpacing: "0.02em",
            display: "flex",
          }}
        >
          superadmission.com
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
