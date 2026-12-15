import { createEmptyCard, fsrs, Rating, type Card, type Grade } from "ts-fsrs";

/** Bộ lập lịch FSRS dùng chung cho server (tính thật) và client (xem trước khoảng ôn). */
export const scheduler = fsrs({ enable_fuzz: true, request_retention: 0.9 });

export type StoredCard = Record<string, unknown>;

export function newCard(now = new Date()): Card {
  return createEmptyCard(now);
}

/** Card → JSON (ngày thành chuỗi ISO) để lưu jsonb */
export function serializeCard(card: Card): StoredCard {
  return {
    ...card,
    due: card.due.toISOString(),
    last_review: card.last_review ? card.last_review.toISOString() : null,
  };
}

export function deserializeCard(raw: StoredCard): Card {
  const c = raw as unknown as Card & { due: string; last_review?: string | null };
  return {
    ...c,
    due: new Date(c.due),
    last_review: c.last_review ? new Date(c.last_review) : undefined,
  } as Card;
}

export const GRADES: { grade: Grade; label: string; key: string }[] = [
  { grade: Rating.Again, label: "Quên", key: "1" },
  { grade: Rating.Hard, label: "Khó", key: "2" },
  { grade: Rating.Good, label: "Nhớ", key: "3" },
  { grade: Rating.Easy, label: "Dễ", key: "4" },
];

/** "10 phút", "3 ngày", "2 tháng" */
export function formatInterval(from: Date, to: Date): string {
  const mins = Math.max(1, Math.round((to.getTime() - from.getTime()) / 60000));
  if (mins < 60) return `${mins} phút`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} giờ`;
  const days = Math.round(hours / 24);
  if (days < 31) return `${days} ngày`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months} tháng`;
  return `${(days / 365).toFixed(1)} năm`;
}
