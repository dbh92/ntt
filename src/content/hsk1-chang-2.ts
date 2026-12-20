import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

/*
 * HSK 1 theo chuẩn HSK 3.0 · Chặng 2 (bài 6–10).
 * Mỗi bài khớp bộ từ và điểm ngữ pháp của bài cùng số trong giáo trình 《新HSK教程 1》 (xem docs/hsk-3.0).
 * Hội thoại, ví dụ, giải thích do khoá học tự viết. Câu chỉ dùng từ đã học đến bài đó (content:check kiểm tra).
 * Nhân vật xuyên suốt: Lan (阮兰), Minh (王明), cô Lý (李老师).
 */

export const hsk1Chang2: HskLesson[] = [
  /* ============================== BÀI 6 ============================== */
  {
    kind: "hsk",
    slug: "bai-6-so-dien-thoai",
    number: 6,
    hsk3: { level: 1, lesson: 6 },
    title: "Số điện thoại",
    titleZh: "你的手机号是多少？",
    titlePinyin: "Nǐ de shǒujī hào shì duōshao?",
    description: "Hỏi số điện thoại, rủ nhau đi siêu thị, nói muốn ăn gì và đi bằng phương tiện gì.",
    goals: ["Hỏi và đọc số điện thoại", "Nói muốn làm gì với 想", "Hỏi đi bằng gì với 怎么, trả lời với 坐"],
    icon: "机",
    words: [
      w("手机", "shǒujī", "thủ cơ", "điện thoại di động", {
        pos: "danh từ",
        note: "手 thủ = tay, 机 cơ = máy: “máy cầm tay”. 手机号 = số di động.",
        example: s("这是我的新手机。", "Zhè shì wǒ de xīn shǒujī.", "Đây là điện thoại mới của tôi."),
      }),
      w("电话", "diànhuà", "điện thoại", "điện thoại; cuộc gọi", {
        pos: "danh từ",
        note: "Hán Việt “điện thoại” – y hệt tiếng Việt.",
        example: s("你的电话是多少？", "Nǐ de diànhuà shì duōshao?", "Số điện thoại của bạn là bao nhiêu?"),
      }),
      w("明天", "míngtiān", "minh thiên", "ngày mai", {
        pos: "danh từ",
        note: "明 “minh” = sáng – ngày sáng hôm sau.",
        example: s("明天你忙吗？", "Míngtiān nǐ máng ma?", "Ngày mai bạn có bận không?"),
      }),
      w("去", "qù", "khứ", "đi, đến (nơi nào đó)", {
        pos: "động từ",
        note: "“Khứ” như “quá khứ” (đã đi qua). 去 + nơi chốn: 去超市 = đi siêu thị.",
        example: s("明天我去超市。", "Míngtiān wǒ qù chāoshì.", "Ngày mai tôi đi siêu thị."),
      }),
      w("哪儿", "nǎr", "na nhi", "ở đâu, chỗ nào", {
        pos: "đại từ",
        note: "Miền Bắc Trung Quốc nói 哪儿, miền Nam hay nói 哪里 nǎli.",
        example: s("你去哪儿？", "Nǐ qù nǎr?", "Bạn đi đâu đấy?"),
      }),
      w("那边", "nàbiān", "na biên", "bên kia, đằng kia", {
        pos: "đại từ",
        note: "那 = kia, 边 = bên.",
        example: s("那边有一个超市。", "Nàbiān yǒu yí ge chāoshì.", "Đằng kia có một siêu thị."),
      }),
      w("超市", "chāoshì", "siêu thị", "siêu thị", {
        pos: "danh từ",
        note: "Hán Việt “siêu thị” – giống hệt tiếng Việt!",
        example: s("我去超市买东西。", "Wǒ qù chāoshì mǎi dōngxi.", "Tôi đi siêu thị mua đồ."),
      }),
      w("买", "mǎi", "mãi", "mua", {
        pos: "động từ",
        note: "mǎi (thanh 3) = MUA, mài (thanh 4) = BÁN. Nhầm thanh là nhầm nghĩa!",
        example: s("你想买什么？", "Nǐ xiǎng mǎi shénme?", "Bạn muốn mua gì?"),
      }),
      w("东西", "dōngxi", "đông tây", "đồ, đồ vật", {
        pos: "danh từ",
        note: "Đọc xi thanh nhẹ. Nếu đọc dōngxī lại là “phía đông và phía tây”.",
        example: s("我想买东西。", "Wǒ xiǎng mǎi dōngxi.", "Tôi muốn mua đồ."),
      }),
      w("些", "xiē", "ta", "một vài, một ít (chỉ số lượng không xác định)", {
        pos: "lượng từ",
        note: "Đã gặp trong 一些. Sau động từ có thể bỏ 一: 买些东西 = mua ít đồ.",
        example: s("我想买些牛奶。", "Wǒ xiǎng mǎi xiē niúnǎi.", "Tôi muốn mua ít sữa."),
      }),
      w("吃", "chī", "cật", "ăn", {
        pos: "động từ",
        example: s("你想吃什么？", "Nǐ xiǎng chī shénme?", "Bạn muốn ăn gì?"),
      }),
      w("米饭", "mǐfàn", "mễ phạn", "cơm (gạo)", {
        pos: "danh từ",
        note: "米 “mễ” = gạo, 饭 “phạn” = cơm.",
        example: s("我想吃米饭。", "Wǒ xiǎng chī mǐfàn.", "Tôi muốn ăn cơm."),
      }),
      w("包子", "bāozi", "bao tử", "bánh bao", {
        pos: "danh từ",
        note: "包 = gói, bọc: bánh có nhân bọc trong vỏ bột. Hán Việt “bao tử” – nhưng không phải dạ dày đâu!",
        example: s("我喜欢吃包子。", "Wǒ xǐhuan chī bāozi.", "Tôi thích ăn bánh bao."),
      }),
      w("牛奶", "niúnǎi", "ngưu nãi", "sữa bò", {
        pos: "danh từ",
        note: "牛 ngưu = bò, 奶 nãi = sữa.",
        example: s("妈妈想买牛奶。", "Māma xiǎng mǎi niúnǎi.", "Mẹ muốn mua sữa."),
      }),
      w("好吃", "hǎochī", "hảo cật", "ngon (đồ ăn)", {
        pos: "tính từ",
        note: "好 + 吃 = ăn thấy ngon. Giống 好看 (đẹp, xem thấy hay) đã học.",
        example: s("这个包子真好吃！", "Zhège bāozi zhēn hǎochī!", "Cái bánh bao này ngon thật!"),
      }),
      w("非常", "fēicháng", "phi thường", "rất, vô cùng", {
        pos: "phó từ",
        note: "Mạnh hơn 很: 非常好吃 = cực kỳ ngon. “Phi thường” = khác thường.",
        example: s("饺子非常好吃。", "Jiǎozi fēicháng hǎochī.", "Sủi cảo cực kỳ ngon."),
      }),
      w("晚饭", "wǎnfàn", "vãn phạn", "bữa tối, cơm tối", {
        pos: "danh từ",
        note: "晚 = tối, 饭 = cơm. Bữa trưa là 午饭 (bài 8).",
        example: s("晚饭你想吃什么？", "Wǎnfàn nǐ xiǎng chī shénme?", "Bữa tối bạn muốn ăn gì?"),
      }),
      w("怎么", "zěnme", "chẩm ma", "thế nào, làm sao, bằng cách nào", {
        pos: "đại từ",
        example: s("你怎么去？", "Nǐ zěnme qù?", "Bạn đi bằng gì?"),
      }),
      w("坐", "zuò", "toạ", "ngồi; đi (xe, tàu, máy bay)", {
        pos: "động từ",
        note: "“Toạ” như “toạ đàm”. Đi xe là “ngồi xe”: 坐出租车.",
        example: s("我坐出租车去。", "Wǒ zuò chūzūchē qù.", "Tôi đi taxi đến đó."),
      }),
      w("出租车", "chūzūchē", "xuất tô xa", "xe taxi", {
        pos: "danh từ",
        note: "出租 = cho thuê, 车 = xe: “xe cho thuê”.",
        example: s("我们坐出租车去。", "Wǒmen zuò chūzūchē qù.", "Chúng mình đi taxi."),
      }),
    ],
    dialogues: [
      {
        title: "Xin số điện thoại",
        scene: "Hết giờ học, Minh hỏi số điện thoại mới của Lan.",
        lines: [
          l("Minh", "阮兰，你有中国手机吗？", "Ruǎn Lán, nǐ yǒu Zhōngguó shǒujī ma?", "Lan ơi, bạn có điện thoại Trung Quốc chưa?"),
          l("Lan", "有，这是我的新手机。", "Yǒu, zhè shì wǒ de xīn shǒujī.", "Có rồi, đây là điện thoại mới của mình."),
          l("Minh", "你的手机号是多少？", "Nǐ de shǒujī hào shì duōshao?", "Số di động của bạn là bao nhiêu?"),
          l("Lan", "一三九，八二七六，五零四八。", "Yāo sān jiǔ, bā èr qī liù, wǔ líng sì bā.", "139 8276 5048."),
          l("Minh", "我的是一三八，六六九二，零七五三。", "Wǒ de shì yāo sān bā, liù liù jiǔ èr, líng qī wǔ sān.", "Số của mình là 138 6692 0753."),
          l("Lan", "好的，谢谢！明天见！", "Hǎo de, xièxie! Míngtiān jiàn!", "Được rồi, cảm ơn nhé! Mai gặp lại!"),
        ],
      },
      {
        title: "Đi siêu thị",
        scene: "Minh hỏi kế hoạch ngày mai của Lan.",
        lines: [
          l("Minh", "明天你想做什么？", "Míngtiān nǐ xiǎng zuò shénme?", "Ngày mai bạn muốn làm gì?"),
          l("Lan", "我想去超市买东西。你呢？", "Wǒ xiǎng qù chāoshì mǎi dōngxi. Nǐ ne?", "Mình muốn đi siêu thị mua đồ. Còn bạn?"),
          l("Minh", "我也想去。你想买什么？", "Wǒ yě xiǎng qù. Nǐ xiǎng mǎi shénme?", "Mình cũng muốn đi. Bạn muốn mua gì?"),
          l("Lan", "我想买些牛奶和包子。哪儿有超市？", "Wǒ xiǎng mǎi xiē niúnǎi hé bāozi. Nǎr yǒu chāoshì?", "Mình muốn mua ít sữa và bánh bao. Ở đâu có siêu thị nhỉ?"),
          l("Minh", "那边有一个超市，非常大。", "Nàbiān yǒu yí ge chāoshì, fēicháng dà.", "Đằng kia có một siêu thị, to lắm."),
        ],
      },
      {
        title: "Đi ăn tối",
        scene: "Buổi chiều, Minh rủ Lan đi ăn tối ở khách sạn Tây An.",
        lines: [
          l("Minh", "晚饭你想吃什么？", "Wǎnfàn nǐ xiǎng chī shénme?", "Bữa tối bạn muốn ăn gì?"),
          l("Lan", "我想吃中国菜。", "Wǒ xiǎng chī Zhōngguó cài.", "Mình muốn ăn món Trung Quốc."),
          l(
            "Minh",
            "西安饭店的菜非常好吃。我们去西安饭店吃晚饭。",
            "Xī'ān Fàndiàn de cài fēicháng hǎochī. Wǒmen qù Xī'ān Fàndiàn chī wǎnfàn.",
            "Đồ ăn ở khách sạn Tây An ngon lắm. Chúng mình đến khách sạn Tây An ăn tối nhé.",
          ),
          l("Lan", "好！我们怎么去？", "Hǎo! Wǒmen zěnme qù?", "Được! Chúng mình đi bằng gì?"),
          l("Minh", "坐出租车去。", "Zuò chūzūchē qù.", "Đi taxi."),
        ],
      },
    ],
    grammar: [
      {
        title: "Động từ năng nguyện 想: muốn",
        pattern: "Chủ ngữ + 想 + Động từ (+ Tân ngữ)",
        explanation:
          "Bài 3 đã gặp 想 nghĩa “nhớ” (我想妈妈). Khi đứng trước một động từ, 想 nghĩa là “muốn”: 想吃 (muốn ăn), 想去 (muốn đi). Phủ định: 不想 + động từ. Hỏi: 你想…吗？ hoặc 你想 + động từ + 什么？",
        compareVi: "Trật tự giống hệt tiếng Việt: “Tôi muốn ăn bánh bao” → 我想吃包子.",
        examples: [
          s("我想吃包子。", "Wǒ xiǎng chī bāozi.", "Tôi muốn ăn bánh bao."),
          s("你想去哪儿？", "Nǐ xiǎng qù nǎr?", "Bạn muốn đi đâu?"),
          s("我不想去超市。", "Wǒ bù xiǎng qù chāoshì.", "Tôi không muốn đi siêu thị."),
        ],
      },
      {
        title: "Câu liên động (1): đi đâu làm gì",
        pattern: "Chủ ngữ + 去 + Nơi chốn + Động từ (+ Tân ngữ)",
        explanation:
          "Hai động từ đứng liền nhau cho cùng một chủ ngữ. Thứ tự theo đúng thứ tự xảy ra: đi đến đâu trước, làm gì sau. Việc thứ hai là mục đích của việc thứ nhất.",
        compareVi: "Tiếng Việt cũng nói “đi siêu thị mua đồ” – thứ tự y hệt, không cần thêm chữ “để”.",
        examples: [
          s("我去超市买东西。", "Wǒ qù chāoshì mǎi dōngxi.", "Tôi đi siêu thị mua đồ."),
          s("我们去西安饭店吃晚饭。", "Wǒmen qù Xī'ān Fàndiàn chī wǎnfàn.", "Chúng tôi đến khách sạn Tây An ăn tối."),
          s("明天我去那边买牛奶。", "Míngtiān wǒ qù nàbiān mǎi niúnǎi.", "Ngày mai tôi sang bên kia mua sữa."),
        ],
      },
      {
        title: "Đại từ nghi vấn 怎么: bằng cách nào",
        pattern: "怎么 + Động từ？ / 坐 + Phương tiện + 去",
        explanation:
          "怎么 đứng TRƯỚC động từ để hỏi cách làm: 怎么去 (đi bằng cách nào), 怎么吃 (ăn thế nào). Trả lời về phương tiện bằng 坐 + xe + 去: 坐出租车去.",
        compareVi: "Tiếng Việt đặt “thế nào / bằng gì” ở cuối (“đi bằng gì?”), tiếng Trung đặt 怎么 lên trước động từ: 怎么去？",
        examples: [
          s("你怎么去超市？", "Nǐ zěnme qù chāoshì?", "Bạn đi siêu thị bằng gì?"),
          s("我坐出租车去。", "Wǒ zuò chūzūchē qù.", "Tôi đi taxi."),
          s("这个怎么吃？", "Zhège zěnme chī?", "Cái này ăn thế nào?"),
        ],
      },
    ],
    characters: [
      c("吃", "chī", "cật", "ăn", "Có bộ 口 (miệng) – dùng miệng để “ăn”.", "口 (khẩu) + 乞 (khất)"),
      c("买", "mǎi", "mãi", "mua", "Chữ phồn thể 買 có 貝 (vỏ sò – tiền thời xưa): dùng tiền để “mua”."),
      c("去", "qù", "khứ", "đi", "Rời khỏi mảnh đất (土) của mình – là “đi”.", "土 (thổ – đất) + 厶"),
      c("机", "jī", "cơ", "máy", "Cỗ máy ngày xưa làm bằng gỗ (木) – 机 “cơ” như “cơ khí”.", "木 (mộc) + 几 (kỷ)"),
      c("话", "huà", "thoại", "lời nói", "Lời nói (讠) thốt ra từ cái lưỡi (舌) – “thoại” như “đối thoại”, “điện thoại”.", "讠(ngôn – lời nói) + 舌 (thiệt – lưỡi)"),
    ],
    arrange: [
      { vi: "Tôi muốn đi siêu thị mua đồ.", tokens: ["我", "想", "去", "超市", "买", "东西"], pinyin: "Wǒ xiǎng qù chāoshì mǎi dōngxi." },
      { vi: "Chúng mình đi taxi đến đó.", tokens: ["我们", "坐", "出租车", "去"], pinyin: "Wǒmen zuò chūzūchē qù." },
      { vi: "Số di động của bạn là bao nhiêu?", tokens: ["你的", "手机号", "是", "多少"], pinyin: "Nǐ de shǒujī hào shì duōshao?" },
    ],
    culture: {
      title: "Số 1 đọc là yāo",
      body:
        "Khi đọc số điện thoại, số phòng hay số xe buýt, người Trung Quốc đọc 一 là yāo thay vì yī, để khỏi nghe nhầm với 七 qī. Số di động ở Trung Quốc có 11 chữ số, luôn bắt đầu bằng 1 và thường đọc theo nhóm 3–4–4: 一三九，八二七六，五零四八.",
    },
  },

  /* ============================== BÀI 7 ============================== */
  {
    kind: "hsk",
    slug: "bai-7-may-gio",
    number: 7,
    hsk3: { level: 1, lesson: 7 },
    title: "Mấy giờ rồi?",
    titleZh: "我晚上六点半下班",
    titlePinyin: "Wǒ wǎnshang liù diǎn bàn xiàbān",
    description: "Hỏi và nói giờ, kể lịch học, lịch làm trong ngày, rủ bạn đi xem phim.",
    goals: ["Hỏi giờ và nói giờ, phút, rưỡi", "Kể giờ đi học, đi làm, tan làm", "Rủ bạn làm gì đó với 吧", "Nói ai đang làm gì với 在…呢"],
    icon: "点",
    words: [
      w("现在", "xiànzài", "hiện tại", "bây giờ", {
        pos: "danh từ",
        note: "“Hiện tại” – giống tiếng Việt.",
        example: s("现在几点？", "Xiànzài jǐ diǎn?", "Bây giờ là mấy giờ?"),
      }),
      w("点", "diǎn", "điểm", "giờ", {
        pos: "lượng từ",
        note: "Hỏi giờ: 几点？ Nói giờ: số + 点.",
        example: s("现在八点。", "Xiànzài bā diǎn.", "Bây giờ là 8 giờ."),
      }),
      w("分", "fēn", "phân", "phút", {
        pos: "lượng từ",
        note: "Dùng khi nói giờ: 八点十分 = 8 giờ 10 phút.",
        example: s("现在七点五十分。", "Xiànzài qī diǎn wǔshí fēn.", "Bây giờ là 7 giờ 50 phút."),
      }),
      w("半", "bàn", "bán", "rưỡi, một nửa", {
        pos: "số từ",
        note: "“Bán” như “bán cầu”, “bán nguyệt”.",
        example: s("我六点半下班。", "Wǒ liù diǎn bàn xiàbān.", "Tôi tan làm lúc sáu rưỡi."),
      }),
      w("分钟", "fēnzhōng", "phân chung", "phút (khoảng thời gian)", {
        pos: "danh từ",
        note: "十分钟 = mười phút (bao lâu). Khác 十分 trong 八点十分 (lúc 8 giờ 10).",
        example: s("我们休息十分钟。", "Wǒmen xiūxi shí fēnzhōng.", "Chúng ta nghỉ mười phút."),
      }),
      w("早上", "zǎoshang", "tảo thượng", "buổi sáng sớm", {
        pos: "danh từ",
        note: "早 = sớm. 早上好 = Chào buổi sáng.",
        example: s("早上好！", "Zǎoshang hǎo!", "Chào buổi sáng!"),
      }),
      w("上午", "shàngwǔ", "thượng ngọ", "buổi sáng (trước trưa)", {
        pos: "danh từ",
        note: "午 “ngọ” = giữa trưa (giờ Ngọ). “Thượng ngọ” = trước trưa.",
        example: s("上午我有课。", "Shàngwǔ wǒ yǒu kè.", "Buổi sáng tôi có tiết học."),
      }),
      w("下午", "xiàwǔ", "hạ ngọ", "buổi chiều", {
        pos: "danh từ",
        note: "“Hạ ngọ” = sau trưa.",
        example: s("下午你忙吗？", "Xiàwǔ nǐ máng ma?", "Chiều nay bạn có bận không?"),
      }),
      w("晚上", "wǎnshang", "vãn thượng", "buổi tối", {
        pos: "danh từ",
        note: "晚上好 = Chào buổi tối.",
        example: s("晚上好！", "Wǎnshang hǎo!", "Chào buổi tối!"),
      }),
      w("上班", "shàngbān", "thượng ban", "đi làm, vào ca", {
        pos: "động từ",
        note: "Ngược lại: 下班 xiàbān = tan làm (đã học ở bài 5).",
        example: s("爸爸八点上班。", "Bàba bā diǎn shàngbān.", "Bố đi làm lúc 8 giờ."),
      }),
      w("上课", "shàngkè", "thượng khoá", "vào lớp, lên lớp", {
        pos: "động từ",
        note: "上 = lên, vào; 课 = tiết học.",
        example: s("我们八点上课。", "Wǒmen bā diǎn shàngkè.", "Chúng tôi vào lớp lúc 8 giờ."),
      }),
      w("下课", "xiàkè", "hạ khoá", "tan học, hết tiết", {
        pos: "động từ",
        example: s("你几点下课？", "Nǐ jǐ diǎn xiàkè?", "Mấy giờ bạn tan học?"),
      }),
      w("课", "kè", "khoá", "bài học; tiết học", {
        pos: "danh từ",
        note: "“Khoá” như “khoá học”.",
        example: s("今天下午我没有课。", "Jīntiān xiàwǔ wǒ méiyǒu kè.", "Chiều nay tôi không có tiết."),
      }),
      w("在", "zài", "tại", "ở, tại; đang", {
        pos: "động từ / phó từ",
        note: "在 + nơi chốn = ở đâu (我在家). 在 + động từ = đang làm gì (我在上课). Bài 8 học 在 làm giới từ.",
        example: s("妈妈在家。", "Māma zài jiā.", "Mẹ ở nhà."),
      }),
      w("里", "lǐ", "lý", "trong, bên trong", {
        pos: "phương vị từ",
        note: "Đứng sau danh từ, thường đọc nhẹ: 家里 jiā li = trong nhà.",
        example: s("爸爸在家里。", "Bàba zài jiā li.", "Bố ở trong nhà."),
      }),
      w("医院", "yīyuàn", "y viện", "bệnh viện", {
        pos: "danh từ",
        note: "“Y viện” = viện chữa bệnh.",
        example: s("姐姐在医院。", "Jiějie zài yīyuàn.", "Chị gái đang ở bệnh viện."),
      }),
      w("店", "diàn", "điếm", "cửa hàng, quán", {
        pos: "danh từ",
        note: "饭店 = khách sạn, nhà hàng lớn; 商店 = cửa hàng (bài 10).",
        example: s("这个店的包子很好吃。", "Zhège diàn de bāozi hěn hǎochī.", "Bánh bao của quán này rất ngon."),
      }),
      w("看", "kàn", "khán", "xem, nhìn, đọc", {
        pos: "động từ",
        note: "“Khán” như “khán giả”. 看电影 = xem phim.",
        example: s("晚上我想看电影。", "Wǎnshang wǒ xiǎng kàn diànyǐng.", "Tối nay tôi muốn xem phim."),
      }),
      w("电影", "diànyǐng", "điện ảnh", "phim", {
        pos: "danh từ",
        note: "“Điện ảnh” – giống tiếng Việt.",
        example: s("你喜欢看电影吗？", "Nǐ xǐhuan kàn diànyǐng ma?", "Bạn có thích xem phim không?"),
      }),
      w("电影院", "diànyǐngyuàn", "điện ảnh viện", "rạp chiếu phim", {
        pos: "danh từ",
        note: "院 = viện, nơi chốn: 医院 (bệnh viện), 电影院 (rạp phim).",
        example: s("我们去电影院看电影。", "Wǒmen qù diànyǐngyuàn kàn diànyǐng.", "Chúng tôi đến rạp xem phim."),
      }),
      w("吧", "ba", "ba", "nhé, đi (đề nghị); chắc là… nhỉ (đoán)", {
        pos: "trợ từ",
        note: "Cuối câu đề nghị: 我们去吧 = Mình đi thôi. Cuối câu đoán: 你是学生吧？= Bạn là sinh viên nhỉ?",
        example: s("我们去看电影吧！", "Wǒmen qù kàn diànyǐng ba!", "Chúng mình đi xem phim đi!"),
      }),
      w("后", "hòu", "hậu", "sau", {
        pos: "phương vị từ",
        note: "Thời điểm + 后 = sau khi: 下课后 = sau khi tan học. “Hậu” như “hậu quả”.",
        example: s("下课后你去哪儿？", "Xiàkè hòu nǐ qù nǎr?", "Tan học xong bạn đi đâu?"),
      }),
      w("见", "jiàn", "kiến", "gặp, thấy", {
        pos: "động từ",
        note: "Đã gặp trong 再见. Thời gian + 见 = hẹn gặp lúc đó: 明天见 = mai gặp nhé.",
        example: s("明天见！", "Míngtiān jiàn!", "Mai gặp nhé!"),
      }),
      w("事", "shì", "sự", "việc, chuyện", {
        pos: "danh từ",
        note: "Đã gặp trong 没事. 有事 = có việc.",
        example: s("你有事吗？", "Nǐ yǒu shì ma?", "Bạn có việc gì không?"),
      }),
    ],
    dialogues: [
      {
        title: "Mấy giờ rồi?",
        scene: "Buổi sáng, Lan và Minh đang ăn sáng ở căng tin.",
        lines: [
          l("Lan", "王明，现在几点？", "Wáng Míng, xiànzài jǐ diǎn?", "Minh ơi, mấy giờ rồi?"),
          l("Minh", "现在七点五十分。", "Xiànzài qī diǎn wǔshí fēn.", "Bây giờ là 7 giờ 50."),
          l("Lan", "我们八点上课吧？", "Wǒmen bā diǎn shàngkè ba?", "Mình vào lớp lúc 8 giờ nhỉ?"),
          l("Minh", "对，还有十分钟。", "Duì, hái yǒu shí fēnzhōng.", "Đúng rồi, còn mười phút nữa."),
          l("Lan", "我们去上课吧！", "Wǒmen qù shàngkè ba!", "Mình đi học thôi!"),
        ],
      },
      {
        title: "Chị gái của Minh",
        scene: "Lan hỏi về công việc của chị gái Minh.",
        lines: [
          l("Lan", "你姐姐几点上班？", "Nǐ jiějie jǐ diǎn shàngbān?", "Chị bạn đi làm lúc mấy giờ?"),
          l(
            "Minh",
            "她早上七点半上班，晚上六点半下班。",
            "Tā zǎoshang qī diǎn bàn shàngbān, wǎnshang liù diǎn bàn xiàbān.",
            "Chị ấy đi làm lúc 7 rưỡi sáng, tan làm lúc 6 rưỡi tối.",
          ),
          l("Lan", "她的工作真忙！她现在在哪儿？", "Tā de gōngzuò zhēn máng! Tā xiànzài zài nǎr?", "Công việc của chị ấy bận thật! Giờ chị ấy đang ở đâu?"),
          l("Minh", "她现在在医院。", "Tā xiànzài zài yīyuàn.", "Giờ chị ấy đang ở bệnh viện."),
        ],
      },
      {
        title: "Rủ đi xem phim",
        scene: "Minh gọi điện cho Lan.",
        lines: [
          l("Minh", "喂，阮兰，你在做什么呢？", "Wéi, Ruǎn Lán, nǐ zài zuò shénme ne?", "Alô, Lan à, bạn đang làm gì đấy?"),
          l("Lan", "我在上课呢。有事吗？", "Wǒ zài shàngkè ne. Yǒu shì ma?", "Mình đang học đấy. Có việc gì thế?"),
          l("Minh", "晚上我们去看电影吧！", "Wǎnshang wǒmen qù kàn diànyǐng ba!", "Tối nay mình đi xem phim đi!"),
          l("Lan", "好！几点？", "Hǎo! Jǐ diǎn?", "Được! Mấy giờ?"),
          l("Minh", "七点半。电影院在超市那边。", "Qī diǎn bàn. Diànyǐngyuàn zài chāoshì nàbiān.", "7 rưỡi. Rạp phim ở phía siêu thị."),
          l("Lan", "好，晚上见！", "Hǎo, wǎnshang jiàn!", "Ừ, tối gặp nhé!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Cách nói giờ (2): giờ, phút",
        pattern: "Số + 点 + Số + 分 / Số + 点 + 半",
        explanation:
          "Giờ trước, phút sau: 八点十分 (8 giờ 10). Nửa giờ dùng 半: 六点半 (6 rưỡi). 2 giờ nói là 两点, không nói 二点. Hỏi giờ: 现在几点？ Thêm buổi ở trước giờ: 晚上六点半 (6 rưỡi tối).",
        compareVi: "Tiếng Việt nói “6 giờ tối”, tiếng Trung đặt buổi lên trước: 晚上六点.",
        examples: [
          s("现在八点十分。", "Xiànzài bā diǎn shí fēn.", "Bây giờ là 8 giờ 10."),
          s("我晚上六点半下班。", "Wǒ wǎnshang liù diǎn bàn xiàbān.", "Tôi tan làm lúc 6 rưỡi tối."),
          s("现在两点。", "Xiànzài liǎng diǎn.", "Bây giờ là 2 giờ."),
        ],
      },
      {
        title: "Trợ từ ngữ khí 吧 (1)",
        pattern: "Câu đề nghị + 吧！ / Câu đoán + 吧？",
        explanation:
          "吧 cuối câu đề nghị làm lời nói mềm hơn, như “nhé, đi, thôi”. Cuối câu hỏi, 吧 cho biết người hỏi đã đoán được câu trả lời, chỉ muốn xác nhận lại.",
        compareVi: "我们去吧！= “Mình đi thôi!”; 你是学生吧？= “Bạn là sinh viên nhỉ?”",
        examples: [
          s("我们去看电影吧！", "Wǒmen qù kàn diànyǐng ba!", "Chúng mình đi xem phim đi!"),
          s("我们休息十分钟吧。", "Wǒmen xiūxi shí fēnzhōng ba.", "Chúng ta nghỉ mười phút nhé."),
          s("你是学生吧？", "Nǐ shì xuésheng ba?", "Bạn là sinh viên nhỉ?"),
        ],
      },
      {
        title: "Vị trí của thời gian và phó từ",
        pattern: "(Thời gian) + Chủ ngữ + (Thời gian) + Phó từ + Động từ",
        explanation:
          "Từ chỉ thời gian đứng TRƯỚC động từ, có thể ở đầu câu hoặc ngay sau chủ ngữ, không bao giờ ở cuối câu. Phó từ như 也, 都, 不 đứng sau thời gian, sát trước động từ.",
        compareVi: "Tiếng Việt nói được “Tôi tan làm lúc 6 giờ” (giờ ở cuối). Tiếng Trung bắt buộc: 我六点下班.",
        examples: [
          s("她早上七点半上班。", "Tā zǎoshang qī diǎn bàn shàngbān.", "Chị ấy đi làm lúc 7 rưỡi sáng."),
          s("明天我不上班。", "Míngtiān wǒ bú shàngbān.", "Ngày mai tôi không đi làm."),
          s("我明天也上课。", "Wǒ míngtiān yě shàngkè.", "Ngày mai tôi cũng đi học."),
        ],
      },
      {
        title: "Trợ từ ngữ khí 呢 (2): đang làm gì",
        pattern: "Chủ ngữ + 在 + Động từ + 呢",
        explanation:
          "呢 ở cuối câu kể cho biết việc đang diễn ra. Thường đi cùng 在 (đang). Có thể chỉ dùng 在 hoặc chỉ dùng 呢, dùng cả hai nghe tự nhiên nhất trong văn nói.",
        compareVi: "在 giống “đang”, 呢 giống “đấy”: 我在上课呢 = “Tớ đang học đấy.”",
        examples: [
          s("我在上课呢。", "Wǒ zài shàngkè ne.", "Tớ đang học đấy."),
          s("妈妈在做饭呢。", "Māma zài zuò fàn ne.", "Mẹ đang nấu cơm."),
          s("你在看什么呢？", "Nǐ zài kàn shénme ne?", "Bạn đang xem gì thế?"),
        ],
      },
    ],
    characters: [
      c("点", "diǎn", "điểm", "giờ, điểm", "Bốn chấm lửa (灬) bên dưới – như các “điểm” chấm trên mặt đồng hồ.", "占 (chiêm) + 灬 (hoả – lửa)"),
      c("见", "jiàn", "kiến", "thấy, gặp", "Con mắt to đặt trên đôi chân người (儿): bước tới để “thấy”, để “gặp”.", "phồn thể 見 = 目 (mục – mắt) + 儿 (nhân – người)"),
      c("现", "xiàn", "hiện", "hiện ra", "Viên ngọc (王) hiện ra trước mắt (见) – “hiện” tại.", "王 (ngọc) + 见 (kiến – thấy)"),
      c("早", "zǎo", "tảo", "sớm", "Mặt trời (日) vừa nhô lên trên ngọn cây (十) – trời còn sớm.", "日 (nhật) + 十"),
      c("晚", "wǎn", "vãn", "muộn, tối", "Mặt trời (日) đã khuất đi – trời tối, muộn rồi.", "日 (nhật) + 免 (miễn)"),
    ],
    arrange: [
      { vi: "Tôi tan làm lúc 6 rưỡi tối.", tokens: ["我", "晚上", "六点半", "下班"], pinyin: "Wǒ wǎnshang liù diǎn bàn xiàbān." },
      { vi: "Tối nay mình đi xem phim nhé!", tokens: ["晚上", "我们", "去", "看电影", "吧"], pinyin: "Wǎnshang wǒmen qù kàn diànyǐng ba!" },
      { vi: "Tớ đang học đấy.", tokens: ["我", "在", "上课", "呢"], pinyin: "Wǒ zài shàngkè ne." },
    ],
    culture: {
      title: "Giờ giấc ở Trung Quốc",
      body:
        "Trường học và công sở thường bắt đầu lúc 8 giờ. Nghỉ trưa khá dài, nhiều nơi nghỉ từ 12 giờ đến 2 giờ chiều và có giờ ngủ trưa (午休 wǔxiū). Khi hẹn giờ, nhớ nói rõ buổi: 早上六点 là 6 giờ sáng, 晚上六点 là 6 giờ tối.",
    },
  },

  /* ============================== BÀI 8 ============================== */
  {
    kind: "hsk",
    slug: "bai-8-noi-lam-viec",
    number: 8,
    hsk3: { level: 1, lesson: 8 },
    title: "Nơi làm việc",
    titleZh: "我爸爸也在医院工作",
    titlePinyin: "Wǒ bàba yě zài yīyuàn gōngzuò",
    description: "Nói ai làm việc ở đâu, tả vị trí đồ vật trong phòng, hỏi xin phép với 能.",
    goals: ["Nói làm việc, học, ăn ở đâu với 在", "Tả vị trí: trên, dưới, trong, ngoài, trước", "Hỏi có thể làm gì không với 能"],
    icon: "医",
    words: [
      w("医生", "yīshēng", "y sinh", "bác sĩ", {
        pos: "danh từ",
        note: "Gọi bác sĩ bằng Họ + 医生: 胡医生 = bác sĩ Hồ.",
        example: s("我爸爸是医生。", "Wǒ bàba shì yīshēng.", "Bố tôi là bác sĩ."),
      }),
      w("病人", "bìngrén", "bệnh nhân", "bệnh nhân, người bệnh", {
        pos: "danh từ",
        note: "Hán Việt “bệnh nhân” – giống tiếng Việt.",
        example: s("今天医院里病人很多。", "Jīntiān yīyuàn li bìngrén hěn duō.", "Hôm nay trong bệnh viện có rất nhiều bệnh nhân."),
      }),
      w("学校", "xuéxiào", "học hiệu", "trường học", {
        pos: "danh từ",
        note: "“Học hiệu” – như “hiệu trưởng” là người đứng đầu trường.",
        example: s("我们的学校很大。", "Wǒmen de xuéxiào hěn dà.", "Trường của chúng tôi rất lớn."),
      }),
      w("书店", "shūdiàn", "thư điếm", "hiệu sách", {
        pos: "danh từ",
        note: "书 = sách, 店 = cửa hàng.",
        example: s("学校里有一个书店。", "Xuéxiào li yǒu yí ge shūdiàn.", "Trong trường có một hiệu sách."),
      }),
      w("房间", "fángjiān", "phòng gian", "phòng, căn phòng", {
        pos: "danh từ",
        example: s("这是我的房间。", "Zhè shì wǒ de fángjiān.", "Đây là phòng của tôi."),
      }),
      w("桌子", "zhuōzi", "trác tử", "cái bàn", {
        pos: "danh từ",
        example: s("这是我的桌子。", "Zhè shì wǒ de zhuōzi.", "Đây là bàn của tôi."),
      }),
      w("小", "xiǎo", "tiểu", "nhỏ, bé", {
        pos: "tính từ",
        note: "“Tiểu” như “tiểu học”. Ngược lại là 大.",
        example: s("我的房间很小。", "Wǒ de fángjiān hěn xiǎo.", "Phòng của tôi rất nhỏ."),
      }),
      w("漂亮", "piàoliang", "phiêu lượng", "đẹp", {
        pos: "tính từ",
        note: "Dùng cho người, quần áo, nhà cửa… 真漂亮！= Đẹp quá!",
        example: s("你的房间真漂亮！", "Nǐ de fángjiān zhēn piàoliang!", "Phòng của bạn đẹp thật!"),
      }),
      w("猫", "māo", "miêu", "con mèo", {
        pos: "danh từ",
        note: "Đọc giống tiếng mèo kêu: māo.",
        example: s("我家有一只猫。", "Wǒ jiā yǒu yì zhī māo.", "Nhà tôi có một con mèo."),
      }),
      w("只", "zhī", "chích", "con (lượng từ cho nhiều loài động vật)", {
        pos: "lượng từ",
        note: "一只猫 = một con mèo. Đọc zhī thanh 1. Lên HSK 3 sẽ gặp chữ này đọc zhǐ, nghĩa là “chỉ”.",
        example: s("我家有两只猫。", "Wǒ jiā yǒu liǎng zhī māo.", "Nhà tôi có hai con mèo."),
      }),
      w("看见", "kànjiàn", "khán kiến", "nhìn thấy", {
        pos: "động từ",
        note: "看 là hành động nhìn, 看见 là nhìn và thấy được.",
        example: s("我没看见你的猫。", "Wǒ méi kànjiàn nǐ de māo.", "Tôi không thấy con mèo của bạn."),
      }),
      w("没", "méi", "một", "không, chưa (phủ định việc đã xảy ra); không có", {
        pos: "phó từ",
        note: "没 + động từ = đã không / chưa làm. 不 + động từ = không (ý muốn, thói quen). 没 cũng là dạng ngắn của 没有.",
        example: s("我今天没上班。", "Wǒ jīntiān méi shàngbān.", "Hôm nay tôi không đi làm."),
      }),
      w("能", "néng", "năng", "có thể", {
        pos: "động từ năng nguyện",
        note: "“Năng” như “năng lực”. Hỏi xin phép: 我能…吗？",
        example: s("明天你能去学校吗？", "Míngtiān nǐ néng qù xuéxiào ma?", "Ngày mai bạn có thể đến trường không?"),
      }),
      w("到", "dào", "đáo", "đến, tới", {
        pos: "động từ",
        note: "“Đáo” như “đáo hạn”, “chu đáo”.",
        example: s("你几点到学校？", "Nǐ jǐ diǎn dào xuéxiào?", "Mấy giờ bạn đến trường?"),
      }),
      w("饭", "fàn", "phạn", "cơm; bữa ăn", {
        pos: "danh từ",
        note: "Đã gặp trong 做饭, 米饭, 晚饭. 吃饭 = ăn cơm, đi ăn.",
        example: s("我们去吃饭吧！", "Wǒmen qù chī fàn ba!", "Chúng mình đi ăn cơm thôi!"),
      }),
      w("午饭", "wǔfàn", "ngọ phạn", "bữa trưa", {
        pos: "danh từ",
        note: "午 = trưa (như 上午, 下午), 饭 = cơm.",
        example: s("你在哪儿吃午饭？", "Nǐ zài nǎr chī wǔfàn?", "Bạn ăn trưa ở đâu?"),
      }),
      w("前", "qián", "tiền", "trước, phía trước", {
        pos: "phương vị từ",
        note: "Hán Việt “tiền” như “tiền sảnh”, “tiền đạo”.",
        example: s("书店在学校前。", "Shūdiàn zài xuéxiào qián.", "Hiệu sách ở trước trường."),
      }),
      w("外", "wài", "ngoại", "ngoài, bên ngoài", {
        pos: "phương vị từ",
        note: "“Ngoại” như “ngoại quốc”.",
        example: s("猫在房间外。", "Māo zài fángjiān wài.", "Con mèo ở ngoài phòng."),
      }),
      w("下", "xià", "hạ", "dưới, phía dưới", {
        pos: "phương vị từ",
        note: "Đã gặp trong 下班, 下午. Đứng sau danh từ chỉ vị trí: 桌子下 = dưới bàn.",
        example: s("猫在桌子下。", "Māo zài zhuōzi xià.", "Con mèo ở dưới bàn."),
      }),
    ],
    dialogues: [
      {
        title: "Bố mẹ làm nghề gì?",
        scene: "Lan và Minh nói chuyện về gia đình.",
        lines: [
          l("Lan", "王明，你爸爸做什么工作？", "Wáng Míng, nǐ bàba zuò shénme gōngzuò?", "Minh ơi, bố bạn làm nghề gì?"),
          l("Minh", "我爸爸是医生，他在医院工作。", "Wǒ bàba shì yīshēng, tā zài yīyuàn gōngzuò.", "Bố mình là bác sĩ, bố làm ở bệnh viện."),
          l("Lan", "我爸爸也在医院工作！", "Wǒ bàba yě zài yīyuàn gōngzuò!", "Bố mình cũng làm ở bệnh viện!"),
          l("Minh", "真的吗？他也是医生吗？", "Zhēn de ma? Tā yě shì yīshēng ma?", "Thật à? Bố bạn cũng là bác sĩ à?"),
          l(
            "Lan",
            "对。他很忙，早上七点到医院，晚上八点下班。",
            "Duì. Tā hěn máng, zǎoshang qī diǎn dào yīyuàn, wǎnshang bā diǎn xiàbān.",
            "Ừ. Bố mình bận lắm, 7 giờ sáng đến bệnh viện, 8 giờ tối mới tan làm.",
          ),
        ],
      },
      {
        title: "Tìm bác sĩ Hồ",
        scene: "Lan đến bệnh viện gặp bác sĩ Hồ, hỏi y tá ở quầy.",
        lines: [
          l("Lan", "您好！请问，胡医生在吗？", "Nín hǎo! Qǐngwèn, Hú yīshēng zài ma?", "Chào chị! Cho hỏi, bác sĩ Hồ có ở đây không ạ?"),
          l("Y tá", "在，他在三零五房间。", "Zài, tā zài sān líng wǔ fángjiān.", "Có, bác sĩ đang ở phòng 305."),
          l("Lan", "我能去吗？", "Wǒ néng qù ma?", "Em có thể vào được không ạ?"),
          l("Y tá", "现在不能。他在看病人呢。", "Xiànzài bù néng. Tā zài kàn bìngrén ne.", "Bây giờ thì chưa được. Bác sĩ đang khám cho bệnh nhân."),
          l("Lan", "好，谢谢您！", "Hǎo, xièxie nín!", "Vâng, em cảm ơn chị!"),
        ],
      },
      {
        title: "Con mèo ở đâu?",
        scene: "Lan đến nhà Minh chơi. Minh đang tìm mèo.",
        lines: [
          l("Minh", "阮兰，你看见我的猫没有？", "Ruǎn Lán, nǐ kànjiàn wǒ de māo méiyǒu?", "Lan ơi, bạn có thấy con mèo của mình không?"),
          l("Lan", "没看见。你有几只猫？", "Méi kànjiàn. Nǐ yǒu jǐ zhī māo?", "Không thấy. Bạn có mấy con mèo?"),
          l("Minh", "两只。一只很大，一只很小。", "Liǎng zhī. Yì zhī hěn dà, yì zhī hěn xiǎo.", "Hai con. Một con to, một con nhỏ."),
          l("Lan", "小猫在桌子下！", "Xiǎo māo zài zhuōzi xià!", "Mèo con ở dưới bàn kìa!"),
          l("Minh", "大猫呢？", "Dà māo ne?", "Còn mèo lớn?"),
          l("Lan", "它在房间外。真漂亮！", "Tā zài fángjiān wài. Zhēn piàoliang!", "Nó ở ngoài phòng. Đẹp quá!"),
        ],
      },
      {
        title: "Ăn trưa ở đâu?",
        scene: "Giờ nghỉ trưa ở trường.",
        lines: [
          l("Minh", "你在哪儿吃午饭？", "Nǐ zài nǎr chī wǔfàn?", "Bạn ăn trưa ở đâu?"),
          l("Lan", "我在学校吃饭。学校的饭很好吃。", "Wǒ zài xuéxiào chī fàn. Xuéxiào de fàn hěn hǎochī.", "Mình ăn ở trường. Cơm ở trường ngon lắm."),
          l("Minh", "下午你能去书店吗？", "Xiàwǔ nǐ néng qù shūdiàn ma?", "Chiều nay bạn đi hiệu sách được không?"),
          l("Lan", "能。书店在哪儿？", "Néng. Shūdiàn zài nǎr?", "Được. Hiệu sách ở đâu?"),
          l("Minh", "在学校前。", "Zài xuéxiào qián.", "Ở trước trường."),
        ],
      },
    ],
    grammar: [
      {
        title: "Phương vị từ: trên, dưới, trong, ngoài, trước",
        pattern: "Danh từ + 里 / 下 / 外 / 前",
        explanation:
          "Phương vị từ đứng SAU danh từ để chỉ vị trí: 家里 (trong nhà), 桌子下 (dưới bàn), 房间外 (ngoài phòng), 学校前 (trước trường). Hỏi vị trí: … 在哪儿？",
        compareVi: "Tiếng Việt nói “dưới bàn” (vị trí đứng trước), tiếng Trung đảo lại: 桌子下 (“bàn dưới”).",
        examples: [
          s("猫在桌子下。", "Māo zài zhuōzi xià.", "Con mèo ở dưới bàn."),
          s("书店在学校前。", "Shūdiàn zài xuéxiào qián.", "Hiệu sách ở trước trường."),
          s("妈妈在家里。", "Māma zài jiā li.", "Mẹ ở trong nhà."),
        ],
      },
      {
        title: "Giới từ 在: làm gì ở đâu",
        pattern: "Chủ ngữ + 在 + Nơi chốn + Động từ (+ Tân ngữ)",
        explanation:
          "Muốn nói làm việc gì ở đâu, đặt 在 + nơi chốn TRƯỚC động từ. Hỏi: 你在哪儿 + động từ？",
        compareVi: "“Tôi làm việc ở bệnh viện” → 我在医院工作. Không nói 我工作在医院 – lỗi người Việt rất hay mắc.",
        examples: [
          s("我爸爸在医院工作。", "Wǒ bàba zài yīyuàn gōngzuò.", "Bố tôi làm việc ở bệnh viện."),
          s("我在学校吃午饭。", "Wǒ zài xuéxiào chī wǔfàn.", "Tôi ăn trưa ở trường."),
          s("你在哪儿工作？", "Nǐ zài nǎr gōngzuò?", "Bạn làm việc ở đâu?"),
        ],
      },
      {
        title: "Động từ năng nguyện 能: có thể",
        pattern: "Chủ ngữ + 能 / 不能 + Động từ",
        explanation:
          "能 nói có khả năng hoặc có điều kiện để làm gì. Dùng để hỏi xin phép: 我能…吗？ Phủ định là 不能 (không thể, không được).",
        compareVi: "会 (bài 5) là “biết” nhờ học mà có; 能 là “có thể”, “được” vì đủ điều kiện.",
        examples: [
          s("明天你能去书店吗？", "Míngtiān nǐ néng qù shūdiàn ma?", "Ngày mai bạn có thể đi hiệu sách không?"),
          s("现在不能。", "Xiànzài bù néng.", "Bây giờ thì không được."),
          s("我能看看吗？", "Wǒ néng kànkan ma?", "Tôi xem một chút được không?"),
        ],
      },
    ],
    characters: [
      c("饭", "fàn", "phạn", "cơm", "Thứ để ăn (饣) mỗi ngày – là cơm.", "饣(thực – ăn) + 反 (phản)"),
      c("医", "yī", "y", "chữa bệnh", "Mũi tên (矢) cất trong hộp (匚): ngày xưa thầy thuốc dùng kim, dao nhỏ để chữa bệnh – “y” như “y tế”.", "匚 (phương – cái hộp) + 矢 (thỉ – mũi tên)"),
      c("小", "xiǎo", "tiểu", "nhỏ", "Nét móc ở giữa, hai chấm nhỏ hai bên – như hạt cát nhỏ xíu tách ra."),
      c("外", "wài", "ngoại", "ngoài", "Muốn bói (卜) vào buổi tối (夕) thì phải ra ngoài trời xem sao – “ngoại” là bên ngoài.", "夕 (tịch – buổi tối) + 卜 (bốc – bói)"),
      c("猫", "māo", "miêu", "mèo", "Con vật (犭) kêu “miêu miêu” – mèo; 苗 gợi âm.", "犭 (khuyển) + 苗 (miêu)"),
    ],
    arrange: [
      { vi: "Bố tôi cũng làm việc ở bệnh viện.", tokens: ["我爸爸", "也", "在", "医院", "工作"], pinyin: "Wǒ bàba yě zài yīyuàn gōngzuò." },
      { vi: "Con mèo ở dưới bàn.", tokens: ["猫", "在", "桌子", "下"], pinyin: "Māo zài zhuōzi xià." },
      { vi: "Chiều nay bạn đi hiệu sách được không?", tokens: ["下午", "你", "能", "去", "书店", "吗"], pinyin: "Xiàwǔ nǐ néng qù shūdiàn ma?" },
    ],
    culture: {
      title: "Gọi người theo nghề",
      body:
        "Người Trung Quốc hay gọi người làm nghề bằng Họ + nghề: 胡医生 (bác sĩ Hồ), 李老师 (cô Lý). Ở bệnh viện, bệnh nhân và y tá đều gọi bác sĩ như vậy, không gọi tên riêng. Cách gọi này vừa lịch sự vừa dễ nhớ – giống người Việt gọi “bác sĩ Hồ”, “cô Lý”.",
    },
  },

  /* ============================== BÀI 9 ============================== */
  {
    kind: "hsk",
    slug: "bai-9-lich-hoc",
    number: 9,
    hsk3: { level: 1, lesson: 9 },
    title: "Lịch học",
    titleZh: "我明天上午在学校学习",
    titlePinyin: "Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí",
    description: "Kể kế hoạch theo buổi trong ngày, tả căn phòng có những gì, nói thứ tự với 第.",
    goals: ["Nói làm gì, ở đâu, lúc nào theo đúng thứ tự", "Tả nơi nào có gì với 有", "Đếm thứ tự: thứ nhất, thứ hai…"],
    icon: "书",
    words: [
      w("学习", "xuéxí", "học tập", "học, học tập", {
        pos: "động từ",
        note: "Hán Việt “học tập” – giống hệt tiếng Việt.",
        example: s("我在学校学习中文。", "Wǒ zài xuéxiào xuéxí Zhōngwén.", "Tôi học tiếng Trung ở trường."),
      }),
      w("书", "shū", "thư", "sách", {
        pos: "danh từ",
        note: "“Thư” như “thư viện”, “thư pháp”.",
        example: s("这是我的书。", "Zhè shì wǒ de shū.", "Đây là sách của tôi."),
      }),
      w("本", "běn", "bản", "quyển, cuốn (lượng từ cho sách, vở)", {
        pos: "lượng từ",
        note: "“Bản” như “bản thảo”, “văn bản”.",
        example: s("我有三本书。", "Wǒ yǒu sān běn shū.", "Tôi có ba quyển sách."),
      }),
      w("读书", "dúshū", "độc thư", "đọc sách; đi học", {
        pos: "động từ",
        note: "读 = đọc (như “độc giả”). 读书 còn có nghĩa là “đi học”.",
        example: s("我喜欢读书。", "Wǒ xǐhuan dúshū.", "Tôi thích đọc sách."),
      }),
      w("朋友", "péngyou", "bằng hữu", "bạn bè", {
        pos: "danh từ",
        note: "“Bằng hữu” – từ Hán Việt quen thuộc. Đã gặp trong 女朋友.",
        example: s("我们是好朋友。", "Wǒmen shì hǎo péngyou.", "Chúng tôi là bạn tốt."),
      }),
      w("那", "nà", "na", "kia, đó", {
        pos: "đại từ",
        note: "Đối lập với 这 (này). 那 chỉ vật ở xa.",
        example: s("那是我的书。", "Nà shì wǒ de shū.", "Kia là sách của tôi."),
      }),
      w("那个", "nàge", "na cá", "cái kia, cái đó; người kia", {
        pos: "đại từ",
        note: "那 + 个: dùng khi có danh từ đi sau. 这个 = cái này.",
        example: s("那个人是谁？", "Nàge rén shì shéi?", "Người kia là ai?"),
      }),
      w("边", "biān", "biên", "bên, phía", {
        pos: "danh từ",
        note: "Đã gặp trong 那边. Ghép với phương vị từ: 前边, 外边, 上边…",
        example: s("你坐我这边吧。", "Nǐ zuò wǒ zhèbiān ba.", "Bạn ngồi bên này với mình nhé."),
      }),
      w("前边", "qiánbian", "tiền biên", "phía trước", {
        pos: "phương vị từ",
        example: s("学校前边有一个书店。", "Xuéxiào qiánbian yǒu yí ge shūdiàn.", "Phía trước trường có một hiệu sách."),
      }),
      w("外边", "wàibian", "ngoại biên", "bên ngoài", {
        pos: "phương vị từ",
        example: s("外边有很多人。", "Wàibian yǒu hěn duō rén.", "Bên ngoài có rất nhiều người."),
      }),
      w("上", "shàng", "thượng", "trên, phía trên", {
        pos: "phương vị từ",
        note: "Đứng sau danh từ thường đọc nhẹ: 桌子上 zhuōzi shang = trên bàn.",
        example: s("桌子上有一本书。", "Zhuōzi shang yǒu yì běn shū.", "Trên bàn có một quyển sách."),
      }),
      w("椅子", "yǐzi", "ỷ tử", "cái ghế", {
        pos: "danh từ",
        note: "椅 có bộ 木 (gỗ): ghế gỗ.",
        example: s("椅子上有一只猫。", "Yǐzi shang yǒu yì zhī māo.", "Trên ghế có một con mèo."),
      }),
      w("白天", "báitiān", "bạch thiên", "ban ngày", {
        pos: "danh từ",
        note: "白 = trắng, sáng; 天 = ngày.",
        example: s("白天我在学校学习。", "Báitiān wǒ zài xuéxiào xuéxí.", "Ban ngày tôi học ở trường."),
      }),
      w("电视", "diànshì", "điện thị", "tivi", {
        pos: "danh từ",
        note: "看电视 = xem tivi.",
        example: s("晚上我在家看电视。", "Wǎnshang wǒ zài jiā kàn diànshì.", "Buổi tối tôi xem tivi ở nhà."),
      }),
      w("狗", "gǒu", "cẩu", "con chó", {
        pos: "danh từ",
        example: s("我家有一只狗。", "Wǒ jiā yǒu yì zhī gǒu.", "Nhà tôi có một con chó."),
      }),
      w("玩", "wán", "ngoạn", "chơi", {
        pos: "động từ",
        note: "“Ngoạn” như “du ngoạn”.",
        example: s("我们去外边玩吧！", "Wǒmen qù wàibian wán ba!", "Chúng mình ra ngoài chơi đi!"),
      }),
      w("唱", "chàng", "xướng", "hát", {
        pos: "động từ",
        note: "“Xướng” như “đề xướng”, “xướng ca”.",
        example: s("你会唱中文歌吗？", "Nǐ huì chàng Zhōngwén gē ma?", "Bạn biết hát bài hát tiếng Trung không?"),
      }),
      w("歌", "gē", "ca", "bài hát", {
        pos: "danh từ",
        note: "“Ca” như “ca sĩ”, “ca khúc”. 唱歌 = hát.",
        example: s("我喜欢唱中文歌。", "Wǒ xǐhuan chàng Zhōngwén gē.", "Tôi thích hát bài hát tiếng Trung."),
      }),
      w("好听", "hǎotīng", "hảo thính", "hay, êm tai", {
        pos: "tính từ",
        note: "好 + 听 (nghe) = nghe hay. Cùng kiểu với 好看, 好吃.",
        example: s("你唱歌真好听！", "Nǐ chàng gē zhēn hǎotīng!", "Bạn hát hay thật!"),
      }),
      w("第", "dì", "đệ", "thứ (đứng trước số để chỉ thứ tự)", {
        pos: "tiền tố",
        note: "“Đệ” như “đệ nhất” (thứ nhất).",
        example: s("这是我第一天上课。", "Zhè shì wǒ dì yī tiān shàngkè.", "Đây là ngày đầu tiên tôi đi học."),
      }),
    ],
    dialogues: [
      {
        title: "Kế hoạch ngày mai",
        scene: "Minh hỏi lịch ngày mai của Lan.",
        lines: [
          l("Minh", "阮兰，明天上午你做什么？", "Ruǎn Lán, míngtiān shàngwǔ nǐ zuò shénme?", "Lan ơi, sáng mai bạn làm gì?"),
          l(
            "Lan",
            "我明天上午在学校学习，下午在家休息。",
            "Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí, xiàwǔ zài jiā xiūxi.",
            "Sáng mai mình học ở trường, chiều nghỉ ở nhà.",
          ),
          l("Minh", "晚上呢？我们去朋友家玩吧！", "Wǎnshang ne? Wǒmen qù péngyou jiā wán ba!", "Còn buổi tối? Mình đến nhà bạn chơi đi!"),
          l("Lan", "好！你朋友家在哪儿？", "Hǎo! Nǐ péngyou jiā zài nǎr?", "Được! Nhà bạn của bạn ở đâu?"),
          l("Minh", "在学校前边。", "Zài xuéxiào qiánbian.", "Ở phía trước trường."),
        ],
      },
      {
        title: "Ở nhà Tiểu Lý",
        scene: "Tối hôm sau, Lan và Minh đến nhà Tiểu Lý, bạn của Minh.",
        lines: [
          l("Lan", "你的房间真漂亮！桌子上有很多书。", "Nǐ de fángjiān zhēn piàoliang! Zhuōzi shang yǒu hěn duō shū.", "Phòng bạn đẹp thật! Trên bàn có nhiều sách quá."),
          l("Tiểu Lý", "对，我喜欢读书。那本是中文书。", "Duì, wǒ xǐhuan dúshū. Nà běn shì Zhōngwén shū.", "Ừ, mình thích đọc sách. Quyển kia là sách tiếng Trung."),
          l("Lan", "椅子上有一只小狗！", "Yǐzi shang yǒu yì zhī xiǎo gǒu!", "Trên ghế có một chú chó con!"),
          l("Tiểu Lý", "它叫“大白”。白天它在外边玩。", "Tā jiào “Dà Bái”. Báitiān tā zài wàibian wán.", "Nó tên là “Đại Bạch”. Ban ngày nó chơi ở ngoài."),
        ],
      },
      {
        title: "Hát một bài",
        scene: "Mọi người ngồi xem tivi, Minh rủ Lan hát.",
        lines: [
          l("Minh", "阮兰，你会唱中文歌吗？", "Ruǎn Lán, nǐ huì chàng Zhōngwén gē ma?", "Lan ơi, bạn biết hát bài tiếng Trung không?"),
          l("Lan", "会一点儿。", "Huì yìdiǎnr.", "Biết một chút."),
          l("Minh", "你唱吧！", "Nǐ chàng ba!", "Bạn hát đi!"),
          l("Tiểu Lý", "你唱歌真好听！", "Nǐ chàng gē zhēn hǎotīng!", "Bạn hát hay thật!"),
          l("Lan", "谢谢！这是我学的第一个中文歌。", "Xièxie! Zhè shì wǒ xué de dì yī ge Zhōngwén gē.", "Cảm ơn! Đây là bài hát tiếng Trung đầu tiên mình học."),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu tồn hiện (1): ở đâu có gì",
        pattern: "Nơi chốn + 有 + Số lượng + Danh từ",
        explanation:
          "Để tả một nơi có gì, đặt nơi chốn lên đầu câu rồi dùng 有. Nơi chốn thường kèm phương vị từ: 桌子上 (trên bàn), 学校前边 (phía trước trường). Không cần 在 ở đầu câu.",
        compareVi: "Giống tiếng Việt “Trên bàn có một quyển sách”. Chỉ khác ở chỗ phương vị từ đứng sau: 桌子上 = “bàn trên”.",
        examples: [
          s("桌子上有一本书。", "Zhuōzi shang yǒu yì běn shū.", "Trên bàn có một quyển sách."),
          s("学校前边有一个书店。", "Xuéxiào qiánbian yǒu yí ge shūdiàn.", "Phía trước trường có một hiệu sách."),
          s("椅子上有一只狗。", "Yǐzi shang yǒu yì zhī gǒu.", "Trên ghế có một con chó."),
        ],
      },
      {
        title: "Thời gian trước, nơi chốn sau",
        pattern: "Chủ ngữ + Thời gian + 在 + Nơi chốn + Động từ",
        explanation:
          "Khi câu có cả thời gian và nơi chốn, cả hai đều đứng trước động từ, và thời gian đứng trước nơi chốn. Thời gian cũng có thể đứng đầu câu.",
        compareVi: "Tiếng Việt: “Sáng mai tôi học ở trường” (nơi chốn ở cuối). Tiếng Trung: 我明天上午在学校学习 – “tôi sáng mai ở trường học”.",
        examples: [
          s("我明天上午在学校学习。", "Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí.", "Sáng mai tôi học ở trường."),
          s("爸爸白天在医院工作。", "Bàba báitiān zài yīyuàn gōngzuò.", "Ban ngày bố làm ở bệnh viện."),
          s("晚上我在家看电视。", "Wǎnshang wǒ zài jiā kàn diànshì.", "Buổi tối tôi xem tivi ở nhà."),
        ],
      },
      {
        title: "第 + Số: chỉ thứ tự",
        pattern: "第 + Số (+ Lượng từ + Danh từ)",
        explanation: "Đặt 第 trước số đếm để biến thành số thứ tự: 第一 (thứ nhất), 第二 (thứ hai). Sau đó có thể thêm lượng từ và danh từ: 第一本书 (quyển sách đầu tiên).",
        compareVi: "第 giống chữ “thứ” trong “thứ nhất, thứ hai”.",
        examples: [
          s("今天我们学第三课。", "Jīntiān wǒmen xué dì sān kè.", "Hôm nay chúng ta học bài thứ ba."),
          s("这是我第一本中文书。", "Zhè shì wǒ dì yī běn Zhōngwén shū.", "Đây là quyển sách tiếng Trung đầu tiên của tôi."),
          s("这是我第一天上课。", "Zhè shì wǒ dì yī tiān shàngkè.", "Đây là ngày đầu tiên tôi đi học."),
        ],
      },
    ],
    characters: [
      c("书", "shū", "thư", "sách", "Hình cuốn sách đóng gáy với một nét chấm như vết mực."),
      c("听", "tīng", "thính", "nghe", "Miệng (口) nói, tai thì nghe; 斤 gợi âm. “Thính” như “thính giả”.", "口 (khẩu) + 斤 (cân)"),
      c("唱", "chàng", "xướng", "hát", "Miệng (口) cất lời rộn ràng (昌 – hưng thịnh) – hát.", "口 (khẩu) + 昌 (xương)"),
      c("狗", "gǒu", "cẩu", "chó", "Con vật (犭); 句 gợi âm “gǒu”.", "犭 (khuyển) + 句 (câu)"),
      c("第", "dì", "đệ", "thứ (thứ tự)", "Những thẻ tre (⺮) xếp chồng lên nhau theo thứ tự trước sau – “đệ” nhất, đệ nhị.", "⺮ (trúc – tre) + 弔 (biến thể)"),
    ],
    arrange: [
      { vi: "Sáng mai tôi học ở trường.", tokens: ["我", "明天上午", "在", "学校", "学习"], pinyin: "Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí." },
      { vi: "Trên bàn có một quyển sách.", tokens: ["桌子", "上", "有", "一本", "书"], pinyin: "Zhuōzi shang yǒu yì běn shū." },
      { vi: "Bạn hát hay thật!", tokens: ["你", "唱歌", "真", "好听"], pinyin: "Nǐ chàng gē zhēn hǎotīng!" },
    ],
    culture: {
      title: "Đi hát KTV",
      body:
        "Người trẻ Trung Quốc rất thích rủ nhau đi KTV (hát karaoke) vào cuối tuần, giống người Việt đi hát karaoke. Hát được một bài tiếng Trung là cách làm quen bạn mới rất nhanh, lại giúp luyện thanh điệu và nghe hiểu.",
    },
  },

  /* ============================== BÀI 10 ============================== */
  {
    kind: "hsk",
    slug: "bai-10-di-cho",
    number: 10,
    hsk3: { level: 1, lesson: 10 },
    title: "Đi mua sắm",
    titleZh: "这儿的苹果真便宜！",
    titlePinyin: "Zhèr de píngguǒ zhēn piányi!",
    description: "Hỏi giá, nói số tiền, mua hoa quả theo cân, khen chê đồ vật và hỏi ý kiến bạn bè.",
    goals: ["Hỏi giá và nói số tiền bằng 块, 元", "Nhận xét đắt, rẻ, đẹp với câu vị ngữ tính từ", "Hỏi ý kiến với 怎么样"],
    icon: "钱",
    words: [
      w("商店", "shāngdiàn", "thương điếm", "cửa hàng", {
        pos: "danh từ",
        note: "商 “thương” = buôn bán (như “thương mại”), 店 = cửa hàng.",
        example: s("这个商店很大。", "Zhège shāngdiàn hěn dà.", "Cửa hàng này rất lớn."),
      }),
      w("售货员", "shòuhuòyuán", "thụ hoá viên", "nhân viên bán hàng", {
        pos: "danh từ",
        note: "售 = bán, 货 = hàng hoá, 员 = người làm việc (như “nhân viên”).",
        example: s("她是商店的售货员。", "Tā shì shāngdiàn de shòuhuòyuán.", "Cô ấy là nhân viên bán hàng của cửa hàng."),
      }),
      w("水果", "shuǐguǒ", "thuỷ quả", "hoa quả, trái cây", {
        pos: "danh từ",
        note: "水 = nước, 果 = quả: “quả mọng nước”.",
        example: s("你喜欢吃什么水果？", "Nǐ xǐhuan chī shénme shuǐguǒ?", "Bạn thích ăn hoa quả gì?"),
      }),
      w("苹果", "píngguǒ", "bình quả", "quả táo", {
        pos: "danh từ",
        note: "果 “quả” = trái cây (như “hoa quả”).",
        example: s("我想买苹果。", "Wǒ xiǎng mǎi píngguǒ.", "Tôi muốn mua táo."),
      }),
      w("斤", "jīn", "cân", "cân (= nửa ký)", {
        pos: "lượng từ",
        note: "1 斤 = 500 gam. Ở chợ Trung Quốc rau quả tính giá theo 斤, không theo ký.",
        example: s("苹果多少钱一斤？", "Píngguǒ duōshao qián yì jīn?", "Táo bao nhiêu tiền một cân?"),
      }),
      w("钱", "qián", "tiền", "tiền", {
        pos: "danh từ",
        note: "“Tiền” – y hệt tiếng Việt, nhớ đọc vần “iên”.",
        example: s("多少钱？", "Duōshao qián?", "Bao nhiêu tiền?"),
      }),
      w("块", "kuài", "khối", "đồng, tệ (văn nói)", {
        pos: "lượng từ",
        note: "Văn nói dùng 块, văn viết dùng 元. 十块 = 10 tệ.",
        example: s("苹果五块一斤。", "Píngguǒ wǔ kuài yì jīn.", "Táo 5 tệ một cân."),
      }),
      w("元", "yuán", "nguyên", "đồng, tệ (văn viết)", {
        pos: "lượng từ",
        note: "Bảng giá ghi 元, khi nói thường đọc là 块.",
        example: s("这件衣服一百元。", "Zhè jiàn yīfu yìbǎi yuán.", "Chiếc áo này 100 tệ."),
      }),
      w("贵", "guì", "quý", "đắt", {
        pos: "tính từ",
        note: "“Quý” như “quý giá” – đồ quý thì đắt.",
        example: s("这个手机很贵。", "Zhège shǒujī hěn guì.", "Chiếc điện thoại này rất đắt."),
      }),
      w("便宜", "piányi", "tiện nghi", "rẻ", {
        pos: "tính từ",
        note: "Hán Việt “tiện nghi” nhưng nghĩa là RẺ – một “bẫy” thú vị!",
        example: s("这儿的苹果真便宜！", "Zhèr de píngguǒ zhēn piányi!", "Táo ở đây rẻ thật!"),
      }),
      w("少", "shǎo", "thiểu", "ít", {
        pos: "tính từ",
        note: "“Thiểu” như “thiểu số”. Ngược lại là 多.",
        example: s("这儿的人很少。", "Zhèr de rén hěn shǎo.", "Ở đây rất ít người."),
      }),
      w("衣服", "yīfu", "y phục", "quần áo", {
        pos: "danh từ",
        note: "“Y phục” – giống tiếng Việt.",
        example: s("我想买衣服。", "Wǒ xiǎng mǎi yīfu.", "Tôi muốn mua quần áo."),
      }),
      w("件", "jiàn", "kiện", "chiếc, cái (lượng từ cho áo, sự việc)", {
        pos: "lượng từ",
        note: "一件衣服 = một chiếc áo.",
        example: s("这件衣服真漂亮！", "Zhè jiàn yīfu zhēn piàoliang!", "Chiếc áo này đẹp thật!"),
      }),
      w("穿", "chuān", "xuyên", "mặc; đi (giày)", {
        pos: "động từ",
        note: "“Xuyên” – xỏ người vào áo.",
        example: s("你穿这件衣服很好看。", "Nǐ chuān zhè jiàn yīfu hěn hǎokàn.", "Bạn mặc chiếc áo này rất đẹp."),
      }),
      w("杯子", "bēizi", "bôi tử", "cái cốc, cái ly", {
        pos: "danh từ",
        note: "杯 “bôi” như “nâng bôi” (nâng chén).",
        example: s("这个杯子很便宜。", "Zhège bēizi hěn piányi.", "Cái cốc này rất rẻ."),
      }),
      w("男", "nán", "nam", "nam, đàn ông", {
        pos: "tính từ",
        note: "男的 = người đàn ông (văn nói).",
        example: s("那个男的是谁？", "Nàge nán de shì shéi?", "Người đàn ông kia là ai?"),
      }),
      w("女", "nǚ", "nữ", "nữ, phụ nữ", {
        pos: "tính từ",
        note: "Đã gặp trong 女儿, 女朋友. 女的 = người phụ nữ.",
        example: s("我们的老师是女的。", "Wǒmen de lǎoshī shì nǚ de.", "Giáo viên của chúng tôi là nữ."),
      }),
      w("这儿", "zhèr", "giá nhi", "ở đây, chỗ này", {
        pos: "đại từ",
        example: s("这儿的水果很便宜。", "Zhèr de shuǐguǒ hěn piányi.", "Hoa quả ở đây rất rẻ."),
      }),
      w("那儿", "nàr", "na nhi", "ở đó, chỗ kia", {
        pos: "đại từ",
        example: s("那儿有一个商店。", "Nàr yǒu yí ge shāngdiàn.", "Chỗ kia có một cửa hàng."),
      }),
      w("这边", "zhèbiān", "giá biên", "bên này, phía này", {
        pos: "đại từ",
        example: s("苹果在这边。", "Píngguǒ zài zhèbiān.", "Táo ở bên này."),
      }),
      w("这些", "zhèxiē", "giá ta", "những … này", {
        pos: "đại từ",
        note: "这 + 些: chỉ nhiều vật ở gần.",
        example: s("这些是什么？", "Zhèxiē shì shénme?", "Những cái này là gì?"),
      }),
      w("那些", "nàxiē", "na ta", "những … kia", {
        pos: "đại từ",
        example: s("那些衣服很贵。", "Nàxiē yīfu hěn guì.", "Những bộ quần áo kia rất đắt."),
      }),
      w("怎么样", "zěnmeyàng", "chẩm ma dạng", "thế nào, ra sao", {
        pos: "đại từ",
        example: s("这件衣服怎么样？", "Zhè jiàn yīfu zěnmeyàng?", "Chiếc áo này thế nào?"),
      }),
    ],
    dialogues: [
      {
        title: "Mua hoa quả",
        scene: "Lan đi chợ mua hoa quả.",
        lines: [
          l("Người bán", "你好！你想买什么？", "Nǐ hǎo! Nǐ xiǎng mǎi shénme?", "Chào em! Em muốn mua gì?"),
          l("Lan", "苹果多少钱一斤？", "Píngguǒ duōshao qián yì jīn?", "Táo bao nhiêu tiền một cân ạ?"),
          l("Người bán", "五块一斤。", "Wǔ kuài yì jīn.", "5 tệ một cân."),
          l("Lan", "这儿的苹果真便宜！我买两斤。", "Zhèr de píngguǒ zhēn piányi! Wǒ mǎi liǎng jīn.", "Táo ở đây rẻ thật! Em mua hai cân."),
          l("Người bán", "那些水果也很好吃。", "Nàxiē shuǐguǒ yě hěn hǎochī.", "Mấy loại quả kia cũng ngon lắm."),
          l("Lan", "这些多少钱？", "Zhèxiē duōshao qián?", "Mấy quả này bao nhiêu tiền ạ?"),
          l("Người bán", "这些很贵，四十块一斤。", "Zhèxiē hěn guì, sìshí kuài yì jīn.", "Mấy quả này đắt, 40 tệ một cân."),
          l("Lan", "我不买这些，谢谢！", "Wǒ bù mǎi zhèxiē, xièxie!", "Em không mua mấy quả này đâu, cảm ơn chị!"),
        ],
      },
      {
        title: "Mua áo",
        scene: "Lan và Minh vào một cửa hàng quần áo.",
        lines: [
          l("Lan", "王明，这件衣服怎么样？", "Wáng Míng, zhè jiàn yīfu zěnmeyàng?", "Minh ơi, chiếc áo này thế nào?"),
          l("Minh", "非常漂亮！你穿很好看。", "Fēicháng piàoliang! Nǐ chuān hěn hǎokàn.", "Đẹp lắm! Bạn mặc rất hợp."),
          l("Lan", "请问，这件衣服多少钱？", "Qǐngwèn, zhè jiàn yīfu duōshao qián?", "Cho hỏi, chiếc áo này bao nhiêu tiền ạ?"),
          l("Nhân viên", "三百元。", "Sānbǎi yuán.", "300 tệ."),
          l("Lan", "很贵！那边的衣服呢？", "Hěn guì! Nàbiān de yīfu ne?", "Đắt quá! Còn quần áo bên kia?"),
          l("Nhân viên", "那边的很便宜，一百块一件。", "Nàbiān de hěn piányi, yìbǎi kuài yí jiàn.", "Bên kia rẻ lắm, 100 tệ một chiếc."),
          l("Minh", "我们去那边看看吧！", "Wǒmen qù nàbiān kànkan ba!", "Mình sang bên kia xem thử đi!"),
        ],
      },
      {
        title: "Quà cho mẹ",
        scene: "Minh muốn mua quà cho mẹ.",
        lines: [
          l("Minh", "我想买一个杯子。", "Wǒ xiǎng mǎi yí ge bēizi.", "Mình muốn mua một cái cốc."),
          l("Lan", "这个杯子怎么样？很便宜，十二块。", "Zhège bēizi zěnmeyàng? Hěn piányi, shí'èr kuài.", "Cái cốc này thế nào? Rẻ lắm, 12 tệ."),
          l("Minh", "很好看！我妈妈喜欢。", "Hěn hǎokàn! Wǒ māma xǐhuan.", "Đẹp đấy! Mẹ mình sẽ thích."),
        ],
      },
    ],
    grammar: [
      {
        title: "Cách nói số tiền",
        pattern: "Số + 块 / 元 · … 多少钱？ · Giá + 一斤",
        explanation:
          "Văn nói dùng 块, bảng giá và văn viết dùng 元: 五块 = 五元 = 5 tệ. 2 tệ nói là 两块. Hỏi giá: … 多少钱？ Giá theo đơn vị: 五块一斤 (5 tệ một cân) hoặc hỏi 多少钱一斤？",
        compareVi: "Giống tiếng Việt “bao nhiêu tiền một cân”, “5 nghìn một cân” – thứ tự gần như y hệt.",
        examples: [
          s("这件衣服多少钱？", "Zhè jiàn yīfu duōshao qián?", "Chiếc áo này bao nhiêu tiền?"),
          s("苹果五块一斤。", "Píngguǒ wǔ kuài yì jīn.", "Táo 5 tệ một cân."),
          s("这件衣服一百元。", "Zhè jiàn yīfu yìbǎi yuán.", "Chiếc áo này 100 tệ."),
        ],
      },
      {
        title: "Câu vị ngữ tính từ",
        pattern: "Chủ ngữ + 很 / 真 / 非常 + Tính từ",
        explanation:
          "Tính từ làm vị ngữ trực tiếp, KHÔNG dùng 是. Câu khẳng định thường thêm 很 cho tự nhiên (很 lúc này nghĩa “rất” rất nhẹ). Phủ định: 不 + tính từ.",
        compareVi: "Người Việt hay nói “Áo này là đẹp” rồi dịch thành 这件衣服是漂亮 – sai. Đúng: 这件衣服很漂亮.",
        examples: [
          s("这儿的苹果真便宜！", "Zhèr de píngguǒ zhēn piányi!", "Táo ở đây rẻ thật!"),
          s("这件衣服很贵。", "Zhè jiàn yīfu hěn guì.", "Chiếc áo này rất đắt."),
          s("那些水果不贵。", "Nàxiē shuǐguǒ bú guì.", "Những loại quả kia không đắt."),
        ],
      },
      {
        title: "Đại từ nghi vấn 怎么样: thế nào",
        pattern: "Chủ ngữ + 怎么样？",
        explanation:
          "怎么样 đứng cuối câu để hỏi ý kiến, đánh giá về người hay vật. Đặt sau một lời đề nghị để rủ rê: …，怎么样？ (… được không?).",
        compareVi: "Giống “… thế nào?”, “… được không?” của tiếng Việt, cũng đứng cuối câu.",
        examples: [
          s("这件衣服怎么样？", "Zhè jiàn yīfu zěnmeyàng?", "Chiếc áo này thế nào?"),
          s("这个杯子怎么样？", "Zhège bēizi zěnmeyàng?", "Cái cốc này thế nào?"),
          s("明天我们去看电影，怎么样？", "Míngtiān wǒmen qù kàn diànyǐng, zěnmeyàng?", "Mai mình đi xem phim, được không?"),
        ],
      },
    ],
    characters: [
      c("钱", "qián", "tiền", "tiền", "Tiền ngày xưa làm bằng kim loại (钅).", "钅(kim – kim loại) + 戋"),
      c("贵", "guì", "quý", "đắt, quý", "Bên dưới là 贝 (vỏ sò – tiền thời xưa): thứ gì phải trả nhiều “vỏ sò” thì “quý”, thì “đắt”.", "中 + 一 + 贝 (bối – vỏ sò, tiền)"),
      c("果", "guǒ", "quả", "quả", "Trên cây (木) trĩu một “quả” tròn (田).", "田 + 木 (mộc – cây)"),
      c("衣", "yī", "y", "áo", "Hình chiếc áo có cổ áo và hai vạt áo."),
      c("男", "nán", "nam", "đàn ông", "Người dùng sức (力) cày ruộng (田) – đàn ông.", "田 (điền) + 力 (lực)"),
    ],
    arrange: [
      { vi: "Táo ở đây rẻ thật!", tokens: ["这儿的", "苹果", "真", "便宜"], pinyin: "Zhèr de píngguǒ zhēn piányi!" },
      { vi: "Táo bao nhiêu tiền một cân?", tokens: ["苹果", "多少", "钱", "一斤"], pinyin: "Píngguǒ duōshao qián yì jīn?" },
      { vi: "Chiếc áo này thế nào?", tokens: ["这", "件", "衣服", "怎么样"], pinyin: "Zhè jiàn yīfu zěnmeyàng?" },
    ],
    culture: {
      title: "Đi chợ ở Trung Quốc",
      body:
        "Ở chợ và quầy hoa quả, giá tính theo 斤 (500 gam). Ngày nay người Trung Quốc gần như trả tiền bằng mã QR trên điện thoại (WeChat Pay, Alipay), kể cả ở hàng rong. Mặc cả vẫn phổ biến ở chợ, còn siêu thị và cửa hàng lớn thì bán đúng giá niêm yết.",
    },
  },
];
