import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/config/site";
import { BRAND, glyphDataUri, SealMark } from "@/lib/brand-mark";

export const alt = `${site.name} – ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "node_modules/@fontsource/be-vietnam-pro/files");
const font = (subset: string, weight: number) => readFile(join(fontDir, `be-vietnam-pro-${subset}-${weight}-normal.woff`));

// Đọc font một lần ở cấp module → ảnh được tạo sẵn lúc build (tĩnh)
const [latin800, viet800, latin600, viet600] = await Promise.all([font("latin", 800), font("vietnamese", 800), font("latin", 600), font("vietnamese", 600)]);

/** Ảnh hiện khi chia sẻ link lên Facebook, Zalo, Messenger… */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: BRAND.paper, fontFamily: "BVP, BVP Viet", color: BRAND.ink, padding: 64 }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between", paddingRight: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <SealMark size={64} />
            <span style={{ fontSize: 34, fontWeight: 800 }}>{site.name}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.1, whiteSpace: "nowrap" }}>Học tiếng Trung sơ cấp</span>
            <span style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.25, color: BRAND.red }}>dễ như tiếng Việt</span>
            <span style={{ fontSize: 28, fontWeight: 600, color: "#6b6059", marginTop: 24, maxWidth: 620 }}>
              Âm Hán Việt cho mọi từ · Thanh điệu so với dấu tiếng Việt · Luyện viết từng nét
            </span>
          </div>
          <div style={{ display: "flex", gap: 14 }}>
            {["Pinyin miễn phí", "HSK 1 – HSK 3", "Ôn tập FSRS"].map((t) => (
              <span key={t} style={{ fontSize: 22, fontWeight: 600, padding: "10px 20px", borderRadius: 999, background: "#ffffff", border: "2px solid #ebe2d4" }}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div
          style={{
            width: 400,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#ffffff",
            borderRadius: 48,
            border: "2px solid #ebe2d4",
            transform: "rotate(2deg)",
          }}
        >
          <div style={{ display: "flex" }}>
            {(["学", "生"] as const).map((c) => (
              // eslint-disable-next-line @next/next/no-img-element -- satori chỉ hiểu <img>
              <img key={c} src={glyphDataUri(BRAND.ink, c)} width={160} height={160} alt="" />
            ))}
          </div>
          <span style={{ fontSize: 44, fontWeight: 800, color: "#ee8a2a", marginTop: 12 }}>xuésheng</span>
          <span style={{ fontSize: 26, fontWeight: 800, color: BRAND.red, marginTop: 10, padding: "6px 16px", borderRadius: 12, background: "#fbe9e6" }}>
            HV · HỌC SINH
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        // Mỗi file chỉ chứa một phần bảng chữ → đặt tên riêng để không đè nhau; chữ thiếu sẽ lấy từ file kia
        { name: "BVP", data: latin800, weight: 800 },
        { name: "BVP", data: latin600, weight: 600 },
        { name: "BVP Viet", data: viet800, weight: 800 },
        { name: "BVP Viet", data: viet600, weight: 600 },
      ],
    },
  );
}
