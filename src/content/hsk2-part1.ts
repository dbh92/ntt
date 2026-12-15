import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

/** HSK 2 · Chặng 4 – Nhịp sống (Bài 13–16) */
export const hsk2Part1: HskLesson[] = [
  /* ============================== BÀI 13 ============================== */
  {
    kind: "hsk",
    slug: "bai-13-mot-ngay-cua-toi",
    number: 13,
    title: "Một ngày của tôi",
    titleZh: "我每天六点起床",
    titlePinyin: "Wǒ měi tiān liù diǎn qǐchuáng",
    description: "Kể về thói quen hằng ngày: mấy giờ dậy, đi làm, làm việc bao lâu, buổi tối làm gì.",
    goals: ["Kể lịch sinh hoạt một ngày", "Dùng 从…到… để nói “từ… đến…”", "Phân biệt thời điểm (8 giờ) và thời lượng (8 tiếng)"],
    icon: "早",
    words: [
      w("起床", "qǐchuáng", "khởi sàng", "thức dậy, rời giường", { pos: "động từ", note: "起 khởi = dậy, 床 sàng = giường – “rời giường”." }),
      w("早上", "zǎoshang", "tảo thượng", "buổi sáng", { pos: "danh từ", note: "早上好 = Chào buổi sáng." }),
      w("晚上", "wǎnshang", "vãn thượng", "buổi tối", { pos: "danh từ", note: "晚上好 = Chào buổi tối." }),
      w("每", "měi", "mỗi", "mỗi", {
        pos: "đại từ",
        note: "“Mỗi” – âm Hán Việt giống hệt tiếng Việt.",
        example: s("我每天都很忙。", "Wǒ měi tiān dōu hěn máng.", "Ngày nào tôi cũng bận."),
      }),
      w("做", "zuò", "tố", "làm", { pos: "động từ", example: s("你做什么工作？", "Nǐ zuò shénme gōngzuò?", "Bạn làm nghề gì?") }),
      w("上班", "shàngbān", "thượng ban", "đi làm", { pos: "động từ", note: "Ngược lại: 下班 xiàbān = tan làm." }),
      w("公司", "gōngsī", "công ty", "công ty", { pos: "danh từ", note: "Đọc gần giống “công ty” – rất dễ nhớ." }),
      w("小时", "xiǎoshí", "tiểu thời", "giờ, tiếng (đồng hồ)", {
        pos: "danh từ",
        note: "Đếm thời lượng: 一个小时 = một tiếng. Khác với 点 (lúc mấy giờ).",
      }),
      w("休息", "xiūxi", "hưu tức", "nghỉ ngơi", { pos: "động từ", note: "“Hưu” như trong “nghỉ hưu”." }),
      w("洗", "xǐ", "tẩy", "rửa, giặt", { pos: "động từ", note: "洗衣服 giặt quần áo, 洗手 rửa tay. “Tẩy” như “tẩy rửa”." }),
      w("到", "dào", "đáo", "đến", { pos: "động từ", note: "“Đáo” như “đáo hạn”, “chu đáo”." }),
      w("从", "cóng", "tòng", "từ (nơi nào, lúc nào)", { pos: "giới từ" }),
      w("忙", "máng", "mang", "bận", { pos: "tính từ" }),
      w("准备", "zhǔnbèi", "chuẩn bị", "chuẩn bị; định (làm gì)", { pos: "động từ", note: "“Chuẩn bị” – giống hệt tiếng Việt." }),
    ],
    dialogues: [
      {
        title: "Bạn dậy lúc mấy giờ?",
        lines: [
          l("Lan", "你每天早上几点起床？", "Nǐ měi tiān zǎoshang jǐ diǎn qǐchuáng?", "Mỗi sáng bạn dậy lúc mấy giờ?"),
          l("Minh", "我每天六点起床。", "Wǒ měi tiān liù diǎn qǐchuáng.", "Ngày nào mình cũng dậy lúc sáu giờ."),
          l("Lan", "你几点上班？", "Nǐ jǐ diǎn shàngbān?", "Mấy giờ bạn đi làm?"),
          l("Minh", "八点。我从八点工作到五点。", "Bā diǎn. Wǒ cóng bā diǎn gōngzuò dào wǔ diǎn.", "Tám giờ. Mình làm từ tám giờ đến năm giờ."),
          l("Lan", "你忙吗？", "Nǐ máng ma?", "Bạn có bận không?"),
          l("Minh", "很忙，每天工作八个小时。", "Hěn máng, měi tiān gōngzuò bā ge xiǎoshí.", "Bận lắm, mỗi ngày làm tám tiếng."),
        ],
      },
      {
        title: "Buổi tối",
        lines: [
          l("Minh", "你晚上做什么？", "Nǐ wǎnshang zuò shénme?", "Buổi tối bạn làm gì?"),
          l("Lan", "我晚上在家休息。", "Wǒ wǎnshang zài jiā xiūxi.", "Buổi tối mình nghỉ ngơi ở nhà."),
          l("Minh", "你几点到家？", "Nǐ jǐ diǎn dào jiā?", "Mấy giờ bạn về đến nhà?"),
          l("Lan", "六点半到家。", "Liù diǎn bàn dào jiā.", "Sáu rưỡi mình về đến nhà."),
          l("Minh", "明天你准备做什么？", "Míngtiān nǐ zhǔnbèi zuò shénme?", "Mai bạn định làm gì?"),
          l("Lan", "明天我去公司上班。", "Míngtiān wǒ qù gōngsī shàngbān.", "Mai mình đến công ty làm việc."),
        ],
      },
    ],
    grammar: [
      {
        title: "从…到…: từ … đến …",
        pattern: "从 + A + 到 + B",
        explanation: "Dùng cho cả thời gian lẫn nơi chốn. Cụm 从…到… đứng trước động từ.",
        compareVi: "Tiếng Việt: “làm từ 8 giờ đến 5 giờ” (động từ trước). Tiếng Trung: 从八点到五点工作 hoặc 从八点工作到五点.",
        examples: [
          s("我从八点工作到五点。", "Wǒ cóng bā diǎn gōngzuò dào wǔ diǎn.", "Tôi làm việc từ tám giờ đến năm giờ."),
          s("从星期一到星期五我都上班。", "Cóng xīngqīyī dào xīngqīwǔ wǒ dōu shàngbān.", "Từ thứ Hai đến thứ Sáu tôi đều đi làm."),
        ],
      },
      {
        title: "每 … 都: mỗi … đều",
        pattern: "每 + (Lượng từ) + Danh từ + 都 + Động từ",
        explanation: "每 thường đi cùng 都 phía sau để nhấn mạnh “không trừ ai, ngày nào”. Với 天, 年 không cần lượng từ: 每天, 每年.",
        compareVi: "Giống “ngày nào cũng…”, “ai cũng…” trong tiếng Việt.",
        examples: [
          s("我每天都六点起床。", "Wǒ měi tiān dōu liù diǎn qǐchuáng.", "Ngày nào tôi cũng dậy lúc sáu giờ."),
          s("每个人都很忙。", "Měi ge rén dōu hěn máng.", "Ai cũng bận."),
        ],
      },
      {
        title: "Thời lượng đứng SAU động từ",
        pattern: "Động từ + Thời lượng",
        explanation: "Thời điểm (8 giờ, ngày mai) đứng trước động từ. Thời lượng (8 tiếng, 1 tiếng) đứng sau động từ.",
        compareVi: "Phần này giống tiếng Việt: “làm tám tiếng”, “nghỉ một tiếng”.",
        examples: [
          s("我每天工作八个小时。", "Wǒ měi tiān gōngzuò bā ge xiǎoshí.", "Mỗi ngày tôi làm việc tám tiếng."),
          s("他休息一个小时。", "Tā xiūxi yí ge xiǎoshí.", "Anh ấy nghỉ một tiếng."),
        ],
      },
    ],
    characters: [
      c("早", "zǎo", "tảo", "sớm", "Mặt trời (日) vừa nhô lên trên ngọn cây (十) – trời còn sớm.", "日 (nhật) + 十"),
      c("晚", "wǎn", "vãn", "muộn, tối", "Mặt trời (日) đã khuất đi – trời tối, muộn rồi.", "日 (nhật) + 免 (miễn)"),
      c("每", "měi", "mỗi", "mỗi", "Người mẹ (母) nào cũng chăm con ngày này qua ngày khác – “mỗi”.", "𠂉 + 母 (mẫu)"),
      c("洗", "xǐ", "tẩy", "rửa, giặt", "Muốn sạch thì dội nước (氵) trước (先) – rửa.", "氵 (thuỷ) + 先 (tiên)"),
      c("忙", "máng", "mang", "bận", "Trái tim (忄) như đã mất (亡) – bận đến quên cả bản thân.", "忄 (tâm) + 亡 (vong)"),
    ],
    arrange: [
      { vi: "Mỗi ngày tôi dậy lúc sáu giờ.", tokens: ["我", "每天", "六点", "起床"], pinyin: "Wǒ měi tiān liù diǎn qǐchuáng." },
      { vi: "Tôi làm việc từ tám giờ đến năm giờ.", tokens: ["我", "从", "八点", "工作", "到", "五点"], pinyin: "Wǒ cóng bā diǎn gōngzuò dào wǔ diǎn." },
      { vi: "Buổi tối bạn làm gì?", tokens: ["你", "晚上", "做", "什么"], pinyin: "Nǐ wǎnshang zuò shénme?" },
      { vi: "Anh ấy làm việc tám tiếng.", tokens: ["他", "工作", "八个", "小时"], pinyin: "Tā gōngzuò bā ge xiǎoshí." },
    ],
    culture: {
      title: "Giờ giấc của dân văn phòng Trung Quốc",
      body:
        "Nhiều công ty làm từ 9 giờ sáng đến 6 giờ chiều và nghỉ trưa khá dài; nhiều người chợp mắt ngay tại bàn làm việc. Bạn sẽ còn nghe cụm 996: làm từ 9 giờ sáng đến 9 giờ tối, 6 ngày một tuần. Đây là chủ đề hay được bàn tán trên mạng Trung Quốc.",
    },
  },

  /* ============================== BÀI 14 ============================== */
  {
    kind: "hsk",
    slug: "bai-14-the-thao",
    number: 14,
    title: "Thể thao & sở thích",
    titleZh: "你喜欢什么运动？",
    titlePinyin: "Nǐ xǐhuan shénme yùndòng?",
    description: "Nói về môn thể thao, sở thích, rủ bạn cùng chơi và kể việc đang làm.",
    goals: ["Nói tên các môn thể thao và sở thích", "Rủ người khác làm cùng bằng 一起", "Nói việc đang làm với 正在…呢"],
    icon: "球",
    words: [
      w("运动", "yùndòng", "vận động", "thể thao; vận động", { pos: "danh từ / động từ" }),
      w("跑步", "pǎobù", "bào bộ", "chạy bộ", { pos: "động từ" }),
      w("游泳", "yóuyǒng", "du vịnh", "bơi", { pos: "động từ" }),
      w("踢足球", "tī zúqiú", "thích túc cầu", "đá bóng", { pos: "cụm động từ", note: "足 túc = chân, 球 cầu = quả bóng: “bóng chân”. 踢 = đá." }),
      w("打篮球", "dǎ lánqiú", "đả lam cầu", "chơi bóng rổ", { pos: "cụm động từ", note: "篮 lam = cái giỏ: “bóng giỏ”. Chơi môn bóng dùng tay thì dùng 打." }),
      w("跳舞", "tiàowǔ", "khiêu vũ", "nhảy, khiêu vũ", { pos: "động từ", note: "“Khiêu vũ” – giống hệt tiếng Việt." }),
      w("唱歌", "chànggē", "xướng ca", "hát", { pos: "động từ", note: "“Xướng ca” như trong “ca xướng”." }),
      w("一起", "yìqǐ", "nhất khởi", "cùng nhau", { pos: "phó từ" }),
      w("身体", "shēntǐ", "thân thể", "cơ thể; sức khoẻ", { pos: "danh từ", note: "身体好 = khoẻ mạnh." }),
      w("觉得", "juéde", "giác đắc", "cảm thấy, thấy rằng", { pos: "động từ", note: "“Giác” như “cảm giác”." }),
      w("非常", "fēicháng", "phi thường", "rất, vô cùng", { pos: "phó từ", note: "Mạnh hơn 很: 非常好 = cực kỳ tốt." }),
      w("累", "lèi", "luỵ", "mệt", { pos: "tính từ", note: "“Luỵ” như “mệt luỵ”." }),
      w("正在", "zhèngzài", "chính tại", "đang", { pos: "phó từ", example: s("他正在唱歌呢。", "Tā zhèngzài chànggē ne.", "Anh ấy đang hát.") }),
    ],
    dialogues: [
      {
        title: "Bạn thích môn nào?",
        lines: [
          l("Minh", "你喜欢什么运动？", "Nǐ xǐhuan shénme yùndòng?", "Bạn thích môn thể thao nào?"),
          l("Lan", "我喜欢游泳，也喜欢跑步。你呢？", "Wǒ xǐhuan yóuyǒng, yě xǐhuan pǎobù. Nǐ ne?", "Mình thích bơi, cũng thích chạy bộ. Còn bạn?"),
          l("Minh", "我非常喜欢踢足球。", "Wǒ fēicháng xǐhuan tī zúqiú.", "Mình cực kỳ thích đá bóng."),
          l("Lan", "明天我们一起去跑步，怎么样？", "Míngtiān wǒmen yìqǐ qù pǎobù, zěnmeyàng?", "Mai chúng mình cùng đi chạy bộ nhé, thế nào?"),
          l("Minh", "好，我们早上六点去。", "Hǎo, wǒmen zǎoshang liù diǎn qù.", "Được, sáu giờ sáng mình đi."),
        ],
      },
      {
        title: "Đang làm gì đấy?",
        lines: [
          l("Lan", "你正在做什么？", "Nǐ zhèngzài zuò shénme?", "Bạn đang làm gì thế?"),
          l("Minh", "我正在打篮球呢。", "Wǒ zhèngzài dǎ lánqiú ne.", "Mình đang chơi bóng rổ."),
          l("Lan", "你累吗？", "Nǐ lèi ma?", "Bạn có mệt không?"),
          l("Minh", "不累。我觉得运动非常好。", "Bú lèi. Wǒ juéde yùndòng fēicháng hǎo.", "Không mệt. Mình thấy chơi thể thao rất tốt."),
          l("Lan", "你身体很好！", "Nǐ shēntǐ hěn hǎo!", "Bạn khoẻ thật đấy!"),
        ],
      },
    ],
    grammar: [
      {
        title: "一起 + động từ: cùng làm",
        pattern: "Chủ ngữ + 一起 + Động từ",
        explanation: "一起 luôn đứng trước động từ. Muốn nói cùng ai thì thêm 和 + người phía trước.",
        compareVi: "Tiếng Việt hay để “cùng nhau” ở cuối (“đi bơi cùng nhau”); tiếng Trung đặt 一起 trước động từ.",
        examples: [
          s("我们一起唱歌。", "Wǒmen yìqǐ chànggē.", "Chúng ta cùng hát."),
          s("明天我和朋友一起去游泳。", "Míngtiān wǒ hé péngyou yìqǐ qù yóuyǒng.", "Ngày mai tôi đi bơi cùng bạn."),
        ],
      },
      {
        title: "正在 … 呢: đang làm gì",
        pattern: "Chủ ngữ + 正在 + Động từ (+ 呢)",
        explanation: "正在 đặt trước động từ để nói hành động đang diễn ra. 呢 cuối câu làm câu nói tự nhiên hơn, có thể bỏ.",
        compareVi: "正在 = “đang”, cùng vị trí với tiếng Việt.",
        examples: [
          s("他正在跳舞呢。", "Tā zhèngzài tiàowǔ ne.", "Anh ấy đang nhảy."),
          s("妈妈正在吃饭。", "Māma zhèngzài chīfàn.", "Mẹ đang ăn cơm."),
        ],
      },
      {
        title: "觉得 + nhận xét",
        pattern: "Chủ ngữ + 觉得 + Câu / Tính từ",
        explanation: "Dùng để nêu cảm nhận, ý kiến cá nhân. Hỏi ý kiến người khác: 你觉得…怎么样？",
        compareVi: "Giống “tôi thấy…”, “bạn thấy… thế nào?”.",
        examples: [
          s("我觉得游泳很好。", "Wǒ juéde yóuyǒng hěn hǎo.", "Tôi thấy bơi rất tốt."),
          s("你觉得这个怎么样？", "Nǐ juéde zhège zěnmeyàng?", "Bạn thấy cái này thế nào?"),
        ],
      },
    ],
    characters: [
      c("跑", "pǎo", "bào", "chạy", "Dùng chân (足) mà đi thật nhanh – chạy.", "⻊ (túc – chân) + 包 (bao)"),
      c("跳", "tiào", "khiêu", "nhảy", "Chân (足) bật lên – nhảy.", "⻊ (túc – chân) + 兆 (triệu)"),
      c("唱", "chàng", "xướng", "hát", "Miệng (口) cất lời rộn ràng (昌 – hưng thịnh) – hát.", "口 (khẩu) + 昌 (xương)"),
      c("体", "tǐ", "thể", "thân thể", "Cái gốc (本) của con người (亻) chính là thân thể.", "亻 (nhân) + 本 (bản)"),
      c("球", "qiú", "cầu", "quả bóng", "Viên ngọc (𤣩) tròn – quả cầu; 求 gợi âm “cầu”.", "𤣩 (ngọc) + 求 (cầu)"),
    ],
    arrange: [
      { vi: "Tôi thích bơi.", tokens: ["我", "喜欢", "游泳"], pinyin: "Wǒ xǐhuan yóuyǒng." },
      { vi: "Chúng ta cùng đi chạy bộ.", tokens: ["我们", "一起", "去", "跑步"], pinyin: "Wǒmen yìqǐ qù pǎobù." },
      { vi: "Anh ấy đang chơi bóng rổ.", tokens: ["他", "正在", "打", "篮球", "呢"], pinyin: "Tā zhèngzài dǎ lánqiú ne." },
      { vi: "Tôi thấy chơi thể thao rất tốt.", tokens: ["我", "觉得", "运动", "非常", "好"], pinyin: "Wǒ juéde yùndòng fēicháng hǎo." },
    ],
    culture: {
      title: "Nhảy ở quảng trường",
      body:
        "Tối nào ở công viên, quảng trường Trung Quốc cũng có các cô các bác mở loa nhảy theo nhạc: 广场舞 guǎngchǎngwǔ (quảng trường vũ). Còn buổi sáng sớm, bạn sẽ gặp các cụ tập thái cực quyền 太极拳 tàijíquán. Môn thể thao được yêu thích nhất là bóng bàn và cầu lông.",
    },
  },

  /* ============================== BÀI 15 ============================== */
  {
    kind: "hsk",
    slug: "bai-15-hoi-duong",
    number: 15,
    title: "Hỏi đường",
    titleZh: "机场离这儿远吗？",
    titlePinyin: "Jīchǎng lí zhèr yuǎn ma?",
    description: "Hỏi xa gần, chỉ đường trái phải, chọn xe buýt hay taxi.",
    goals: ["Hỏi và nói khoảng cách với 离", "Chỉ đường bằng 往 + hướng + 走", "Nói vị trí: bên trái, bên phải, bên cạnh"],
    icon: "路",
    words: [
      w("离", "lí", "ly", "cách (xa, gần)", { pos: "giới từ", note: "“Ly” như “khoảng cách”, “cự ly”." }),
      w("远", "yuǎn", "viễn", "xa", { pos: "tính từ", note: "“Viễn” như “viễn thông”, “vĩnh viễn”." }),
      w("近", "jìn", "cận", "gần", { pos: "tính từ", note: "“Cận” như “cận cảnh”, “lân cận”." }),
      w("机场", "jīchǎng", "cơ trường", "sân bay", { pos: "danh từ", note: "机 = máy (bay), 场 = bãi: “bãi máy bay”." }),
      w("公共汽车", "gōnggòng qìchē", "công cộng khí xa", "xe buýt", { pos: "danh từ", note: "“Xe hơi công cộng”. Văn nói hay gọi tắt là 公交 gōngjiāo." }),
      w("出租车", "chūzūchē", "xuất tô xa", "taxi", { pos: "danh từ", note: "出租 = cho thuê: “xe cho thuê”." }),
      w("路", "lù", "lộ", "đường; tuyến (xe buýt)", { pos: "danh từ", note: "“Lộ” như “quốc lộ”. 八路车 = xe buýt tuyến số 8." }),
      w("走", "zǒu", "tẩu", "đi (bộ)", { pos: "động từ", note: "“Tẩu” như “tẩu thoát”. 走路 = đi bộ." }),
      w("往", "wǎng", "vãng", "về phía, hướng về", { pos: "giới từ", note: "“Vãng” như “qua lại, vãng lai”." }),
      w("左边", "zuǒbian", "tả biên", "bên trái", { pos: "danh từ", note: "“Tả” = trái, như “tả hữu”." }),
      w("右边", "yòubian", "hữu biên", "bên phải", { pos: "danh từ", note: "“Hữu” = phải, như “cánh hữu”." }),
      w("旁边", "pángbiān", "bàng biên", "bên cạnh", { pos: "danh từ" }),
      w("宾馆", "bīnguǎn", "tân quán", "khách sạn", { pos: "danh từ", note: "宾 tân = khách (như “tân khách”), 馆 quán = nhà: “nhà cho khách”." }),
    ],
    dialogues: [
      {
        title: "Đi ra sân bay",
        lines: [
          l("Minh", "你好，机场离这儿远吗？", "Nǐ hǎo, jīchǎng lí zhèr yuǎn ma?", "Chào chị, sân bay cách đây có xa không ạ?"),
          l("Chị Vương", "很远，坐出租车要一个小时。", "Hěn yuǎn, zuò chūzūchē yào yí ge xiǎoshí.", "Xa lắm, đi taxi mất một tiếng."),
          l("Minh", "有公共汽车吗？", "Yǒu gōnggòng qìchē ma?", "Có xe buýt không ạ?"),
          l("Chị Vương", "有，你坐八路车。", "Yǒu, nǐ zuò bā lù chē.", "Có, em đi tuyến số 8."),
          l("Minh", "谢谢！", "Xièxie!", "Cảm ơn chị!"),
        ],
      },
      {
        title: "Khách sạn ở đâu?",
        lines: [
          l("Lan", "你好，宾馆在哪儿？", "Nǐ hǎo, bīnguǎn zài nǎr?", "Xin chào, khách sạn ở đâu ạ?"),
          l("Bác Lý", "往前走，在医院旁边。", "Wǎng qián zǒu, zài yīyuàn pángbiān.", "Đi thẳng về phía trước, ở bên cạnh bệnh viện."),
          l("Lan", "离这儿近吗？", "Lí zhèr jìn ma?", "Có gần đây không ạ?"),
          l("Bác Lý", "很近，在饭店左边。", "Hěn jìn, zài fàndiàn zuǒbian.", "Gần lắm, ở bên trái nhà hàng."),
          l("Lan", "谢谢您！", "Xièxie nín!", "Cháu cảm ơn bác!"),
        ],
      },
    ],
    grammar: [
      {
        title: "A 离 B + xa/gần",
        pattern: "A + 离 + B + (很) 远 / 近",
        explanation: "离 nối hai địa điểm để nói khoảng cách giữa chúng.",
        compareVi: "离 = “cách”. “Trường cách nhà tôi rất gần” = 学校离我家很近, cùng thứ tự với tiếng Việt.",
        examples: [
          s("学校离我家很近。", "Xuéxiào lí wǒ jiā hěn jìn.", "Trường cách nhà tôi rất gần."),
          s("北京离这儿远吗？", "Běijīng lí zhèr yuǎn ma?", "Bắc Kinh cách đây có xa không?"),
        ],
      },
      {
        title: "往 + hướng + 走: đi về phía…",
        pattern: "往 + 前 / 左 / 右 + 走",
        explanation: "Dùng để chỉ đường. 往前走 = đi thẳng, 往左走 = rẽ trái, 往右走 = rẽ phải.",
        compareVi: "Tiếng Việt: “đi về phía trước”. Tiếng Trung gọn hơn: 往前走.",
        examples: [s("往右走。", "Wǎng yòu zǒu.", "Đi về bên phải."), s("往前走，在左边。", "Wǎng qián zǒu, zài zuǒbian.", "Đi thẳng, ở bên trái.")],
      },
      {
        title: "Vị trí: 在 + nơi + 旁边 / 左边 / 右边",
        pattern: "A + 在 + B + 旁边 / 左边 / 右边",
        explanation: "Từ chỉ vị trí đứng SAU địa điểm làm mốc.",
        compareVi: "Ngược tiếng Việt: “bên cạnh khách sạn” = 宾馆旁边 (khách sạn trước, “bên cạnh” sau).",
        examples: [
          s("商店在宾馆旁边。", "Shāngdiàn zài bīnguǎn pángbiān.", "Cửa hàng ở bên cạnh khách sạn."),
          s("医院在学校右边。", "Yīyuàn zài xuéxiào yòubian.", "Bệnh viện ở bên phải trường học."),
        ],
      },
    ],
    characters: [
      c("远", "yuǎn", "viễn", "xa", "Phải bước đi (辶) mãi mới tới – xa.", "辶 (sước – bước đi) + 元 (nguyên)"),
      c("近", "jìn", "cận", "gần", "Chỉ bước (辶) một đoạn ngắn bằng tầm cái rìu (斤) – gần.", "辶 (sước) + 斤 (cân – cái rìu)"),
      c("路", "lù", "lộ", "đường", "Mỗi (各) bàn chân (足) đi qua tạo nên con đường.", "⻊ (túc – chân) + 各 (các)"),
      c("左", "zuǒ", "tả", "trái", "Bàn tay cầm cây thước thợ (工) – tay trái giữ thước.", "𠂇 (bàn tay) + 工 (công)"),
      c("右", "yòu", "hữu", "phải", "Bàn tay đưa thức ăn lên miệng (口) – tay phải.", "𠂇 (bàn tay) + 口 (khẩu)"),
    ],
    arrange: [
      { vi: "Sân bay cách đây có xa không?", tokens: ["机场", "离", "这儿", "远", "吗"], pinyin: "Jīchǎng lí zhèr yuǎn ma?" },
      { vi: "Trường học cách nhà tôi rất gần.", tokens: ["学校", "离", "我家", "很", "近"], pinyin: "Xuéxiào lí wǒ jiā hěn jìn." },
      { vi: "Đi thẳng về phía trước.", tokens: ["往", "前", "走"], pinyin: "Wǎng qián zǒu." },
      { vi: "Cửa hàng ở bên cạnh khách sạn.", tokens: ["商店", "在", "宾馆", "旁边"], pinyin: "Shāngdiàn zài bīnguǎn pángbiān." },
    ],
    culture: {
      title: "Đi lại ở Trung Quốc",
      body:
        "Ở thành phố lớn, người ta gọi taxi qua ứng dụng 滴滴 Dīdī (giống Grab) và trả tiền bằng điện thoại qua WeChat Pay hoặc Alipay, gần như không ai dùng tiền mặt. Tàu điện ngầm 地铁 dìtiě rất nhanh và rẻ. Hãy chụp lại tên địa điểm bằng chữ Hán để đưa cho tài xế xem.",
    },
  },

  /* ============================== BÀI 16 ============================== */
  {
    kind: "hsk",
    slug: "bai-16-quan-ao-mau-sac",
    number: 16,
    title: "Quần áo & màu sắc",
    titleZh: "这件衣服怎么样？",
    titlePinyin: "Zhè jiàn yīfu zěnmeyàng?",
    description: "Chọn quần áo, nói màu sắc, so sánh hơn kém và hỏi mặc thử.",
    goals: ["Nói tên màu sắc", "So sánh với 比 và nói “nhất” với 最", "Xin mặc thử: 可以…一下吗？"],
    icon: "红",
    words: [
      w("件", "jiàn", "kiện", "chiếc, cái (áo; việc)", { pos: "lượng từ", note: "Lượng từ cho áo và sự việc: 一件衣服, 一件事情." }),
      w("穿", "chuān", "xuyên", "mặc; đi (giày)", { pos: "động từ", note: "“Xuyên” – xỏ người vào áo." }),
      w("颜色", "yánsè", "nhan sắc", "màu sắc", { pos: "danh từ", note: "Tiếng Việt “nhan sắc” là vẻ đẹp, còn 颜色 nghĩa là màu sắc." }),
      w("红", "hóng", "hồng", "đỏ", { pos: "tính từ", note: "Bẫy: “hồng” Hán Việt = màu ĐỎ, không phải màu hồng. 红色 = màu đỏ." }),
      w("白", "bái", "bạch", "trắng", { pos: "tính từ", note: "“Bạch” như “bạch tuyết”." }),
      w("黑", "hēi", "hắc", "đen", { pos: "tính từ", note: "“Hắc” như “hắc ám”." }),
      w("新", "xīn", "tân", "mới", { pos: "tính từ", note: "“Tân” như “tân binh”, “tân thời”." }),
      w("长", "cháng", "trường", "dài", { pos: "tính từ", note: "“Trường” như “trường giang” (sông dài)." }),
      w("比", "bǐ", "tỉ", "so với, hơn", { pos: "giới từ", note: "“Tỉ” như “tỉ lệ”, “so tỉ”." }),
      w("最", "zuì", "tối", "nhất", { pos: "phó từ", note: "“Tối” như “tối đa”, “tối cao”." }),
      w("可以", "kěyǐ", "khả dĩ", "có thể, được phép", { pos: "động từ năng nguyện", note: "“Khả dĩ” – có thể được." }),
      w("一下", "yíxià", "nhất hạ", "một chút, thử", { pos: "lượng từ", note: "Đặt sau động từ cho nhẹ nhàng: 穿一下 = mặc thử." }),
      w("百", "bǎi", "bách", "trăm", { pos: "số từ", note: "“Bách” như “bách khoa”. 三百 = 300." }),
      w("千", "qiān", "thiên", "nghìn", { pos: "số từ", note: "“Thiên” như “thiên lý” (nghìn dặm). 一千 = 1000." }),
    ],
    dialogues: [
      {
        title: "Chọn áo",
        lines: [
          l("Lan", "这件衣服怎么样？", "Zhè jiàn yīfu zěnmeyàng?", "Chiếc áo này thế nào?"),
          l("Hoa", "我觉得红色的最好。", "Wǒ juéde hóngsè de zuì hǎo.", "Mình thấy cái màu đỏ là đẹp nhất."),
          l("Lan", "我可以穿一下吗？", "Wǒ kěyǐ chuān yíxià ma?", "Tôi mặc thử được không?"),
          l("Người bán", "可以。", "Kěyǐ.", "Được ạ."),
          l("Lan", "这件多少钱？", "Zhè jiàn duōshao qián?", "Chiếc này bao nhiêu tiền?"),
          l("Người bán", "一千二百块。", "Yìqiān èrbǎi kuài.", "Một nghìn hai trăm tệ."),
          l("Lan", "太贵了！", "Tài guì le!", "Đắt quá!"),
        ],
      },
      {
        title: "Trắng hay đen?",
        lines: [
          l("Minh", "白的和黑的，哪件好？", "Bái de hé hēi de, nǎ jiàn hǎo?", "Cái trắng với cái đen, cái nào đẹp hơn?"),
          l("Lan", "黑的比白的长。", "Hēi de bǐ bái de cháng.", "Cái đen dài hơn cái trắng."),
          l("Minh", "我最喜欢白的。", "Wǒ zuì xǐhuan bái de.", "Mình thích cái trắng nhất."),
          l("Lan", "好，我买这件白的。", "Hǎo, wǒ mǎi zhè jiàn bái de.", "Được, mình mua chiếc màu trắng này."),
        ],
      },
    ],
    grammar: [
      {
        title: "So sánh hơn với 比",
        pattern: "A + 比 + B + Tính từ",
        explanation: "Không dùng 很 trước tính từ trong câu có 比. Câu 这件比那件很贵 là SAI.",
        compareVi: "Tiếng Việt: “A đắt hơn B” (tính từ đứng trước B). Tiếng Trung: A 比 B 贵, tức “A so với B thì đắt”.",
        examples: [s("我比他忙。", "Wǒ bǐ tā máng.", "Tôi bận hơn anh ấy."), s("这件比那件贵。", "Zhè jiàn bǐ nà jiàn guì.", "Chiếc này đắt hơn chiếc kia.")],
      },
      {
        title: "最 + tính từ: … nhất",
        pattern: "最 + Tính từ / Động từ chỉ cảm xúc",
        explanation: "最 đứng trước tính từ hoặc các động từ như 喜欢 để nói mức cao nhất.",
        compareVi: "Ngược tiếng Việt: “đắt nhất” = 最贵 (最 đứng trước).",
        examples: [s("这件最便宜。", "Zhè jiàn zuì piányi.", "Chiếc này rẻ nhất."), s("我最喜欢红色。", "Wǒ zuì xǐhuan hóngsè.", "Tôi thích màu đỏ nhất.")],
      },
      {
        title: "Động từ + 一下: thử, một chút",
        pattern: "Động từ + 一下",
        explanation: "Làm câu nói nhẹ nhàng, lịch sự hơn, hoặc diễn tả làm thử, làm trong chốc lát.",
        compareVi: "Giống “… thử”, “… một chút”: 穿一下 = mặc thử.",
        examples: [s("我穿一下。", "Wǒ chuān yíxià.", "Tôi mặc thử."), s("我想休息一下。", "Wǒ xiǎng xiūxi yíxià.", "Tôi muốn nghỉ một chút.")],
      },
    ],
    characters: [
      c("红", "hóng", "hồng", "đỏ", "Sợi tơ (纟) được nhuộm – màu đỏ rực.", "纟 (mịch – sợi tơ) + 工 (công)"),
      c("白", "bái", "bạch", "trắng", "Một tia sáng (丿) chiếu lên mặt trời (日) – trắng sáng."),
      c("黑", "hēi", "hắc", "đen", "Phía dưới là lửa (灬), khói bốc lên ám đen – màu đen.", "里 + 灬 (hoả – lửa)"),
      c("新", "xīn", "tân", "mới", "Cây vừa được đẽo bằng rìu (斤) – đồ còn mới.", "亲 + 斤 (cân – cái rìu)"),
      c("比", "bǐ", "tỉ", "so sánh", "Hai người (匕 匕) đứng cạnh nhau để so ai cao hơn.", "匕 + 匕"),
    ],
    arrange: [
      { vi: "Chiếc áo này thế nào?", tokens: ["这件", "衣服", "怎么样"], pinyin: "Zhè jiàn yīfu zěnmeyàng?" },
      { vi: "Chiếc này đắt hơn chiếc kia.", tokens: ["这件", "比", "那件", "贵"], pinyin: "Zhè jiàn bǐ nà jiàn guì." },
      { vi: "Tôi thích màu đỏ nhất.", tokens: ["我", "最", "喜欢", "红色"], pinyin: "Wǒ zuì xǐhuan hóngsè." },
      { vi: "Tôi mặc thử được không?", tokens: ["我", "可以", "穿", "一下", "吗"], pinyin: "Wǒ kěyǐ chuān yíxià ma?" },
    ],
    culture: {
      title: "Màu đỏ may mắn",
      body:
        "Giống Việt Nam, người Trung Quốc coi màu đỏ là màu may mắn: phong bao lì xì 红包 hóngbāo, câu đối Tết, váy cưới truyền thống đều màu đỏ. Màu trắng gắn với tang lễ, nên tránh tặng phong bì trắng hay hoa trắng trong dịp vui.",
    },
  },
];
