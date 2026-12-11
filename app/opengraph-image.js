import { ImageResponse } from "next/og";

export const alt = "Muhammad Shayan — AI/ML and Software Engineering Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#101114",
          color: "#f7f7f5",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            color: "#a7abb4",
            fontSize: 22,
            letterSpacing: "5px",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 99,
              background: "#ef532d",
            }}
          />
          PORTFOLIO · KARACHI, PAKISTAN
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 76,
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-3px",
            }}
          >
            Muhammad Shayan
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#c5c8ce",
              letterSpacing: "-0.5px",
            }}
          >
            AI/ML · Generative AI · Software Engineering
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#9297a1",
            fontSize: 20,
          }}
        >
          <span>Projects · Writing · Engineering</span>
          <span>personal-porffolio-99in.vercel.app</span>
        </div>
      </div>
    ),
    size
  );
}
