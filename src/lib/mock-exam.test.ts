import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { levelLessons, levelWordPool } from "@/content";
import { BLANK, blankPinyin, buildMockExam, EXAMS, partResults, PASS_TOTAL, scoreExam, sectionSize, type ExamLevel } from "./mock-exam";

const sources = (level: ExamLevel) => ({ lessons: levelLessons(level), pool: levelWordPool(level) });

describe("scoreExam", () => {
  test("quy về thang 200 điểm, đạt từ 120", () => {
    assert.deepEqual(scoreExam("hsk1", 20, 20), { listening: 100, reading: 100, total: 200, passed: true });
    assert.deepEqual(scoreExam("hsk1", 0, 0), { listening: 0, reading: 0, total: 0, passed: false });
    const s = scoreExam("hsk1", 12, 12);
    assert.equal(s.total, PASS_TOTAL);
    assert.equal(s.passed, true);
    assert.equal(scoreExam("hsk1", 12, 11).passed, false);
  });

  test("không vượt quá số câu của phần", () => {
    assert.equal(scoreExam("hsk2", 999, -5).listening, 100);
    assert.equal(scoreExam("hsk2", 999, -5).reading, 0);
  });

  test("số câu mỗi phần đúng như đề thật", () => {
    assert.equal(sectionSize("hsk1", "listening"), 20);
    assert.equal(sectionSize("hsk1", "reading"), 20);
    assert.equal(sectionSize("hsk2", "listening"), 35);
    assert.equal(sectionSize("hsk2", "reading"), 25);
    assert.equal(sectionSize("hsk3", "listening"), 35);
    assert.equal(sectionSize("hsk3", "reading"), 25);
  });
});

describe("blankPinyin", () => {
  test("thay âm tiết của từ bằng chỗ trống", () => {
    assert.equal(blankPinyin("我叫阮兰。", "Wǒ jiào Ruǎn Lán.", 1, 1), `Wǒ ${BLANK} Ruǎn Lán`);
    assert.equal(blankPinyin("他是老师。", "Tā shì lǎoshī.", 2, 2), `Tā shì ${BLANK}`);
  });
  test("không khớp số âm tiết thì bỏ pinyin", () => {
    assert.equal(blankPinyin("我叫阮兰。", "Wǒ jiào.", 1, 1), undefined);
  });
});

for (const level of ["hsk1", "hsk2", "hsk3"] as const) {
  describe(`buildMockExam(${level})`, () => {
    const { lessons, pool } = sources(level);
    // Đề ngẫu nhiên: sinh nhiều lần để bắt trường hợp hiếm
    const exams = Array.from({ length: 40 }, () => buildMockExam(level, lessons, pool));

    test("đủ số câu từng phần, đúng thứ tự phần", () => {
      for (const items of exams) {
        for (const part of EXAMS[level].parts) assert.equal(items.filter((i) => i.part === part.id).length, part.count, `${level} ${part.id}`);
        const order = items.map((i) => i.part);
        assert.deepEqual(order, [...order].sort());
      }
    });

    test("mỗi câu có đúng một đáp án, phương án không trùng", () => {
      for (const items of exams)
        for (const it of items) {
          assert.equal(it.options.filter((o) => o.id === it.answerId).length, 1, JSON.stringify(it));
          const labels = it.options.map((o) => o.zh ?? o.vi);
          assert.equal(new Set(labels).size, labels.length, JSON.stringify(it.options));
          assert.equal(new Set(it.options.map((o) => o.id)).size, it.options.length);
        }
    });

    test("câu nghe không lộ chữ, câu đọc có đề", () => {
      for (const items of exams)
        for (const it of items) {
          if (it.section === "listening") {
            assert.ok(it.audio);
            assert.equal(it.zh, undefined);
          } else assert.ok(it.zh);
        }
    });

    test("câu điền từ: đáp án đặt vào chỗ trống ra đúng câu gốc", () => {
      for (const items of exams)
        for (const it of items.filter((i) => i.part === "R3")) {
          assert.ok(it.zh!.includes(BLANK));
          const answer = it.options.find((o) => o.id === it.answerId)!;
          assert.equal(it.zh!.replace(BLANK, answer.zh!), it.reveal.zh);
          if (it.pinyin) assert.ok(it.pinyin.includes(BLANK));
        }
    });

    test("câu hỏi – đáp: không phương án nào trùng câu hỏi", () => {
      for (const items of exams)
        for (const it of items.filter((i) => i.part === "L3" || i.part === "R2")) {
          const question = it.audio ?? it.zh;
          assert.ok(it.options.every((o) => o.zh !== question), JSON.stringify(it));
        }
    });

    test("một từ không bị hỏi hai lần trong đề", () => {
      for (const items of exams) {
        const ids = items.flatMap((i) => (i.wordId ? [i.wordId] : []));
        assert.equal(new Set(ids).size, ids.length);
      }
    });
  });
}

test("partResults đếm câu đúng theo phần", () => {
  const items = buildMockExam("hsk1", levelLessons("hsk1"), levelWordPool("hsk1"));
  const answers = Object.fromEntries(items.filter((i) => i.part === "L1").map((i) => [i.id, i.answerId]));
  const res = partResults("hsk1", items, answers);
  assert.equal(res.find((r) => r.part.id === "L1")!.correct, EXAMS.hsk1.parts[0].count);
  assert.equal(res.filter((r) => r.part.id !== "L1").every((r) => r.correct === 0), true);
});
