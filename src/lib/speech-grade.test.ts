import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { gradeSpeech, toSyllables } from "./speech-grade";

describe("toSyllables", () => {
  test("bỏ dấu câu và chữ không phải Hán", () => {
    assert.deepEqual(toSyllables("Hi 你好！"), [
      { base: "ni", tone: 3 },
      { base: "hao", tone: 3 },
    ]);
  });
});

describe("gradeSpeech", () => {
  test("đọc đúng từ một âm", () => {
    assert.equal(gradeSpeech("你", "你").verdict, "correct");
  });
  test("câu nghe được có chứa từ mẫu là đúng (đọc 你好 cho từ 你)", () => {
    const g = gradeSpeech("你", "你好");
    assert.equal(g.verdict, "correct");
    assert.equal(g.heard, "nǐ");
  });
  test("chữ đồng âm là đúng (他 / 她)", () => {
    assert.equal(gradeSpeech("他", "她").verdict, "correct");
  });
  test("không nhận nhầm từ khác (mẫu 他, nói 你好)", () => {
    const g = gradeSpeech("他", "你好");
    assert.equal(g.verdict, "wrong");
    assert.equal(g.heard, "", "câu sai thì không hiện chữ máy nghe được");
  });
  test("đúng âm, khác thanh (买 / 卖)", () => {
    const g = gradeSpeech("买", "卖");
    assert.equal(g.verdict, "tone");
    assert.equal(g.heard, "mài");
    assert.equal(g.expected, "mǎi");
  });
  test("thiếu một phần câu là gần đúng, tính trên độ dài câu mẫu", () => {
    assert.equal(gradeSpeech("你好吗？", "你好").verdict, "close");
    assert.equal(gradeSpeech("我是越南人", "我是中国人").verdict, "close");
  });
  test("biến điệu 不 khớp ở hai phía", () => {
    assert.equal(gradeSpeech("不是", "不是").verdict, "correct");
  });
  test("thanh nhẹ không tính lệch thanh", () => {
    assert.equal(gradeSpeech("妈妈", "妈妈").verdict, "correct");
  });
  test("không nghe được gì là sai", () => {
    assert.equal(gradeSpeech("老师", "").verdict, "wrong");
  });
});
