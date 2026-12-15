import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { gradeDictation, parsePinyinInput, previewPinyin } from "./dictation";

describe("parsePinyinInput", () => {
  test("nhận số thanh, dấu thanh và không dấu", () => {
    assert.deepEqual(parsePinyinInput("ni3 hao3"), [
      { base: "ni", tone: 3 },
      { base: "hao", tone: 3 },
    ]);
    assert.deepEqual(parsePinyinInput("nǐ hǎo"), parsePinyinInput("ni3hao3"));
    assert.deepEqual(parsePinyinInput("nihao"), [
      { base: "ni", tone: null },
      { base: "hao", tone: null },
    ]);
  });
  test("v và u: là ü; sau j q x y viết u", () => {
    assert.equal(parsePinyinInput("lv4")[0].base, "lü");
    assert.equal(parsePinyinInput("nu:3")[0].base, "nü");
    assert.equal(parsePinyinInput("qv4")[0].base, "qu");
  });
  test("0 và 5 là thanh nhẹ", () => {
    assert.equal(parsePinyinInput("ma0")[0].tone, 5);
    assert.equal(parsePinyinInput("ma5")[0].tone, 5);
  });
});

test("previewPinyin đặt dấu", () => {
  assert.equal(previewPinyin("ni3hao3"), "nǐ hǎo");
});

describe("gradeDictation", () => {
  test("đúng hết", () => {
    assert.equal(gradeDictation("lao3shi1", "lǎoshī").verdict, "correct");
  });
  test("sai thanh", () => {
    const g = gradeDictation("lao2shi1", "lǎoshī");
    assert.equal(g.verdict, "tone");
    assert.equal(g.syllables[0].status, "tone");
  });
  test("sai âm", () => {
    assert.equal(gradeDictation("lao3si1", "lǎoshī").verdict, "wrong");
  });
  test("chấp nhận biến điệu hai thanh 3", () => {
    assert.equal(gradeDictation("ni2 hao3", "nǐ hǎo").verdict, "correct");
    assert.equal(gradeDictation("ni3 hao3", "nǐ hǎo").verdict, "correct");
  });
  test("chấp nhận biến điệu 不 và 一", () => {
    assert.equal(gradeDictation("bu2 shi4", "bú shì").verdict, "correct");
    assert.equal(gradeDictation("bu4 shi4", "bú shì").verdict, "correct");
    assert.equal(gradeDictation("yi1 ge4", "yí ge").verdict, "correct");
  });
  test("không tính lỗi thanh nhẹ", () => {
    assert.equal(gradeDictation("ma1 ma1", "māma").verdict, "correct");
  });
  test("gõ thiếu hoặc thừa âm tiết là sai, vẫn căn đúng phần còn lại", () => {
    const missing = gradeDictation("ni3", "nǐ hǎo");
    assert.equal(missing.verdict, "wrong");
    assert.equal(missing.syllables[0].status, "ok");
    assert.equal(missing.syllables[1].got, null);
    const extra = gradeDictation("ni3 hao3 ma5", "nǐ hǎo");
    assert.equal(extra.verdict, "wrong");
    assert.equal(extra.extra, 1);
  });
  test("báo khi không gõ thanh nào", () => {
    assert.equal(gradeDictation("nihao", "nǐ hǎo").noTones, true);
  });
});
