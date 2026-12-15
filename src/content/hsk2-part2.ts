import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

/** HSK 2 · Chặng 5 – Kết nối (Bài 17–20) */
export const hsk2Part2: HskLesson[] = [
  /* ============================== BÀI 17 ============================== */
  {
    kind: "hsk",
    slug: "bai-17-suc-khoe",
    number: 17,
    title: "Sức khoẻ",
    titleZh: "你怎么了？",
    titlePinyin: "Nǐ zěnme le?",
    description: "Hỏi thăm khi ai đó ốm, khuyên nghỉ ngơi, nói nguyên nhân và kết quả.",
    goals: ["Hỏi thăm sức khoẻ: 你怎么了？", "Nói “vì… nên…” với 因为…所以…", "Nói việc đã xảy ra với 了, khuyên can với 别"],
    icon: "药",
    words: [
      w("生病", "shēngbìng", "sinh bệnh", "bị ốm", { pos: "động từ", note: "“Sinh bệnh” – sinh ra bệnh, tức bị ốm." }),
      w("药", "yào", "dược", "thuốc", { pos: "danh từ", note: "“Dược” như “dược phẩm”. Uống thuốc là 吃药 (ăn thuốc)." }),
      w("眼睛", "yǎnjing", "nhãn tình", "mắt", { pos: "danh từ", note: "“Nhãn” như “nhãn khoa”." }),
      w("了", "le", "liễu", "rồi (đã xảy ra)", {
        pos: "trợ từ",
        note: "Đặt sau động từ hoặc cuối câu để nói việc đã xảy ra, đã thay đổi.",
        example: s("我生病了。", "Wǒ shēngbìng le.", "Tôi bị ốm rồi."),
      }),
      w("已经", "yǐjīng", "dĩ kinh", "đã", { pos: "phó từ", note: "Thường đi với 了: 已经…了 = đã… rồi." }),
      w("因为", "yīnwèi", "nhân vị", "bởi vì", { pos: "liên từ", note: "“Nhân” như “nguyên nhân”." }),
      w("所以", "suǒyǐ", "sở dĩ", "cho nên", { pos: "liên từ", note: "Bẫy: tiếng Việt nói “sở dĩ… là vì…” (kết quả trước, lý do sau). 所以 thì đứng sau lý do, nghĩa là “cho nên”." }),
      w("为什么", "wèishénme", "vị thập ma", "tại sao", { pos: "đại từ", note: "为 = vì, 什么 = cái gì: “vì cái gì?”." }),
      w("希望", "xīwàng", "hi vọng", "hi vọng, mong", { pos: "động từ", note: "“Hi vọng” – giống hệt tiếng Việt." }),
      w("别", "bié", "biệt", "đừng", { pos: "phó từ", example: s("别喝了！", "Bié hē le!", "Đừng uống nữa!") }),
      w("吧", "ba", "ba", "nhé, đi (đề nghị)", { pos: "trợ từ", note: "Cuối câu đề nghị: 我们走吧 = Chúng mình đi thôi." }),
      w("牛奶", "niúnǎi", "ngưu nãi", "sữa bò", { pos: "danh từ", note: "牛 ngưu = bò, 奶 nãi = sữa." }),
      w("鸡蛋", "jīdàn", "kê đản", "trứng gà", { pos: "danh từ", note: "鸡 kê = gà, 蛋 đản = trứng." }),
    ],
    dialogues: [
      {
        title: "Bạn sao vậy?",
        lines: [
          l("Lan", "你怎么了？", "Nǐ zěnme le?", "Bạn sao vậy?"),
          l("Minh", "我生病了。", "Wǒ shēngbìng le.", "Mình bị ốm rồi."),
          l("Lan", "你吃药了吗？", "Nǐ chī yào le ma?", "Bạn uống thuốc chưa?"),
          l("Minh", "已经吃了。", "Yǐjīng chī le.", "Uống rồi."),
          l("Lan", "你别去上班了，在家休息吧。", "Nǐ bié qù shàngbān le, zài jiā xiūxi ba.", "Bạn đừng đi làm nữa, ở nhà nghỉ đi."),
          l("Minh", "好，谢谢你。", "Hǎo, xièxie nǐ.", "Ừ, cảm ơn bạn."),
        ],
      },
      {
        title: "Tại sao không uống sữa?",
        lines: [
          l("Mẹ", "你为什么不喝牛奶？", "Nǐ wèishénme bù hē niúnǎi?", "Sao con không uống sữa?"),
          l("Minh", "因为我不喜欢喝牛奶。", "Yīnwèi wǒ bù xǐhuan hē niúnǎi.", "Vì con không thích uống sữa."),
          l("Mẹ", "那你吃一个鸡蛋吧。", "Nà nǐ chī yí ge jīdàn ba.", "Thế con ăn một quả trứng nhé."),
          l("Minh", "好吧。", "Hǎo ba.", "Vâng ạ."),
          l("Mẹ", "你生病了，所以要多吃饭。", "Nǐ shēngbìng le, suǒyǐ yào duō chī fàn.", "Con đang ốm, nên phải ăn nhiều vào."),
        ],
      },
    ],
    grammar: [
      {
        title: "因为 … 所以 …: vì … nên …",
        pattern: "因为 + Nguyên nhân，所以 + Kết quả",
        explanation: "Có thể dùng cả hai vế, hoặc chỉ một vế 因为 hay 所以.",
        compareVi: "Giống hệt “vì… nên…” trong tiếng Việt.",
        examples: [
          s("因为下雨，所以我不去。", "Yīnwèi xià yǔ, suǒyǐ wǒ bú qù.", "Vì trời mưa nên tôi không đi."),
          s("因为他生病了，所以没去学校。", "Yīnwèi tā shēngbìng le, suǒyǐ méi qù xuéxiào.", "Vì bị ốm nên cậu ấy không đến trường."),
        ],
      },
      {
        title: "别 + động từ: đừng",
        pattern: "(Chủ ngữ +) 别 + Động từ (+ 了)",
        explanation: "Dùng để khuyên hoặc cấm. Thêm 了 cuối câu = “đừng… nữa”.",
        compareVi: "别 = “đừng”, cùng vị trí với tiếng Việt.",
        examples: [s("你别去。", "Nǐ bié qù.", "Bạn đừng đi."), s("别喝了！", "Bié hē le!", "Đừng uống nữa!")],
      },
      {
        title: "了 và 已经 … 了: đã … rồi",
        pattern: "(已经 +) Động từ + 了",
        explanation: "了 cho biết việc đã xảy ra. Phủ định dùng 没 và bỏ 了: 我没吃药 (tôi chưa uống thuốc).",
        compareVi: "了 cuối câu rất giống “rồi”: 我吃药了 = Tôi uống thuốc rồi.",
        examples: [s("我吃药了。", "Wǒ chī yào le.", "Tôi uống thuốc rồi."), s("他已经回家了。", "Tā yǐjīng huí jiā le.", "Anh ấy đã về nhà rồi.")],
      },
    ],
    characters: [
      c("病", "bìng", "bệnh", "bệnh", "Bộ 疒 trông như người nằm trên giường bệnh – mọi chữ về bệnh tật đều có bộ này.", "疒 (nạch – bệnh tật) + 丙 (bính)"),
      c("药", "yào", "dược", "thuốc", "Thuốc ngày xưa làm từ cỏ cây (艹) – thảo dược.", "艹 (thảo – cỏ) + 约 (ước)"),
      c("眼", "yǎn", "nhãn", "mắt", "Có bộ mục (目) – hình con mắt dựng đứng.", "目 (mục – mắt) + 艮 (cấn)"),
      c("别", "bié", "biệt", "đừng; chia tay", "Dùng dao (刂) tách ra – chia biệt.", "另 + 刂 (đao – con dao)"),
      c("奶", "nǎi", "nãi", "sữa", "Người phụ nữ (女) cho con bú – sữa.", "女 (nữ) + 乃 (nãi)"),
    ],
    arrange: [
      { vi: "Bạn sao vậy?", tokens: ["你", "怎么", "了"], pinyin: "Nǐ zěnme le?" },
      { vi: "Tôi đã uống thuốc rồi.", tokens: ["我", "已经", "吃", "药", "了"], pinyin: "Wǒ yǐjīng chī yào le." },
      { vi: "Bạn đừng đi làm nữa.", tokens: ["你", "别", "去", "上班", "了"], pinyin: "Nǐ bié qù shàngbān le." },
      { vi: "Vì trời mưa nên tôi không đi.", tokens: ["因为", "下雨", "所以", "我", "不去"], pinyin: "Yīnwèi xià yǔ, suǒyǐ wǒ bú qù." },
    ],
    culture: {
      title: "“Uống nhiều nước nóng vào”",
      body:
        "Ốm, mệt hay đau bụng, người Trung Quốc đều khuyên nhau: 多喝热水 duō hē rè shuǐ, “uống nhiều nước nóng vào”. Câu này phổ biến đến mức thành câu đùa trên mạng. Ở Trung Quốc, quán ăn thường mời nước nóng chứ không phải nước đá.",
    },
  },

  /* ============================== BÀI 18 ============================== */
  {
    kind: "hsk",
    slug: "bai-18-hen-gap",
    number: 18,
    title: "Gọi điện & hẹn gặp",
    titleZh: "喂，你在哪儿？",
    titlePinyin: "Wéi, nǐ zài nǎr?",
    description: "Nghe gọi điện thoại, hỏi có rảnh không, hẹn chỗ đợi, hỏi và trả lời câu hỏi.",
    goals: ["Gọi điện, hỏi “có thời gian không?”", "Dùng 让 để nói ai bảo ai làm gì", "Đặt nơi chốn trước động từ: 在学校等你"],
    icon: "机",
    words: [
      w("手机", "shǒujī", "thủ cơ", "điện thoại di động", { pos: "danh từ", note: "手 thủ = tay, 机 cơ = máy: “máy cầm tay”." }),
      w("时间", "shíjiān", "thời gian", "thời gian", { pos: "danh từ", note: "“Thời gian” – giống hệt tiếng Việt." }),
      w("事情", "shìqing", "sự tình", "việc, chuyện", { pos: "danh từ", note: "“Sự tình” – có chuyện gì?" }),
      w("等", "děng", "đẳng", "đợi, chờ", { pos: "động từ", example: s("你等一下。", "Nǐ děng yíxià.", "Bạn đợi một chút.") }),
      w("找", "zhǎo", "trảo", "tìm", { pos: "động từ", note: "Gọi điện tìm ai: 我找王老师 = Tôi tìm (muốn gặp) cô Vương." }),
      w("告诉", "gàosu", "cáo tố", "nói cho biết", { pos: "động từ", note: "“Cáo” như “thông cáo”, “báo cáo”." }),
      w("知道", "zhīdào", "tri đạo", "biết", { pos: "động từ", note: "“Tri” như “tri thức”. 我知道了 = Tôi biết rồi." }),
      w("问", "wèn", "vấn", "hỏi", { pos: "động từ", note: "“Vấn” như “phỏng vấn”." }),
      w("问题", "wèntí", "vấn đề", "câu hỏi; vấn đề", { pos: "danh từ", note: "Vừa là “vấn đề”, vừa là “câu hỏi”." }),
      w("回答", "huídá", "hồi đáp", "trả lời", { pos: "động từ", note: "“Hồi đáp” – giống hệt tiếng Việt." }),
      w("让", "ràng", "nhượng", "để, bảo, khiến", { pos: "động từ", note: "Nghĩa gốc là “nhường” (nhượng bộ)." }),
      w("帮助", "bāngzhù", "bang trợ", "giúp đỡ", { pos: "động từ", note: "“Trợ” như “hỗ trợ”." }),
      w("说话", "shuōhuà", "thuyết thoại", "nói chuyện", { pos: "động từ", note: "“Thoại” như “điện thoại”, “hội thoại”." }),
    ],
    dialogues: [
      {
        title: "Tối nay rảnh không?",
        lines: [
          l("Lan", "喂，你在哪儿？", "Wéi, nǐ zài nǎr?", "Alô, bạn đang ở đâu?"),
          l("Minh", "我在公司。有什么事情吗？", "Wǒ zài gōngsī. Yǒu shénme shìqing ma?", "Mình ở công ty. Có chuyện gì không?"),
          l("Lan", "你今天晚上有时间吗？", "Nǐ jīntiān wǎnshang yǒu shíjiān ma?", "Tối nay bạn có rảnh không?"),
          l("Minh", "有。怎么了？", "Yǒu. Zěnme le?", "Có. Sao thế?"),
          l("Lan", "王老师让我们去她家吃饭。", "Wáng lǎoshī ràng wǒmen qù tā jiā chīfàn.", "Cô Vương mời chúng mình đến nhà cô ăn cơm."),
          l("Minh", "好，我六点在学校等你。", "Hǎo, wǒ liù diǎn zài xuéxiào děng nǐ.", "Được, sáu giờ mình đợi bạn ở trường."),
        ],
      },
      {
        title: "Em hỏi một câu",
        lines: [
          l("Minh", "老师，我可以问一个问题吗？", "Lǎoshī, wǒ kěyǐ wèn yí ge wèntí ma?", "Thưa cô, em hỏi một câu được không ạ?"),
          l("Cô Vương", "可以，你问吧。", "Kěyǐ, nǐ wèn ba.", "Được, em hỏi đi."),
          l("Minh", "这个汉字怎么写？", "Zhège Hànzì zěnme xiě?", "Chữ Hán này viết thế nào ạ?"),
          l("Cô Vương", "我帮助你，我们一起写。", "Wǒ bāngzhù nǐ, wǒmen yìqǐ xiě.", "Cô giúp em, chúng ta cùng viết."),
          l("Minh", "谢谢老师！我知道了。", "Xièxie lǎoshī! Wǒ zhīdào le.", "Em cảm ơn cô! Em biết rồi ạ."),
        ],
      },
    ],
    grammar: [
      {
        title: "让 + người + làm gì",
        pattern: "A + 让 + B + Động từ",
        explanation: "Diễn tả A bảo, cho phép hoặc khiến B làm việc gì.",
        compareVi: "Giống “bảo”, “để” trong tiếng Việt: “Cô giáo bảo chúng tôi viết chữ Hán”.",
        examples: [
          s("老师让我们写汉字。", "Lǎoshī ràng wǒmen xiě Hànzì.", "Cô giáo bảo chúng tôi viết chữ Hán."),
          s("医生让他多休息。", "Yīshēng ràng tā duō xiūxi.", "Bác sĩ bảo anh ấy nghỉ ngơi nhiều."),
        ],
      },
      {
        title: "告诉 / 问 + người + việc",
        pattern: "告诉 / 问 + Người + Việc",
        explanation: "Hai động từ này mang được hai tân ngữ: người đứng trước, sự việc đứng sau.",
        compareVi: "Giống tiếng Việt: “hỏi thầy một câu”, “nói cho bạn một chuyện”.",
        examples: [
          s("我告诉你一件事情。", "Wǒ gàosu nǐ yí jiàn shìqing.", "Tôi nói cho bạn một chuyện."),
          s("我问老师一个问题。", "Wǒ wèn lǎoshī yí ge wèntí.", "Tôi hỏi thầy một câu hỏi."),
        ],
      },
      {
        title: "在 + nơi chốn + động từ",
        pattern: "Chủ ngữ + 在 + Nơi chốn + Động từ",
        explanation: "Nơi diễn ra hành động đứng TRƯỚC động từ.",
        compareVi: "Ngược tiếng Việt: “đợi bạn ở trường” = 在学校等你 (nơi chốn đứng trước).",
        examples: [s("我在学校等你。", "Wǒ zài xuéxiào děng nǐ.", "Tôi đợi bạn ở trường."), s("他在公司工作。", "Tā zài gōngsī gōngzuò.", "Anh ấy làm việc ở công ty.")],
      },
    ],
    characters: [
      c("机", "jī", "cơ", "máy", "Cỗ máy ngày xưa làm bằng gỗ (木) – 机 “cơ” như “cơ khí”.", "木 (mộc) + 几 (kỷ)"),
      c("等", "děng", "đẳng", "đợi", "Những thẻ tre (⺮) xếp hàng chờ ở cửa chùa (寺) – đợi.", "⺮ (trúc) + 寺 (tự)"),
      c("找", "zhǎo", "trảo", "tìm", "Tay (扌) cầm ngọn giáo (戈) đi tìm kiếm.", "扌 (thủ – tay) + 戈 (qua – ngọn giáo)"),
      c("知", "zhī", "tri", "biết", "Nói (口) nhanh như tên bắn (矢) – vì đã biết rõ.", "矢 (thỉ – mũi tên) + 口 (khẩu)"),
      c("问", "wèn", "vấn", "hỏi", "Ghé miệng (口) vào cửa (门) để hỏi.", "门 (môn – cửa) + 口 (khẩu)"),
    ],
    arrange: [
      { vi: "Tôi đợi bạn ở trường.", tokens: ["我", "在", "学校", "等", "你"], pinyin: "Wǒ zài xuéxiào děng nǐ." },
      { vi: "Tối nay bạn có thời gian không?", tokens: ["你", "今天", "晚上", "有", "时间", "吗"], pinyin: "Nǐ jīntiān wǎnshang yǒu shíjiān ma?" },
      { vi: "Cô giáo bảo chúng tôi viết chữ Hán.", tokens: ["老师", "让", "我们", "写", "汉字"], pinyin: "Lǎoshī ràng wǒmen xiě Hànzì." },
      { vi: "Tôi hỏi thầy một câu hỏi.", tokens: ["我", "问", "老师", "一个", "问题"], pinyin: "Wǒ wèn lǎoshī yí ge wèntí." },
    ],
    culture: {
      title: "WeChat – ứng dụng làm mọi thứ",
      body:
        "Ở Trung Quốc, gần như ai cũng dùng 微信 Wēixìn (WeChat) để nhắn tin, gọi điện, trả tiền, gọi đồ ăn, đặt vé. Thay vì xin số điện thoại, người ta hỏi: 加个微信吧？ “Kết bạn WeChat nhé?”. Nghe máy thì nói 喂 wéi, giống “alô”.",
    },
  },

  /* ============================== BÀI 19 ============================== */
  {
    kind: "hsk",
    slug: "bai-19-du-lich",
    number: 19,
    title: "Du lịch",
    titleZh: "你去过上海吗？",
    titlePinyin: "Nǐ qùguo Shànghǎi ma?",
    description: "Kể chuyến đi đã qua, nói đã từng làm gì, mấy lần, thời tiết lúc đi.",
    goals: ["Nói trải nghiệm “đã từng” với 过", "Đếm số lần: 两次, 第一次", "Tả thời tiết nắng, âm u, tuyết"],
    icon: "游",
    words: [
      w("旅游", "lǚyóu", "lữ du", "du lịch", { pos: "động từ", note: "“Lữ” như “lữ khách”, “du” như “du lịch”." }),
      w("去年", "qùnián", "khứ niên", "năm ngoái", { pos: "danh từ", note: "去 = đã qua: “năm đã qua”." }),
      w("上海", "Shànghǎi", "Thượng Hải", "Thượng Hải", { pos: "danh từ riêng" }),
      w("飞机", "fēijī", "phi cơ", "máy bay", { pos: "danh từ", note: "“Phi cơ” – máy bay." }),
      w("票", "piào", "phiếu", "vé", { pos: "danh từ", note: "“Phiếu” như “phiếu bầu”. 飞机票 = vé máy bay." }),
      w("过", "guo", "quá", "đã từng (trợ từ)", { pos: "trợ từ", example: s("我去过北京。", "Wǒ qùguo Běijīng.", "Tôi từng đến Bắc Kinh.") }),
      w("次", "cì", "thứ", "lần", { pos: "lượng từ", note: "“Thứ” như “thứ tự”. 两次 = hai lần." }),
      w("第一", "dìyī", "đệ nhất", "thứ nhất", { pos: "số từ", note: "第 + số = thứ tự: 第二 thứ hai, 第三 thứ ba." }),
      w("晴", "qíng", "tình", "nắng, quang đãng", { pos: "tính từ", note: "晴天 = trời nắng." }),
      w("阴", "yīn", "âm", "âm u, nhiều mây", { pos: "tính từ", note: "“Âm” như “âm u”. 阴天 = trời âm u." }),
      w("雪", "xuě", "tuyết", "tuyết", { pos: "danh từ", note: "下雪 = tuyết rơi (giống 下雨 = mưa)." }),
      w("外", "wài", "ngoại", "ngoài", { pos: "danh từ", note: "“Ngoại” như “ngoại quốc”. 外面 = bên ngoài." }),
      w("玩", "wán", "ngoạn", "chơi", { pos: "động từ", note: "“Ngoạn” như “du ngoạn”." }),
    ],
    dialogues: [
      {
        title: "Bạn từng đến Thượng Hải chưa?",
        lines: [
          l("Lan", "你去过上海吗？", "Nǐ qùguo Shànghǎi ma?", "Bạn từng đến Thượng Hải chưa?"),
          l("Minh", "去过。去年我去上海旅游了。", "Qùguo. Qùnián wǒ qù Shànghǎi lǚyóu le.", "Từng đến rồi. Năm ngoái mình đi Thượng Hải du lịch."),
          l("Lan", "你坐什么去？", "Nǐ zuò shénme qù?", "Bạn đi bằng gì?"),
          l("Minh", "坐飞机。那是我第一次坐飞机。", "Zuò fēijī. Nà shì wǒ dìyī cì zuò fēijī.", "Đi máy bay. Đó là lần đầu tiên mình đi máy bay."),
          l("Lan", "飞机票贵吗？", "Fēijī piào guì ma?", "Vé máy bay có đắt không?"),
          l("Minh", "不贵，八百块。", "Bú guì, bābǎi kuài.", "Không đắt, tám trăm tệ."),
        ],
      },
      {
        title: "Bắc Kinh có tuyết không?",
        lines: [
          l("Lan", "北京下雪吗？", "Běijīng xià xuě ma?", "Bắc Kinh có tuyết rơi không?"),
          l("Minh", "下雪。我去过北京两次。", "Xià xuě. Wǒ qùguo Běijīng liǎng cì.", "Có. Mình đến Bắc Kinh hai lần rồi."),
          l("Lan", "天气怎么样？", "Tiānqì zěnmeyàng?", "Thời tiết thế nào?"),
          l("Minh", "第一次是晴天，第二次是阴天。", "Dìyī cì shì qíngtiān, dì'èr cì shì yīntiān.", "Lần đầu trời nắng, lần thứ hai trời âm u."),
          l("Lan", "我也想去北京玩。", "Wǒ yě xiǎng qù Běijīng wán.", "Mình cũng muốn đi Bắc Kinh chơi."),
        ],
      },
    ],
    grammar: [
      {
        title: "Động từ + 过: đã từng",
        pattern: "Chủ ngữ + Động từ + 过 + Tân ngữ",
        explanation: "过 (đọc nhẹ) nói về trải nghiệm trong quá khứ. Phủ định: 没 + Động từ + 过 = chưa từng.",
        compareVi: "过 ≈ “đã từng”. 我没吃过 = “Tôi chưa từng ăn”.",
        examples: [s("我去过北京。", "Wǒ qùguo Běijīng.", "Tôi từng đến Bắc Kinh."), s("我没吃过这个菜。", "Wǒ méi chīguo zhège cài.", "Tôi chưa từng ăn món này.")],
      },
      {
        title: "Số lần: … 次",
        pattern: "Động từ + (过) + Số + 次",
        explanation: "Số lần đứng sau động từ. Nếu tân ngữ là địa danh, có thể đặt số lần ở cuối: 去过北京两次.",
        compareVi: "Giống tiếng Việt: “đi hai lần”, “đến Bắc Kinh hai lần”.",
        examples: [
          s("我去过两次。", "Wǒ qùguo liǎng cì.", "Tôi đã đi hai lần."),
          s("我坐过一次飞机。", "Wǒ zuòguo yí cì fēijī.", "Tôi từng đi máy bay một lần."),
        ],
      },
      {
        title: "第 + số: thứ tự",
        pattern: "第 + Số (+ Lượng từ + Danh từ)",
        explanation: "Thêm 第 trước số đếm để chỉ thứ tự: 第一 thứ nhất, 第二 thứ hai.",
        compareVi: "第 = “thứ” trong “thứ nhất”, “đệ nhất”.",
        examples: [
          s("这是我第一次去旅游。", "Zhè shì wǒ dìyī cì qù lǚyóu.", "Đây là lần đầu tiên tôi đi du lịch."),
          s("今天是第三天。", "Jīntiān shì dìsān tiān.", "Hôm nay là ngày thứ ba."),
        ],
      },
    ],
    characters: [
      c("游", "yóu", "du", "bơi; đi chơi", "Có nước (氵) – bơi lội; rồi rong ruổi đi xa – du lịch.", "氵 (thuỷ) + 斿"),
      c("票", "piào", "phiếu", "vé", "Mảnh giấy để trình ra (示) khi qua cửa – vé.", "覀 + 示 (thị)"),
      c("晴", "qíng", "tình", "nắng", "Mặt trời (日) trên nền trời xanh (青) – trời quang.", "日 (nhật) + 青 (thanh)"),
      c("雪", "xuě", "tuyết", "tuyết", "Mưa (雨) đông lại thành thứ phải quét (彐 – cái chổi) – tuyết.", "雨 (vũ) + 彐"),
      c("玩", "wán", "ngoạn", "chơi", "Mân mê viên ngọc (𤣩) – chơi, du ngoạn.", "𤣩 (ngọc) + 元 (nguyên)"),
    ],
    arrange: [
      { vi: "Bạn từng đến Thượng Hải chưa?", tokens: ["你", "去过", "上海", "吗"], pinyin: "Nǐ qùguo Shànghǎi ma?" },
      { vi: "Năm ngoái tôi đi du lịch.", tokens: ["我", "去年", "去", "旅游", "了"], pinyin: "Wǒ qùnián qù lǚyóu le." },
      { vi: "Đây là lần đầu tiên tôi đi máy bay.", tokens: ["这", "是", "我", "第一次", "坐", "飞机"], pinyin: "Zhè shì wǒ dìyī cì zuò fēijī." },
      { vi: "Tôi đã đến Bắc Kinh hai lần.", tokens: ["我", "去过", "北京", "两次"], pinyin: "Wǒ qùguo Běijīng liǎng cì." },
    ],
    culture: {
      title: "Không lên Trường Thành không phải hảo hán",
      body:
        "Câu nổi tiếng 不到长城非好汉 Bú dào Chángchéng fēi hǎohàn nghĩa là “chưa lên Vạn Lý Trường Thành thì chưa phải hảo hán”. Nếu đi Trung Quốc, tránh dịp Quốc khánh (1–7/10) và Tết: các điểm du lịch đông nghẹt người.",
    },
  },

  /* ============================== BÀI 20 ============================== */
  {
    kind: "hsk",
    slug: "bai-20-qua-tang-loi-chuc",
    number: 20,
    title: "Quà tặng & lời chúc",
    titleZh: "生日快乐！",
    titlePinyin: "Shēngrì kuàilè!",
    description: "Chúc mừng sinh nhật, tặng quà, giới thiệu gia đình khi đến chơi nhà.",
    goals: ["Chúc mừng và tặng quà", "Nói “tuy… nhưng…” với 虽然…但是…", "Làm gì cho ai: 给 + người + động từ"],
    icon: "乐",
    words: [
      w("快乐", "kuàilè", "khoái lạc", "vui vẻ", { pos: "tính từ", note: "Bẫy: “khoái lạc” tiếng Việt hơi khác nghĩa, còn 快乐 chỉ đơn giản là “vui vẻ”. 生日快乐 = Chúc mừng sinh nhật." }),
      w("送", "sòng", "tống", "tặng; tiễn", { pos: "động từ", note: "“Tống” như “tống tiễn”." }),
      w("给", "gěi", "cấp", "cho, đưa; (làm) cho", { pos: "động từ / giới từ", note: "“Cấp” như “cung cấp”, “cấp phát”." }),
      w("欢迎", "huānyíng", "hoan nghênh", "chào mừng", { pos: "động từ", note: "“Hoan nghênh” – giống hệt tiếng Việt." }),
      w("孩子", "háizi", "hài tử", "con, đứa trẻ", { pos: "danh từ", note: "“Hài” như “hài nhi”." }),
      w("丈夫", "zhàngfu", "trượng phu", "chồng", { pos: "danh từ", note: "“Trượng phu” – người đàn ông, người chồng." }),
      w("妻子", "qīzi", "thê tử", "vợ", { pos: "danh từ", note: "“Thê” như “phu thê” (vợ chồng)." }),
      w("手表", "shǒubiǎo", "thủ biểu", "đồng hồ đeo tay", { pos: "danh từ", note: "手 = tay, 表 = đồng hồ." }),
      w("虽然", "suīrán", "tuy nhiên", "tuy, mặc dù", { pos: "liên từ", note: "Bẫy: “tuy nhiên” tiếng Việt = “nhưng”, còn 虽然 = “tuy”. Đi cặp với 但是." }),
      w("但是", "dànshì", "đãn thị", "nhưng", { pos: "liên từ" }),
      w("真", "zhēn", "chân", "thật, thật là", { pos: "phó từ", note: "“Chân” như “chân thật”." }),
      w("笑", "xiào", "tiếu", "cười", { pos: "động từ", note: "“Tiếu” như “tiếu lâm” (truyện cười)." }),
      w("猫", "māo", "miêu", "mèo", { pos: "danh từ", note: "Đọc giống tiếng mèo kêu: māo." }),
    ],
    dialogues: [
      {
        title: "Chúc mừng sinh nhật!",
        lines: [
          l("Lan", "生日快乐！这是给你的。", "Shēngrì kuàilè! Zhè shì gěi nǐ de.", "Chúc mừng sinh nhật! Cái này tặng bạn."),
          l("Minh", "谢谢！是手表吗？", "Xièxie! Shì shǒubiǎo ma?", "Cảm ơn bạn! Là đồng hồ à?"),
          l("Lan", "是，虽然不贵，但是我非常喜欢。", "Shì, suīrán bú guì, dànshì wǒ fēicháng xǐhuan.", "Ừ, tuy không đắt nhưng mình rất thích."),
          l("Minh", "我也非常喜欢，你真好！", "Wǒ yě fēicháng xǐhuan, nǐ zhēn hǎo!", "Mình cũng rất thích, bạn tốt thật đấy!"),
        ],
      },
      {
        title: "Đến chơi nhà",
        lines: [
          l("Chị Vương", "欢迎！欢迎！", "Huānyíng! Huānyíng!", "Chào mừng, chào mừng!"),
          l("Minh", "这是我妻子，这是我们的孩子。", "Zhè shì wǒ qīzi, zhè shì wǒmen de háizi.", "Đây là vợ tôi, đây là con chúng tôi."),
          l("Chị Vương", "孩子几岁了？", "Háizi jǐ suì le?", "Cháu mấy tuổi rồi?"),
          l("Minh", "五岁了。他非常喜欢猫。", "Wǔ suì le. Tā fēicháng xǐhuan māo.", "Năm tuổi rồi. Cháu rất thích mèo."),
          l("Chị Vương", "我家有猫！", "Wǒ jiā yǒu māo!", "Nhà chị có mèo đấy!"),
          l("Minh", "你看，他笑了！", "Nǐ kàn, tā xiào le!", "Chị xem, cháu cười rồi kìa!"),
        ],
      },
    ],
    grammar: [
      {
        title: "虽然 … 但是 …: tuy … nhưng …",
        pattern: "虽然 + A，但是 + B",
        explanation: "Hai vế thường dùng cùng nhau. Vế sau mang ý chính, trái ngược với vế trước.",
        compareVi: "Giống hệt “tuy… nhưng…” tiếng Việt (khác tiếng Anh, không bỏ được vế nào).",
        examples: [
          s("虽然很贵，但是我很喜欢。", "Suīrán hěn guì, dànshì wǒ hěn xǐhuan.", "Tuy đắt nhưng tôi rất thích."),
          s("虽然下雨了，但是他去跑步了。", "Suīrán xià yǔ le, dànshì tā qù pǎobù le.", "Tuy trời mưa nhưng anh ấy vẫn đi chạy bộ."),
        ],
      },
      {
        title: "给 + người + động từ: làm gì cho ai",
        pattern: "Chủ ngữ + 给 + Người + Động từ (+ Tân ngữ)",
        explanation: "给 + người đứng TRƯỚC động từ, cho biết hành động hướng tới ai.",
        compareVi: "Ngược tiếng Việt: “mua áo cho mẹ” = 给妈妈买衣服.",
        examples: [
          s("我给妈妈买了一件衣服。", "Wǒ gěi māma mǎile yí jiàn yīfu.", "Tôi mua cho mẹ một chiếc áo."),
          s("他给我写汉字。", "Tā gěi wǒ xiě Hànzì.", "Anh ấy viết chữ Hán cho tôi."),
        ],
      },
      {
        title: "真 + tính từ: thật là…",
        pattern: "Chủ ngữ + 真 + Tính từ",
        explanation: "Dùng để cảm thán, bày tỏ cảm xúc mạnh. Không dùng 真 trong câu so sánh với 比.",
        compareVi: "真好 = “thật tốt”, 真热 = “nóng thật”.",
        examples: [s("你真好！", "Nǐ zhēn hǎo!", "Bạn thật tốt!"), s("今天真热。", "Jīntiān zhēn rè.", "Hôm nay nóng thật.")],
      },
    ],
    characters: [
      c("送", "sòng", "tống", "tặng; tiễn", "Bước đi (辶) tiễn khách ra tận cửa ải (关) – tiễn, tặng.", "辶 (sước) + 关 (quan)"),
      c("乐", "lè", "lạc", "vui", "Hình chiếc nhạc cụ trên giá – có nhạc là vui (乐 còn đọc yuè = nhạc)."),
      c("孩", "hái", "hài", "trẻ con", "Có bộ tử (子 – đứa con) – chữ chỉ trẻ nhỏ.", "子 (tử) + 亥 (hợi)"),
      c("笑", "xiào", "tiếu", "cười", "Lá tre (⺮) cong như đôi mắt khi cười, người (夭) nghiêng đầu cười.", "⺮ (trúc) + 夭 (yêu)"),
      c("猫", "māo", "miêu", "mèo", "Con vật (犭) kêu “miêu miêu” – mèo; 苗 gợi âm.", "犭 (khuyển) + 苗 (miêu)"),
    ],
    arrange: [
      { vi: "Chúc bạn sinh nhật vui vẻ!", tokens: ["祝", "你", "生日", "快乐"], pinyin: "Zhù nǐ shēngrì kuàilè!" },
      { vi: "Tuy đắt nhưng tôi rất thích.", tokens: ["虽然", "很贵", "但是", "我", "很喜欢"], pinyin: "Suīrán hěn guì, dànshì wǒ hěn xǐhuan." },
      { vi: "Tôi mua cho mẹ một chiếc áo.", tokens: ["我", "给", "妈妈", "买了", "一件", "衣服"], pinyin: "Wǒ gěi māma mǎile yí jiàn yīfu." },
      { vi: "Bạn thật tốt!", tokens: ["你", "真", "好"], pinyin: "Nǐ zhēn hǎo!" },
    ],
    culture: {
      title: "Quà nên tránh",
      body:
        "Đừng tặng đồng hồ treo tường: 送钟 sòng zhōng (tặng đồng hồ) đọc giống 送终 sòng zhōng (lo hậu sự). Cũng tránh tặng dù 伞 sǎn (gần âm 散 – chia lìa) cho người yêu. Khi nhận quà, người Trung Quốc thường không mở ngay trước mặt người tặng.",
    },
  },
];
