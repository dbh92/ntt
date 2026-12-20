import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { levelLessons, levelWordPool } from "@/content";
import { syllablesOf, toneOf } from "./pinyin";
import { buildStage, levelLabel, PLACEMENT_STAGES, startStage } from "./placement";

const sources = (level: "hsk1" | "hsk2" | "hsk3") => ({ lessons: levelLessons(level), pool: levelWordPool(level) });

describe("kết quả kiểm tra đầu vào", () => {
  test("bắt đầu từ phần chưa đạt đầu tiên", () => {
    assert.equal(startStage(0), "pinyin");
    assert.equal(startStage(1), "hsk1");
    assert.equal(startStage(3), "hsk3");
    assert.equal(startStage(4), null);
    assert.equal(levelLabel(0), "Mới bắt đầu");
    assert.equal(levelLabel(4), "Trình độ HSK 3");
  });
});

for (const stage of PLACEMENT_STAGES) {
  describe(`phần ${stage.id}`, () => {
    const runs = Array.from({ length: 30 }, () => buildStage(stage.id, sources));

    test("đủ số câu, mỗi câu đúng một đáp án, phương án không trùng", () => {
      for (const items of runs) {
        assert.equal(items.length, stage.count);
        assert.equal(new Set(items.map((i) => i.id)).size, items.length);
        for (const it of items) {
          assert.equal(it.type, "choice");
          assert.equal(it.options.filter((o) => o.id === it.answerId).length, 1);
          const labels = it.options.map((o) => o.zh ?? o.pinyin ?? o.vi);
          assert.equal(new Set(labels).size, labels.length, JSON.stringify(it.options));
        }
      }
    });

    if (stage.id === "pinyin")
      test("phương án pinyin cùng âm, chỉ khác thanh", () => {
        for (const items of runs)
          for (const it of items) {
            const answer = it.options.find((o) => o.id === it.answerId)!.pinyin!;
            assert.equal(answer, syllablesOf(it.reveal.pinyin!).join(" "));
            for (const o of it.options) {
              const a = syllablesOf(answer);
              const b = syllablesOf(o.pinyin!);
              assert.equal(b.length, a.length);
              assert.ok(b.every((s) => toneOf(s) !== 5));
            }
          }
      });
  });
}
