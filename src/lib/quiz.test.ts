import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { units } from "@/content";
import { addDays, vnDay } from "./dates";
import { markTone, stripTones, syllablesOf, toneOf } from "./pinyin";
import { buildUnitTest } from "./quiz";

describe("pinyin", () => {
  test("toneOf và stripTones", () => {
    assert.equal(toneOf("hǎo"), 3);
    assert.equal(toneOf("ma"), 5);
    assert.equal(stripTones("lǜ"), "lü");
  });
  test("markTone đặt dấu đúng nguyên âm", () => {
    assert.equal(markTone("hao", 3), "hǎo");
    assert.equal(markTone("gou", 3), "gǒu");
    assert.equal(markTone("liu", 2), "liú");
    assert.equal(markTone("lü", 4), "lǜ");
  });
  test("syllablesOf tách từ viết liền", () => {
    assert.deepEqual(syllablesOf("Nǐ hǎo! lǎoshī"), ["Nǐ", "hǎo", "lǎo", "shī"]);
  });
});

describe("dates", () => {
  test("vnDay theo giờ Việt Nam (UTC+7)", () => {
    assert.equal(vnDay(new Date("2026-12-15T16:59:00Z")), "2026-12-15");
    assert.equal(vnDay(new Date("2026-12-15T17:00:00Z")), "2026-12-16");
  });
  test("addDays qua tháng, qua năm", () => {
    assert.equal(addDays("2026-12-31", 1), "2027-01-01");
    assert.equal(addDays("2026-03-01", -1), "2026-02-28");
  });
});

describe("buildUnitTest", () => {
  for (const unit of units)
    test(`chặng ${unit.id}: 20 câu, mỗi câu trắc nghiệm có đáp án`, () => {
      for (let k = 0; k < 10; k++) {
        const qs = buildUnitTest(unit);
        assert.equal(qs.length, 20);
        for (const q of qs) if (q.kind === "choice") assert.equal(q.options.filter((o) => o.id === q.answerId).length, 1);
      }
    });
});
