import { ImageResponse } from "next/og";
import { SealMark } from "@/lib/brand-mark";

const SIZES = { favicon: 32, app: 192, large: 512, maskable: 512 } as const;

export function generateImageMetadata() {
  return Object.entries(SIZES).map(([id, s]) => ({ id, contentType: "image/png", size: { width: s, height: s } }));
}

export default async function Icon({ id }: { id: Promise<string> }) {
  const key = (await id) as keyof typeof SIZES;
  const size = SIZES[key] ?? 32;
  // Icon "maskable" (Android cắt tròn/vuông tuỳ máy): nền đỏ tràn viền, chữ nằm trong vùng an toàn
  return new ImageResponse(<SealMark size={size} padding={key === "maskable" ? size * 0.1 : 0} />, { width: size, height: size });
}
