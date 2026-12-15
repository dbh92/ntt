import type { PinyinLesson } from "./types";

export const pinyinLessons: PinyinLesson[] = [
  {
    kind: "pinyin",
    slug: "pinyin-thanh-dieu",
    number: 1,
    title: "Bốn thanh điệu",
    description: "Nền móng quan trọng nhất: nghe và phát âm đúng 4 thanh + thanh nhẹ, so sánh với dấu tiếng Việt.",
    goals: [
      "Phân biệt được 4 thanh và thanh nhẹ",
      "Biết thanh nào gần với dấu nào của tiếng Việt",
      "Tránh 2 lỗi thanh điệu người Việt hay mắc",
    ],
    icon: "妈",
    blocks: [
      {
        type: "text",
        title: "Cùng một âm, khác thanh là khác nghĩa",
        body:
          "Tiếng Trung giống tiếng Việt ở chỗ: thanh điệu thay đổi thì nghĩa thay đổi. Tin vui là người Việt đã quen với 6 thanh, nên học 4 thanh tiếng Trung sẽ dễ hơn nhiều so với người nói tiếng Anh. Hãy nghe âm “ma” với 4 thanh khác nhau:",
      },
      { type: "tones", title: "Bấm để nghe từng thanh", syllable: "ma" },
      {
        type: "tip",
        tone: "info",
        title: "So sánh với dấu tiếng Việt",
        body:
          "• Thanh 1 (ā): giọng CAO và ĐỀU, kéo dài – như thanh ngang nhưng cao hơn hẳn, như đang hát nốt cao.\n• Thanh 2 (á): đi LÊN từ giữa lên cao – gần với dấu sắc.\n• Thanh 3 (ǎ): xuống THẤP rồi hơi lên – gần với dấu hỏi nhưng xuống sâu hơn. Khi nói nhanh thường chỉ xuống thấp rồi dừng.\n• Thanh 4 (à): RƠI MẠNH từ cao xuống thấp, dứt khoát như ra lệnh – giống dấu huyền nhưng bắt đầu cao và mạnh hơn nhiều.\n• Thanh nhẹ (a): ngắn, nhẹ, không có dấu – như đọc lướt.",
      },
      {
        type: "tip",
        tone: "warn",
        title: "2 lỗi người Việt hay mắc",
        body:
          "1. Đọc thanh 4 thành dấu NẶNG (bị cụt, tắc ở cổ) hoặc thành dấu HUYỀN (thấp và yếu). Thanh 4 phải bắt đầu ở cao độ của thanh 1 rồi rơi thẳng xuống.\n2. Thanh 1 không đủ cao. Hãy thử đọc to “mā” như đang gọi mẹ từ xa.",
      },
      {
        type: "pairs",
        title: "Cặp từ dễ nhầm – nghe kỹ sự khác nhau",
        intro: "Bấm vào từng từ để nghe. Chỉ khác thanh điệu nhưng nghĩa khác hẳn.",
        pairs: [
          { a: { pinyin: "mǎi", zh: "买" }, b: { pinyin: "mài", zh: "卖" }, hint: "mǎi = mua · mài = bán. Nhầm là… mua thành bán!" },
          { a: { pinyin: "tāng", zh: "汤" }, b: { pinyin: "táng", zh: "糖" }, hint: "tāng = canh · táng = đường (kẹo)" },
          { a: { pinyin: "shī", zh: "诗" }, b: { pinyin: "shí", zh: "十" }, hint: "shī = thơ · shí = mười" },
          { a: { pinyin: "bā", zh: "八" }, b: { pinyin: "bà", zh: "爸" }, hint: "bā = tám · bà = bố" },
        ],
      },
      {
        type: "text",
        title: "Cách viết dấu thanh",
        body:
          "Dấu thanh được viết trên nguyên âm chính: ā á ǎ à. Thanh nhẹ không viết dấu. Trong khoá học này, pinyin luôn được TÔ MÀU theo thanh để bạn nhìn là nhận ra: đỏ = thanh 1, cam = thanh 2, xanh lá = thanh 3, xanh dương = thanh 4, xám = thanh nhẹ.",
      },
    ],
    drills: [
      { type: "tone", zh: "妈", pinyin: "mā" },
      { type: "tone", zh: "麻", pinyin: "má" },
      { type: "tone", zh: "马", pinyin: "mǎ" },
      { type: "tone", zh: "骂", pinyin: "mà" },
      { type: "tone", zh: "八", pinyin: "bā" },
      { type: "tone", zh: "爸", pinyin: "bà" },
      { type: "tone", zh: "汤", pinyin: "tāng" },
      { type: "tone", zh: "糖", pinyin: "táng" },
      { type: "tone", zh: "买", pinyin: "mǎi" },
      { type: "tone", zh: "卖", pinyin: "mài" },
      { type: "tone", zh: "十", pinyin: "shí" },
      { type: "tone", zh: "书", pinyin: "shū" },
    ],
  },
  {
    kind: "pinyin",
    slug: "pinyin-van-mau",
    number: 2,
    title: "Vận mẫu (nguyên âm)",
    description: "Các nguyên âm đơn, kép và vần mũi – kèm cách đọc gần đúng bằng tiếng Việt.",
    goals: [
      "Đọc đúng 6 nguyên âm đơn a o e i u ü",
      "Đọc đúng vần kép và vần mũi",
      "Nhớ quy tắc “ian đọc là iên”",
    ],
    icon: "天",
    blocks: [
      {
        type: "text",
        title: "Âm tiết = Thanh mẫu + Vận mẫu + Thanh điệu",
        body:
          "Mỗi âm tiết tiếng Trung gồm phụ âm đầu (thanh mẫu), phần vần (vận mẫu) và thanh điệu. Ví dụ: hǎo = h + ao + thanh 3. Bài này học phần vần trước vì nó xuất hiện ở mọi âm tiết.",
      },
      {
        type: "sounds",
        title: "6 nguyên âm đơn",
        intro: "Bấm vào ví dụ để nghe. Cách đọc tiếng Việt chỉ là gần đúng – hãy nghe audio là chính.",
        items: [
          { label: "a", example: "bā", exampleZh: "八", hint: "Như “a” tiếng Việt, miệng mở rộng." },
          { label: "o", example: "wǒ", exampleZh: "我", hint: "Gần “ô”, môi tròn. Sau b p m f nghe như “ua”: bō ≈ “pua”." },
          { label: "e", example: "hē", exampleZh: "喝", hint: "Gần “ưa” / “ơ”. hē ≈ “khưa”.", warn: "Không đọc thành “e” tiếng Việt!" },
          { label: "i", example: "yī", exampleZh: "一", hint: "Như “i” tiếng Việt." },
          { label: "u", example: "wǔ", exampleZh: "五", hint: "Như “u” tiếng Việt, môi tròn và chu ra." },
          { label: "ü", example: "yú", exampleZh: "鱼", hint: "Gần “uy” nhưng giữ môi tròn suốt khi đọc." },
        ],
      },
      {
        type: "sounds",
        title: "Vận mẫu kép",
        items: [
          { label: "ai", example: "ài", exampleZh: "爱", hint: "Như “ai”." },
          { label: "ei", example: "běi", exampleZh: "北", hint: "Như “ây”: běi ≈ “pẩy”." },
          { label: "ao", example: "hǎo", exampleZh: "好", hint: "Như “ao”." },
          { label: "ou", example: "kǒu", exampleZh: "口", hint: "Như “âu”: kǒu ≈ “khẩu”." },
          { label: "ia", example: "jiā", exampleZh: "家", hint: "Như “ia” đọc liền: jiā ≈ “chia”." },
          { label: "ie", example: "xiè", exampleZh: "谢", hint: "Như “iê”: xiè ≈ “xiê”." },
          { label: "ua", example: "huā", exampleZh: "花", hint: "Như “oa”: huā ≈ “khoa”." },
          { label: "uo", example: "duō", exampleZh: "多", hint: "Như “ua/uô”: duō ≈ “tua”." },
          { label: "üe", example: "xué", exampleZh: "学", hint: "Như “uê”: xué ≈ “xuế”." },
          { label: "iao", example: "jiào", exampleZh: "叫", hint: "Như “i+ao” đọc liền ≈ “iao/eo”." },
          { label: "iu (iou)", example: "liù", exampleZh: "六", hint: "Như “iêu”: liù ≈ “liêu”." },
          { label: "uai", example: "kuài", exampleZh: "快", hint: "Như “oai”." },
          { label: "ui (uei)", example: "duì", exampleZh: "对", hint: "Như “uây”: duì ≈ “tuây”." },
        ],
      },
      {
        type: "sounds",
        title: "Vần mũi (kết thúc bằng n / ng)",
        items: [
          { label: "an", example: "sān", exampleZh: "三", hint: "Như “an”." },
          { label: "en", example: "rén", exampleZh: "人", hint: "Như “ân”: rén ≈ “rấn”." },
          { label: "in", example: "jīn", exampleZh: "今", hint: "Như “in”." },
          { label: "ian", example: "tiān", exampleZh: "天", hint: "Đọc là “iên”: tiān ≈ “thiên”.", warn: "Lỗi phổ biến nhất: đọc thành “i-an”." },
          { label: "uan", example: "wǎn", exampleZh: "晚", hint: "Như “oan”." },
          { label: "üan", example: "yuǎn", exampleZh: "远", hint: "Như “uyên” môi tròn: yuǎn ≈ “uyển”." },
          { label: "un (uen)", example: "chūn", exampleZh: "春", hint: "Như “uân”: chūn ≈ “truân”." },
          { label: "ang", example: "máng", exampleZh: "忙", hint: "Như “ang”." },
          { label: "eng", example: "lěng", exampleZh: "冷", hint: "Như “âng”: lěng ≈ “lẩng”." },
          { label: "ing", example: "míng", exampleZh: "明", hint: "Như “inh”." },
          { label: "ong", example: "dōng", exampleZh: "东", hint: "Như “ung”: dōng ≈ “tung”." },
          { label: "er", example: "èr", exampleZh: "二", hint: "Đọc “ơ” rồi cong đầu lưỡi lên." },
        ],
      },
      {
        type: "tip",
        tone: "warn",
        title: "Quy tắc vàng: ian → “iên”",
        body:
          "天 tiān đọc ≈ “thiên”, 见 jiàn ≈ “chiến”, 钱 qián ≈ “chiến” bật hơi. Thú vị là âm Hán Việt cũng dùng vần “iên”: 天 = thiên, 见 = kiến, 钱 = tiền. Âm Hán Việt chính là gợi ý phát âm của bạn!",
      },
    ],
    drills: [
      { type: "choose", zh: "天", answer: "tiān", options: ["tiān", "tān", "tīn"] },
      { type: "choose", zh: "多", answer: "duō", options: ["duō", "dōu", "dū"] },
      { type: "choose", zh: "六", answer: "liù", options: ["liù", "lù", "lòu"] },
      { type: "choose", zh: "学", answer: "xué", options: ["xué", "xié", "xú"] },
      { type: "choose", zh: "冷", answer: "lěng", options: ["lěng", "lǎng", "lǒng"] },
      { type: "choose", zh: "东", answer: "dōng", options: ["dōng", "dēng", "dāng"] },
      { type: "choose", zh: "远", answer: "yuǎn", options: ["yuǎn", "yǎn", "wǎn"] },
      { type: "choose", zh: "北", answer: "běi", options: ["běi", "bǎi", "bǐ"] },
      { type: "choose", zh: "口", answer: "kǒu", options: ["kǒu", "kǎo", "kǔ"] },
      { type: "choose", zh: "鱼", answer: "yú", options: ["yú", "wú", "yí"] },
    ],
  },
  {
    kind: "pinyin",
    slug: "pinyin-thanh-mau",
    number: 3,
    title: "Thanh mẫu (phụ âm đầu)",
    description: "21 phụ âm đầu, chia theo vị trí phát âm. Chú ý cặp bật hơi – không bật hơi và nhóm uốn lưỡi.",
    goals: [
      "Phân biệt âm bật hơi (p t k q c ch) với không bật hơi",
      "Phân biệt zh ch sh với z c s và j q x",
      "Biết “i” sau z c s zh ch sh r đọc là “ư”",
    ],
    icon: "吃",
    blocks: [
      {
        type: "tip",
        tone: "info",
        title: "Mẹo kiểm tra bật hơi",
        body:
          "Đặt tờ giấy trước miệng. Đọc p, t, k, q, c, ch: tờ giấy phải bay mạnh. Đọc b, d, g, j, z, zh: tờ giấy gần như đứng yên. Đây là khác biệt quan trọng nhất mà tiếng Việt không có rõ ràng.",
      },
      {
        type: "sounds",
        title: "Nhóm môi: b p m f",
        items: [
          { label: "b", example: "bā", exampleZh: "八", hint: "Như “p” tiếng Việt, KHÔNG bật hơi: bā ≈ “pa”." },
          { label: "p", example: "pà", exampleZh: "怕", hint: "“p” BẬT HƠI mạnh." },
          { label: "m", example: "mā", exampleZh: "妈", hint: "Như “m”." },
          { label: "f", example: "fàn", exampleZh: "饭", hint: "Như “ph”." },
        ],
      },
      {
        type: "sounds",
        title: "Nhóm đầu lưỡi: d t n l",
        items: [
          { label: "d", example: "dà", exampleZh: "大", hint: "Như “t” tiếng Việt, không bật hơi: dà ≈ “ta”." },
          { label: "t", example: "tā", exampleZh: "他", hint: "Như “th”, bật hơi." },
          { label: "n", example: "nǐ", exampleZh: "你", hint: "Như “n”." },
          { label: "l", example: "lái", exampleZh: "来", hint: "Như “l”." },
        ],
      },
      {
        type: "sounds",
        title: "Nhóm cuống lưỡi: g k h",
        items: [
          { label: "g", example: "gē", exampleZh: "哥", hint: "Như “c/k”, không bật hơi." },
          { label: "k", example: "kàn", exampleZh: "看", hint: "“k” bật hơi mạnh." },
          { label: "h", example: "hǎo", exampleZh: "好", hint: "Gần “kh” tiếng Việt: hǎo ≈ “khảo”.", warn: "Không đọc thành “h” nhẹ như tiếng Việt." },
        ],
      },
      {
        type: "sounds",
        title: "Nhóm mặt lưỡi: j q x",
        intro: "Chỉ đi với i và ü. Khi viết ju, qu, xu thì u chính là ü.",
        items: [
          { label: "j", example: "jiā", exampleZh: "家", hint: "Như “ch”, không bật hơi: jiā ≈ “chia”." },
          { label: "q", example: "qī", exampleZh: "七", hint: "“ch” bật hơi mạnh." },
          { label: "x", example: "xiè", exampleZh: "谢", hint: "Như “x” tiếng Việt." },
        ],
      },
      {
        type: "sounds",
        title: "Nhóm uốn lưỡi: zh ch sh r",
        intro: "Cong đầu lưỡi lên chạm vòm miệng phía trên.",
        items: [
          { label: "zh", example: "zhōng", exampleZh: "中", hint: "Như “tr”, không bật hơi: zhōng ≈ “trung”." },
          { label: "ch", example: "chī", exampleZh: "吃", hint: "“tr” bật hơi: chī ≈ “trư” bật hơi." },
          { label: "sh", example: "shì", exampleZh: "是", hint: "Như “s” uốn lưỡi: shì ≈ “sư”." },
          { label: "r", example: "rè", exampleZh: "热", hint: "Uốn lưỡi như sh nhưng có rung dây thanh, gần “r” nhẹ – không rung lưỡi." },
        ],
      },
      {
        type: "sounds",
        title: "Nhóm đầu lưỡi trước: z c s",
        intro: "Lưỡi thẳng, đặt sau răng cửa.",
        items: [
          { label: "z", example: "zài", exampleZh: "在", hint: "Như “ch” lưỡi thẳng (≈ “ts”), không bật hơi." },
          { label: "c", example: "cài", exampleZh: "菜", hint: "“ts” bật hơi mạnh." },
          { label: "s", example: "sān", exampleZh: "三", hint: "Như “x” tiếng Việt." },
        ],
      },
      {
        type: "tip",
        tone: "warn",
        title: "Chữ “i” đặc biệt",
        body:
          "Sau z, c, s, zh, ch, sh, r thì “i” KHÔNG đọc là “i” mà đọc gần “ư”: 字 zì ≈ “chư”, 四 sì ≈ “xư”, 是 shì ≈ “sư”, 吃 chī ≈ “trư”. Đây là lỗi người mới học hay mắc nhất.",
      },
      {
        type: "pairs",
        title: "Cặp âm dễ nhầm",
        pairs: [
          { a: { pinyin: "dú", zh: "读" }, b: { pinyin: "tú", zh: "图" }, hint: "d không bật hơi · t bật hơi" },
          { a: { pinyin: "jī", zh: "鸡" }, b: { pinyin: "qī", zh: "七" }, hint: "j không bật hơi · q bật hơi" },
          { a: { pinyin: "zhī", zh: "知" }, b: { pinyin: "chī", zh: "吃" }, hint: "zh không bật hơi · ch bật hơi" },
          { a: { pinyin: "sì", zh: "四" }, b: { pinyin: "shì", zh: "是" }, hint: "s lưỡi thẳng · sh uốn lưỡi" },
          { a: { pinyin: "xī", zh: "西" }, b: { pinyin: "shī", zh: "师" }, hint: "x mặt lưỡi · sh uốn lưỡi" },
        ],
      },
    ],
    drills: [
      { type: "choose", zh: "七", answer: "qī", options: ["qī", "jī", "xī"] },
      { type: "choose", zh: "吃", answer: "chī", options: ["chī", "qī", "cī"] },
      { type: "choose", zh: "四", answer: "sì", options: ["sì", "shì", "xì"] },
      { type: "choose", zh: "是", answer: "shì", options: ["shì", "sì", "xì"] },
      { type: "choose", zh: "他", answer: "tā", options: ["tā", "dā", "kā"] },
      { type: "choose", zh: "哥", answer: "gē", options: ["gē", "kē", "hē"] },
      { type: "choose", zh: "热", answer: "rè", options: ["rè", "lè", "shè"] },
      { type: "choose", zh: "字", answer: "zì", options: ["zì", "zhì", "jì"] },
      { type: "choose", zh: "茶", answer: "chá", options: ["chá", "zá", "cá"] },
      { type: "choose", zh: "书", answer: "shū", options: ["shū", "xū", "sū"] },
      { type: "choose", zh: "去", answer: "qù", options: ["qù", "jù", "xù"] },
    ],
  },
  {
    kind: "pinyin",
    slug: "pinyin-bien-dieu",
    number: 4,
    title: "Biến điệu & quy tắc viết",
    description: "Thanh 3 đổi thành thanh 2, biến điệu của 不 và 一, thanh nhẹ và cách viết y / w.",
    goals: [
      "Đọc đúng hai thanh 3 đi liền",
      "Đọc đúng 不 và 一 khi đứng trước các thanh",
      "Hiểu cách viết pinyin với y, w, ü",
    ],
    icon: "一",
    blocks: [
      {
        type: "rules",
        title: "Quy tắc biến điệu",
        rules: [
          {
            rule: "Hai thanh 3 đi liền: thanh 3 đầu đọc thành thanh 2 (viết vẫn giữ dấu thanh 3).",
            examples: ["你好 nǐ hǎo → đọc ní hǎo", "很好 hěn hǎo → đọc hén hǎo", "可以 kěyǐ → đọc kéyǐ"],
          },
          {
            rule: "Thanh 3 đứng trước thanh 1, 2, 4, nhẹ: chỉ đọc nửa đầu (xuống thấp rồi dừng, không lên lại).",
            examples: ["很忙 hěn máng", "你们 nǐmen", "老师 lǎoshī"],
          },
          {
            rule: "不 bù đứng trước thanh 4 đọc thành bú.",
            examples: ["不是 bú shì", "不去 bú qù", "不客气 bú kèqi", "nhưng: 不好 bù hǎo, 不忙 bù máng"],
          },
          {
            rule: "一 yī: đọc yí trước thanh 4, đọc yì trước thanh 1, 2, 3. Khi đếm số hay đứng cuối thì vẫn là yī.",
            examples: ["一个 yí gè", "一天 yì tiān", "一年 yì nián", "一起 yìqǐ", "nhưng: 十一 shíyī"],
          },
        ],
      },
      {
        type: "tip",
        tone: "info",
        title: "Quy ước trong khoá học",
        body:
          "Với 不 và 一, khoá học viết pinyin theo cách ĐỌC THỰC TẾ (bú shì, yí gè) giống giáo trình chuẩn HSK. Với hai thanh 3 đi liền, pinyin vẫn viết dấu gốc (nǐ hǎo) – bạn tự đọc biến điệu.",
      },
      { type: "tones", title: "Ôn lại 4 thanh với âm “yi”", syllable: "yi" },
      {
        type: "rules",
        title: "Thanh nhẹ",
        rules: [
          {
            rule: "Trợ từ cuối câu và âm tiết lặp lại thường đọc thanh nhẹ: ngắn, nhẹ, không dấu.",
            examples: ["吗 ma", "呢 ne", "的 de", "爸爸 bàba", "妈妈 māma", "谢谢 xièxie"],
          },
        ],
      },
      {
        type: "rules",
        title: "Quy tắc viết y, w, ü",
        rules: [
          { rule: "Âm tiết bắt đầu bằng i viết thành y: i → yi, ia → ya, ie → ye, in → yin, ing → ying.", examples: ["一 yī", "也 yě", "有 yǒu"] },
          { rule: "Âm tiết bắt đầu bằng u viết thành w: u → wu, uo → wo, ui → wei.", examples: ["五 wǔ", "我 wǒ", "为 wèi"] },
          { rule: "ü đứng đầu viết thành yu. Sau j, q, x, y thì bỏ hai chấm (vẫn đọc là ü). Sau n, l thì giữ ü.", examples: ["鱼 yú", "去 qù", "学 xué", "女 nǚ", "绿 lǜ"] },
          { rule: "iou → iu, uei → ui, uen → un khi có phụ âm đầu. Dấu thanh của iu, ui đặt trên chữ sau.", examples: ["六 liù", "对 duì", "春 chūn"] },
          { rule: "Nhi hoá: thêm r vào cuối âm tiết, cong lưỡi khi đọc.", examples: ["哪儿 nǎr", "一点儿 yìdiǎnr"] },
        ],
      },
    ],
    drills: [
      { type: "choose", zh: "你好", answer: "ní hǎo", options: ["ní hǎo", "nǐ hǎo", "nì hǎo"] },
      { type: "choose", zh: "不是", answer: "bú shì", options: ["bú shì", "bù shì", "bǔ shì"] },
      { type: "choose", zh: "一个", answer: "yí gè", options: ["yí gè", "yì gè", "yī gè"] },
      { type: "choose", zh: "一天", answer: "yì tiān", options: ["yì tiān", "yí tiān", "yī tiān"] },
      { type: "choose", zh: "不好", answer: "bù hǎo", options: ["bù hǎo", "bú hǎo", "bū hǎo"] },
      { type: "choose", zh: "很好", answer: "hén hǎo", options: ["hén hǎo", "hěn hǎo", "hèn hǎo"] },
      { type: "choose", zh: "谢谢", answer: "xièxie", options: ["xièxie", "xièxiè", "xiéxie"] },
    ],
  },
];
