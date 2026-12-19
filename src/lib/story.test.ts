import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { allStories, getLesson, hskLessons, isFreeStory, readyStory, storyLesson } from "@/content";
import { cleanZh, isHan, segment, storyDictionary, storyXp, unknownChars } from "./story";

describe("tách từ truyện", () => {
  const dict = new Map([
    ["中国", 1],
    ["中", 1],
    ["国", 1],
    ["人", 1],
    ["一点儿", 1],
  ]);

  test("khớp từ dài nhất và gắn đúng âm tiết", () => {
    const t = segment("我是中国人。", "Wǒ shì Zhōngguó rén.", dict);
    assert.deepEqual(
      t.map((x) => x.text),
      ["我", "是", "中国", "人", "。"],
    );
    assert.deepEqual(t[2].py, ["Zhōng", "guó"]);
    assert.equal(t[0].word, undefined, "chữ không có trong từ điển thì không có word");
    assert.equal(t[2].word, "中国");
    assert.equal(t[4].py, undefined, "dấu câu không có pinyin");
  });

  test("dấu | ép ranh giới từ và không hiện ra", () => {
    const t = segment("中|国人", "zhōng guó rén", dict);
    assert.deepEqual(
      t.map((x) => x.text),
      ["中", "国", "人"],
    );
    assert.equal(cleanZh("中|国人"), "中国人");
  });

  test("âm r của 儿 đi cùng từ", () => {
    const t = segment("一点儿", "yìdiǎnr", dict);
    assert.equal(t.length, 1);
    assert.equal(t[0].py?.join(""), "yìdiǎnr");
  });

  test("pinyin lệch số chữ thì không gắn âm tiết", () => {
    const t = segment("中国人", "Zhōngguó", dict);
    assert.ok(t.every((x) => x.py === undefined));
  });

  test("từ đã học được ưu tiên hơn từ mới cùng chữ", () => {
    const lesson = hskLessons[0];
    const w = lesson.words[0];
    const d = storyDictionary([{ hanzi: w.hanzi, pinyin: "x", hanViet: "x", meaning: "x" }], [lesson]);
    assert.equal(d.get(w.hanzi)?.isNew, false);
    assert.equal(d.get(w.hanzi)?.wordId, w.id);
  });
});

describe("nội dung truyện", () => {
  test("mọi truyện đứng sau một bài HSK có thật, slug không trùng", () => {
    assert.ok(allStories.length > 0);
    assert.equal(new Set(allStories.map((s) => s.slug)).size, allStories.length);
    for (const s of allStories) assert.equal(getLesson(s.afterLesson)?.kind, "hsk", s.slug);
  });

  test("mọi chữ Hán tra được và có pinyin, chỉ dùng từ đến bài của truyện", () => {
    for (const s of allStories) {
      const ready = readyStory(s);
      assert.deepEqual(unknownChars(ready), [], s.slug);
      const upTo = storyLesson(s).number;
      for (const g of ready.glossary) if (!g.isNew) assert.ok(g.lesson! <= upTo, `${s.slug}: ${g.hanzi} thuộc Bài ${g.lesson}`);
      for (const para of ready.paragraphs)
        for (const sen of para) {
          assert.ok(!sen.zh.includes("|"), "câu gửi xuống trình duyệt không còn dấu |");
          for (const t of sen.tokens) {
            const han = [...t.text].filter(isHan).length;
            if (han) assert.equal(t.py?.length, han, `${s.slug}: "${t.text}" thiếu pinyin`);
          }
        }
    }
  });

  test("đáp án câu hỏi nằm trong lựa chọn", () => {
    for (const s of allStories) for (const q of s.questions) assert.ok(q.options[q.answer] !== undefined, `${s.slug}: ${q.q}`);
  });

  test("có truyện miễn phí để học viên dùng thử", () => {
    assert.ok(allStories.some(isFreeStory));
  });
});

test("XP đọc truyện", () => {
  assert.equal(storyXp(0, true), 15);
  assert.equal(storyXp(4, true), 23);
  assert.equal(storyXp(4, false), 13);
});
