import { readFile } from "fs/promises";
import { join } from "path";
import { ImageResponse } from "next/og";
import tokens from "@/docs/rebrand/arcron-design-system/tokens.json";
import { siteName } from "@/src/site";

export const alt = siteName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type ColorToken = { name: string; value: string | { light: string } };

function color(name: string) {
  const token = (tokens.color.tokens as ColorToken[]).find((t) => t.name === name);
  if (!token) throw new Error(`Missing color token: ${name}`);
  return typeof token.value === "string" ? token.value : token.value.light;
}

export default async function OpengraphImage() {
  const logo = await readFile(
    join(process.cwd(), "public/images/arcronlogowhite.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: color("band"),
        }}
      >
        <img src={logoSrc} alt="" width={720} height={144} />
      </div>
    ),
    size,
  );
}
