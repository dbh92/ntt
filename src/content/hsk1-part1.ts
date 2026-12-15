import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

/* Nhân vật xuyên suốt: Lan (阮兰 – sinh viên Việt Nam du học), Minh (王明 – bạn Trung Quốc), cô Lý (李老师) */

export const hsk1Part1: HskLesson[] = [
  /* ============================== BÀI 1 ============================== */
  {
    kind: "hsk",
    slug: "bai-1-xin-chao",
    number: 1,
    title: "Xin chào!",
    titleZh: "你好！",
    titlePinyin: "Nǐ hǎo!",
    description: "Chào hỏi, hỏi thăm sức khoẻ và tạm biệt – những câu đầu tiên bạn sẽ dùng mỗi ngày.",
    goals: ["Chào hỏi người bằng tuổi và người lớn", "Hỏi thăm sức khoẻ: Bạn khoẻ không?", "Nói tạm biệt"],
    icon: "好",
    words: [
      w("你", "nǐ", "nhĩ", "bạn, anh, chị (ngôi thứ hai)", { pos: "đại từ", example: s("你好！", "Nǐ hǎo!", "Chào bạn!") }),
      w("好", "hǎo", "hảo", "tốt, khoẻ, hay", {
        pos: "tính từ",
        note: "Hán Việt “hảo” như trong “hảo tâm”, “hảo hạng”.",
        example: s("很好。", "Hěn hǎo.", "Rất tốt."),
      }),
      w("你好", "nǐ hǎo", "nhĩ hảo", "xin chào", { note: "Hai thanh 3 đi liền → đọc là ní hǎo." }),
      w("您", "nín", "nâm", "ông, bà, ngài (cách nói kính trọng của 你)", {
        pos: "đại từ",
        note: "Dưới chữ 你 có thêm 心 (tâm) – nói bằng cả tấm lòng kính trọng.",
        example: s("您好！", "Nín hǎo!", "Cháu chào bác ạ!"),
      }),
      w("我", "wǒ", "ngã", "tôi, mình", { pos: "đại từ", note: "“Ngã” như trong “bản ngã”.", example: s("我很好。", "Wǒ hěn hǎo.", "Tôi khoẻ.") }),
      w("他", "tā", "tha", "anh ấy, ông ấy", { pos: "đại từ", example: s("他很好。", "Tā hěn hǎo.", "Anh ấy khoẻ.") }),
      w("她", "tā", "tha", "cô ấy, chị ấy", {
        pos: "đại từ",
        note: "他 và 她 đọc giống hệt nhau, chỉ khác bộ: 亻(người) và 女 (nữ).",
      }),
      w("们", "men", "môn", "(hậu tố số nhiều cho người)", {
        pos: "hậu tố",
        note: "我们 wǒmen = chúng tôi · 你们 nǐmen = các bạn · 他们 tāmen = họ.",
        example: s("你们好！", "Nǐmen hǎo!", "Chào các bạn!"),
      }),
      w("很", "hěn", "ngận", "rất", { pos: "phó từ", example: s("她很好。", "Tā hěn hǎo.", "Cô ấy khoẻ.") }),
      w("吗", "ma", "ma", "(trợ từ hỏi) … không?", { pos: "trợ từ", example: s("你好吗？", "Nǐ hǎo ma?", "Bạn khoẻ không?") }),
      w("呢", "ne", "ni", "(trợ từ) còn … thì sao?", { pos: "trợ từ", example: s("我很好，你呢？", "Wǒ hěn hǎo, nǐ ne?", "Mình khoẻ, còn bạn?") }),
      w("也", "yě", "dã", "cũng", { pos: "phó từ", example: s("我也很好。", "Wǒ yě hěn hǎo.", "Tôi cũng khoẻ.") }),
      w("再见", "zàijiàn", "tái kiến", "tạm biệt", { note: "再 tái = lại, 见 kiến = gặp → “gặp lại”, như “tái ngộ”." }),
    ],
    dialogues: [
      {
        title: "Lần đầu gặp mặt",
        scene: "Lan – sinh viên Việt Nam vừa sang Trung Quốc – gặp Minh ở ký túc xá.",
        lines: [l("Lan", "你好！", "Nǐ hǎo!", "Chào bạn!"), l("Minh", "你好！", "Nǐ hǎo!", "Chào bạn!")],
      },
      {
        title: "Hỏi thăm",
        scene: "Hôm sau, hai người gặp lại nhau.",
        lines: [
          l("Minh", "你好吗？", "Nǐ hǎo ma?", "Bạn khoẻ không?"),
          l("Lan", "我很好，你呢？", "Wǒ hěn hǎo, nǐ ne?", "Mình khoẻ, còn bạn?"),
          l("Minh", "我也很好。", "Wǒ yě hěn hǎo.", "Mình cũng khoẻ."),
          l("Lan", "再见！", "Zàijiàn!", "Tạm biệt!"),
          l("Minh", "再见！", "Zàijiàn!", "Tạm biệt!"),
        ],
      },
      {
        title: "Chào người lớn",
        scene: "Lan gặp mẹ của Minh.",
        lines: [l("Lan", "您好！", "Nín hǎo!", "Cháu chào bác ạ!"), l("Mẹ Minh", "你好！", "Nǐ hǎo!", "Chào cháu!")],
      },
    ],
    grammar: [
      {
        title: "Câu hỏi với 吗",
        pattern: "Câu trần thuật + 吗？",
        explanation: "Thêm 吗 vào cuối câu trần thuật để biến thành câu hỏi có/không. Trật tự từ giữ nguyên.",
        compareVi: "Giống hệt cách thêm “không?” vào cuối câu tiếng Việt: Bạn khoẻ → Bạn khoẻ không?",
        examples: [
          s("你好吗？", "Nǐ hǎo ma?", "Bạn khoẻ không?"),
          s("他好吗？", "Tā hǎo ma?", "Anh ấy khoẻ không?"),
          s("你们好吗？", "Nǐmen hǎo ma?", "Các bạn khoẻ không?"),
        ],
      },
      {
        title: "Tính từ làm vị ngữ",
        pattern: "Chủ ngữ + 很 + Tính từ",
        explanation:
          "Tính từ đứng ngay sau chủ ngữ làm vị ngữ, KHÔNG dùng 是 (là). Thường thêm 很 cho câu tự nhiên – lúc này 很 chỉ mang nghĩa “rất” rất nhẹ.",
        compareVi: "Tiếng Việt cũng nói “Tôi khoẻ”, không nói “Tôi là khoẻ”. Người Việt hay sai thành 我是好 – hãy tránh!",
        examples: [s("我很好。", "Wǒ hěn hǎo.", "Tôi khoẻ."), s("她很好。", "Tā hěn hǎo.", "Cô ấy khoẻ.")],
      },
      {
        title: "Hỏi lại với 呢",
        pattern: "…，你呢？",
        explanation: "Đặt 呢 sau danh từ hoặc đại từ để hỏi lại đúng câu hỏi vừa nói: “còn … thì sao?”.",
        compareVi: "Như “Còn bạn?” trong tiếng Việt.",
        examples: [
          s("我很好，你呢？", "Wǒ hěn hǎo, nǐ ne?", "Mình khoẻ, còn bạn?"),
          s("我也很好，他呢？", "Wǒ yě hěn hǎo, tā ne?", "Mình cũng khoẻ, còn anh ấy?"),
        ],
      },
      {
        title: "Vị trí của 也",
        pattern: "Chủ ngữ + 也 + Vị ngữ",
        explanation: "也 (cũng) luôn đứng sau chủ ngữ, trước động từ hoặc tính từ. Không đặt 也 ở đầu câu.",
        compareVi: "Giống tiếng Việt: “Tôi cũng khoẻ”.",
        examples: [s("我也很好。", "Wǒ yě hěn hǎo.", "Tôi cũng khoẻ."), s("她也很好。", "Tā yě hěn hǎo.", "Cô ấy cũng khoẻ.")],
      },
    ],
    characters: [
      c("你", "nǐ", "nhĩ", "bạn", "Người (亻) đứng trước mặt mình chính là “bạn”. Phần bên phải 尔 cũng đọc “nhĩ” – gợi ý âm.", "亻(nhân đứng) + 尔 (nhĩ)"),
      c("好", "hǎo", "hảo", "tốt", "Có con gái (女) và con trai (子) đủ cả – thật là “tốt”!", "女 (nữ) + 子 (tử)"),
      c("我", "wǒ", "ngã", "tôi", "Tay (手) cầm giáo (戈) bảo vệ bản thân – đó là “tôi”.", "手 (thủ – tay) + 戈 (qua – cây giáo)"),
      c("他", "tā", "tha", "anh ấy", "Một người (亻) khác, “cũng” (也) như mình – là “anh ấy”.", "亻(nhân đứng) + 也 (dã)"),
      c("她", "tā", "tha", "cô ấy", "Bộ 女 (nữ) cho biết người này là “cô ấy”.", "女 (nữ) + 也 (dã)"),
    ],
    arrange: [
      { vi: "Tôi cũng rất khoẻ.", tokens: ["我", "也", "很", "好"], pinyin: "Wǒ yě hěn hǎo." },
      { vi: "Bạn khoẻ không?", tokens: ["你", "好", "吗"], pinyin: "Nǐ hǎo ma?" },
      { vi: "Các bạn khoẻ không?", tokens: ["你们", "好", "吗"], pinyin: "Nǐmen hǎo ma?" },
      { vi: "Cô ấy cũng rất khoẻ.", tokens: ["她", "也", "很", "好"], pinyin: "Tā yě hěn hǎo." },
    ],
    culture: {
      title: "Người Trung Quốc chào nhau thế nào?",
      body:
        "你好 là câu chào chuẩn, dùng được mọi lúc. Với người lớn tuổi, thầy cô hay khách hàng nên dùng 您好. Bạn bè thân thường không nói 你好 mà hỏi luôn 吃了吗？(Ăn chưa?) – rất giống câu “Ăn cơm chưa?” của người Việt!",
    },
  },

  /* ============================== BÀI 2 ============================== */
  {
    kind: "hsk",
    slug: "bai-2-cam-on",
    number: 2,
    title: "Cảm ơn & xin lỗi",
    titleZh: "谢谢！",
    titlePinyin: "Xièxie!",
    description: "Nói cảm ơn, xin lỗi, đáp lại lịch sự và giới thiệu mình là ai với câu chữ 是.",
    goals: ["Cảm ơn và đáp lại lời cảm ơn", "Xin lỗi và đáp lại lời xin lỗi", "Nói “Tôi là…” và “Tôi không phải…”"],
    icon: "谢",
    words: [
      w("谢谢", "xièxie", "tạ tạ", "cảm ơn", { pos: "động từ", note: "谢 “tạ” như “cảm tạ”, “đa tạ”.", example: s("谢谢你！", "Xièxie nǐ!", "Cảm ơn bạn!") }),
      w("不", "bù", "bất", "không", { pos: "phó từ", note: "Trước thanh 4 đọc là bú. Hán Việt “bất” như “bất ngờ”, “bất tiện”." }),
      w("客气", "kèqi", "khách khí", "khách sáo", { pos: "tính từ", note: "Giống hệt từ “khách khí” trong tiếng Việt!" }),
      w("不客气", "bú kèqi", "bất khách khí", "không có gì, đừng khách sáo", { example: s("不客气！", "Bú kèqi!", "Không có gì!") }),
      w("对不起", "duìbuqǐ", "đối bất khởi", "xin lỗi", { example: s("对不起！", "Duìbuqǐ!", "Xin lỗi!") }),
      w("没关系", "méi guānxi", "một quan hệ", "không sao, không có gì", {
        note: "没 = không có, 关系 = quan hệ → “không có quan hệ gì” = không sao.",
      }),
      w("是", "shì", "thị", "là", { pos: "động từ", example: s("我是学生。", "Wǒ shì xuésheng.", "Tôi là sinh viên.") }),
      w("老师", "lǎoshī", "lão sư", "thầy giáo, cô giáo", { pos: "danh từ", example: s("您是老师吗？", "Nín shì lǎoshī ma?", "Cô là giáo viên ạ?") }),
      w("学生", "xuésheng", "học sinh", "học sinh, sinh viên", { pos: "danh từ", note: "Hán Việt “học sinh” – giống hệt tiếng Việt!" }),
      w("同学", "tóngxué", "đồng học", "bạn học", { pos: "danh từ", note: "“Đồng học” = cùng học." }),
      w("朋友", "péngyou", "bằng hữu", "bạn bè", { pos: "danh từ", note: "“Bằng hữu” – từ Hán Việt quen thuộc.", example: s("我们是朋友。", "Wǒmen shì péngyou.", "Chúng tôi là bạn bè.") }),
    ],
    dialogues: [
      {
        title: "Cảm ơn",
        scene: "Minh giúp Lan mang chồng sách nặng.",
        lines: [l("Lan", "谢谢你！", "Xièxie nǐ!", "Cảm ơn bạn!"), l("Minh", "不客气！", "Bú kèqi!", "Không có gì!")],
      },
      {
        title: "Xin lỗi",
        scene: "Lan vô tình va phải một bạn trong lớp.",
        lines: [l("Lan", "对不起！", "Duìbuqǐ!", "Xin lỗi!"), l("Bạn học", "没关系。", "Méi guānxi.", "Không sao.")],
      },
      {
        title: "Ngày đầu đến lớp",
        scene: "Lan gặp cô Lý ở cửa lớp.",
        lines: [
          l("Cô Lý", "你是学生吗？", "Nǐ shì xuésheng ma?", "Em là sinh viên à?"),
          l("Lan", "是，我是学生。您是老师吗？", "Shì, wǒ shì xuésheng. Nín shì lǎoshī ma?", "Vâng, em là sinh viên. Cô là giáo viên ạ?"),
          l("Cô Lý", "是，我是老师。", "Shì, wǒ shì lǎoshī.", "Đúng rồi, cô là giáo viên."),
          l("Lan", "他是老师吗？", "Tā shì lǎoshī ma?", "Anh ấy là giáo viên ạ?"),
          l("Cô Lý", "他不是老师，他也是学生。", "Tā bú shì lǎoshī, tā yě shì xuésheng.", "Anh ấy không phải giáo viên, anh ấy cũng là sinh viên."),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu chữ 是",
        pattern: "A + 是 + B",
        explanation: "是 nghĩa là “là”, nối hai danh từ hoặc đại từ. Chỉ dùng 是 trước danh từ, không dùng trước tính từ.",
        compareVi: "Giống “A là B” trong tiếng Việt. Nhưng nhớ: “Tôi khoẻ” là 我很好, không phải 我是好.",
        examples: [
          s("我是学生。", "Wǒ shì xuésheng.", "Tôi là sinh viên."),
          s("她是老师。", "Tā shì lǎoshī.", "Cô ấy là giáo viên."),
          s("我们是朋友。", "Wǒmen shì péngyou.", "Chúng tôi là bạn bè."),
        ],
      },
      {
        title: "Phủ định với 不",
        pattern: "Chủ ngữ + 不 + Động từ / Tính từ",
        explanation: "Đặt 不 trước động từ hoặc tính từ để phủ định. 不是 đọc là bú shì (biến điệu).",
        compareVi: "Như “không” trong tiếng Việt: Anh ấy không phải giáo viên.",
        examples: [
          s("他不是老师。", "Tā bú shì lǎoshī.", "Anh ấy không phải giáo viên."),
          s("我不是老师，我是学生。", "Wǒ bú shì lǎoshī, wǒ shì xuésheng.", "Tôi không phải giáo viên, tôi là sinh viên."),
          s("我们不是同学。", "Wǒmen bú shì tóngxué.", "Chúng tôi không phải bạn học."),
        ],
      },
      {
        title: "Trả lời câu hỏi 是…吗？",
        pattern: "…是…吗？ → 是 / 不是",
        explanation: "Trả lời ngắn: 是 (vâng, đúng) hoặc 不是 (không phải). Có thể nhắc lại cả câu để trả lời đầy đủ.",
        compareVi: "Tiếng Việt trả lời “Vâng” / “Không”, tiếng Trung lặp lại động từ: 是 / 不是.",
        examples: [
          s("你是学生吗？", "Nǐ shì xuésheng ma?", "Bạn là sinh viên phải không?"),
          s("是，我是学生。", "Shì, wǒ shì xuésheng.", "Vâng, tôi là sinh viên."),
          s("不是，我是老师。", "Bú shì, wǒ shì lǎoshī.", "Không, tôi là giáo viên."),
        ],
      },
    ],
    characters: [
      c("谢", "xiè", "tạ", "cảm ơn", "Lời nói (讠) bắn (射) thẳng tới người đã giúp mình – đó là lời “cảm tạ”.", "讠(ngôn – lời nói) + 射 (xạ – bắn)"),
      c("不", "bù", "bất", "không", "Hình con chim bay vút lên trời mà “không” quay về."),
      c("是", "shì", "thị", "là", "Dưới mặt trời (日) mọi thứ đều rõ ràng, chính xác – “đúng là” như vậy.", "日 (nhật) + 正 biến thể (chính)"),
      c("学", "xué", "học", "học", "Đứa trẻ (子) ngồi dưới mái nhà (冖) – đang chăm chỉ “học”.", "⺍ + 冖 (mái che) + 子 (tử – đứa trẻ)"),
      c("生", "shēng", "sinh", "sinh ra, sống", "Một mầm cây mọc lên khỏi mặt đất – sự “sinh” sôi."),
    ],
    arrange: [
      { vi: "Tôi là sinh viên.", tokens: ["我", "是", "学生"], pinyin: "Wǒ shì xuésheng." },
      { vi: "Anh ấy không phải giáo viên.", tokens: ["他", "不", "是", "老师"], pinyin: "Tā bú shì lǎoshī." },
      { vi: "Chúng tôi là bạn bè.", tokens: ["我们", "是", "朋友"], pinyin: "Wǒmen shì péngyou." },
      { vi: "Cô là giáo viên phải không ạ?", tokens: ["您", "是", "老师", "吗"], pinyin: "Nín shì lǎoshī ma?" },
    ],
    culture: {
      title: "Ít nói “cảm ơn” với người thân",
      body:
        "Người Trung Quốc ít nói 谢谢 với người rất thân (bố mẹ, bạn thân) vì như vậy là “khách sáo” (客气). Với người lạ, nhân viên phục vụ thì 谢谢 luôn được đánh giá cao. Đáp lại 谢谢 có thể dùng 不客气 hoặc 不用谢 (bú yòng xiè).",
    },
  },

  /* ============================== BÀI 3 ============================== */
  {
    kind: "hsk",
    slug: "bai-3-ten-ban-la-gi",
    number: 3,
    title: "Bạn tên là gì?",
    titleZh: "你叫什么名字？",
    titlePinyin: "Nǐ jiào shénme míngzi?",
    description: "Hỏi tên, hỏi họ, hỏi quốc tịch và nói “Rất vui được làm quen”.",
    goals: ["Giới thiệu họ tên của mình", "Hỏi và trả lời về quốc tịch", "Nói “Rất vui được làm quen”"],
    icon: "名",
    words: [
      w("叫", "jiào", "khiếu", "gọi, tên là", { pos: "động từ", example: s("我叫阮兰。", "Wǒ jiào Ruǎn Lán.", "Tôi tên là Nguyễn Lan.") }),
      w("什么", "shénme", "thập ma", "gì, cái gì", { pos: "đại từ", example: s("你叫什么？", "Nǐ jiào shénme?", "Bạn tên gì?") }),
      w("名字", "míngzi", "danh tự", "tên", { pos: "danh từ", note: "名 “danh” như “danh tính”, “họ tên”." }),
      w("姓", "xìng", "tính", "họ, mang họ", {
        pos: "động từ",
        note: "Hán Việt “tính” như “danh tính”, “tính danh”.",
        example: s("我姓王。", "Wǒ xìng Wáng.", "Tôi họ Vương."),
      }),
      w("哪", "nǎ", "na", "nào", { pos: "đại từ", example: s("你是哪国人？", "Nǐ shì nǎ guó rén?", "Bạn là người nước nào?") }),
      w("国", "guó", "quốc", "nước, quốc gia", { pos: "danh từ", note: "“Quốc” như “quốc gia”, “Trung Quốc”." }),
      w("人", "rén", "nhân", "người", { pos: "danh từ", example: s("我是越南人。", "Wǒ shì Yuènán rén.", "Tôi là người Việt Nam.") }),
      w("中国", "Zhōngguó", "Trung Quốc", "Trung Quốc", { pos: "danh từ riêng" }),
      w("越南", "Yuènán", "Việt Nam", "Việt Nam", { pos: "danh từ riêng", note: "Hán Việt chính là “Việt Nam” – tên nước mình viết bằng chữ Hán!" }),
      w("认识", "rènshi", "nhận thức", "quen biết", { pos: "động từ", note: "Hán Việt “nhận thức”, nhưng nghĩa ở đây là “quen biết”." }),
      w("高兴", "gāoxìng", "cao hứng", "vui, vui mừng", {
        pos: "tính từ",
        note: "“Cao hứng” – vui vẻ, hứng khởi.",
        example: s("认识你很高兴。", "Rènshi nǐ hěn gāoxìng.", "Rất vui được làm quen với bạn."),
      }),
    ],
    dialogues: [
      {
        title: "Làm quen",
        scene: "Lan làm quen với Minh trong buổi sinh hoạt câu lạc bộ.",
        lines: [
          l("Lan", "你好！你叫什么名字？", "Nǐ hǎo! Nǐ jiào shénme míngzi?", "Chào bạn! Bạn tên là gì?"),
          l("Minh", "我叫王明。你呢？", "Wǒ jiào Wáng Míng. Nǐ ne?", "Mình tên là Vương Minh. Còn bạn?"),
          l("Lan", "我叫阮兰。", "Wǒ jiào Ruǎn Lán.", "Mình tên là Nguyễn Lan."),
          l("Minh", "认识你很高兴！", "Rènshi nǐ hěn gāoxìng!", "Rất vui được làm quen với bạn!"),
          l("Lan", "认识你我也很高兴！", "Rènshi nǐ wǒ yě hěn gāoxìng!", "Mình cũng rất vui được làm quen với bạn!"),
        ],
      },
      {
        title: "Bạn là người nước nào?",
        lines: [
          l("Minh", "你是哪国人？", "Nǐ shì nǎ guó rén?", "Bạn là người nước nào?"),
          l("Lan", "我是越南人。你是中国人吗？", "Wǒ shì Yuènán rén. Nǐ shì Zhōngguó rén ma?", "Mình là người Việt Nam. Bạn là người Trung Quốc à?"),
          l("Minh", "是，我是中国人。", "Shì, wǒ shì Zhōngguó rén.", "Đúng, mình là người Trung Quốc."),
        ],
      },
      {
        title: "Hỏi họ",
        scene: "Lan chào một thầy giáo mới.",
        lines: [
          l("Lan", "老师好！", "Lǎoshī hǎo!", "Em chào thầy ạ!"),
          l("Thầy giáo", "你好！你姓什么？", "Nǐ hǎo! Nǐ xìng shénme?", "Chào em! Em họ gì?"),
          l("Lan", "我姓阮，叫阮兰。", "Wǒ xìng Ruǎn, jiào Ruǎn Lán.", "Em họ Nguyễn, tên là Nguyễn Lan."),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu hỏi với 什么",
        pattern: "Chủ ngữ + Động từ + 什么 (+ Danh từ)？",
        explanation: "什么 (gì) đứng đúng vị trí của thông tin cần hỏi. Không thêm 吗 vì câu đã là câu hỏi.",
        compareVi: "Giống tiếng Việt: “Bạn tên là gì?” – từ để hỏi đứng đúng chỗ câu trả lời. Lỗi hay gặp: 你叫什么名字吗？(thừa 吗).",
        examples: [
          s("你叫什么名字？", "Nǐ jiào shénme míngzi?", "Bạn tên là gì?"),
          s("你姓什么？", "Nǐ xìng shénme?", "Bạn họ gì?"),
        ],
      },
      {
        title: "Câu hỏi với 哪",
        pattern: "哪 + 国 + 人？",
        explanation: "哪 (nào) đứng trước danh từ để hỏi lựa chọn: 哪国人 = người nước nào.",
        compareVi: "Tiếng Việt đặt “nào” SAU danh từ (nước nào), tiếng Trung đặt 哪 TRƯỚC danh từ (哪国).",
        examples: [s("你是哪国人？", "Nǐ shì nǎ guó rén?", "Bạn là người nước nào?"), s("他是哪国人？", "Tā shì nǎ guó rén?", "Anh ấy là người nước nào?")],
      },
      {
        title: "Quốc tịch: Tên nước + 人",
        pattern: "Tên nước + 人",
        explanation: "Ghép tên nước với 人 để chỉ người nước đó.",
        compareVi: "Tiếng Việt: “người” + nước (người Việt Nam); tiếng Trung đảo ngược: 越南人. Quy tắc chung: từ bổ nghĩa đứng TRƯỚC.",
        examples: [s("我是越南人。", "Wǒ shì Yuènán rén.", "Tôi là người Việt Nam."), s("她是中国人。", "Tā shì Zhōngguó rén.", "Cô ấy là người Trung Quốc.")],
      },
    ],
    characters: [
      c("名", "míng", "danh", "tên", "Buổi tối (夕) trời tối không nhìn rõ nhau, phải dùng miệng (口) gọi “tên”.", "夕 (tịch – buổi tối) + 口 (khẩu – miệng)"),
      c("国", "guó", "quốc", "nước", "Báu vật (玉 ngọc) được bao bọc trong biên giới (囗) – đó là “quốc gia”.", "囗 (vi – vòng bao) + 玉 (ngọc)"),
      c("人", "rén", "nhân", "người", "Hình một người đang bước đi bằng hai chân."),
      c("中", "zhōng", "trung", "giữa", "Một mũi tên bắn xuyên qua chính “giữa” tấm bia."),
      c("叫", "jiào", "khiếu", "gọi", "Dùng miệng (口) để “gọi” tên ai đó.", "口 (khẩu) + 丩"),
    ],
    arrange: [
      { vi: "Bạn tên là gì?", tokens: ["你", "叫", "什么", "名字"], pinyin: "Nǐ jiào shénme míngzi?" },
      { vi: "Tôi là người Việt Nam.", tokens: ["我", "是", "越南", "人"], pinyin: "Wǒ shì Yuènán rén." },
      { vi: "Rất vui được làm quen với bạn.", tokens: ["认识", "你", "很", "高兴"], pinyin: "Rènshi nǐ hěn gāoxìng." },
      { vi: "Anh ấy là người nước nào?", tokens: ["他", "是", "哪", "国", "人"], pinyin: "Tā shì nǎ guó rén?" },
    ],
    culture: {
      title: "Tên người Việt bằng chữ Hán",
      body:
        "Hầu hết họ tên người Việt đều có chữ Hán tương ứng nhờ âm Hán Việt: Nguyễn = 阮 Ruǎn, Trần = 陈 Chén, Lê = 黎 Lí, Phạm = 范 Fàn, Hoàng = 黄 Huáng; Lan = 兰 Lán, Minh = 明 Míng, Hương = 香 Xiāng. Khi hỏi họ người lớn một cách lịch sự, người Trung Quốc nói 您贵姓？(Nín guìxìng?).",
    },
  },

  /* ============================== BÀI 4 ============================== */
  {
    kind: "hsk",
    slug: "bai-4-co-giao-cua-toi",
    number: 4,
    title: "Cô giáo của tôi",
    titleZh: "她是我的汉语老师",
    titlePinyin: "Tā shì wǒ de Hànyǔ lǎoshī",
    description: "Giới thiệu người khác, hỏi “Ai đây?”, nói về sở hữu với 的 và dùng 这 / 那.",
    goals: ["Hỏi và trả lời “Đây là ai?”", "Nói “của tôi, của bạn” với 的", "Nói “chúng tôi đều…” với 都"],
    icon: "谁",
    words: [
      w("谁", "shéi", "thuỳ", "ai", { pos: "đại từ", note: "Cũng có thể đọc là shuí.", example: s("她是谁？", "Tā shì shéi?", "Cô ấy là ai?") }),
      w("的", "de", "đích", "(trợ từ) của", { pos: "trợ từ", example: s("这是我的书。", "Zhè shì wǒ de shū.", "Đây là sách của tôi.") }),
      w("这", "zhè", "giá", "này, đây", { pos: "đại từ", example: s("这是我的老师。", "Zhè shì wǒ de lǎoshī.", "Đây là thầy giáo của tôi.") }),
      w("那", "nà", "na", "kia, đó", { pos: "đại từ", example: s("那是谁？", "Nà shì shéi?", "Kia là ai?") }),
      w("汉语", "Hànyǔ", "Hán ngữ", "tiếng Hán, tiếng Trung", { pos: "danh từ", note: "“Hán ngữ” – ngôn ngữ của người Hán." }),
      w("学习", "xuéxí", "học tập", "học, học tập", { pos: "động từ", note: "Hán Việt “học tập” – giống hệt tiếng Việt.", example: s("我学习汉语。", "Wǒ xuéxí Hànyǔ.", "Tôi học tiếng Trung.") }),
      w("书", "shū", "thư", "sách", { pos: "danh từ", note: "“Thư” như “thư viện”, “thư pháp”." }),
      w("医生", "yīshēng", "y sinh", "bác sĩ", { pos: "danh từ", note: "“Y sinh” – người làm nghề y." }),
      w("都", "dōu", "đô", "đều", { pos: "phó từ", example: s("我们都是学生。", "Wǒmen dōu shì xuésheng.", "Chúng tôi đều là sinh viên.") }),
      w("和", "hé", "hoà", "và, với", { pos: "liên từ", example: s("我和她", "wǒ hé tā", "tôi và cô ấy") }),
    ],
    dialogues: [
      {
        title: "Ai đây?",
        scene: "Lan cho Minh xem ảnh trên điện thoại.",
        lines: [
          l("Minh", "这是谁？", "Zhè shì shéi?", "Đây là ai?"),
          l("Lan", "这是我的汉语老师。", "Zhè shì wǒ de Hànyǔ lǎoshī.", "Đây là cô giáo tiếng Trung của mình."),
          l("Minh", "那是谁？", "Nà shì shéi?", "Còn kia là ai?"),
          l("Lan", "那是我的朋友，她是医生。", "Nà shì wǒ de péngyou, tā shì yīshēng.", "Kia là bạn mình, cô ấy là bác sĩ."),
        ],
      },
      {
        title: "Bạn học gì?",
        lines: [
          l("Minh", "你学习什么？", "Nǐ xuéxí shénme?", "Bạn học gì?"),
          l("Lan", "我学习汉语。", "Wǒ xuéxí Hànyǔ.", "Mình học tiếng Trung."),
          l("Minh", "他也学习汉语吗？", "Tā yě xuéxí Hànyǔ ma?", "Anh ấy cũng học tiếng Trung à?"),
          l("Lan", "是，我们都学习汉语。", "Shì, wǒmen dōu xuéxí Hànyǔ.", "Đúng, bọn mình đều học tiếng Trung."),
        ],
      },
    ],
    grammar: [
      {
        title: "Trợ từ sở hữu 的",
        pattern: "Người sở hữu + 的 + Danh từ",
        explanation: "的 nối người sở hữu với vật được sở hữu, nghĩa là “của”. Với người thân, bạn bè có thể bỏ 的: 我妈妈, 我朋友.",
        compareVi: "NGƯỢC với tiếng Việt! “Sách của tôi” → 我的书 (tôi + của + sách). Mẹo: người sở hữu luôn đứng trước.",
        examples: [
          s("这是我的书。", "Zhè shì wǒ de shū.", "Đây là sách của tôi."),
          s("她是我的老师。", "Tā shì wǒ de lǎoshī.", "Cô ấy là cô giáo của tôi."),
          s("那是他的朋友。", "Nà shì tā de péngyou.", "Kia là bạn của anh ấy."),
        ],
      },
      {
        title: "Đại từ chỉ định 这 và 那",
        pattern: "这 / 那 + 是 + Danh từ",
        explanation: "这 (này, đây) chỉ người/vật ở gần; 那 (kia, đó) chỉ người/vật ở xa.",
        compareVi: "这是… = Đây là…; 那是… = Kia là…",
        examples: [s("这是汉语书。", "Zhè shì Hànyǔ shū.", "Đây là sách tiếng Trung."), s("那是谁？", "Nà shì shéi?", "Kia là ai?")],
      },
      {
        title: "Phó từ 都",
        pattern: "Chủ ngữ (số nhiều) + 都 + Động từ",
        explanation: "都 (đều) đứng sau chủ ngữ số nhiều, trước động từ. Nếu có cả 也 thì nói 也都.",
        compareVi: "Giống tiếng Việt “Chúng tôi đều là…”.",
        examples: [
          s("我们都是学生。", "Wǒmen dōu shì xuésheng.", "Chúng tôi đều là sinh viên."),
          s("他们都学习汉语。", "Tāmen dōu xuéxí Hànyǔ.", "Họ đều học tiếng Trung."),
        ],
      },
    ],
    characters: [
      c("的", "de", "đích", "của", "Cái muôi (勺) màu trắng (白) này là “của” ai?", "白 (bạch – trắng) + 勺 (chước – cái muôi)"),
      c("这", "zhè", "giá", "này", "Bước (辶) lại gần để đọc dòng chữ (文) “này”.", "辶 (sước – bước đi) + 文 (văn)"),
      c("书", "shū", "thư", "sách", "Hình cuốn sách đóng gáy với một nét chấm như vết mực."),
      c("汉", "hàn", "hán", "Hán", "Dòng sông Hán (氵nước) – quê hương của người Hán.", "氵(thuỷ – nước) + 又 (hựu)"),
      c("语", "yǔ", "ngữ", "ngôn ngữ", "Lời nói (讠) của chúng ta (吾) – “ngôn ngữ”.", "讠(ngôn – lời nói) + 吾 (ngô – ta)"),
    ],
    arrange: [
      { vi: "Đây là cô giáo của tôi.", tokens: ["这", "是", "我的", "老师"], pinyin: "Zhè shì wǒ de lǎoshī." },
      { vi: "Kia là ai?", tokens: ["那", "是", "谁"], pinyin: "Nà shì shéi?" },
      { vi: "Chúng tôi đều học tiếng Trung.", tokens: ["我们", "都", "学习", "汉语"], pinyin: "Wǒmen dōu xuéxí Hànyǔ." },
      { vi: "Tôi và cô ấy là bạn bè.", tokens: ["我", "和", "她", "是", "朋友"], pinyin: "Wǒ hé tā shì péngyou." },
    ],
    culture: {
      title: "Gọi thầy cô thế nào?",
      body:
        "Người Trung Quốc gọi giáo viên bằng Họ + 老师: 李老师 (thầy/cô Lý), 王老师 (thầy/cô Vương) – không gọi bằng tên riêng như người Việt (cô Lan, thầy Minh). Khi chào cả lớp, học sinh đồng thanh: 老师好！",
    },
  },

  /* ============================== BÀI 5 ============================== */
  {
    kind: "hsk",
    slug: "bai-5-so-dem-tuoi",
    number: 5,
    title: "Số đếm & tuổi",
    titleZh: "你今年多大？",
    titlePinyin: "Nǐ jīnnián duō dà?",
    description: "Đếm từ 1 đến 99, hỏi tuổi người lớn và trẻ em.",
    goals: ["Đếm số từ 1 đến 99", "Hỏi tuổi đúng cách với người lớn và trẻ em", "Nói tuổi của mình"],
    icon: "十",
    words: [
      w("一", "yī", "nhất", "một", { pos: "số từ", note: "Nhớ biến điệu: yí / yì (xem bài Pinyin 4)." }),
      w("二", "èr", "nhị", "hai", { pos: "số từ" }),
      w("三", "sān", "tam", "ba", { pos: "số từ" }),
      w("四", "sì", "tứ", "bốn", { pos: "số từ", note: "Đọc sì (lưỡi thẳng), đừng nhầm với 是 shì." }),
      w("五", "wǔ", "ngũ", "năm", { pos: "số từ" }),
      w("六", "liù", "lục", "sáu", { pos: "số từ" }),
      w("七", "qī", "thất", "bảy", { pos: "số từ" }),
      w("八", "bā", "bát", "tám", { pos: "số từ" }),
      w("九", "jiǔ", "cửu", "chín", { pos: "số từ" }),
      w("十", "shí", "thập", "mười", { pos: "số từ", note: "十一 = 11, 二十 = 20, 二十五 = 25 – ghép số giống tiếng Việt." }),
      w("岁", "suì", "tuế", "tuổi", { pos: "lượng từ", note: "“Tuế” như “tuế nguyệt”, “vạn tuế”.", example: s("我二十岁。", "Wǒ èrshí suì.", "Tôi hai mươi tuổi.") }),
      w("多大", "duō dà", "đa đại", "bao nhiêu (tuổi), lớn bao nhiêu", { example: s("你今年多大？", "Nǐ jīnnián duō dà?", "Năm nay bạn bao nhiêu tuổi?") }),
      w("今年", "jīnnián", "kim niên", "năm nay", { pos: "danh từ", note: "今 “kim” = nay (như “kim cổ”), 年 “niên” = năm." }),
    ],
    dialogues: [
      {
        title: "Bạn bao nhiêu tuổi?",
        lines: [
          l("Minh", "你今年多大？", "Nǐ jīnnián duō dà?", "Năm nay bạn bao nhiêu tuổi?"),
          l("Lan", "我今年二十岁。你呢？", "Wǒ jīnnián èrshí suì. Nǐ ne?", "Năm nay mình hai mươi tuổi. Còn bạn?"),
          l("Minh", "我二十一岁。", "Wǒ èrshíyī suì.", "Mình hai mươi mốt tuổi."),
        ],
      },
      {
        title: "Hỏi tuổi em nhỏ",
        scene: "Lan nói chuyện với hai em nhỏ trong công viên.",
        lines: [
          l("Lan", "你几岁？", "Nǐ jǐ suì?", "Em mấy tuổi?"),
          l("Em bé", "我六岁。", "Wǒ liù suì.", "Em sáu tuổi."),
          l("Lan", "他也六岁吗？", "Tā yě liù suì ma?", "Bạn ấy cũng sáu tuổi à?"),
          l("Em bé", "他不是六岁，他七岁。", "Tā bú shì liù suì, tā qī suì.", "Bạn ấy không phải sáu tuổi, bạn ấy bảy tuổi."),
        ],
      },
    ],
    grammar: [
      {
        title: "Số đếm từ 1 đến 99",
        pattern: "Số chục + 十 + Số đơn vị",
        explanation: "Ghép số giống hệt tiếng Việt: 十一 = mười một, 二十 = hai mươi, 九十九 = chín mươi chín.",
        compareVi: "Dễ hơn tiếng Việt vì không có biến âm “mốt”, “lăm”, “tư”: 21 = 二十一, 25 = 二十五.",
        examples: [s("十一", "shíyī", "mười một"), s("二十五", "èrshíwǔ", "hai mươi lăm"), s("九十九", "jiǔshíjiǔ", "chín mươi chín")],
      },
      {
        title: "Hỏi tuổi: 多大 và 几岁",
        pattern: "你 (今年) + 多大？ / 几岁？",
        explanation: "多大 dùng hỏi người lớn hoặc người ngang tuổi. 几岁 dùng hỏi trẻ em (thường dưới 10 tuổi). Với người lớn tuổi nên hỏi 您多大年纪？",
        compareVi: "Như tiếng Việt phân biệt “bao nhiêu tuổi” và “mấy tuổi” khi hỏi trẻ con.",
        examples: [s("你今年多大？", "Nǐ jīnnián duō dà?", "Năm nay bạn bao nhiêu tuổi?"), s("你几岁？", "Nǐ jǐ suì?", "Em mấy tuổi?")],
      },
      {
        title: "Nói tuổi không cần 是",
        pattern: "Chủ ngữ + Số + 岁",
        explanation: "Nói tuổi không cần 是: 我二十岁. Nhưng khi phủ định phải dùng 不是: 他不是七岁.",
        compareVi: "Giống tiếng Việt “Tôi hai mươi tuổi” – không có “là”.",
        examples: [
          s("我二十岁。", "Wǒ èrshí suì.", "Tôi hai mươi tuổi."),
          s("她今年十八岁。", "Tā jīnnián shíbā suì.", "Năm nay cô ấy mười tám tuổi."),
          s("他不是七岁，他八岁。", "Tā bú shì qī suì, tā bā suì.", "Cậu ấy không phải bảy tuổi, cậu ấy tám tuổi."),
        ],
      },
    ],
    characters: [
      c("一", "yī", "nhất", "một", "Một nét ngang = số một."),
      c("二", "èr", "nhị", "hai", "Hai nét ngang = số hai. Nét dưới dài hơn nét trên."),
      c("三", "sān", "tam", "ba", "Ba nét ngang = số ba."),
      c("十", "shí", "thập", "mười", "Một nét ngang cắt một nét dọc – như mười ngón tay đan chéo."),
      c("年", "nián", "niên", "năm", "Hình người vác bó lúa trên vai – mỗi năm một mùa gặt."),
    ],
    arrange: [
      { vi: "Năm nay bạn bao nhiêu tuổi?", tokens: ["你", "今年", "多大"], pinyin: "Nǐ jīnnián duō dà?" },
      { vi: "Tôi hai mươi tuổi.", tokens: ["我", "二十", "岁"], pinyin: "Wǒ èrshí suì." },
      { vi: "Em mấy tuổi?", tokens: ["你", "几", "岁"], pinyin: "Nǐ jǐ suì?" },
      { vi: "Năm nay cô ấy mười tám tuổi.", tokens: ["她", "今年", "十八", "岁"], pinyin: "Tā jīnnián shíbā suì." },
    ],
    culture: {
      title: "Con số may mắn",
      body:
        "Người Trung Quốc rất thích số 8 (八 bā) vì gần âm 发 fā (phát tài), và số 6 (六 liù) tượng trưng cho suôn sẻ. Số 4 (四 sì) bị kiêng vì gần âm 死 sǐ (chết). Đặc biệt, người Trung Quốc ra hiệu các số từ 1 đến 10 chỉ bằng MỘT bàn tay – rất khác người Việt!",
    },
  },

  /* ============================== BÀI 6 ============================== */
  {
    kind: "hsk",
    slug: "bai-6-gia-dinh",
    number: 6,
    title: "Gia đình",
    titleZh: "你家有几口人？",
    titlePinyin: "Nǐ jiā yǒu jǐ kǒu rén?",
    description: "Giới thiệu các thành viên trong gia đình, dùng 有 / 没有 và lượng từ 个, 口.",
    goals: ["Giới thiệu gia đình mình có mấy người", "Dùng 有 và 没有 đúng cách", "Dùng lượng từ khi đếm người"],
    icon: "家",
    words: [
      w("家", "jiā", "gia", "nhà, gia đình", { pos: "danh từ", note: "“Gia” như “gia đình”." }),
      w("有", "yǒu", "hữu", "có", { pos: "động từ", note: "“Hữu” như “sở hữu”.", example: s("我有一个哥哥。", "Wǒ yǒu yí gè gēge.", "Tôi có một anh trai.") }),
      w("没有", "méiyǒu", "một hữu", "không có", { pos: "động từ", note: "Phủ định của 有 luôn là 没有, KHÔNG dùng 不有." }),
      w("几", "jǐ", "kỷ", "mấy", { pos: "đại từ", example: s("你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà bạn có mấy người?") }),
      w("口", "kǒu", "khẩu", "miệng; (lượng từ đếm người trong nhà)", { pos: "lượng từ", note: "“Khẩu” như “nhân khẩu” – đếm số miệng ăn trong nhà." }),
      w("爸爸", "bàba", "bá bá", "bố, ba", { pos: "danh từ" }),
      w("妈妈", "māma", "ma ma", "mẹ, má", { pos: "danh từ", note: "Đọc “māma” gần giống “má” tiếng Việt!" }),
      w("哥哥", "gēge", "ca ca", "anh trai", { pos: "danh từ", note: "“Ca ca” – quen thuộc qua phim cổ trang." }),
      w("姐姐", "jiějie", "tỷ tỷ", "chị gái", { pos: "danh từ" }),
      w("弟弟", "dìdi", "đệ đệ", "em trai", { pos: "danh từ" }),
      w("妹妹", "mèimei", "muội muội", "em gái", { pos: "danh từ" }),
      w("个", "gè", "cá", "(lượng từ chung) cái, chiếc, người", { pos: "lượng từ", note: "Lượng từ dùng nhiều nhất, đứng giữa số và danh từ: 一个朋友." }),
      w("两", "liǎng", "lưỡng", "hai (dùng khi đếm số lượng)", { pos: "số từ", note: "Đếm số lượng dùng 两: 两个人, không nói 二个人.", example: s("我有两个妹妹。", "Wǒ yǒu liǎng gè mèimei.", "Tôi có hai em gái.") }),
    ],
    dialogues: [
      {
        title: "Nhà bạn có mấy người?",
        lines: [
          l("Minh", "你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà bạn có mấy người?"),
          l("Lan", "我家有四口人：爸爸、妈妈、哥哥和我。", "Wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ.", "Nhà mình có bốn người: bố, mẹ, anh trai và mình."),
          l("Lan", "你有哥哥吗？", "Nǐ yǒu gēge ma?", "Bạn có anh trai không?"),
          l("Minh", "我没有哥哥，我有一个姐姐和两个妹妹。", "Wǒ méiyǒu gēge, wǒ yǒu yí gè jiějie hé liǎng gè mèimei.", "Mình không có anh trai, mình có một chị gái và hai em gái."),
        ],
      },
      {
        title: "Xem ảnh gia đình",
        lines: [
          l("Minh", "这是你妈妈吗？", "Zhè shì nǐ māma ma?", "Đây là mẹ bạn à?"),
          l("Lan", "是，这是我妈妈。她是医生。", "Shì, zhè shì wǒ māma. Tā shì yīshēng.", "Vâng, đây là mẹ mình. Mẹ mình là bác sĩ."),
          l("Minh", "你爸爸呢？", "Nǐ bàba ne?", "Còn bố bạn?"),
          l("Lan", "我爸爸是老师。", "Wǒ bàba shì lǎoshī.", "Bố mình là giáo viên."),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu chữ 有",
        pattern: "Chủ ngữ + 有 / 没有 + Danh từ",
        explanation: "有 = có. Phủ định dùng 没有 (không có), tuyệt đối không nói 不有.",
        compareVi: "Người Việt hay dịch “không có” thành 不有 – sai! Luôn dùng 没有.",
        examples: [
          s("我有一个哥哥。", "Wǒ yǒu yí gè gēge.", "Tôi có một anh trai."),
          s("我没有妹妹。", "Wǒ méiyǒu mèimei.", "Tôi không có em gái."),
          s("你有弟弟吗？", "Nǐ yǒu dìdi ma?", "Bạn có em trai không?"),
        ],
      },
      {
        title: "Số + Lượng từ + Danh từ",
        pattern: "Số + 个 / 口 + Danh từ",
        explanation:
          "Giữa số và danh từ bắt buộc có lượng từ. 个 dùng chung nhất; 口 dùng khi đếm người trong gia đình. Khi đếm “hai” thì dùng 两, không dùng 二.",
        compareVi: "Tiếng Việt cũng có loại từ: “một NGƯỜI bạn”. Nhưng tiếng Trung không được bỏ: phải nói 一个朋友, không nói 一朋友.",
        examples: [
          s("我有一个中国朋友。", "Wǒ yǒu yí gè Zhōngguó péngyou.", "Tôi có một người bạn Trung Quốc."),
          s("我家有五口人。", "Wǒ jiā yǒu wǔ kǒu rén.", "Nhà tôi có năm người."),
          s("我有两个妹妹。", "Wǒ yǒu liǎng gè mèimei.", "Tôi có hai em gái."),
        ],
      },
      {
        title: "Hỏi số lượng với 几",
        pattern: "几 + Lượng từ + Danh từ？",
        explanation: "几 (mấy) hỏi số lượng nhỏ (thường dưới 10), luôn đi kèm lượng từ.",
        compareVi: "Giống “mấy” trong tiếng Việt: mấy người, mấy cái.",
        examples: [s("你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà bạn có mấy người?"), s("你有几个姐姐？", "Nǐ yǒu jǐ gè jiějie?", "Bạn có mấy chị gái?")],
      },
    ],
    characters: [
      c("家", "jiā", "gia", "nhà", "Dưới mái nhà (宀) có nuôi con lợn (豕) – ngày xưa nhà có lợn mới là một “gia đình” đủ đầy.", "宀 (miên – mái nhà) + 豕 (thỉ – con lợn)"),
      c("有", "yǒu", "hữu", "có", "Bàn tay (𠂇) cầm miếng thịt (月) – là “có” cái ăn.", "𠂇 (bàn tay) + 月 (nhục – thịt)"),
      c("口", "kǒu", "khẩu", "miệng", "Hình cái miệng đang mở."),
      c("妈", "mā", "ma", "mẹ", "Người phụ nữ (女) có âm đọc như 马 mǎ – là “mẹ” (mā).", "女 (nữ) + 马 (mã – gợi âm)"),
      c("爸", "bà", "bá", "bố", "Chữ 父 (phụ = cha) ở trên, 巴 bā gợi âm – là “bố”.", "父 (phụ – cha) + 巴 (ba – gợi âm)"),
    ],
    arrange: [
      { vi: "Nhà bạn có mấy người?", tokens: ["你", "家", "有", "几", "口", "人"], pinyin: "Nǐ jiā yǒu jǐ kǒu rén?" },
      { vi: "Tôi không có anh trai.", tokens: ["我", "没有", "哥哥"], pinyin: "Wǒ méiyǒu gēge." },
      { vi: "Tôi có hai em gái.", tokens: ["我", "有", "两个", "妹妹"], pinyin: "Wǒ yǒu liǎng gè mèimei." },
      { vi: "Mẹ tôi là bác sĩ.", tokens: ["我", "妈妈", "是", "医生"], pinyin: "Wǒ māma shì yīshēng." },
    ],
    culture: {
      title: "Xưng hô họ hàng – giống tiếng Việt!",
      body:
        "Người Trung Quốc phân biệt rất kỹ họ hàng bên nội và bên ngoại: ông nội 爷爷 (yéye), bà nội 奶奶 (nǎinai), ông ngoại 外公 (wàigōng), bà ngoại 外婆 (wàipó). Điểm này giống tiếng Việt – còn tiếng Anh chỉ có grandfather / grandmother.",
    },
  },
];
