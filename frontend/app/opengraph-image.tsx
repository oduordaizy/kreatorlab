import { ImageResponse } from "next/og";

export const alt =
  "KreatorLab — Know which posts bring real customers. A creator pass beside a campaign results card.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const qrBlocks = [
  1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1,
  0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1,
  1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1,
];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px 76px",
          background: "#faf7f2",
          color: "#1b2b2b",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", width: "56%", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            <div
              style={{
                display: "flex",
                width: 40,
                height: 40,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 12,
                background: "#0f5c5c",
                color: "white",
              }}
            >
              K
            </div>
            KreatorLab
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 54,
              fontSize: 61,
              lineHeight: 1.08,
              fontWeight: 700,
              letterSpacing: -2,
            }}
          >
            Know which posts bring
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 5,
              color: "#0f5c5c",
              fontSize: 67,
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: -2.5,
            }}
          >
            real customers.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 25,
              color: "#5b6b6b",
              fontSize: 22,
            }}
          >
            Local creators. Real results.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 385,
            height: 440,
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            borderRadius: 34,
            background: "#0f5c5c",
            padding: 26,
            transform: "rotate(2deg)",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 135,
              height: 275,
              flexDirection: "column",
              justifyContent: "center",
              border: "8px solid #203e3e",
              borderRadius: 28,
              background: "#f7eee2",
              padding: 14,
            }}
          >
            <div
              style={{
                display: "flex",
                color: "#a9432e",
                fontSize: 10,
                fontWeight: 700,
              }}
            >
              CREATOR PASS
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 17,
                fontSize: 20,
                lineHeight: 1.15,
                fontWeight: 700,
              }}
            >
              One coffee, on us.
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignContent: "space-between",
                justifyContent: "space-between",
                width: 82,
                height: 82,
                marginTop: 20,
                border: "5px solid white",
                background: "white",
                padding: 2,
              }}
            >
              {qrBlocks.map((filled, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    width: 7,
                    height: 7,
                    background: filled ? "#1b2b2b" : "white",
                  }}
                />
              ))}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 10,
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              KREAT-8F2L
            </div>
          </div>
          <div
            style={{
              display: "flex",
              width: 170,
              flexDirection: "column",
              borderRadius: 20,
              background: "white",
              padding: 20,
            }}
          >
            <div style={{ display: "flex", color: "#5b6b6b", fontSize: 13 }}>
              People who came in
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 8,
                fontSize: 48,
                lineHeight: 1,
                fontWeight: 700,
              }}
            >
              12
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 7,
                color: "#0f5c5c",
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              visits from this post
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 24,
                borderRadius: 12,
                background: "#ffc145",
                padding: "10px 12px",
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              Campaign example
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
