import { ImageResponse } from "next/og";
import { SealMark } from "@/lib/brand-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** iOS tự bo góc → vẽ nền đỏ tràn viền */
export default function AppleIcon() {
  return new ImageResponse(<SealMark size={180} padding={18} />, size);
}
