import zhong from "hanzi-writer-data/中.json";
import xue from "hanzi-writer-data/学.json";
import sheng from "hanzi-writer-data/生.json";

/**
 * Logo con dấu son vẽ bằng nét chữ 中 thật (dữ liệu Hanzi Writer) → không cần font chữ Hán khi tạo ảnh PNG.
 * Dùng cho favicon, icon ứng dụng (PWA) và ảnh xem trước khi chia sẻ link.
 */
// Import tĩnh từng chữ cần dùng (không đọc động cả thư mục 9.000+ chữ)
const GLYPHS = { 中: zhong.strokes, 学: xue.strokes, 生: sheng.strokes } as const;
export type BrandChar = keyof typeof GLYPHS;
const strokesOf = (char: BrandChar): readonly string[] => GLYPHS[char];

export const BRAND = { red: "#c8372d", ink: "#1f1a17", paper: "#faf6ef", gold: "#d4931a" };

export function glyphSvg(color = "#ffffff", char: BrandChar = "中") {
  const paths = strokesOf(char).map((d) => `<path d="${d}" fill="${color}"/>`).join("");
  // Hệ toạ độ Hanzi Writer: 1024x1024, trục y lật, gốc ở 900
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><g transform="scale(1,-1) translate(0,-900)">${paths}</g></svg>`;
}

export const glyphDataUri = (color?: string, char?: BrandChar) => `data:image/svg+xml;base64,${Buffer.from(glyphSvg(color, char)).toString("base64")}`;

/** Ô vuông đỏ bo góc + chữ 中 trắng. `padding` = phần trống quanh con dấu (cho icon "maskable"). */
export function SealMark({ size, padding = 0, radius = 0.28 }: { size: number; padding?: number; radius?: number }) {
  const inner = size - padding * 2;
  return (
    <div style={{ width: size, height: size, display: "flex", alignItems: "center", justifyContent: "center", background: padding ? BRAND.red : "transparent" }}>
      <div
        style={{
          width: inner,
          height: inner,
          borderRadius: padding ? 0 : inner * radius,
          background: BRAND.red,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse (satori) chỉ hiểu <img> */}
        <img src={glyphDataUri()} width={inner * 0.78} height={inner * 0.78} alt="" />
      </div>
    </div>
  );
}
