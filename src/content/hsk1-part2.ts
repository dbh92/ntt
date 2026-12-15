import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

export const hsk1Part2: HskLesson[] = [
  /* ============================== BÀI 7 ============================== */
  {
    kind: "hsk",
    slug: "bai-7-ngay-thang",
    number: 7,
    title: "Ngày tháng",
    titleZh: "今天几月几号？",
    titlePinyin: "Jīntiān jǐ yuè jǐ hào?",
    description: "Hỏi ngày, tháng, thứ trong tuần, nói về sinh nhật và kế hoạch ngày mai.",
    goals: ["Hỏi và nói ngày tháng, thứ trong tuần", "Nói ngày sinh nhật", "Đặt từ chỉ thời gian đúng vị trí"],
    icon: "月",
    words: [
      w("今天", "jīntiān", "kim thiên", "hôm nay", { pos: "danh từ" }),
      w("明天", "míngtiān", "minh thiên", "ngày mai", { pos: "danh từ", note: "明 “minh” = sáng – ngày sáng hôm sau." }),
      w("昨天", "zuótiān", "tạc thiên", "hôm qua", { pos: "danh từ" }),
      w("年", "nián", "niên", "năm", { pos: "danh từ", note: "Đọc năm theo từng chữ số: 2026年 = èr líng èr liù nián." }),
      w("零", "líng", "linh", "số không", { pos: "số từ", note: "“Linh” như “một trăm linh năm”." }),
      w("月", "yuè", "nguyệt", "tháng; mặt trăng", { pos: "danh từ", note: "Tháng = số + 月: 一月 tháng 1 … 十二月 tháng 12." }),
      w("号", "hào", "hiệu", "ngày (trong tháng)", { pos: "danh từ", note: "Văn nói dùng 号, văn viết dùng 日 rì.", example: s("今天几号？", "Jīntiān jǐ hào?", "Hôm nay ngày mấy?") }),
      w("星期", "xīngqī", "tinh kỳ", "tuần, thứ", {
        pos: "danh từ",
        note: "星期一 = thứ Hai … 星期六 = thứ Bảy, 星期天 = Chủ nhật. Chú ý: thứ Hai là 星期一 – lệch một số so với tiếng Việt!",
      }),
      w("生日", "shēngrì", "sinh nhật", "sinh nhật", { pos: "danh từ", note: "“Sinh nhật” – giống hệt tiếng Việt." }),
      w("去", "qù", "khứ", "đi, đến", { pos: "động từ", example: s("我明天去北京。", "Wǒ míngtiān qù Běijīng.", "Ngày mai tôi đi Bắc Kinh.") }),
      w("北京", "Běijīng", "Bắc Kinh", "Bắc Kinh", { pos: "danh từ riêng", note: "“Bắc Kinh” = kinh đô phía Bắc." }),
      w("学校", "xuéxiào", "học hiệu", "trường học", { pos: "danh từ", note: "“Học hiệu” – như “hiệu trưởng” là người đứng đầu trường." }),
    ],
    dialogues: [
      {
        title: "Hôm nay ngày mấy?",
        lines: [
          l("Lan", "今天几月几号？", "Jīntiān jǐ yuè jǐ hào?", "Hôm nay ngày mấy tháng mấy?"),
          l("Minh", "今天九月一号。", "Jīntiān jiǔ yuè yī hào.", "Hôm nay ngày 1 tháng 9."),
          l("Lan", "今天星期几？", "Jīntiān xīngqī jǐ?", "Hôm nay thứ mấy?"),
          l("Minh", "今天星期一。", "Jīntiān xīngqīyī.", "Hôm nay thứ Hai."),
        ],
      },
      {
        title: "Sinh nhật",
        lines: [
          l("Minh", "你的生日是几月几号？", "Nǐ de shēngrì shì jǐ yuè jǐ hào?", "Sinh nhật bạn là ngày nào?"),
          l("Lan", "十月二十号。你呢？", "Shí yuè èrshí hào. Nǐ ne?", "Ngày 20 tháng 10. Còn bạn?"),
          l("Minh", "我的生日是明天！", "Wǒ de shēngrì shì míngtiān!", "Sinh nhật mình là ngày mai!"),
          l("Lan", "明天你去学校吗？", "Míngtiān nǐ qù xuéxiào ma?", "Mai bạn có đến trường không?"),
          l("Minh", "不去，我去北京。", "Bú qù, wǒ qù Běijīng.", "Không, mình đi Bắc Kinh."),
        ],
      },
    ],
    grammar: [
      {
        title: "Thứ tự ngày tháng: lớn trước, nhỏ sau",
        pattern: "Năm + 月 + 号 + 星期",
        explanation: "Tiếng Trung nói từ LỚN đến NHỎ: năm → tháng → ngày → thứ.",
        compareVi: "Ngược tiếng Việt (thứ → ngày → tháng → năm). “Thứ Hai, ngày 1/9/2026” = 2026年9月1号星期一.",
        examples: [
          s("今天二〇二六年九月一号。", "Jīntiān èr líng èr liù nián jiǔ yuè yī hào.", "Hôm nay là ngày 1 tháng 9 năm 2026."),
          s("明天星期二。", "Míngtiān xīngqī'èr.", "Ngày mai thứ Ba."),
        ],
      },
      {
        title: "Ngày tháng làm vị ngữ",
        pattern: "Chủ ngữ + Ngày / Thứ",
        explanation: "Nói ngày tháng, thứ, tuổi thường không cần 是. Khi phủ định thì dùng 不是.",
        compareVi: "Như tiếng Việt: “Hôm nay thứ Hai”.",
        examples: [s("今天星期三。", "Jīntiān xīngqīsān.", "Hôm nay thứ Tư."), s("昨天不是星期天。", "Zuótiān bú shì xīngqītiān.", "Hôm qua không phải Chủ nhật.")],
      },
      {
        title: "Từ chỉ thời gian đứng trước động từ",
        pattern: "Chủ ngữ + Thời gian + Động từ",
        explanation: "Từ chỉ thời gian (今天, 明天…) đứng trước động từ – ở đầu câu hoặc ngay sau chủ ngữ. Không đặt ở cuối câu.",
        compareVi: "Tiếng Việt nói “Tôi đi Bắc Kinh ngày mai” được, nhưng tiếng Trung phải nói 我明天去北京.",
        examples: [
          s("我明天去北京。", "Wǒ míngtiān qù Běijīng.", "Ngày mai tôi đi Bắc Kinh."),
          s("今天你去学校吗？", "Jīntiān nǐ qù xuéxiào ma?", "Hôm nay bạn có đến trường không?"),
        ],
      },
    ],
    characters: [
      c("月", "yuè", "nguyệt", "trăng, tháng", "Hình vầng trăng khuyết – mỗi tháng trăng tròn một lần."),
      c("日", "rì", "nhật", "mặt trời, ngày", "Hình mặt trời với một vệt sáng ở giữa."),
      c("明", "míng", "minh", "sáng", "Mặt trời (日) cộng mặt trăng (月) – sáng nhất là “minh”.", "日 (nhật) + 月 (nguyệt)"),
      c("天", "tiān", "thiên", "trời, ngày", "Phía trên người lớn (大) còn một tầng (一) – đó là “trời”.", "一 + 大 (đại)"),
      c("去", "qù", "khứ", "đi", "Rời khỏi mảnh đất (土) của mình – là “đi”.", "土 (thổ – đất) + 厶"),
    ],
    arrange: [
      { vi: "Hôm nay ngày mấy tháng mấy?", tokens: ["今天", "几", "月", "几", "号"], pinyin: "Jīntiān jǐ yuè jǐ hào?" },
      { vi: "Ngày mai tôi đi Bắc Kinh.", tokens: ["我", "明天", "去", "北京"], pinyin: "Wǒ míngtiān qù Běijīng." },
      { vi: "Hôm nay không phải thứ Hai.", tokens: ["今天", "不是", "星期一"], pinyin: "Jīntiān bú shì xīngqīyī." },
      { vi: "Sinh nhật của bạn là ngày nào?", tokens: ["你的", "生日", "是", "几月", "几号"], pinyin: "Nǐ de shēngrì shì jǐ yuè jǐ hào?" },
    ],
    culture: {
      title: "Những ngày lễ giống Việt Nam",
      body:
        "Người Trung Quốc cũng ăn Tết Nguyên đán (春节 Chūnjié) theo âm lịch và Tết Trung thu (中秋节 Zhōngqiūjié) với bánh trung thu. Quốc khánh Trung Quốc là ngày 1/10 (国庆节 Guóqìngjié), được nghỉ cả tuần – gọi là “Tuần lễ vàng”.",
    },
  },

  /* ============================== BÀI 8 ============================== */
  {
    kind: "hsk",
    slug: "bai-8-gio-giac",
    number: 8,
    title: "Giờ giấc",
    titleZh: "现在几点？",
    titlePinyin: "Xiànzài jǐ diǎn?",
    description: "Hỏi giờ, nói giờ và kể về lịch sinh hoạt một ngày.",
    goals: ["Hỏi và nói giờ chính xác", "Nói lịch sinh hoạt trong ngày", "Hỏi “khi nào?” và “mấy giờ?”"],
    icon: "点",
    words: [
      w("现在", "xiànzài", "hiện tại", "bây giờ", { pos: "danh từ", note: "“Hiện tại” – giống tiếng Việt." }),
      w("点", "diǎn", "điểm", "giờ", { pos: "lượng từ", example: s("现在八点。", "Xiànzài bā diǎn.", "Bây giờ là 8 giờ.") }),
      w("分", "fēn", "phân", "phút", { pos: "lượng từ", example: s("八点十分", "bā diǎn shí fēn", "8 giờ 10 phút") }),
      w("半", "bàn", "bán", "rưỡi, một nửa", { pos: "số từ", note: "“Bán” như “bán cầu”, “bán nguyệt”.", example: s("九点半", "jiǔ diǎn bàn", "9 giờ rưỡi") }),
      w("上午", "shàngwǔ", "thượng ngọ", "buổi sáng", { pos: "danh từ", note: "午 “ngọ” = giữa trưa (giờ Ngọ). “Thượng ngọ” = trước trưa." }),
      w("中午", "zhōngwǔ", "trung ngọ", "buổi trưa", { pos: "danh từ" }),
      w("下午", "xiàwǔ", "hạ ngọ", "buổi chiều", { pos: "danh từ" }),
      w("时候", "shíhou", "thời hậu", "lúc, khi", { pos: "danh từ", example: s("你什么时候回家？", "Nǐ shénme shíhou huí jiā?", "Khi nào bạn về nhà?") }),
      w("吃饭", "chī fàn", "cật phạn", "ăn cơm", { pos: "động từ", note: "饭 = cơm; 吃饭 nghĩa rộng là ăn bữa chính." }),
      w("睡觉", "shuìjiào", "thuỵ giác", "đi ngủ", { pos: "động từ", note: "“Thuỵ” như “thuỵ miên” (giấc ngủ)." }),
      w("工作", "gōngzuò", "công tác", "làm việc; công việc", { pos: "động từ", note: "“Công tác” – nhưng ở đây nghĩa là làm việc nói chung." }),
      w("回", "huí", "hồi", "về, trở về", { pos: "động từ", note: "“Hồi” như “hồi hương”.", example: s("我回家。", "Wǒ huí jiā.", "Tôi về nhà.") }),
    ],
    dialogues: [
      {
        title: "Mấy giờ rồi?",
        lines: [
          l("Lan", "现在几点？", "Xiànzài jǐ diǎn?", "Bây giờ mấy giờ rồi?"),
          l("Minh", "现在十一点五十分。", "Xiànzài shíyī diǎn wǔshí fēn.", "Bây giờ là 11 giờ 50."),
          l("Lan", "中午你去吃饭吗？", "Zhōngwǔ nǐ qù chī fàn ma?", "Trưa nay bạn có đi ăn cơm không?"),
          l("Minh", "去！我们十二点去。", "Qù! Wǒmen shí'èr diǎn qù.", "Có! Mười hai giờ chúng mình đi nhé."),
        ],
      },
      {
        title: "Lịch một ngày",
        lines: [
          l("Minh", "你什么时候工作？", "Nǐ shénme shíhou gōngzuò?", "Bạn làm việc lúc nào?"),
          l("Lan", "我上午学习，下午工作。", "Wǒ shàngwǔ xuéxí, xiàwǔ gōngzuò.", "Buổi sáng mình học, buổi chiều đi làm."),
          l("Minh", "你几点回家？", "Nǐ jǐ diǎn huí jiā?", "Mấy giờ bạn về nhà?"),
          l("Lan", "六点半回家。", "Liù diǎn bàn huí jiā.", "Sáu rưỡi mình về nhà."),
          l("Minh", "你几点睡觉？", "Nǐ jǐ diǎn shuìjiào?", "Mấy giờ bạn đi ngủ?"),
          l("Lan", "十一点。", "Shíyī diǎn.", "Mười một giờ."),
        ],
      },
    ],
    grammar: [
      {
        title: "Cách nói giờ",
        pattern: "Số + 点 + Số + 分",
        explanation: "点 = giờ, 分 = phút, 半 = rưỡi. 2 giờ nói 两点 (liǎng diǎn), không nói 二点.",
        compareVi: "Giống tiếng Việt: 8:30 = 八点半 (tám giờ rưỡi); 10:15 = 十点十五分.",
        examples: [
          s("现在两点。", "Xiànzài liǎng diǎn.", "Bây giờ là 2 giờ."),
          s("我九点半睡觉。", "Wǒ jiǔ diǎn bàn shuìjiào.", "Tôi đi ngủ lúc 9 giờ rưỡi."),
          s("现在十点十五分。", "Xiànzài shí diǎn shíwǔ fēn.", "Bây giờ là 10 giờ 15 phút."),
        ],
      },
      {
        title: "Thời điểm đứng trước động từ",
        pattern: "Chủ ngữ + Thời gian + Động từ",
        explanation: "Thời điểm (几点, 上午, 什么时候…) luôn đứng TRƯỚC động từ. Nhiều mốc thời gian thì mốc lớn đứng trước: 明天上午八点.",
        compareVi: "Tiếng Việt: “Tôi ăn cơm lúc 12 giờ” → tiếng Trung: 我十二点吃饭 (Tôi 12 giờ ăn cơm).",
        examples: [
          s("我十二点吃饭。", "Wǒ shí'èr diǎn chī fàn.", "Tôi ăn cơm lúc 12 giờ."),
          s("明天上午八点我去学校。", "Míngtiān shàngwǔ bā diǎn wǒ qù xuéxiào.", "8 giờ sáng mai tôi đến trường."),
        ],
      },
      {
        title: "Hỏi thời điểm",
        pattern: "什么时候 / 几点 + Động từ？",
        explanation: "Đặt 什么时候 (khi nào) hoặc 几点 (mấy giờ) ngay trước động từ – đúng chỗ của câu trả lời.",
        compareVi: "Tiếng Việt hay để “khi nào” ở đầu hoặc cuối câu; tiếng Trung đặt trước động từ.",
        examples: [s("你什么时候回家？", "Nǐ shénme shíhou huí jiā?", "Khi nào bạn về nhà?"), s("你几点睡觉？", "Nǐ jǐ diǎn shuìjiào?", "Mấy giờ bạn đi ngủ?")],
      },
    ],
    characters: [
      c("点", "diǎn", "điểm", "giờ, điểm", "Bốn chấm lửa (灬) bên dưới – như các “điểm” chấm trên mặt đồng hồ.", "占 (chiêm) + 灬 (hoả – lửa)"),
      c("午", "wǔ", "ngọ", "trưa", "Giống chữ 牛 (trâu) bị mất sừng – giữa trưa trâu nằm nghỉ."),
      c("回", "huí", "hồi", "về", "Vòng trong vòng ngoài – đi một vòng rồi lại “quay về”."),
      c("饭", "fàn", "phạn", "cơm", "Thứ để ăn (饣) mỗi ngày – là cơm.", "饣(thực – ăn) + 反 (phản)"),
      c("现", "xiàn", "hiện", "hiện ra", "Viên ngọc (王) hiện ra trước mắt (见) – “hiện” tại.", "王 (ngọc) + 见 (kiến – thấy)"),
    ],
    arrange: [
      { vi: "Bây giờ mấy giờ?", tokens: ["现在", "几", "点"], pinyin: "Xiànzài jǐ diǎn?" },
      { vi: "Tôi ăn cơm lúc 12 giờ.", tokens: ["我", "十二点", "吃饭"], pinyin: "Wǒ shí'èr diǎn chī fàn." },
      { vi: "Khi nào bạn về nhà?", tokens: ["你", "什么时候", "回", "家"], pinyin: "Nǐ shénme shíhou huí jiā?" },
      { vi: "Buổi chiều tôi làm việc.", tokens: ["我", "下午", "工作"], pinyin: "Wǒ xiàwǔ gōngzuò." },
    ],
    culture: {
      title: "Nghỉ trưa – thói quen chung",
      body:
        "Ở nhiều nơi tại Trung Quốc, giờ nghỉ trưa kéo dài từ 12 giờ đến 2 giờ chiều và nhiều người ngủ trưa (午睡 wǔshuì) – giống người Việt. Câu 吃饭了吗？(Ăn cơm chưa?) cũng hay được dùng thay lời chào vào giờ ăn.",
    },
  },

  /* ============================== BÀI 9 ============================== */
  {
    kind: "hsk",
    slug: "bai-9-an-uong",
    number: 9,
    title: "Ăn uống",
    titleZh: "你想喝什么？",
    titlePinyin: "Nǐ xiǎng hē shénme?",
    description: "Gọi món ở nhà hàng, nói điều mình muốn và mình thích.",
    goals: ["Gọi đồ ăn, đồ uống ở nhà hàng", "Nói “muốn” với 想 và 要", "Nói sở thích với 喜欢"],
    icon: "茶",
    words: [
      w("想", "xiǎng", "tưởng", "muốn; nhớ, nghĩ", { pos: "động từ năng nguyện", note: "“Tưởng” như “tư tưởng”, “tưởng nhớ”.", example: s("我想喝茶。", "Wǒ xiǎng hē chá.", "Tôi muốn uống trà.") }),
      w("要", "yào", "yếu", "muốn, cần; lấy (khi gọi món)", { pos: "động từ", note: "要 dứt khoát hơn 想, hay dùng khi gọi món.", example: s("我要一杯茶。", "Wǒ yào yì bēi chá.", "Cho tôi một cốc trà.") }),
      w("吃", "chī", "cật", "ăn", { pos: "động từ", example: s("你想吃什么？", "Nǐ xiǎng chī shénme?", "Bạn muốn ăn gì?") }),
      w("喝", "hē", "hát", "uống", { pos: "động từ", note: "Hán Việt “hát” (nghĩa gốc là quát) – không liên quan đến ca hát!" }),
      w("茶", "chá", "trà", "trà, chè", { pos: "danh từ", note: "“Trà” – y hệt tiếng Việt." }),
      w("水", "shuǐ", "thuỷ", "nước", { pos: "danh từ", note: "“Thuỷ” như “thuỷ triều”, “thuỷ sản”." }),
      w("米饭", "mǐfàn", "mễ phạn", "cơm (gạo)", { pos: "danh từ", note: "米 “mễ” = gạo." }),
      w("菜", "cài", "thái", "món ăn; rau", { pos: "danh từ", example: s("中国菜", "Zhōngguó cài", "món ăn Trung Quốc") }),
      w("喜欢", "xǐhuan", "hỉ hoan", "thích", { pos: "động từ", note: "“Hỉ hoan” – hoan hỉ, vui thích." }),
      w("杯", "bēi", "bôi", "cốc, ly (lượng từ)", { pos: "lượng từ", note: "“Bôi” – cái chén.", example: s("一杯茶", "yì bēi chá", "một cốc trà") }),
      w("一点儿", "yìdiǎnr", "nhất điểm nhi", "một chút", { example: s("我想喝一点儿水。", "Wǒ xiǎng hē yìdiǎnr shuǐ.", "Tôi muốn uống một chút nước.") }),
      w("饭店", "fàndiàn", "phạn điếm", "nhà hàng; khách sạn", { pos: "danh từ", note: "店 “điếm” = cửa hàng." }),
    ],
    dialogues: [
      {
        title: "Ở nhà hàng",
        scene: "Lan và Minh vào một nhà hàng gần trường.",
        lines: [
          l("Phục vụ", "你们好！你们想吃什么？", "Nǐmen hǎo! Nǐmen xiǎng chī shénme?", "Chào anh chị! Anh chị muốn ăn gì ạ?"),
          l("Minh", "我要米饭和一个菜。", "Wǒ yào mǐfàn hé yí gè cài.", "Cho tôi cơm và một món."),
          l("Lan", "我也要米饭。", "Wǒ yě yào mǐfàn.", "Tôi cũng lấy cơm."),
          l("Phục vụ", "你们想喝什么？", "Nǐmen xiǎng hē shénme?", "Anh chị muốn uống gì ạ?"),
          l("Lan", "我要一杯茶。", "Wǒ yào yì bēi chá.", "Cho tôi một cốc trà."),
          l("Minh", "我喝水。", "Wǒ hē shuǐ.", "Tôi uống nước."),
        ],
      },
      {
        title: "Bạn thích món Trung Quốc không?",
        lines: [
          l("Minh", "你喜欢吃中国菜吗？", "Nǐ xǐhuan chī Zhōngguó cài ma?", "Bạn thích ăn món Trung Quốc không?"),
          l("Lan", "很喜欢！我也喜欢喝中国茶。", "Hěn xǐhuan! Wǒ yě xǐhuan hē Zhōngguó chá.", "Rất thích! Mình cũng thích uống trà Trung Quốc."),
          l("Minh", "你想吃一点儿吗？", "Nǐ xiǎng chī yìdiǎnr ma?", "Bạn muốn ăn một chút không?"),
          l("Lan", "好，谢谢！", "Hǎo, xièxie!", "Ừ, cảm ơn bạn!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Muốn làm gì: 想 / 要",
        pattern: "Chủ ngữ + 想 / 要 + Động từ",
        explanation: "想 (muốn – mong muốn, nhẹ nhàng) và 要 (muốn – dứt khoát) đứng trước động từ chính. 要 còn đi thẳng với danh từ khi gọi món: 我要一杯茶.",
        compareVi: "Giống “muốn” trong tiếng Việt: Tôi muốn uống trà = 我想喝茶.",
        examples: [
          s("我想喝茶。", "Wǒ xiǎng hē chá.", "Tôi muốn uống trà."),
          s("你想吃什么？", "Nǐ xiǎng chī shénme?", "Bạn muốn ăn gì?"),
          s("我要一杯水。", "Wǒ yào yì bēi shuǐ.", "Cho tôi một cốc nước."),
        ],
      },
      {
        title: "Lượng từ đồ uống 杯",
        pattern: "Số + 杯 + Đồ uống",
        explanation: "Đếm đồ uống theo cốc/ly dùng 杯. Hỏi số lượng: 几杯？",
        compareVi: "Tiếng Việt “một ly trà”, tiếng Trung 一杯茶 – cùng trật tự.",
        examples: [s("我要两杯茶。", "Wǒ yào liǎng bēi chá.", "Cho tôi hai cốc trà."), s("你喝几杯水？", "Nǐ hē jǐ bēi shuǐ?", "Bạn uống mấy cốc nước?")],
      },
      {
        title: "Nói sở thích: 喜欢",
        pattern: "Chủ ngữ + 喜欢 + Động từ / Danh từ",
        explanation: "喜欢 đi với danh từ (喜欢茶) hoặc cả cụm động từ (喜欢喝茶). Mức độ: 很喜欢 (rất thích), 不喜欢 (không thích).",
        compareVi: "Giống tiếng Việt: Tôi thích uống trà.",
        examples: [s("我喜欢喝茶。", "Wǒ xǐhuan hē chá.", "Tôi thích uống trà."), s("他不喜欢吃米饭。", "Tā bù xǐhuan chī mǐfàn.", "Anh ấy không thích ăn cơm.")],
      },
    ],
    characters: [
      c("茶", "chá", "trà", "trà", "Người (人) đứng giữa cỏ (艹) và cây (木) hái lá “trà”.", "艹 (thảo – cỏ) + 人 (nhân) + 木 (mộc – cây)"),
      c("水", "shuǐ", "thuỷ", "nước", "Dòng nước chảy ở giữa, hai bên là bọt nước bắn ra."),
      c("吃", "chī", "cật", "ăn", "Có bộ 口 (miệng) – dùng miệng để “ăn”.", "口 (khẩu) + 乞 (khất)"),
      c("喝", "hē", "hát", "uống", "Miệng (口) mở to để “uống”.", "口 (khẩu) + 曷 (hạt)"),
      c("米", "mǐ", "mễ", "gạo", "Hạt gạo văng ra bốn phía từ bông lúa."),
    ],
    arrange: [
      { vi: "Bạn muốn uống gì?", tokens: ["你", "想", "喝", "什么"], pinyin: "Nǐ xiǎng hē shénme?" },
      { vi: "Cho tôi một cốc trà.", tokens: ["我", "要", "一杯", "茶"], pinyin: "Wǒ yào yì bēi chá." },
      { vi: "Tôi rất thích ăn món Trung Quốc.", tokens: ["我", "很", "喜欢", "吃", "中国菜"], pinyin: "Wǒ hěn xǐhuan chī Zhōngguó cài." },
      { vi: "Anh ấy không thích uống trà.", tokens: ["他", "不", "喜欢", "喝", "茶"], pinyin: "Tā bù xǐhuan hē chá." },
    ],
    culture: {
      title: "Trà nóng và bữa ăn chung",
      body:
        "Nhiều nhà hàng Trung Quốc mang trà nóng ra ngay khi bạn ngồi xuống. Mọi người thường gọi nhiều món (菜) ăn chung và mỗi người một bát cơm (米饭) – giống bữa cơm gia đình Việt. Người Trung Quốc ít uống nước đá, thường uống nước ấm (热水 rè shuǐ).",
    },
  },

  /* ============================== BÀI 10 ============================== */
  {
    kind: "hsk",
    slug: "bai-10-mua-sam",
    number: 10,
    title: "Mua sắm",
    titleZh: "这个多少钱？",
    titlePinyin: "Zhège duōshao qián?",
    description: "Hỏi giá, trả giá, nói đắt – rẻ và mua đồ ở chợ, cửa hàng.",
    goals: ["Hỏi giá tiền", "Nói “đắt quá!”, “rẻ lắm!”", "Phân biệt 几 và 多少"],
    icon: "钱",
    words: [
      w("买", "mǎi", "mãi", "mua", { pos: "động từ", note: "mǎi (thanh 3) = MUA, mài (thanh 4) = BÁN. Nhầm thanh là nhầm nghĩa!" }),
      w("卖", "mài", "mại", "bán", { pos: "động từ", note: "“Mại” như “thương mại”, “khuyến mại”." }),
      w("东西", "dōngxi", "đông tây", "đồ, đồ vật", { pos: "danh từ", note: "Đọc xi thanh nhẹ. Nếu đọc dōngxī lại là “phía đông và phía tây”." }),
      w("多少", "duōshao", "đa thiểu", "bao nhiêu", { pos: "đại từ", note: "“Đa thiểu” = nhiều ít. Hỏi số lớn, có thể không cần lượng từ." }),
      w("钱", "qián", "tiền", "tiền", { pos: "danh từ", note: "“Tiền” – y hệt tiếng Việt, nhớ đọc vần “iên”." }),
      w("块", "kuài", "khối", "đồng (tệ) – văn nói", { pos: "lượng từ", note: "Văn nói dùng 块, văn viết dùng 元 yuán. 10块 = 10 tệ." }),
      w("这个", "zhège", "giá cá", "cái này", { pos: "đại từ", note: "Văn nói thường đọc là zhèige." }),
      w("苹果", "píngguǒ", "bình quả", "quả táo", { pos: "danh từ", note: "果 “quả” = trái cây (như “hoa quả”)." }),
      w("衣服", "yīfu", "y phục", "quần áo", { pos: "danh từ", note: "“Y phục” – giống tiếng Việt." }),
      w("商店", "shāngdiàn", "thương điếm", "cửa hàng", { pos: "danh từ", note: "商 “thương” = buôn bán, 店 “điếm” = cửa hàng." }),
      w("太", "tài", "thái", "quá", { pos: "phó từ", example: s("太贵了！", "Tài guì le!", "Đắt quá!") }),
      w("贵", "guì", "quý", "đắt", { pos: "tính từ", note: "“Quý” như “quý giá” – đồ quý thì đắt." }),
      w("便宜", "piányi", "tiện nghi", "rẻ", { pos: "tính từ", note: "Hán Việt “tiện nghi” nhưng nghĩa là RẺ – một “bẫy” thú vị!" }),
    ],
    dialogues: [
      {
        title: "Mua táo",
        scene: "Lan mua hoa quả ở chợ gần trường.",
        lines: [
          l("Lan", "你好，苹果多少钱？", "Nǐ hǎo, píngguǒ duōshao qián?", "Chào chị, táo bao nhiêu tiền?"),
          l("Người bán", "十块。", "Shí kuài.", "Mười tệ."),
          l("Lan", "太贵了！", "Tài guì le!", "Đắt quá!"),
          l("Người bán", "不贵，很便宜！", "Bú guì, hěn piányi!", "Không đắt đâu, rẻ lắm!"),
          l("Lan", "八块，好吗？", "Bā kuài, hǎo ma?", "Tám tệ được không?"),
          l("Người bán", "好！你要几个？", "Hǎo! Nǐ yào jǐ gè?", "Được! Em lấy mấy quả?"),
          l("Lan", "我要五个。", "Wǒ yào wǔ gè.", "Em lấy năm quả."),
        ],
      },
      {
        title: "Ở cửa hàng quần áo",
        lines: [
          l("Minh", "你想买什么？", "Nǐ xiǎng mǎi shénme?", "Bạn muốn mua gì?"),
          l("Lan", "我想买衣服。", "Wǒ xiǎng mǎi yīfu.", "Mình muốn mua quần áo."),
          l("Lan", "这个多少钱？", "Zhège duōshao qián?", "Cái này bao nhiêu tiền ạ?"),
          l("Người bán", "九十块。", "Jiǔshí kuài.", "Chín mươi tệ."),
          l("Lan", "太贵了，我不买。", "Tài guì le, wǒ bù mǎi.", "Đắt quá, em không mua đâu."),
        ],
      },
    ],
    grammar: [
      {
        title: "Hỏi giá",
        pattern: "Danh từ + 多少钱？",
        explanation: "Hỏi giá tiền dùng 多少钱. Trả lời: Số + 块 (+ 钱).",
        compareVi: "Giống “…bao nhiêu tiền?” trong tiếng Việt, cùng trật tự.",
        examples: [
          s("这个多少钱？", "Zhège duōshao qián?", "Cái này bao nhiêu tiền?"),
          s("苹果十块。", "Píngguǒ shí kuài.", "Táo mười tệ."),
          s("衣服多少钱？", "Yīfu duōshao qián?", "Quần áo bao nhiêu tiền?"),
        ],
      },
      {
        title: "太 + Tính từ + 了",
        pattern: "太 + Tính từ + 了",
        explanation: "Diễn tả mức độ quá mức hoặc cảm thán: 太贵了 (đắt quá!), 太好了 (tuyệt quá!). Phủ định nhẹ: 不太 + tính từ (không… lắm).",
        compareVi: "Tiếng Việt đặt “quá” SAU tính từ (đắt quá), tiếng Trung đặt 太 TRƯỚC: 太贵了.",
        examples: [
          s("太贵了！", "Tài guì le!", "Đắt quá!"),
          s("太好了！", "Tài hǎo le!", "Tuyệt quá!"),
          s("这个不太贵。", "Zhège bú tài guì.", "Cái này không đắt lắm."),
        ],
      },
      {
        title: "几 và 多少",
        pattern: "几 + Lượng từ (số nhỏ) · 多少 (+ Lượng từ) (số lớn)",
        explanation: "几 hỏi số nhỏ (dưới 10), bắt buộc có lượng từ. 多少 hỏi số lớn hoặc chưa đoán được, có thể bỏ lượng từ.",
        compareVi: "Giống “mấy” và “bao nhiêu” trong tiếng Việt.",
        examples: [
          s("你要几个苹果？", "Nǐ yào jǐ gè píngguǒ?", "Bạn lấy mấy quả táo?"),
          s("你们学校有多少学生？", "Nǐmen xuéxiào yǒu duōshao xuésheng?", "Trường các bạn có bao nhiêu sinh viên?"),
        ],
      },
    ],
    characters: [
      c("买", "mǎi", "mãi", "mua", "Chữ phồn thể 買 có 貝 (vỏ sò – tiền thời xưa): dùng tiền để “mua”."),
      c("卖", "mài", "mại", "bán", "Mua (买) về rồi cộng thêm (十) tiền lãi ở trên – đem “bán”!", "十 + 买"),
      c("钱", "qián", "tiền", "tiền", "Tiền ngày xưa làm bằng kim loại (钅).", "钅(kim – kim loại) + 戋"),
      c("果", "guǒ", "quả", "quả", "Trên cây (木) trĩu một “quả” tròn (田).", "田 + 木 (mộc – cây)"),
      c("衣", "yī", "y", "áo", "Hình chiếc áo có cổ áo và hai vạt áo."),
    ],
    arrange: [
      { vi: "Cái này bao nhiêu tiền?", tokens: ["这个", "多少", "钱"], pinyin: "Zhège duōshao qián?" },
      { vi: "Đắt quá!", tokens: ["太", "贵", "了"], pinyin: "Tài guì le!" },
      { vi: "Tôi muốn mua quần áo.", tokens: ["我", "想", "买", "衣服"], pinyin: "Wǒ xiǎng mǎi yīfu." },
      { vi: "Táo rất rẻ.", tokens: ["苹果", "很", "便宜"], pinyin: "Píngguǒ hěn piányi." },
    ],
    culture: {
      title: "Trả giá và quét mã",
      body:
        "Ở chợ và quán nhỏ có thể trả giá (讲价 jiǎngjià) như ở Việt Nam, còn siêu thị và cửa hàng lớn thì không. Người Trung Quốc gần như không dùng tiền mặt mà quét mã QR bằng WeChat Pay (微信支付) hoặc Alipay (支付宝).",
    },
  },

  /* ============================== BÀI 11 ============================== */
  {
    kind: "hsk",
    slug: "bai-11-o-dau",
    number: 11,
    title: "Ở đâu?",
    titleZh: "你住在哪儿？",
    titlePinyin: "Nǐ zhù zài nǎr?",
    description: "Hỏi và chỉ vị trí, nói nơi mình sống và hỏi đường đơn giản.",
    goals: ["Hỏi “… ở đâu?”", "Nói nơi mình sống với 住在", "Dùng phương vị từ: phía trước, phía sau, bên trong"],
    icon: "住",
    words: [
      w("在", "zài", "tại", "ở, tại", { pos: "động từ / giới từ", note: "“Tại” – y hệt tiếng Việt.", example: s("我在学校。", "Wǒ zài xuéxiào.", "Tôi ở trường.") }),
      w("哪儿", "nǎr", "na nhi", "ở đâu", { pos: "đại từ", note: "Miền Bắc Trung Quốc nói 哪儿, miền Nam hay nói 哪里 nǎli." }),
      w("这儿", "zhèr", "giá nhi", "ở đây", { pos: "đại từ" }),
      w("那儿", "nàr", "na nhi", "ở đó, ở kia", { pos: "đại từ" }),
      w("住", "zhù", "trú", "ở, sống", { pos: "động từ", note: "“Trú” như “cư trú”, “trú ngụ”.", example: s("我住在北京。", "Wǒ zhù zài Běijīng.", "Tôi sống ở Bắc Kinh.") }),
      w("医院", "yīyuàn", "y viện", "bệnh viện", { pos: "danh từ" }),
      w("火车站", "huǒchēzhàn", "hoả xa trạm", "ga tàu hoả", { pos: "danh từ", note: "火车 “hoả xa” = xe lửa; 站 “trạm” = ga, trạm." }),
      w("前面", "qiánmiàn", "tiền diện", "phía trước", { pos: "danh từ" }),
      w("后面", "hòumiàn", "hậu diện", "phía sau", { pos: "danh từ" }),
      w("里", "lǐ", "lý", "trong, bên trong", { pos: "phương vị từ", note: "Sau danh từ thường đọc nhẹ: 家里 jiā li (trong nhà)." }),
      w("怎么", "zěnme", "chẩm ma", "thế nào, làm sao", { pos: "đại từ", example: s("你怎么去北京？", "Nǐ zěnme qù Běijīng?", "Bạn đi Bắc Kinh bằng gì?") }),
      w("坐", "zuò", "toạ", "ngồi; đi (xe, tàu)", { pos: "động từ", note: "“Toạ” như “toạ đàm”.", example: s("坐火车", "zuò huǒchē", "đi tàu hoả") }),
    ],
    dialogues: [
      {
        title: "Bạn sống ở đâu?",
        lines: [
          l("Minh", "你住在哪儿？", "Nǐ zhù zài nǎr?", "Bạn sống ở đâu?"),
          l("Lan", "我住在学校里。你呢？", "Wǒ zhù zài xuéxiào li. Nǐ ne?", "Mình sống trong trường. Còn bạn?"),
          l("Minh", "我家在医院后面。", "Wǒ jiā zài yīyuàn hòumiàn.", "Nhà mình ở phía sau bệnh viện."),
        ],
      },
      {
        title: "Hỏi đường",
        scene: "Lan hỏi đường ra ga tàu.",
        lines: [
          l("Lan", "对不起，火车站在哪儿？", "Duìbuqǐ, huǒchēzhàn zài nǎr?", "Xin lỗi, ga tàu ở đâu ạ?"),
          l("Người đi đường", "在那儿，商店前面。", "Zài nàr, shāngdiàn qiánmiàn.", "Ở đằng kia, phía trước cửa hàng."),
          l("Lan", "我怎么去？", "Wǒ zěnme qù?", "Tôi đi thế nào ạ?"),
          l("Người đi đường", "你在这儿坐车。", "Nǐ zài zhèr zuò chē.", "Bạn lên xe ở đây."),
          l("Lan", "谢谢您！", "Xièxie nín!", "Cảm ơn bác ạ!"),
          l("Người đi đường", "不客气。", "Bú kèqi.", "Không có gì."),
        ],
      },
    ],
    grammar: [
      {
        title: "Chỉ vị trí với 在",
        pattern: "Người / Vật + 在 + Nơi chốn",
        explanation: "在 làm động từ chính nghĩa là “ở”. Hỏi vị trí: … 在哪儿？",
        compareVi: "Giống tiếng Việt: Ga tàu ở đâu? = 火车站在哪儿？",
        examples: [
          s("火车站在哪儿？", "Huǒchēzhàn zài nǎr?", "Ga tàu ở đâu?"),
          s("我妈妈在医院。", "Wǒ māma zài yīyuàn.", "Mẹ tôi ở bệnh viện."),
          s("老师不在这儿。", "Lǎoshī bú zài zhèr.", "Thầy giáo không ở đây."),
        ],
      },
      {
        title: "Sống ở đâu: 住在",
        pattern: "Chủ ngữ + 住在 + Nơi chốn",
        explanation: "Nói nơi mình sống dùng 住在 + địa điểm.",
        compareVi: "Giống tiếng Việt: “sống ở Hà Nội” = 住在河内 (Hénèi).",
        examples: [s("我住在北京。", "Wǒ zhù zài Běijīng.", "Tôi sống ở Bắc Kinh."), s("她住在学校里。", "Tā zhù zài xuéxiào li.", "Cô ấy sống trong trường.")],
      },
      {
        title: "Phương vị từ đứng SAU danh từ",
        pattern: "Danh từ + 前面 / 后面 / 里",
        explanation: "Từ chỉ phương hướng đứng sau danh từ làm mốc: 医院后面 = phía sau bệnh viện.",
        compareVi: "NGƯỢC tiếng Việt: “phía sau bệnh viện” → 医院后面 (bệnh viện + phía sau).",
        examples: [
          s("商店在医院前面。", "Shāngdiàn zài yīyuàn qiánmiàn.", "Cửa hàng ở phía trước bệnh viện."),
          s("我在家里。", "Wǒ zài jiā li.", "Tôi ở trong nhà."),
        ],
      },
      {
        title: "Hỏi cách thức với 怎么",
        pattern: "怎么 + Động từ？",
        explanation: "怎么 đứng trước động từ để hỏi cách làm: đi bằng cách nào, làm thế nào.",
        compareVi: "Như “… thế nào?”, “… bằng gì?” trong tiếng Việt.",
        examples: [s("你怎么去学校？", "Nǐ zěnme qù xuéxiào?", "Bạn đến trường bằng cách nào?"), s("我怎么去？", "Wǒ zěnme qù?", "Tôi đi thế nào?")],
      },
    ],
    characters: [
      c("在", "zài", "tại", "ở", "Có mảnh đất (土) để đứng – là đang “ở” đó.", "土 (thổ – đất) + 才"),
      c("住", "zhù", "trú", "ở, sống", "Người (亻) làm chủ (主) một nơi – là “cư trú” tại đó.", "亻(nhân đứng) + 主 (chủ)"),
      c("车", "chē", "xa", "xe", "Nhìn từ trên xuống: một chiếc xe có trục và bánh."),
      c("火", "huǒ", "hoả", "lửa", "Ngọn lửa đang bốc cháy với hai tia lửa hai bên."),
      c("里", "lǐ", "lý", "trong", "Ruộng (田) và đất (土) – xóm làng, nơi ta ở “trong” đó.", "田 (điền – ruộng) + 土 (thổ – đất)"),
    ],
    arrange: [
      { vi: "Bạn sống ở đâu?", tokens: ["你", "住", "在", "哪儿"], pinyin: "Nǐ zhù zài nǎr?" },
      { vi: "Ga tàu ở phía trước cửa hàng.", tokens: ["火车站", "在", "商店", "前面"], pinyin: "Huǒchēzhàn zài shāngdiàn qiánmiàn." },
      { vi: "Mẹ tôi ở bệnh viện.", tokens: ["我", "妈妈", "在", "医院"], pinyin: "Wǒ māma zài yīyuàn." },
      { vi: "Tôi sống trong trường.", tokens: ["我", "住", "在", "学校", "里"], pinyin: "Wǒ zhù zài xuéxiào li." },
    ],
    culture: {
      title: "Chỉ đường theo hướng Đông – Tây",
      body:
        "Người miền Bắc Trung Quốc (như Bắc Kinh) hay chỉ đường theo hướng đông – tây – nam – bắc thay vì trái – phải. Tin vui: 东 đông, 西 tây, 南 nam, 北 bắc – âm Hán Việt giống hệt tiếng Việt!",
    },
  },

  /* ============================== BÀI 12 ============================== */
  {
    kind: "hsk",
    slug: "bai-12-thoi-tiet",
    number: 12,
    title: "Thời tiết & khả năng",
    titleZh: "明天天气怎么样？",
    titlePinyin: "Míngtiān tiānqì zěnmeyàng?",
    description: "Nói về thời tiết, dự đoán với 会 và nói mình biết làm gì.",
    goals: ["Hỏi thời tiết thế nào", "Dùng 会: “sẽ” và “biết”", "Nói “nhiều người…” với 很多"],
    icon: "雨",
    words: [
      w("天气", "tiānqì", "thiên khí", "thời tiết", { pos: "danh từ", note: "“Thiên khí” – khí trời." }),
      w("怎么样", "zěnmeyàng", "chẩm ma dạng", "thế nào, ra sao", { pos: "đại từ", example: s("天气怎么样？", "Tiānqì zěnmeyàng?", "Thời tiết thế nào?") }),
      w("冷", "lěng", "lãnh", "lạnh", { pos: "tính từ", note: "“Lãnh” như “lãnh đạm” (lạnh nhạt)." }),
      w("热", "rè", "nhiệt", "nóng", { pos: "tính từ", note: "“Nhiệt” như “nhiệt độ”, “nhiệt tình”." }),
      w("下雨", "xià yǔ", "hạ vũ", "mưa (trời mưa)", { pos: "động từ", note: "下 “hạ” = xuống, 雨 “vũ” = mưa → mưa rơi xuống." }),
      w("会", "huì", "hội", "sẽ (dự đoán); biết (làm gì)", { pos: "động từ năng nguyện", note: "Hai nghĩa: “sẽ” và “biết” (nhờ học mà biết)." }),
      w("多", "duō", "đa", "nhiều", { pos: "tính từ", note: "“Đa” như “đa số”." }),
      w("少", "shǎo", "thiểu", "ít", { pos: "tính từ", note: "“Thiểu” như “thiểu số”." }),
      w("说", "shuō", "thuyết", "nói", { pos: "động từ", note: "“Thuyết” như “thuyết trình”.", example: s("我会说汉语。", "Wǒ huì shuō Hànyǔ.", "Tôi biết nói tiếng Trung.") }),
      w("写", "xiě", "tả", "viết", { pos: "động từ", note: "“Tả” như “miêu tả”." }),
      w("汉字", "Hànzì", "Hán tự", "chữ Hán", { pos: "danh từ", note: "“Hán tự” = chữ của người Hán." }),
    ],
    dialogues: [
      {
        title: "Thời tiết ngày mai",
        lines: [
          l("Lan", "明天天气怎么样？", "Míngtiān tiānqì zěnmeyàng?", "Thời tiết ngày mai thế nào?"),
          l("Minh", "明天会下雨，很冷。", "Míngtiān huì xià yǔ, hěn lěng.", "Mai trời sẽ mưa, lạnh lắm."),
          l("Lan", "北京的天气太冷了！越南很热。", "Běijīng de tiānqì tài lěng le! Yuènán hěn rè.", "Thời tiết Bắc Kinh lạnh quá! Việt Nam nóng lắm."),
          l("Minh", "越南的天气怎么样？", "Yuènán de tiānqì zěnmeyàng?", "Thời tiết Việt Nam thế nào?"),
          l("Lan", "不太冷，很多人喜欢越南的天气。", "Bú tài lěng, hěn duō rén xǐhuan Yuènán de tiānqì.", "Không lạnh lắm, nhiều người thích thời tiết Việt Nam."),
        ],
      },
      {
        title: "Em biết nói tiếng Trung không?",
        lines: [
          l("Cô Lý", "你会说汉语吗？", "Nǐ huì shuō Hànyǔ ma?", "Em biết nói tiếng Trung không?"),
          l("Lan", "会说一点儿。", "Huì shuō yìdiǎnr.", "Em biết nói một chút ạ."),
          l("Cô Lý", "你会写汉字吗？", "Nǐ huì xiě Hànzì ma?", "Em biết viết chữ Hán không?"),
          l("Lan", "我会写很多汉字！", "Wǒ huì xiě hěn duō Hànzì!", "Em biết viết nhiều chữ Hán lắm ạ!"),
          l("Cô Lý", "太好了！", "Tài hǎo le!", "Tuyệt quá!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Hỏi tình hình với 怎么样",
        pattern: "Chủ ngữ + 怎么样？",
        explanation: "怎么样 đứng cuối câu để hỏi tình trạng, ý kiến: … thế nào? Cũng dùng để rủ rê: 明天去北京，怎么样？(Mai đi Bắc Kinh, được không?)",
        compareVi: "Giống “… thế nào?” trong tiếng Việt.",
        examples: [s("天气怎么样？", "Tiānqì zěnmeyàng?", "Thời tiết thế nào?"), s("你的汉语怎么样？", "Nǐ de Hànyǔ zěnmeyàng?", "Tiếng Trung của bạn thế nào?")],
      },
      {
        title: "会: “biết” và “sẽ”",
        pattern: "Chủ ngữ + 会 + Động từ",
        explanation: "会 có 2 nghĩa: (1) biết làm gì nhờ học tập: 我会说汉语; (2) sẽ, có khả năng xảy ra: 明天会下雨. Phủ định: 不会.",
        compareVi: "Tiếng Việt dùng hai từ khác nhau “biết” và “sẽ”, tiếng Trung chỉ dùng một chữ 会.",
        examples: [
          s("我会说汉语。", "Wǒ huì shuō Hànyǔ.", "Tôi biết nói tiếng Trung."),
          s("明天会下雨。", "Míngtiān huì xià yǔ.", "Ngày mai sẽ mưa."),
          s("他不会写汉字。", "Tā bú huì xiě Hànzì.", "Anh ấy không biết viết chữ Hán."),
        ],
      },
      {
        title: "很多 + Danh từ",
        pattern: "很多 + Danh từ",
        explanation: "多 (nhiều) khi đứng trước danh từ thường phải có 很: 很多人, 很多汉字. Không nói 多人.",
        compareVi: "Tiếng Việt: “nhiều người”; tiếng Trung: 很多人 (rất + nhiều + người).",
        examples: [
          s("很多人喜欢喝茶。", "Hěn duō rén xǐhuan hē chá.", "Nhiều người thích uống trà."),
          s("我们学校有很多学生。", "Wǒmen xuéxiào yǒu hěn duō xuésheng.", "Trường chúng tôi có rất nhiều sinh viên."),
        ],
      },
    ],
    characters: [
      c("雨", "yǔ", "vũ", "mưa", "Bầu trời (冂) với những hạt mưa đang rơi xuống."),
      c("冷", "lěng", "lãnh", "lạnh", "Bộ 冫 (hai chấm băng đá) – trời “lạnh” đóng băng.", "冫(băng) + 令 (lệnh)"),
      c("热", "rè", "nhiệt", "nóng", "Bốn chấm lửa (灬) bên dưới – “nóng”.", "执 + 灬 (hoả – lửa)"),
      c("说", "shuō", "thuyết", "nói", "Có bộ 讠(lời nói) – là “nói”.", "讠(ngôn) + 兑"),
      c("字", "zì", "tự", "chữ", "Đứa trẻ (子) ngồi trong nhà (宀) tập viết “chữ”.", "宀 (mái nhà) + 子 (tử)"),
    ],
    arrange: [
      { vi: "Thời tiết ngày mai thế nào?", tokens: ["明天", "天气", "怎么样"], pinyin: "Míngtiān tiānqì zěnmeyàng?" },
      { vi: "Ngày mai sẽ mưa.", tokens: ["明天", "会", "下雨"], pinyin: "Míngtiān huì xià yǔ." },
      { vi: "Tôi biết nói một chút tiếng Trung.", tokens: ["我", "会", "说", "一点儿", "汉语"], pinyin: "Wǒ huì shuō yìdiǎnr Hànyǔ." },
      { vi: "Nhiều người thích uống trà.", tokens: ["很多", "人", "喜欢", "喝", "茶"], pinyin: "Hěn duō rén xǐhuan hē chá." },
    ],
    culture: {
      title: "Chúc mừng – bạn đã đi hết HSK 1!",
      body:
        "Sau 12 bài, bạn đã học khoảng 150 từ – đủ để chào hỏi, giới thiệu bản thân, hỏi giờ, mua sắm, gọi món và hỏi đường. Đây là vốn từ của kỳ thi HSK 1. Hãy ôn flashcard đều đặn mỗi ngày để không quên nhé!",
    },
  },
];
