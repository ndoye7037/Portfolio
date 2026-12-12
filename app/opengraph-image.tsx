import { ImageResponse } from "next/og";
import { content } from "@/data/content";

// Image d'aperçu (LinkedIn, Slack, etc.), générée au build à partir du contenu.
// Pas de photo : uniquement du texte et la piste.
export const alt = content.site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Charge une police Google (uniquement les lettres utilisées), au build.
// En cas d'échec : null, et l'image utilise la police par défaut (le build ne casse pas).
async function loadGoogleFont(
  family: string,
  weight: number,
  text: string,
): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const fontUrl = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!fontUrl) return null;
    const response = await fetch(fontUrl);
    return response.ok ? await response.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const { hero } = content;
  const bodyText = hero.badge + hero.role;
  const [title, body, bodyBold] = await Promise.all([
    loadGoogleFont("Bricolage+Grotesque", 800, hero.title),
    loadGoogleFont("Instrument+Sans", 400, bodyText),
    loadGoogleFont("Instrument+Sans", 600, bodyText),
  ]);
  // Tout ou rien : on ne mélange pas nos polices avec celle par défaut.
  const fonts =
    title && body && bodyBold
      ? [
          { name: "Bricolage", data: title, weight: 800 as const, style: "normal" as const },
          { name: "Instrument", data: body, weight: 400 as const, style: "normal" as const },
          { name: "Instrument", data: bodyBold, weight: 600 as const, style: "normal" as const },
        ]
      : undefined;
  const titleFamily = fonts ? "Bricolage" : undefined;
  const bodyFamily = fonts ? "Instrument" : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          fontFamily: bodyFamily,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px 0",
          background: "#f1f4ee",
          color: "#12241f",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "10px 22px",
              background: "#f2b705",
              borderRadius: 999,
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            {hero.badge}
          </div>
          <div
            style={{
              marginTop: 36,
              fontFamily: titleFamily,
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.03em",
            }}
          >
            {hero.title}
          </div>
          <div style={{ marginTop: 28, fontSize: 38, maxWidth: 900, lineHeight: 1.25 }}>
            {hero.role}
          </div>
        </div>

        {/* Piste : 3 lignes de couloir + ligne jaune */}
        <div style={{ display: "flex", flexDirection: "column", margin: "0 -80px" }}>
          <div style={{ height: 2, background: "#cfd8d2" }} />
          <div style={{ display: "flex", height: 40, alignItems: "center" }}>
            <div style={{ marginLeft: 80, width: 960, height: 8, background: "#f2b705", borderRadius: 8 }} />
          </div>
          <div style={{ height: 2, background: "#cfd8d2" }} />
          <div style={{ height: 40 }} />
          <div style={{ height: 2, background: "#cfd8d2" }} />
          <div style={{ height: 30 }} />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
