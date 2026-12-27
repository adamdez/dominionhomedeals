import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/lib/constants";

export const alt = "Dominion Homes - as-is offers in Spokane and North Idaho";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/images/logo1.png"));
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#f7f4ed",
        color: "#17231d",
        padding: "64px",
        fontFamily: "Georgia, serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <img
          src={"data:image/png;base64," + logo.toString("base64")}
          alt=""
          width="75"
          height="77"
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "34px", fontWeight: 700 }}>{SITE.name}</div>
          <div style={{ fontSize: "20px", color: "#476253" }}>
            Spokane County &amp; North Idaho
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
        <div
          style={{
            fontSize: "76px",
            lineHeight: 1.05,
            maxWidth: "980px",
            fontWeight: 700,
          }}
        >
          Sell your house just as it is.
        </div>
        <div
          style={{
            fontSize: "30px",
            lineHeight: 1.35,
            maxWidth: "900px",
            color: "#334c3f",
          }}
        >
          Talk to Logan about the repairs, the timing and who would buy your
          house.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "24px",
          color: "#22543d",
        }}
      >
        <div>{SITE.phone}</div>
        <div>{SITE.url.replace("https://", "")}</div>
      </div>
    </div>,
    size,
  );
}
