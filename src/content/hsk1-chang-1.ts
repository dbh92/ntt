import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

/*
 * HSK 1 theo chuẩn HSK 3.0 · Chặng 1 (bài 1–5).
 * Mỗi bài khớp bộ từ và điểm ngữ pháp của bài cùng số trong giáo trình 《新HSK教程 1》 (xem docs/hsk-3.0).
 * Hội thoại, ví dụ, giải thích do khoá học tự viết. Câu chỉ dùng từ đã học đến bài đó (content:check kiểm tra).
 * Nhân vật xuyên suốt: Lan (阮兰 – sinh viên Việt Nam du học), Minh (王明 – bạn Trung Quốc), cô Lý (李老师).
 */

export const hsk1Chang1: HskLesson[] = [
  /* ============================== BÀI 1 ============================== */
  {
    kind: "hsk",
    slug: "bai-1-chao-hoi",
    number: 1,
    hsk3: { level: 1, lesson: 1 },
    title: "Chào hỏi",
    titleZh: "老师好！",
    titlePinyin: "Lǎoshī hǎo!",
    description: "Những câu đầu tiên: chào bạn bè, chào thầy cô và người lớn, cảm ơn và tạm biệt.",
    goals: ["Chào một người, nhiều người và người lớn", "Cảm ơn và đáp lại lời cảm ơn", "Chào tạm biệt thầy cô, bạn bè"],
    icon: "好",
    words: [
      w("你好", "nǐ hǎo", "nhĩ hảo", "xin chào", {
        note: "你 nǐ = bạn, 好 hǎo = tốt. Hai thanh 3 đi liền nên đọc là ní hǎo.",
        example: s("你好！", "Nǐ hǎo!", "Chào bạn!"),
      }),
      w("好", "hǎo", "hảo", "tốt, khoẻ, hay", {
        pos: "tính từ",
        note: "Hán Việt “hảo” như trong “hảo tâm”, “hảo hạng”.",
        example: s("老师好！", "Lǎoshī hǎo!", "Em chào thầy / cô ạ!"),
      }),
      w("您", "nín", "nâm", "ông, bà, ngài (cách nói kính trọng của 你)", {
        pos: "đại từ",
        note: "Dưới chữ 你 có thêm 心 (tâm) – nói bằng cả tấm lòng kính trọng.",
        example: s("您好！", "Nín hǎo!", "Cháu chào bác ạ!"),
      }),
      w("们", "men", "môn", "(hậu tố số nhiều cho người)", {
        pos: "hậu tố",
        note: "Thêm sau đại từ hoặc danh từ chỉ người: 你们 = các bạn, 同学们 = các bạn học (thầy cô gọi cả lớp).",
        example: s("同学们好！", "Tóngxuémen hǎo!", "Chào các em!"),
      }),
      w("你们", "nǐmen", "nhĩ môn", "các bạn, các anh chị", { pos: "đại từ", example: s("你们好！", "Nǐmen hǎo!", "Chào các bạn!") }),
      w("大家", "dàjiā", "đại gia", "mọi người", {
        pos: "đại từ",
        note: "Bẫy: “đại gia” tiếng Việt là người giàu, còn 大家 nghĩa là “mọi người”.",
        example: s("大家好！", "Dàjiā hǎo!", "Chào mọi người!"),
      }),
      w("老师", "lǎoshī", "lão sư", "thầy giáo, cô giáo", {
        pos: "danh từ",
        note: "Gọi thầy cô bằng Họ + 老师: 李老师 = cô Lý.",
        example: s("李老师好！", "Lǐ lǎoshī hǎo!", "Em chào cô Lý ạ!"),
      }),
      w("学生", "xuésheng", "học sinh", "học sinh, sinh viên", { pos: "danh từ", note: "Hán Việt “học sinh” – giống hệt tiếng Việt!" }),
      w("同学", "tóngxué", "đồng học", "bạn học", {
        pos: "danh từ",
        note: "“Đồng học” = cùng học. Thầy cô gọi cả lớp là 同学们.",
        example: s("同学们再见！", "Tóngxuémen zàijiàn!", "Tạm biệt các em!"),
      }),
      w("谢谢", "xièxie", "tạ tạ", "cảm ơn", {
        pos: "động từ",
        note: "谢 “tạ” như “cảm tạ”, “đa tạ”.",
        example: s("谢谢老师！", "Xièxie lǎoshī!", "Em cảm ơn cô ạ!"),
      }),
      w("不客气", "bú kèqi", "bất khách khí", "không có gì, đừng khách sáo", {
        note: "客气 kèqi = “khách khí” (khách sáo), 不 = không → “đừng khách sáo”. 不 đứng trước thanh 4 nên đọc là bú.",
        example: s("不客气！", "Bú kèqi!", "Không có gì!"),
      }),
      w("再见", "zàijiàn", "tái kiến", "tạm biệt", {
        note: "再 tái = lại, 见 kiến = gặp → “gặp lại”, như “tái ngộ”.",
        example: s("老师再见！", "Lǎoshī zàijiàn!", "Em chào cô ạ! (khi ra về)"),
      }),
    ],
    dialogues: [
      {
        title: "Gặp bạn mới",
        scene: "Lan – sinh viên Việt Nam vừa sang Trung Quốc – gặp Minh ở ký túc xá.",
        lines: [l("Lan", "你好！", "Nǐ hǎo!", "Chào bạn!"), l("Minh", "你好！", "Nǐ hǎo!", "Chào bạn!")],
      },
      {
        title: "Vào lớp",
        scene: "Cô Lý bước vào lớp tiếng Trung.",
        lines: [
          l("Cô Lý", "同学们好！", "Tóngxuémen hǎo!", "Chào các em!"),
          l("Cả lớp", "老师好！", "Lǎoshī hǎo!", "Chúng em chào cô ạ!"),
          l("Cô Lý", "大家好！", "Dàjiā hǎo!", "Chào cả lớp!"),
        ],
      },
      {
        title: "Chào người lớn",
        scene: "Lan đến nhà Minh chơi, mẹ Minh mời trà.",
        lines: [
          l("Lan", "您好！", "Nín hǎo!", "Cháu chào bác ạ!"),
          l("Mẹ Minh", "你好！", "Nǐ hǎo!", "Chào cháu!"),
          l("Lan", "谢谢您！", "Xièxie nín!", "Cháu cảm ơn bác ạ!"),
          l("Mẹ Minh", "不客气！", "Bú kèqi!", "Không có gì!"),
        ],
      },
      {
        title: "Tan học",
        scene: "Hết giờ, cả lớp chào cô Lý ra về.",
        lines: [
          l("Cả lớp", "老师再见！", "Lǎoshī zàijiàn!", "Chúng em chào cô ạ!"),
          l("Cô Lý", "同学们再见！", "Tóngxuémen zàijiàn!", "Tạm biệt các em!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Lời chào: … + 好",
        pattern: "Người được chào + 好！",
        explanation:
          "Muốn chào ai thì đặt người đó trước 好: 你好 (chào bạn), 您好 (chào người lớn, lịch sự), 你们好 (chào nhiều người), 老师好 (chào thầy cô), 大家好 (chào mọi người). Thêm 们 sau từ chỉ người để nói số nhiều: 同学们.",
        compareVi:
          "Tiếng Việt nói “Chào + người” (chào cô), tiếng Trung đảo lại: người + 好 (老师好). Học sinh Trung Quốc chào thầy cô bằng 老师好！ chứ không nói 你好.",
        examples: [
          s("您好！", "Nín hǎo!", "Cháu chào bác ạ!"),
          s("你们好！", "Nǐmen hǎo!", "Chào các bạn!"),
          s("同学们好！", "Tóngxuémen hǎo!", "Chào các em!"),
        ],
      },
      {
        title: "Tạm biệt: … + 再见",
        pattern: "(Người) + 再见！",
        explanation: "再见 dùng được một mình, hoặc đặt người mình chào phía trước: 老师再见 (chào thầy cô ra về), 大家再见 (chào mọi người).",
        compareVi: "Giống “Em chào cô ạ” khi ra về – tiếng Trung đặt người lên trước: 老师再见.",
        examples: [s("老师再见！", "Lǎoshī zàijiàn!", "Em chào cô ạ!"), s("大家再见！", "Dàjiā zàijiàn!", "Tạm biệt mọi người!")],
      },
    ],
    characters: [
      c("你", "nǐ", "nhĩ", "bạn", "Người (亻) đứng trước mặt mình chính là “bạn”. Phần bên phải 尔 cũng đọc “nhĩ” – gợi ý âm.", "亻(nhân đứng) + 尔 (nhĩ)"),
      c("好", "hǎo", "hảo", "tốt", "Có con gái (女) và con trai (子) đủ cả – thật là “tốt”!", "女 (nữ) + 子 (tử)"),
      c("您", "nín", "nâm", "ngài, ông, bà", "Chữ 你 (bạn) đặt trên chữ 心 (tim): nói với người lớn bằng cả tấm lòng kính trọng.", "你 (nhĩ) + 心 (tâm)"),
      c("谢", "xiè", "tạ", "cảm ơn", "Lời nói (讠) bắn (射) thẳng tới người đã giúp mình – đó là lời “cảm tạ”.", "讠(ngôn – lời nói) + 射 (xạ – bắn)"),
      c("学", "xué", "học", "học", "Đứa trẻ (子) ngồi dưới mái nhà (冖) – đang chăm chỉ “học”.", "⺍ + 冖 (mái che) + 子 (tử – đứa trẻ)"),
    ],
    arrange: [
      { vi: "Chào các em!", tokens: ["同学", "们", "好"], pinyin: "Tóngxuémen hǎo!" },
      { vi: "Tạm biệt các em!", tokens: ["同学", "们", "再见"], pinyin: "Tóngxuémen zàijiàn!" },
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
    slug: "bai-2-ten-ban-la-gi",
    number: 2,
    hsk3: { level: 1, lesson: 2 },
    title: "Bạn tên là gì?",
    titleZh: "你叫什么名字？",
    titlePinyin: "Nǐ jiào shénme míngzi?",
    description: "Hỏi tên, tự giới thiệu, xin lỗi khi nhận nhầm người và nói “Rất vui được làm quen”.",
    goals: ["Hỏi tên và giới thiệu tên mình", "Xin lỗi và đáp lại lời xin lỗi", "Nói “Rất vui được làm quen”"],
    icon: "名",
    words: [
      w("你", "nǐ", "nhĩ", "bạn, anh, chị (ngôi thứ hai)", { pos: "đại từ", example: s("你叫什么？", "Nǐ jiào shénme?", "Bạn tên gì?") }),
      w("我", "wǒ", "ngã", "tôi, mình", { pos: "đại từ", note: "“Ngã” như trong “bản ngã”.", example: s("我叫阮兰。", "Wǒ jiào Ruǎn Lán.", "Tôi tên là Nguyễn Lan.") }),
      w("叫", "jiào", "khiếu", "gọi, tên là", { pos: "động từ", example: s("我叫王明。", "Wǒ jiào Wáng Míng.", "Tôi tên là Vương Minh.") }),
      w("什么", "shénme", "thập ma", "gì, cái gì", { pos: "đại từ", example: s("你叫什么？", "Nǐ jiào shénme?", "Bạn tên gì?") }),
      w("名字", "míngzi", "danh tự", "tên", {
        pos: "danh từ",
        note: "名 “danh” như “danh tính”, “họ tên”.",
        example: s("你叫什么名字？", "Nǐ jiào shénme míngzi?", "Bạn tên là gì?"),
      }),
      w("请问", "qǐngwèn", "thỉnh vấn", "xin hỏi, cho hỏi", {
        pos: "động từ",
        note: "请 thỉnh = mời, xin; 问 vấn = hỏi (như “vấn đáp”). Đặt ở đầu câu hỏi cho lịch sự.",
        example: s("请问，你叫什么名字？", "Qǐngwèn, nǐ jiào shénme míngzi?", "Cho hỏi, bạn tên là gì?"),
      }),
      w("是", "shì", "thị", "là", { pos: "động từ", example: s("我是学生。", "Wǒ shì xuésheng.", "Tôi là sinh viên.") }),
      w("不", "bù", "bất", "không", {
        pos: "phó từ",
        note: "Trước thanh 4 đọc là bú. Hán Việt “bất” như “bất ngờ”, “bất tiện”.",
        example: s("我不是老师。", "Wǒ bú shì lǎoshī.", "Tôi không phải giáo viên."),
      }),
      w("也", "yě", "dã", "cũng", { pos: "phó từ", example: s("我也是学生。", "Wǒ yě shì xuésheng.", "Tôi cũng là sinh viên.") }),
      w("很", "hěn", "ngận", "rất", { pos: "phó từ", example: s("我很高兴。", "Wǒ hěn gāoxìng.", "Tôi rất vui.") }),
      w("认识", "rènshi", "nhận thức", "quen biết", {
        pos: "động từ",
        note: "Hán Việt “nhận thức”, nhưng nghĩa ở đây là “quen biết”.",
        example: s("我认识李老师。", "Wǒ rènshi Lǐ lǎoshī.", "Tôi quen cô Lý."),
      }),
      w("高兴", "gāoxìng", "cao hứng", "vui, vui mừng", {
        pos: "tính từ",
        note: "“Cao hứng” – vui vẻ, hứng khởi.",
        example: s("认识你很高兴。", "Rènshi nǐ hěn gāoxìng.", "Rất vui được làm quen với bạn."),
      }),
      w("对不起", "duìbuqǐ", "đối bất khởi", "xin lỗi", { example: s("对不起！", "Duìbuqǐ!", "Xin lỗi!") }),
      w("没关系", "méi guānxi", "một quan hệ", "không sao, không có gì", {
        note: "没 = không có, 关系 = quan hệ → “không có quan hệ gì” = không sao.",
        example: s("没关系。", "Méi guānxi.", "Không sao."),
      }),
      w("没事", "méishì", "một sự", "không sao, không có gì", {
        pos: "động từ",
        note: "没 = không có, 事 = việc → “không có việc gì”. Thân mật hơn 没关系.",
        example: s("没事，没事！", "Méishì, méishì!", "Không sao, không sao!"),
      }),
    ],
    dialogues: [
      {
        title: "Làm quen",
        scene: "Ngày đầu nhập học, Lan làm quen với một bạn cùng lớp.",
        lines: [
          l("Lan", "你好！请问，你叫什么名字？", "Nǐ hǎo! Qǐngwèn, nǐ jiào shénme míngzi?", "Chào bạn! Cho hỏi, bạn tên là gì?"),
          l("Minh", "我叫王明。你叫什么名字？", "Wǒ jiào Wáng Míng. Nǐ jiào shénme míngzi?", "Mình tên là Vương Minh. Bạn tên là gì?"),
          l("Lan", "我叫阮兰。", "Wǒ jiào Ruǎn Lán.", "Mình tên là Nguyễn Lan."),
          l("Minh", "认识你很高兴！", "Rènshi nǐ hěn gāoxìng!", "Rất vui được làm quen với bạn!"),
          l("Lan", "认识你，我也很高兴！", "Rènshi nǐ, wǒ yě hěn gāoxìng!", "Mình cũng rất vui được làm quen với bạn!"),
        ],
      },
      {
        title: "Nhận nhầm người",
        scene: "Lan thấy một bạn nam trông giống Minh nên gọi to.",
        lines: [
          l("Lan", "王明！王明！", "Wáng Míng! Wáng Míng!", "Minh ơi! Minh ơi!"),
          l("Bạn nam", "我不是王明。", "Wǒ bú shì Wáng Míng.", "Mình không phải Vương Minh."),
          l("Lan", "对不起！", "Duìbuqǐ!", "Xin lỗi bạn!"),
          l("Bạn nam", "没关系。", "Méi guānxi.", "Không sao."),
        ],
      },
      {
        title: "Gặp cô giáo",
        scene: "Giờ học đầu tiên, cô Lý hỏi tên Lan. Lan vội quá làm rơi sách vào chân cô.",
        lines: [
          l("Cô Lý", "你叫什么名字？", "Nǐ jiào shénme míngzi?", "Em tên là gì?"),
          l("Lan", "我叫阮兰，我是学生。", "Wǒ jiào Ruǎn Lán, wǒ shì xuésheng.", "Em tên là Nguyễn Lan, em là sinh viên."),
          l("Lan", "对不起，老师！", "Duìbuqǐ, lǎoshī!", "Em xin lỗi cô!"),
          l("Cô Lý", "没事，没事！", "Méishì, méishì!", "Không sao, không sao!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Trật tự câu: Chủ ngữ + Động từ + Tân ngữ",
        pattern: "Chủ ngữ + Động từ + Tân ngữ",
        explanation:
          "Câu tiếng Trung cơ bản xếp theo thứ tự: ai (chủ ngữ) – làm gì (động từ) – cái gì, ai (tân ngữ). Động từ không đổi dạng theo người hay theo thời gian.",
        compareVi: "Giống hệt tiếng Việt: “Tôi tên là Lan” → 我叫阮兰 (tôi – tên là – Lan). Đây là điểm người Việt học rất nhanh.",
        examples: [
          s("我叫阮兰。", "Wǒ jiào Ruǎn Lán.", "Tôi tên là Nguyễn Lan."),
          s("我是学生。", "Wǒ shì xuésheng.", "Tôi là sinh viên."),
          s("我认识李老师。", "Wǒ rènshi Lǐ lǎoshī.", "Tôi quen cô Lý."),
        ],
      },
      {
        title: "Phủ định với 不",
        pattern: "Chủ ngữ + 不 + Động từ / Tính từ",
        explanation: "Đặt 不 ngay trước động từ hoặc tính từ để phủ định. Trước thanh 4, 不 đọc là bú: 不是 bú shì, 不叫 bú jiào.",
        compareVi: "Như “không” trong tiếng Việt, cũng đứng trước động từ: Tôi không phải giáo viên = 我不是老师.",
        examples: [
          s("我不是老师。", "Wǒ bú shì lǎoshī.", "Tôi không phải giáo viên."),
          s("我不叫王明。", "Wǒ bú jiào Wáng Míng.", "Tôi không tên là Vương Minh."),
          s("我不认识你。", "Wǒ bú rènshi nǐ.", "Tôi không quen bạn."),
        ],
      },
      {
        title: "Câu hỏi với 什么",
        pattern: "Chủ ngữ + Động từ + 什么 (+ Danh từ)？",
        explanation: "什么 (gì) đứng đúng vị trí của thông tin cần hỏi. Muốn trả lời, chỉ cần thay 什么 bằng câu trả lời.",
        compareVi: "Giống tiếng Việt: “Bạn tên là gì?” – từ để hỏi đứng đúng chỗ câu trả lời: 你叫什么名字？→ 我叫阮兰。",
        examples: [s("你叫什么名字？", "Nǐ jiào shénme míngzi?", "Bạn tên là gì?"), s("我叫王明。", "Wǒ jiào Wáng Míng.", "Tôi tên là Vương Minh.")],
      },
    ],
    characters: [
      c("我", "wǒ", "ngã", "tôi", "Tay (手) cầm giáo (戈) bảo vệ bản thân – đó là “tôi”.", "手 (thủ – tay) + 戈 (qua – cây giáo)"),
      c("叫", "jiào", "khiếu", "gọi", "Dùng miệng (口) để “gọi” tên ai đó.", "口 (khẩu) + 丩"),
      c("名", "míng", "danh", "tên", "Buổi tối (夕) trời tối không nhìn rõ nhau, phải dùng miệng (口) gọi “tên”.", "夕 (tịch – buổi tối) + 口 (khẩu – miệng)"),
      c("不", "bù", "bất", "không", "Hình con chim bay vút lên trời mà “không” quay về."),
      c("是", "shì", "thị", "là", "Dưới mặt trời (日) mọi thứ đều rõ ràng, chính xác – “đúng là” như vậy.", "日 (nhật) + 正 biến thể (chính)"),
    ],
    arrange: [
      { vi: "Bạn tên là gì?", tokens: ["你", "叫", "什么", "名字"], pinyin: "Nǐ jiào shénme míngzi?" },
      { vi: "Tôi tên là Nguyễn Lan.", tokens: ["我", "叫", "阮兰"], pinyin: "Wǒ jiào Ruǎn Lán." },
      { vi: "Rất vui được làm quen với bạn.", tokens: ["认识", "你", "很", "高兴"], pinyin: "Rènshi nǐ hěn gāoxìng." },
      { vi: "Tôi không phải giáo viên.", tokens: ["我", "不", "是", "老师"], pinyin: "Wǒ bú shì lǎoshī." },
    ],
    culture: {
      title: "Tên người Việt bằng chữ Hán",
      body:
        "Hầu hết họ tên người Việt đều có chữ Hán tương ứng nhờ âm Hán Việt: Nguyễn = 阮 Ruǎn, Trần = 陈 Chén, Lê = 黎 Lí, Phạm = 范 Fàn, Hoàng = 黄 Huáng; Lan = 兰 Lán, Minh = 明 Míng, Hương = 香 Xiāng. Người Trung Quốc nói họ trước, tên sau – giống người Việt.",
    },
  },

  /* ============================== BÀI 3 ============================== */
  {
    kind: "hsk",
    slug: "bai-3-quoc-tich",
    number: 3,
    hsk3: { level: 1, lesson: 3 },
    title: "Bạn là người nước nào?",
    titleZh: "你是哪国人？",
    titlePinyin: "Nǐ shì nǎ guó rén?",
    description: "Hỏi quốc tịch, hỏi “Đây là ai?”, nói về công việc và gọi điện thoại cho người thân.",
    goals: ["Hỏi và trả lời về quốc tịch", "Hỏi “Đây là ai?” và nói “của tôi” với 的", "Đặt câu hỏi có/không với 吗"],
    icon: "国",
    words: [
      w("吗", "ma", "ma", "(trợ từ hỏi) … không?", { pos: "trợ từ", example: s("你是学生吗？", "Nǐ shì xuésheng ma?", "Bạn là sinh viên phải không?") }),
      w("哪", "nǎ", "na", "nào", { pos: "đại từ", example: s("你是哪国人？", "Nǐ shì nǎ guó rén?", "Bạn là người nước nào?") }),
      w("国", "guó", "quốc", "nước, quốc gia", { pos: "danh từ", note: "“Quốc” như “quốc gia”, “Trung Quốc”." }),
      w("人", "rén", "nhân", "người", { pos: "danh từ", example: s("我是越南人。", "Wǒ shì Yuènán rén.", "Tôi là người Việt Nam.") }),
      w("中国", "Zhōngguó", "Trung Quốc", "Trung Quốc", { pos: "danh từ riêng" }),
      w("越南", "Yuènán", "Việt Nam", "Việt Nam", { pos: "danh từ riêng", note: "Hán Việt chính là “Việt Nam” – tên nước mình viết bằng chữ Hán!" }),
      w("中文", "Zhōngwén", "Trung văn", "tiếng Trung", {
        pos: "danh từ riêng",
        note: "“Trung văn” – tiếng Trung Quốc. 中文老师 = giáo viên tiếng Trung.",
        example: s("她是中文老师。", "Tā shì Zhōngwén lǎoshī.", "Cô ấy là giáo viên tiếng Trung."),
      }),
      w("她", "tā", "tha", "cô ấy, chị ấy", { pos: "đại từ", note: "Bộ 女 (nữ) bên trái cho biết là người nữ." }),
      w("我们", "wǒmen", "ngã môn", "chúng tôi, chúng ta", { pos: "đại từ", example: s("我们是同学。", "Wǒmen shì tóngxué.", "Chúng tôi là bạn học.") }),
      w("这", "zhè", "giá", "này, đây", { pos: "đại từ", example: s("这是我姐姐。", "Zhè shì wǒ jiějie.", "Đây là chị gái tôi.") }),
      w("谁", "shéi", "thuỳ", "ai", { pos: "đại từ", note: "Cũng có thể đọc là shuí.", example: s("她是谁？", "Tā shì shéi?", "Cô ấy là ai?") }),
      w("的", "de", "đích", "(trợ từ) của", { pos: "trợ từ", example: s("这是我的老师。", "Zhè shì wǒ de lǎoshī.", "Đây là cô giáo của tôi.") }),
      w("姐姐", "jiějie", "tỷ tỷ", "chị gái", { pos: "danh từ" }),
      w("女朋友", "nǚpéngyou", "nữ bằng hữu", "bạn gái (người yêu)", {
        pos: "danh từ",
        note: "女 nữ + 朋友 bằng hữu. Chú ý: 女朋友 là “người yêu”; bạn bè là nữ thì chỉ gọi là bạn.",
        example: s("她是我的女朋友。", "Tā shì wǒ de nǚpéngyou.", "Cô ấy là bạn gái tôi."),
      }),
      w("工作", "gōngzuò", "công tác", "làm việc; công việc", {
        pos: "động từ",
        note: "“Công tác” – nhưng ở đây nghĩa là làm việc nói chung.",
        example: s("我姐姐工作很忙。", "Wǒ jiějie gōngzuò hěn máng.", "Chị tôi công việc rất bận."),
      }),
      w("忙", "máng", "mang", "bận", { pos: "tính từ", example: s("你忙吗？", "Nǐ máng ma?", "Bạn có bận không?") }),
      w("太", "tài", "thái", "quá, lắm", {
        pos: "phó từ",
        note: "不太 + tính từ = không … lắm: 不太忙 = không bận lắm.",
        example: s("我不太忙。", "Wǒ bú tài máng.", "Tôi không bận lắm."),
      }),
      w("还", "hái", "hoàn", "còn; vẫn; (还好) cũng ổn", {
        pos: "phó từ",
        note: "还好 = cũng ổn, tàm tạm – câu trả lời rất hay dùng.",
        example: s("工作还好，不太忙。", "Gōngzuò hái hǎo, bú tài máng.", "Công việc cũng ổn, không bận lắm."),
      }),
      w("对", "duì", "đối", "đúng", { pos: "tính từ", note: "Trả lời “đúng rồi!” = 对！", example: s("对，我是中国人。", "Duì, wǒ shì Zhōngguó rén.", "Đúng, tôi là người Trung Quốc.") }),
      w("喂", "wèi", "uy", "a lô", {
        pos: "thán từ",
        note: "Dùng khi gọi hoặc nghe điện thoại. Khi nghe máy, người ta hay đọc cao giọng thành wéi.",
        example: s("喂，你好！", "Wèi, nǐ hǎo!", "A lô, chào bạn!"),
      }),
      w("想", "xiǎng", "tưởng", "nhớ; nghĩ; muốn", {
        pos: "động từ",
        note: "“Tưởng” như “tưởng nhớ”. Bài này dùng nghĩa “nhớ”; bài 6 học nghĩa “muốn”.",
        example: s("我想你！", "Wǒ xiǎng nǐ!", "Mình nhớ bạn!"),
      }),
    ],
    dialogues: [
      {
        title: "Bạn là người nước nào?",
        scene: "Lớp tiếng Trung có sinh viên nhiều nước.",
        lines: [
          l("Minh", "你是哪国人？", "Nǐ shì nǎ guó rén?", "Bạn là người nước nào?"),
          l("Lan", "我是越南人。你是中国人吗？", "Wǒ shì Yuènán rén. Nǐ shì Zhōngguó rén ma?", "Mình là người Việt Nam. Bạn là người Trung Quốc à?"),
          l("Minh", "对，我是中国人。", "Duì, wǒ shì Zhōngguó rén.", "Đúng, mình là người Trung Quốc."),
          l("Lan", "她是谁？她也是中国人吗？", "Tā shì shéi? Tā yě shì Zhōngguó rén ma?", "Bạn kia là ai? Bạn ấy cũng là người Trung Quốc à?"),
          l("Minh", "她不是中国人，她是泰国人。", "Tā bú shì Zhōngguó rén, tā shì Tàiguó rén.", "Bạn ấy không phải người Trung Quốc, bạn ấy là người Thái Lan."),
        ],
      },
      {
        title: "Xem ảnh",
        scene: "Minh cho Lan xem ảnh trên điện thoại.",
        lines: [
          l("Lan", "这是谁？", "Zhè shì shéi?", "Đây là ai?"),
          l("Minh", "这是我姐姐。", "Zhè shì wǒ jiějie.", "Đây là chị gái mình."),
          l("Lan", "你姐姐是学生吗？", "Nǐ jiějie shì xuésheng ma?", "Chị bạn là sinh viên à?"),
          l("Minh", "不是，她是中文老师。她工作很忙。", "Bú shì, tā shì Zhōngwén lǎoshī. Tā gōngzuò hěn máng.", "Không, chị ấy là giáo viên tiếng Trung. Chị ấy làm việc rất bận."),
          l("Lan", "这是你的女朋友吗？", "Zhè shì nǐ de nǚpéngyou ma?", "Đây là bạn gái bạn à?"),
          l("Minh", "对！她是法国人。", "Duì! Tā shì Fǎguó rén.", "Đúng rồi! Cô ấy là người Pháp."),
        ],
      },
      {
        title: "Gọi điện cho chị gái",
        scene: "Buổi tối, Minh gọi điện cho chị gái.",
        lines: [
          l("Minh", "喂，姐姐，你好！", "Wèi, jiějie, nǐ hǎo!", "A lô, chị ơi, chào chị!"),
          l("Chị gái", "你好！你忙吗？", "Nǐ hǎo! Nǐ máng ma?", "Chào em! Em có bận không?"),
          l("Minh", "不太忙。你工作忙吗？", "Bú tài máng. Nǐ gōngzuò máng ma?", "Không bận lắm ạ. Công việc của chị có bận không?"),
          l("Chị gái", "还好。我想你！", "Hái hǎo. Wǒ xiǎng nǐ!", "Cũng ổn. Chị nhớ em!"),
          l("Minh", "我也想你！", "Wǒ yě xiǎng nǐ!", "Em cũng nhớ chị!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu chữ 是",
        pattern: "A + 是 + B",
        explanation: "是 nghĩa là “là”, nối hai danh từ hoặc đại từ. Chỉ dùng 是 trước danh từ, không dùng trước tính từ.",
        compareVi: "Giống “A là B” trong tiếng Việt. Nhưng “Tôi bận” là 我很忙, không phải 我是忙.",
        examples: [
          s("我是学生。", "Wǒ shì xuésheng.", "Tôi là sinh viên."),
          s("她是中文老师。", "Tā shì Zhōngwén lǎoshī.", "Cô ấy là giáo viên tiếng Trung."),
          s("我们是同学。", "Wǒmen shì tóngxué.", "Chúng tôi là bạn học."),
        ],
      },
      {
        title: "Trợ từ kết cấu 的",
        pattern: "Người sở hữu + 的 + Danh từ",
        explanation: "的 nối người sở hữu với vật hoặc người được sở hữu, nghĩa là “của”. Với người thân, bạn bè thường bỏ 的: 我姐姐, 我同学.",
        compareVi: "NGƯỢC với tiếng Việt! “Cô giáo của tôi” → 我的老师 (tôi + của + cô giáo). Mẹo: người sở hữu luôn đứng trước.",
        examples: [
          s("这是我的老师。", "Zhè shì wǒ de lǎoshī.", "Đây là cô giáo của tôi."),
          s("她是我的女朋友。", "Tā shì wǒ de nǚpéngyou.", "Cô ấy là bạn gái tôi."),
          s("她是我姐姐。", "Tā shì wǒ jiějie.", "Chị ấy là chị gái tôi."),
        ],
      },
      {
        title: "Câu hỏi có/không với 吗",
        pattern: "Câu trần thuật + 吗？",
        explanation: "Thêm 吗 vào cuối câu trần thuật để biến thành câu hỏi có/không. Trật tự từ giữ nguyên. Trả lời: 是 / 不是, 对, hoặc nhắc lại động từ, tính từ.",
        compareVi: "Giống hệt cách thêm “không?”, “à?” vào cuối câu tiếng Việt: Bạn bận → Bạn bận không?",
        examples: [
          s("你是中国人吗？", "Nǐ shì Zhōngguó rén ma?", "Bạn là người Trung Quốc à?"),
          s("你忙吗？", "Nǐ máng ma?", "Bạn có bận không?"),
          s("她是老师吗？", "Tā shì lǎoshī ma?", "Cô ấy là giáo viên à?"),
        ],
      },
      {
        title: "Hỏi với 哪 và 谁",
        pattern: "哪 + 国 + 人？ · … 是谁？",
        explanation: "哪 (nào) đứng trước danh từ để hỏi lựa chọn: 哪国人 = người nước nào. 谁 (ai) đứng đúng chỗ người cần hỏi. Câu đã có từ để hỏi thì không thêm 吗.",
        compareVi: "Tiếng Việt đặt “nào” SAU danh từ (nước nào), tiếng Trung đặt 哪 TRƯỚC (哪国). Ghép tên nước với 人 là thành “người nước đó”: 越南人.",
        examples: [s("你是哪国人？", "Nǐ shì nǎ guó rén?", "Bạn là người nước nào?"), s("这是谁？", "Zhè shì shéi?", "Đây là ai?")],
      },
    ],
    characters: [
      c("国", "guó", "quốc", "nước", "Báu vật (玉 ngọc) được bao bọc trong biên giới (囗) – đó là “quốc gia”.", "囗 (vi – vòng bao) + 玉 (ngọc)"),
      c("人", "rén", "nhân", "người", "Hình một người đang bước đi bằng hai chân."),
      c("中", "zhōng", "trung", "giữa", "Một mũi tên bắn xuyên qua chính “giữa” tấm bia."),
      c("的", "de", "đích", "của", "Cái muôi (勺) màu trắng (白) này là “của” ai?", "白 (bạch – trắng) + 勺 (chước – cái muôi)"),
      c("这", "zhè", "giá", "này", "Bước (辶) lại gần để đọc dòng chữ (文) “này”.", "辶 (sước – bước đi) + 文 (văn)"),
    ],
    arrange: [
      { vi: "Bạn là người nước nào?", tokens: ["你", "是", "哪", "国", "人"], pinyin: "Nǐ shì nǎ guó rén?" },
      { vi: "Đây là chị gái tôi.", tokens: ["这", "是", "我", "姐姐"], pinyin: "Zhè shì wǒ jiějie." },
      { vi: "Bạn có bận không?", tokens: ["你", "忙", "吗"], pinyin: "Nǐ máng ma?" },
      { vi: "Cô ấy là giáo viên tiếng Trung của tôi.", tokens: ["她", "是", "我的", "中文", "老师"], pinyin: "Tā shì wǒ de Zhōngwén lǎoshī." },
    ],
    culture: {
      title: "Tên các nước bằng chữ Hán",
      body:
        "Nhiều tên nước đọc theo Hán Việt rất quen: 中国 Trung Quốc, 越南 Việt Nam, 法国 Pháp (Pháp quốc), 泰国 Thái Lan (Thái quốc), 美国 Mỹ (Mỹ quốc), 英国 Anh (Anh quốc). Chỉ cần ghép tên nước với 人 là thành “người nước đó”: 法国人 = người Pháp.",
    },
  },

  /* ============================== BÀI 4 ============================== */
  {
    kind: "hsk",
    slug: "bai-4-gia-dinh",
    number: 4,
    hsk3: { level: 1, lesson: 4 },
    title: "Gia đình tôi",
    titleZh: "我家有四口人",
    titlePinyin: "Wǒ jiā yǒu sì kǒu rén",
    description: "Đếm số, hỏi tuổi và giới thiệu các thành viên trong gia đình.",
    goals: ["Đếm số từ 0 đến hàng nghìn", "Hỏi tuổi người lớn và trẻ em", "Giới thiệu gia đình với 有 / 没有 và lượng từ"],
    icon: "家",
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
      w("零", "líng", "linh", "số không", { pos: "số từ", note: "“Linh” như “một trăm linh năm”: 一百零五 = 105." }),
      w("百", "bǎi", "bách", "trăm", { pos: "số từ", note: "“Bách” như “bách khoa”. 三百 = 300." }),
      w("千", "qiān", "thiên", "nghìn", { pos: "số từ", note: "“Thiên” như “thiên lý” (nghìn dặm). 一千 = 1000." }),
      w("两", "liǎng", "lưỡng", "hai (dùng khi đếm số lượng)", {
        pos: "số từ",
        note: "Đếm số lượng dùng 两: 两个人, không nói 二个人. 两百, 两千 cũng hay dùng.",
        example: s("我有两个妹妹。", "Wǒ yǒu liǎng gè mèimei.", "Tôi có hai em gái."),
      }),
      w("多少", "duōshao", "đa thiểu", "bao nhiêu", {
        pos: "đại từ",
        note: "“Đa thiểu” = nhiều ít. Hỏi số lớn, có thể không cần lượng từ.",
        example: s("您有多少学生？", "Nín yǒu duōshao xuésheng?", "Cô có bao nhiêu học trò ạ?"),
      }),
      w("岁", "suì", "tuế", "tuổi", { pos: "lượng từ", note: "“Tuế” như “tuế nguyệt”, “vạn tuế”.", example: s("我二十岁。", "Wǒ èrshí suì.", "Tôi hai mươi tuổi.") }),
      w("今年", "jīnnián", "kim niên", "năm nay", { pos: "danh từ", note: "今 “kim” = nay (như “kim cổ”), 年 “niên” = năm." }),
      w("多", "duō", "đa", "nhiều; (多 + tính từ) bao …", {
        pos: "tính từ",
        note: "“Đa” như “đa số”. 多大 = lớn bao nhiêu → hỏi tuổi.",
        example: s("你今年多大？", "Nǐ jīnnián duō dà?", "Năm nay bạn bao nhiêu tuổi?"),
      }),
      w("大", "dà", "đại", "to, lớn; (tuổi) lớn", { pos: "tính từ", note: "“Đại” như “đại học”, “vĩ đại”.", example: s("他的家很大。", "Tā de jiā hěn dà.", "Nhà anh ấy rất to.") }),
      w("家", "jiā", "gia", "nhà, gia đình", { pos: "danh từ", note: "“Gia” như “gia đình”." }),
      w("有", "yǒu", "hữu", "có", { pos: "động từ", note: "“Hữu” như “sở hữu”.", example: s("我有一个哥哥。", "Wǒ yǒu yí gè gēge.", "Tôi có một anh trai.") }),
      w("没有", "méiyǒu", "một hữu", "không có", { pos: "động từ", note: "Phủ định của 有 luôn là 没有, KHÔNG dùng 不有." }),
      w("几", "jǐ", "kỷ", "mấy", { pos: "đại từ", example: s("你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà bạn có mấy người?") }),
      w("口", "kǒu", "khẩu", "miệng; (lượng từ đếm người trong nhà)", { pos: "lượng từ", note: "“Khẩu” như “nhân khẩu” – đếm số miệng ăn trong nhà." }),
      w("个", "gè", "cá", "(lượng từ chung) cái, chiếc, người", { pos: "lượng từ", note: "Lượng từ dùng nhiều nhất, đứng giữa số và danh từ: 一个人." }),
      w("爸爸", "bàba", "bá bá", "bố, ba", { pos: "danh từ" }),
      w("妈妈", "māma", "ma ma", "mẹ, má", { pos: "danh từ", note: "Đọc “māma” gần giống “má” tiếng Việt!" }),
      w("哥哥", "gēge", "ca ca", "anh trai", { pos: "danh từ", note: "“Ca ca” – quen thuộc qua phim cổ trang." }),
      w("妹妹", "mèimei", "muội muội", "em gái", { pos: "danh từ" }),
      w("孩子", "háizi", "hài tử", "con, đứa trẻ", { pos: "danh từ", note: "“Hài” như “hài nhi”." }),
      w("儿子", "érzi", "nhi tử", "con trai", { pos: "danh từ", note: "儿 “nhi” như “nhi đồng” + 子 “tử” (con)." }),
      w("女儿", "nǚ'ér", "nữ nhi", "con gái", { pos: "danh từ", note: "“Nữ nhi” – con gái." }),
      w("他", "tā", "tha", "anh ấy, ông ấy", { pos: "đại từ", note: "他 và 她 đọc giống hệt nhau, chỉ khác bộ: 亻(người) và 女 (nữ).", example: s("他八岁。", "Tā bā suì.", "Cậu ấy tám tuổi.") }),
      w("和", "hé", "hoà", "và, với", { pos: "liên từ", example: s("爸爸和妈妈", "bàba hé māma", "bố và mẹ") }),
      w("呢", "ne", "ni", "(trợ từ) còn … thì sao?", { pos: "trợ từ", example: s("我二十岁，你呢？", "Wǒ èrshí suì, nǐ ne?", "Mình hai mươi tuổi, còn bạn?") }),
    ],
    dialogues: [
      {
        title: "Nhà bạn có mấy người?",
        lines: [
          l("Minh", "你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà bạn có mấy người?"),
          l("Lan", "我家有四口人：爸爸、妈妈、哥哥和我。你呢？", "Wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ. Nǐ ne?", "Nhà mình có bốn người: bố, mẹ, anh trai và mình. Còn bạn?"),
          l("Minh", "我家有五口人。我有一个姐姐和两个妹妹。", "Wǒ jiā yǒu wǔ kǒu rén. Wǒ yǒu yí gè jiějie hé liǎng gè mèimei.", "Nhà mình có năm người. Mình có một chị gái và hai em gái."),
          l("Lan", "你有哥哥吗？", "Nǐ yǒu gēge ma?", "Bạn có anh trai không?"),
          l("Minh", "我没有哥哥。", "Wǒ méiyǒu gēge.", "Mình không có anh trai."),
        ],
      },
      {
        title: "Bạn bao nhiêu tuổi?",
        lines: [
          l("Minh", "你今年多大？", "Nǐ jīnnián duō dà?", "Năm nay bạn bao nhiêu tuổi?"),
          l("Lan", "我今年二十岁。你呢？", "Wǒ jīnnián èrshí suì. Nǐ ne?", "Năm nay mình hai mươi tuổi. Còn bạn?"),
          l("Minh", "我二十一岁。我姐姐二十五岁。", "Wǒ èrshíyī suì. Wǒ jiějie èrshíwǔ suì.", "Mình hai mươi mốt tuổi. Chị mình hai mươi lăm tuổi."),
        ],
      },
      {
        title: "Gia đình cô Lý",
        scene: "Cô Lý cho Lan xem ảnh gia đình.",
        lines: [
          l("Lan", "老师，这是您的孩子吗？", "Lǎoshī, zhè shì nín de háizi ma?", "Cô ơi, đây là con của cô ạ?"),
          l("Cô Lý", "对，我有两个孩子，一个儿子，一个女儿。", "Duì, wǒ yǒu liǎng gè háizi, yí gè érzi, yí gè nǚ'ér.", "Đúng rồi, cô có hai con, một con trai, một con gái."),
          l("Lan", "您儿子几岁？", "Nín érzi jǐ suì?", "Con trai cô mấy tuổi ạ?"),
          l("Cô Lý", "他八岁。我女儿六岁。", "Tā bā suì. Wǒ nǚ'ér liù suì.", "Cháu tám tuổi. Con gái cô sáu tuổi."),
          l("Lan", "老师，您有多少学生？", "Lǎoshī, nín yǒu duōshao xuésheng?", "Cô ơi, cô có bao nhiêu học trò ạ?"),
          l("Cô Lý", "我有一百二十个学生！", "Wǒ yǒu yìbǎi èrshí gè xuésheng!", "Cô có một trăm hai mươi học trò!"),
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
          s("你有姐姐吗？", "Nǐ yǒu jiějie ma?", "Bạn có chị gái không?"),
        ],
      },
      {
        title: "Cách nói số",
        pattern: "Số chục + 十 + Số đơn vị · … 百 · … 千",
        explanation:
          "Ghép số giống tiếng Việt: 十一 = 11, 二十 = 20, 九十九 = 99. Hàng trăm, nghìn dùng 百, 千: 一百 = 100, 三百五十 = 350, 两千 = 2000. Số 0 ở giữa đọc là 零: 一百零五 = 105.",
        compareVi: "Dễ hơn tiếng Việt vì không có “mốt”, “lăm”, “tư”: 21 = 二十一, 25 = 二十五. 零 giống chữ “linh” trong “một trăm linh năm”.",
        examples: [s("二十五", "èrshíwǔ", "hai mươi lăm"), s("一百零五", "yìbǎi líng wǔ", "một trăm linh năm"), s("两千", "liǎngqiān", "hai nghìn")],
      },
      {
        title: "Hỏi lại với 呢",
        pattern: "…，你呢？",
        explanation: "Đặt 呢 sau danh từ hoặc đại từ để hỏi lại đúng câu hỏi vừa nói: “còn … thì sao?”.",
        compareVi: "Như “Còn bạn?” trong tiếng Việt.",
        examples: [
          s("我二十岁，你呢？", "Wǒ èrshí suì, nǐ ne?", "Mình hai mươi tuổi, còn bạn?"),
          s("我有一个哥哥，你呢？", "Wǒ yǒu yí gè gēge, nǐ ne?", "Mình có một anh trai, còn bạn?"),
        ],
      },
      {
        title: "Số + Lượng từ + Danh từ",
        pattern: "Số / 几 + 个 / 口 + Danh từ",
        explanation:
          "Giữa số và danh từ bắt buộc có lượng từ. 个 dùng chung nhất; 口 dùng khi đếm người trong gia đình. Đếm “hai” thì dùng 两, không dùng 二. Hỏi số lượng nhỏ (dưới 10) dùng 几 + lượng từ; số lớn dùng 多少.",
        compareVi: "Tiếng Việt cũng có loại từ: “một NGƯỜI bạn”. Nhưng tiếng Trung không được bỏ: phải nói 一个孩子, không nói 一孩子.",
        examples: [
          s("我家有五口人。", "Wǒ jiā yǒu wǔ kǒu rén.", "Nhà tôi có năm người."),
          s("我有两个妹妹。", "Wǒ yǒu liǎng gè mèimei.", "Tôi có hai em gái."),
          s("你有几个孩子？", "Nǐ yǒu jǐ gè háizi?", "Bạn có mấy con?"),
        ],
      },
      {
        title: "Hỏi tuổi: 多大 và 几岁",
        pattern: "你 (今年) + 多大？ / 几岁？",
        explanation:
          "多大 dùng hỏi người lớn hoặc người ngang tuổi. 几岁 dùng hỏi trẻ em (thường dưới 10 tuổi). Nói tuổi không cần 是: 我二十岁. Khi phủ định thì dùng 不是: 他不是八岁.",
        compareVi: "Như tiếng Việt phân biệt “bao nhiêu tuổi” và “mấy tuổi” khi hỏi trẻ con, và cũng nói “Tôi hai mươi tuổi” không có “là”.",
        examples: [
          s("你今年多大？", "Nǐ jīnnián duō dà?", "Năm nay bạn bao nhiêu tuổi?"),
          s("你几岁？", "Nǐ jǐ suì?", "Em mấy tuổi?"),
          s("他不是七岁，他八岁。", "Tā bú shì qī suì, tā bā suì.", "Cậu ấy không phải bảy tuổi, cậu ấy tám tuổi."),
        ],
      },
    ],
    characters: [
      c("家", "jiā", "gia", "nhà", "Dưới mái nhà (宀) có nuôi con lợn (豕) – ngày xưa nhà có lợn mới là một “gia đình” đủ đầy.", "宀 (miên – mái nhà) + 豕 (thỉ – con lợn)"),
      c("有", "yǒu", "hữu", "có", "Bàn tay (𠂇) cầm miếng thịt (月) – là “có” cái ăn.", "𠂇 (bàn tay) + 月 (nhục – thịt)"),
      c("口", "kǒu", "khẩu", "miệng", "Hình cái miệng đang mở."),
      c("妈", "mā", "ma", "mẹ", "Người phụ nữ (女) có âm đọc như 马 mǎ – là “mẹ” (mā).", "女 (nữ) + 马 (mã – gợi âm)"),
      c("十", "shí", "thập", "mười", "Một nét ngang cắt một nét dọc – như mười ngón tay đan chéo."),
    ],
    arrange: [
      { vi: "Nhà bạn có mấy người?", tokens: ["你", "家", "有", "几", "口", "人"], pinyin: "Nǐ jiā yǒu jǐ kǒu rén?" },
      { vi: "Tôi không có anh trai.", tokens: ["我", "没有", "哥哥"], pinyin: "Wǒ méiyǒu gēge." },
      { vi: "Tôi có hai em gái.", tokens: ["我", "有", "两个", "妹妹"], pinyin: "Wǒ yǒu liǎng gè mèimei." },
      { vi: "Năm nay bạn bao nhiêu tuổi?", tokens: ["你", "今年", "多大"], pinyin: "Nǐ jīnnián duō dà?" },
    ],
    culture: {
      title: "Con số may mắn",
      body:
        "Người Trung Quốc rất thích số 8 (八 bā) vì gần âm 发 fā (phát tài), và số 6 (六 liù) tượng trưng cho suôn sẻ. Số 4 (四 sì) bị kiêng vì gần âm 死 sǐ (chết). Đặc biệt, người Trung Quốc ra hiệu các số từ 1 đến 10 chỉ bằng MỘT bàn tay – rất khác người Việt!",
    },
  },

  /* ============================== BÀI 5 ============================== */
  {
    kind: "hsk",
    slug: "bai-5-ngay-nghi",
    number: 5,
    hsk3: { level: 1, lesson: 5 },
    title: "Ngày nghỉ",
    titleZh: "今天星期六",
    titlePinyin: "Jīntiān xīngqīliù",
    description: "Nói ngày, tháng, thứ trong tuần và kể chuyện ngày nghỉ: nấu ăn, món mình thích, đồ mới mua.",
    goals: ["Hỏi và nói ngày, tháng, thứ", "Nói mình biết làm gì với 会", "Nói điều mình thích với 喜欢"],
    icon: "休",
    words: [
      w("今天", "jīntiān", "kim thiên", "hôm nay", { pos: "danh từ", example: s("今天几号？", "Jīntiān jǐ hào?", "Hôm nay ngày mấy?") }),
      w("月", "yuè", "nguyệt", "tháng; mặt trăng", { pos: "danh từ", note: "Tháng = số + 月: 一月 tháng 1 … 十二月 tháng 12." }),
      w("号", "hào", "hiệu", "ngày (trong tháng)", { pos: "danh từ", note: "Văn nói dùng 号, văn viết dùng 日 rì.", example: s("今天十月十八号。", "Jīntiān shí yuè shíbā hào.", "Hôm nay ngày 18 tháng 10.") }),
      w("日", "rì", "nhật", "ngày (văn viết); mặt trời", { pos: "danh từ", note: "Văn viết: 十月一日; văn nói: 十月一号.", example: s("十月一日", "shí yuè yī rì", "ngày 1 tháng 10") }),
      w("星期", "xīngqī", "tinh kỳ", "tuần, thứ", {
        pos: "danh từ",
        note: "星期一 = thứ Hai … 星期六 = thứ Bảy. Chú ý: thứ Hai là 星期一 – lệch một số so với tiếng Việt!",
        example: s("今天星期几？", "Jīntiān xīngqī jǐ?", "Hôm nay thứ mấy?"),
      }),
      w("星期天", "xīngqītiān", "tinh kỳ thiên", "Chủ nhật", { pos: "danh từ", note: "Văn nói hay dùng 星期天." }),
      w("星期日", "xīngqīrì", "tinh kỳ nhật", "Chủ nhật", { pos: "danh từ", note: "Cách viết trang trọng của 星期天, hay gặp trên lịch, biển báo." }),
      w("休息", "xiūxi", "hưu tức", "nghỉ ngơi", { pos: "động từ", note: "“Hưu” như trong “nghỉ hưu”.", example: s("今天我休息。", "Jīntiān wǒ xiūxi.", "Hôm nay tôi nghỉ.") }),
      w("下班", "xiàbān", "hạ ban", "tan làm", {
        pos: "động từ",
        note: "下 hạ = xuống, 班 ban = ca làm → hết ca, tan làm.",
        example: s("我妈妈下班做饭。", "Wǒ māma xiàbān zuò fàn.", "Mẹ tôi tan làm về là nấu cơm."),
      }),
      w("做", "zuò", "tố", "làm", { pos: "động từ", example: s("你做什么工作？", "Nǐ zuò shénme gōngzuò?", "Bạn làm nghề gì?") }),
      w("做饭", "zuò fàn", "tố phạn", "nấu cơm, nấu ăn", { note: "饭 phạn = cơm (như “phạn điếm” = quán cơm).", example: s("你会做饭吗？", "Nǐ huì zuò fàn ma?", "Bạn biết nấu ăn không?") }),
      w("会", "huì", "hội", "biết (làm gì); sẽ", { pos: "động từ năng nguyện", note: "Bài này dùng nghĩa “biết” (nhờ học mà biết): 会做饭 = biết nấu ăn." }),
      w("饺子", "jiǎozi", "giảo tử", "sủi cảo, bánh chẻo", { pos: "danh từ", note: "Món không thể thiếu dịp Tết ở miền Bắc Trung Quốc." }),
      w("面条儿", "miàntiáor", "diện điều nhi", "mì sợi", { pos: "danh từ", note: "面 = bột mì, 条 = sợi. 儿 ở cuối đọc cuộn lưỡi -r, không thành âm riêng." }),
      w("菜", "cài", "thái", "món ăn; rau", { pos: "danh từ", example: s("我很喜欢中国菜。", "Wǒ hěn xǐhuan Zhōngguó cài.", "Tôi rất thích món ăn Trung Quốc.") }),
      w("一些", "yìxiē", "nhất ta", "một ít, một vài", { pos: "lượng từ", note: "些 = vài, ít. 一些菜 = vài món.", example: s("我做一些饺子。", "Wǒ zuò yìxiē jiǎozi.", "Tôi làm một ít sủi cảo.") }),
      w("喜欢", "xǐhuan", "hỉ hoan", "thích", { pos: "động từ", note: "“Hỉ hoan” – hoan hỉ, vui thích." }),
      w("新", "xīn", "tân", "mới", { pos: "tính từ", note: "“Tân” như “tân binh”, “tân thời”.", example: s("这是我的新电脑。", "Zhè shì wǒ de xīn diànnǎo.", "Đây là máy tính mới của tôi.") }),
      w("电脑", "diànnǎo", "điện não", "máy tính", { pos: "danh từ", note: "“Bộ não điện”." }),
      w("它", "tā", "tha", "nó (con vật, đồ vật)", { pos: "đại từ", note: "Cùng âm tā với 他 (anh ấy), 她 (cô ấy)." }),
      w("好看", "hǎokàn", "hảo khán", "đẹp, hay (để xem)", { pos: "tính từ", note: "好 tốt + 看 xem → nhìn thấy đẹp. Phim hay cũng gọi là 好看." }),
      w("真", "zhēn", "chân", "thật, thật là", { pos: "phó từ", note: "“Chân” như “chân thật”.", example: s("真好看！", "Zhēn hǎokàn!", "Đẹp thật!") }),
    ],
    dialogues: [
      {
        title: "Hôm nay thứ mấy?",
        lines: [
          l("Lan", "今天几月几号？", "Jīntiān jǐ yuè jǐ hào?", "Hôm nay ngày mấy tháng mấy?"),
          l("Minh", "今天十月十八号。", "Jīntiān shí yuè shíbā hào.", "Hôm nay ngày 18 tháng 10."),
          l("Lan", "今天星期几？", "Jīntiān xīngqī jǐ?", "Hôm nay thứ mấy?"),
          l("Minh", "今天星期六。你今天休息吗？", "Jīntiān xīngqīliù. Nǐ jīntiān xiūxi ma?", "Hôm nay thứ Bảy. Hôm nay bạn nghỉ không?"),
          l("Lan", "我今天休息。", "Wǒ jīntiān xiūxi.", "Hôm nay mình nghỉ."),
        ],
      },
      {
        title: "Bạn biết nấu ăn không?",
        lines: [
          l("Minh", "你会做饭吗？", "Nǐ huì zuò fàn ma?", "Bạn biết nấu ăn không?"),
          l("Lan", "会！我会做越南菜。你呢？", "Huì! Wǒ huì zuò Yuènán cài. Nǐ ne?", "Biết chứ! Mình biết nấu món Việt. Còn bạn?"),
          l("Minh", "我不会。我妈妈下班做饭，她会做很多菜。", "Wǒ bú huì. Wǒ māma xiàbān zuò fàn, tā huì zuò hěn duō cài.", "Mình không biết. Mẹ mình tan làm về là nấu cơm, mẹ biết nấu nhiều món lắm."),
          l("Lan", "你喜欢饺子吗？", "Nǐ xǐhuan jiǎozi ma?", "Bạn thích sủi cảo không?"),
          l("Minh", "很喜欢！我也喜欢面条儿。", "Hěn xǐhuan! Wǒ yě xǐhuan miàntiáor.", "Rất thích! Mình cũng thích mì."),
          l("Lan", "星期天我们做一些饺子，好吗？", "Xīngqītiān wǒmen zuò yìxiē jiǎozi, hǎo ma?", "Chủ nhật bọn mình làm ít sủi cảo nhé?"),
          l("Minh", "好！", "Hǎo!", "Được!"),
        ],
      },
      {
        title: "Máy tính mới",
        lines: [
          l("Lan", "这是你的电脑吗？", "Zhè shì nǐ de diànnǎo ma?", "Đây là máy tính của bạn à?"),
          l("Minh", "对，这是我的新电脑。", "Duì, zhè shì wǒ de xīn diànnǎo.", "Đúng rồi, đây là máy tính mới của mình."),
          l("Lan", "真好看！", "Zhēn hǎokàn!", "Đẹp thật!"),
          l("Minh", "我也很喜欢它。", "Wǒ yě hěn xǐhuan tā.", "Mình cũng rất thích nó."),
        ],
      },
    ],
    grammar: [
      {
        title: "Cách nói thời gian (1): tháng, ngày, thứ",
        pattern: "… 月 + … 号 + 星期 …",
        explanation:
          "Tháng = số + 月 (一月 … 十二月). Ngày = số + 号 (văn nói) hoặc 日 (văn viết). Thứ = 星期 + số (星期一 = thứ Hai … 星期六 = thứ Bảy); Chủ nhật = 星期天 / 星期日. Thứ tự luôn từ lớn đến nhỏ: tháng → ngày → thứ.",
        compareVi: "Ngược tiếng Việt (thứ → ngày → tháng): “Thứ Bảy, ngày 18 tháng 10” = 十月十八号星期六. Chú ý: thứ Hai là 星期一 – số lệch một so với tiếng Việt.",
        examples: [
          s("今天十月十八号。", "Jīntiān shí yuè shíbā hào.", "Hôm nay ngày 18 tháng 10."),
          s("十月一日", "shí yuè yī rì", "ngày 1 tháng 10 (văn viết)"),
          s("今天星期六。", "Jīntiān xīngqīliù.", "Hôm nay thứ Bảy."),
        ],
      },
      {
        title: "Câu vị ngữ danh từ",
        pattern: "Chủ ngữ + Ngày / Thứ / Tuổi",
        explanation: "Khi nói ngày tháng, thứ, tuổi, danh từ hoặc cụm số làm luôn vị ngữ, không cần 是. Khi phủ định thì phải thêm 不是.",
        compareVi: "Như tiếng Việt: “Hôm nay thứ Bảy”, “Em gái tôi sáu tuổi” – không cần “là”.",
        examples: [
          s("今天星期六。", "Jīntiān xīngqīliù.", "Hôm nay thứ Bảy."),
          s("我妹妹六岁。", "Wǒ mèimei liù suì.", "Em gái tôi sáu tuổi."),
          s("今天不是星期天。", "Jīntiān bú shì xīngqītiān.", "Hôm nay không phải Chủ nhật."),
        ],
      },
      {
        title: "Động từ năng nguyện 会",
        pattern: "Chủ ngữ + 会 / 不会 + Động từ",
        explanation: "会 = biết (làm gì nhờ học, luyện mà biết): 会做饭 = biết nấu ăn. Phủ định là 不会. Trả lời ngắn: 会 / 不会.",
        compareVi: "Giống “biết” trong “biết nấu ăn”, “biết bơi”. 会 còn nghĩa “sẽ”, sẽ học sau.",
        examples: [
          s("我会做饭。", "Wǒ huì zuò fàn.", "Tôi biết nấu ăn."),
          s("你会做饺子吗？", "Nǐ huì zuò jiǎozi ma?", "Bạn biết làm sủi cảo không?"),
          s("我不会做面条儿。", "Wǒ bú huì zuò miàntiáor.", "Tôi không biết làm mì."),
        ],
      },
      {
        title: "Nói sở thích: 喜欢",
        pattern: "Chủ ngữ + (很) 喜欢 + Danh từ / Động từ",
        explanation: "喜欢 đi với danh từ (喜欢饺子) hoặc động từ (喜欢做饭). Thêm 很 để nhấn mạnh; phủ định là 不喜欢.",
        compareVi: "Giống “thích” trong tiếng Việt: 我很喜欢中国菜 = Tôi rất thích món Trung Quốc.",
        examples: [
          s("我很喜欢中国菜。", "Wǒ hěn xǐhuan Zhōngguó cài.", "Tôi rất thích món ăn Trung Quốc."),
          s("我妈妈喜欢做饭。", "Wǒ māma xǐhuan zuò fàn.", "Mẹ tôi thích nấu ăn."),
        ],
      },
    ],
    characters: [
      c("月", "yuè", "nguyệt", "trăng, tháng", "Hình vầng trăng khuyết – mỗi tháng trăng tròn một lần."),
      c("日", "rì", "nhật", "mặt trời, ngày", "Hình mặt trời với một vệt sáng ở giữa."),
      c("天", "tiān", "thiên", "trời, ngày", "Phía trên người lớn (大) còn một tầng (一) – đó là “trời”.", "一 + 大 (đại)"),
      c("休", "xiū", "hưu", "nghỉ", "Một người (亻) dựa lưng vào gốc cây (木) – đang “nghỉ ngơi”.", "亻(nhân đứng) + 木 (mộc – cây)"),
      c("菜", "cài", "thái", "rau, món ăn", "Cây cỏ (艹) được tay hái (采) về làm “rau”, nấu thành “món ăn”.", "艹 (thảo) + 采 (thái – hái)"),
    ],
    arrange: [
      { vi: "Hôm nay thứ mấy?", tokens: ["今天", "星期", "几"], pinyin: "Jīntiān xīngqī jǐ?" },
      { vi: "Bạn biết nấu ăn không?", tokens: ["你", "会", "做饭", "吗"], pinyin: "Nǐ huì zuò fàn ma?" },
      { vi: "Tôi rất thích món ăn Trung Quốc.", tokens: ["我", "很", "喜欢", "中国", "菜"], pinyin: "Wǒ hěn xǐhuan Zhōngguó cài." },
      { vi: "Hôm nay tôi nghỉ.", tokens: ["今天", "我", "休息"], pinyin: "Jīntiān wǒ xiūxi." },
    ],
    culture: {
      title: "Những ngày lễ giống Việt Nam",
      body:
        "Người Trung Quốc cũng ăn Tết Nguyên đán (春节 Chūnjié) theo âm lịch – miền Bắc nhất định phải gói 饺子 – và Tết Trung thu (中秋节 Zhōngqiūjié) với bánh trung thu. Quốc khánh Trung Quốc là ngày 1/10 (十月一日), được nghỉ cả tuần – gọi là “Tuần lễ vàng”.",
    },
  },
];
