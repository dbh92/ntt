import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { levelLessons, levelWordPool } from "@/content";
import {
  BLANK,
  blankPinyin,
  buildMockExam,
  EXAMS,
  maxScore,
  partResults,
  passScore,
  scoreExam,
  sectionCorrect,
  sectionSize,
  type ExamLevel,
} from "./mock-exam";

const sources = (level: ExamLevel) => ({ lessons: levelLessons(level), pool: levelWordPool(level) });
const c = (listening: number, reading: number, writing = 0) => ({ listening, reading, writing });

describe("scoreExam", () => {
  test("HSK 1: thang 200 điểm, đạt từ 120", () => {
    assert.equal(maxScore("hsk1"), 200);
    assert.equal(passScore("hsk1"), 120);
    assert.deepEqual(scoreExam("hsk1", c(20, 20)), { listening: 100, reading: 100, writing: null, total: 200, passed: true });
    assert.deepEqual(scoreExam("hsk1", c(0, 0)), { listening: 0, reading: 0, writing: null, total: 0, passed: false });
    const s = scoreExam("hsk1", c(12, 12));
    assert.equal(s.total, 120);
    assert.equal(s.passed, true);
    assert.equal(scoreExam("hsk1", c(12, 11)).passed, false);
  });

  test("HSK 2, HSK 3: có phần Viết, thang 300 điểm, đạt từ 180", () => {
    for (const level of ["hsk2", "hsk3"] as const) {
      assert.equal(maxScore(level), 300);
      assert.equal(passScore(level), 180);
      const full = scoreExam(level, c(sectionSize(level, "listening"), sectionSize(level, "reading"), sectionSize(level, "writing")));
      assert.deepEqual(full, { listening: 100, reading: 100, writing: 100, total: 300, passed: true });
      assert.equal(scoreExam(level, c(sectionSize(level, "listening"), sectionSize(level, "reading"), 0)).writing, 0);
    }
  });

  test("không vượt quá số câu của phần", () => {
    assert.equal(scoreExam("hsk2", c(999, -5, 3)).listening, 100);
    assert.equal(scoreExam("hsk2", c(999, -5, 3)).reading, 0);
  });

  test("số câu mỗi phần đúng như đề mẫu HSK 3.0", () => {
    const sizes = (l: ExamLevel) => [sectionSize(l, "listening"), sectionSize(l, "reading"), sectionSize(l, "writing")];
    assert.deepEqual(sizes("hsk1"), [20, 20, 0]);
    assert.deepEqual(sizes("hsk2"), [25, 25, 10]);
    assert.deepEqual(sizes("hsk3"), [30, 30, 10]);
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
    const spec = EXAMS[level];
    const kindOf = (part: string) => spec.parts.find((p) => p.id === part)!.kind;
    // Đề ngẫu nhiên: sinh nhiều lần để bắt trường hợp hiếm
    const exams = Array.from({ length: 40 }, () => buildMockExam(level, lessons, pool));

    test("đủ số câu từng phần, đúng thứ tự phần", () => {
      for (const items of exams) {
        for (const part of spec.parts) assert.equal(items.filter((i) => i.part === part.id).length, part.count, `${level} ${part.id}`);
        const order = items.map((i) => spec.parts.findIndex((p) => p.id === i.part));
        assert.deepEqual(order, [...order].sort((a, b) => a - b));
      }
    });

    test("câu chọn: đúng một đáp án, phương án không trùng", () => {
      for (const items of exams)
        for (const it of items.filter((i) => i.type === "choice")) {
          assert.equal(it.options.filter((o) => o.id === it.answerId).length, 1, JSON.stringify(it));
          const labels = it.options.map((o) => o.zh ?? o.vi);
          assert.equal(new Set(labels).size, labels.length, JSON.stringify(it.options));
          assert.equal(new Set(it.options.map((o) => o.id)).size, it.options.length);
        }
    });

    test("câu nghe không lộ chữ, câu đọc và câu viết có đề", () => {
      for (const items of exams)
        for (const it of items) {
          if (it.section === "listening") {
            assert.ok(it.audio);
            assert.equal(it.zh, undefined);
          } else if (it.type !== "arrange") assert.ok(it.zh);
        }
    });

    test("pinyin trên đề chỉ có ở HSK 1, HSK 2", () => {
      for (const items of exams)
        for (const it of items.filter((i) => i.section === "reading")) {
          if (!spec.pinyin) {
            assert.equal(it.pinyin, undefined);
            assert.ok(it.options.every((o) => o.pinyin === undefined));
          }
        }
    });

    test("câu điền: đáp án đặt vào chỗ trống ra đúng câu gốc", () => {
      for (const items of exams)
        for (const it of items.filter((i) => kindOf(i.part) === "fill-blank" || kindOf(i.part) === "write-char")) {
          assert.ok(it.zh!.includes(BLANK));
          const answer = it.type === "write" ? it.answerId : it.options.find((o) => o.id === it.answerId)!.zh!;
          assert.equal(it.zh!.replace(BLANK, answer), it.reveal.zh);
          if (it.pinyin) assert.ok(it.pinyin.includes(BLANK));
        }
    });

    test("câu viết chữ: một chữ Hán, có pinyin của chữ đó", () => {
      for (const items of exams)
        for (const it of items.filter((i) => i.type === "write")) {
          assert.equal([...it.answerId].length, 1);
          assert.match(it.answerId, /\p{Script=Han}/u);
          assert.ok(it.writePinyin);
          assert.equal(it.options.length, 0);
        }
    });

    test("câu chọn chữ: điền chữ đúng ra lại từ gốc", () => {
      for (const items of exams)
        for (const it of items.filter((i) => kindOf(i.part) === "pick-char")) assert.equal(it.zh!.replace(BLANK, it.answerId), it.reveal.zh);
    });

    test("câu sắp xếp: các mảnh ghép lại đúng câu, đã bị xáo", () => {
      for (const items of exams)
        for (const it of items.filter((i) => i.type === "arrange")) {
          const shown = it.options.map((o) => o.zh).join("");
          assert.notEqual(shown, it.answerId);
          assert.deepEqual([...shown].sort(), [...it.answerId].sort());
        }
    });

    test("câu nghe nhắc từ: đáp án có trong bài nghe, phương án nhiễu thì không", () => {
      for (const items of exams)
        for (const it of items.filter((i) => kindOf(i.part) === "mention")) {
          for (const o of it.options) assert.equal(it.audio!.includes(o.zh!), o.id === it.answerId, JSON.stringify(it));
        }
    });

    test("câu hỏi – đáp: không phương án nào trùng câu hỏi", () => {
      for (const items of exams)
        for (const it of items.filter((i) => kindOf(i.part) === "reply")) {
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

test("partResults, sectionCorrect đếm câu đúng theo phần", () => {
  const items = buildMockExam("hsk2", levelLessons("hsk2"), levelWordPool("hsk2"));
  const answers = Object.fromEntries(items.filter((i) => i.part === "L1" || i.part === "W2").map((i) => [i.id, i.answerId]));
  const res = partResults("hsk2", items, answers);
  assert.equal(res.find((r) => r.part.id === "L1")!.correct, 5);
  assert.equal(res.find((r) => r.part.id === "W2")!.correct, 5);
  assert.deepEqual(sectionCorrect("hsk2", items, answers), { listening: 5, reading: 0, writing: 5 });
});
