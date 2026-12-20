import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

/*
 * HSK 1 theo chuẩn HSK 3.0 · Chặng 3 (bài 11–15).
 * Mỗi bài khớp bộ từ và điểm ngữ pháp của bài cùng số trong giáo trình 《新HSK教程 1》 (xem docs/hsk-3.0).
 * Hội thoại, ví dụ, giải thích do khoá học tự viết. Câu chỉ dùng từ đã học đến bài đó (content:check kiểm tra).
 * Nhân vật xuyên suốt: Lan (阮兰), Minh (王明), cô Lý (李老师).
 */

export const hsk1Chang3: HskLesson[] = [
  /* ============================== BÀI 11 ============================== */
  {
    kind: "hsk",
    slug: "bai-11-dai-hoc",
    number: 11,
    hsk3: { level: 1, lesson: 11 },
    title: "Đang học đại học",
    titleZh: "我读大学呢",
    titlePinyin: "Wǒ dú dàxué ne",
    description: "Hỏi kiểu “có… không” bằng A 不 A, nói ai đang làm gì, nói dự định với 要, gọi điện tìm người.",
    goals: ["Đặt câu hỏi chính phản: 是不是, 要不要…", "Nói ai đang làm gì với 在 / 正在", "Nói muốn, định làm gì với 要"],
    icon: "学",
    words: [
      w("大学", "dàxué", "đại học", "trường đại học", {
        pos: "danh từ",
        note: "Hán Việt “đại học” – giống hệt tiếng Việt.",
        example: s("我姐姐在大学学习。", "Wǒ jiějie zài dàxué xuéxí.", "Chị tôi học ở trường đại học."),
      }),
      w("大学生", "dàxuéshēng", "đại học sinh", "sinh viên đại học", {
        pos: "danh từ",
        example: s("我是大学生。", "Wǒ shì dàxuéshēng.", "Tôi là sinh viên đại học."),
      }),
      w("读", "dú", "độc", "đọc; học (ở trường)", {
        pos: "động từ",
        note: "“Độc” như “độc giả”. 读大学 = học đại học.",
        example: s("她读大学呢。", "Tā dú dàxué ne.", "Chị ấy đang học đại học."),
      }),
      w("学", "xué", "học", "học", {
        pos: "động từ",
        note: "学 + môn học: 学中文 = học tiếng Trung.",
        example: s("我在学中文。", "Wǒ zài xué Zhōngwén.", "Tôi đang học tiếng Trung."),
      }),
      w("医", "yī", "y", "y, ngành y", {
        pos: "danh từ",
        note: "学医 = học ngành y. Đã gặp trong 医生, 医院.",
        example: s("她在大学学医。", "Tā zài dàxué xué yī.", "Chị ấy học ngành y ở đại học."),
      }),
      w("弟弟", "dìdi", "đệ đệ", "em trai", {
        pos: "danh từ",
        note: "“Đệ” như “huynh đệ” (anh em).",
        example: s("我弟弟今年八岁。", "Wǒ dìdi jīnnián bā suì.", "Em trai tôi năm nay tám tuổi."),
      }),
      w("小朋友", "xiǎopéngyǒu", "tiểu bằng hữu", "bạn nhỏ, em bé", {
        pos: "danh từ",
        note: "Cách người lớn gọi trẻ em thân mật, như “bé ơi”, “cháu”.",
        example: s("小朋友，你叫什么名字？", "Xiǎopéngyǒu, nǐ jiào shénme míngzi?", "Bé ơi, con tên là gì?"),
      }),
      w("车", "chē", "xa", "xe", {
        pos: "danh từ",
        note: "Đã gặp trong 出租车.",
        example: s("这是我爸爸的车。", "Zhè shì wǒ bàba de chē.", "Đây là xe của bố tôi."),
      }),
      w("开车", "kāichē", "khai xa", "lái xe", {
        pos: "động từ",
        note: "开 = mở, khởi động; 车 = xe.",
        example: s("你会开车吗？", "Nǐ huì kāichē ma?", "Bạn có biết lái xe không?"),
      }),
      w("饭店", "fàndiàn", "phạn điếm", "khách sạn; nhà hàng", {
        pos: "danh từ",
        note: "Đã gặp trong tên 西安饭店 (bài 6). 饭店 thường là khách sạn lớn có nhà hàng.",
        example: s("这个饭店很大。", "Zhège fàndiàn hěn dà.", "Khách sạn này rất lớn."),
      }),
      w("哪里", "nǎli", "na lý", "ở đâu", {
        pos: "đại từ",
        note: "Nghĩa như 哪儿. Miền Nam Trung Quốc hay nói 哪里, miền Bắc hay nói 哪儿.",
        example: s("你在哪里？", "Nǐ zài nǎli?", "Bạn đang ở đâu?"),
      }),
      w("那里", "nàli", "na lý", "ở đó, chỗ đó", {
        pos: "đại từ",
        note: "Nghĩa như 那儿.",
        example: s("那里有很多人。", "Nàli yǒu hěn duō rén.", "Ở đó có rất nhiều người."),
      }),
      w("起床", "qǐchuáng", "khởi sàng", "thức dậy, rời giường", {
        pos: "động từ",
        note: "起 khởi = dậy, 床 sàng = giường – “rời giường”.",
        example: s("我早上七点起床。", "Wǒ zǎoshang qī diǎn qǐchuáng.", "Tôi dậy lúc 7 giờ sáng."),
      }),
      w("睡", "shuì", "thuỵ", "ngủ", {
        pos: "động từ",
        note: "“Thuỵ” như “thuỵ miên” (giấc ngủ).",
        example: s("你几点睡？", "Nǐ jǐ diǎn shuì?", "Mấy giờ bạn ngủ?"),
      }),
      w("睡觉", "shuìjiào", "thuỵ giác", "đi ngủ", {
        pos: "động từ",
        note: "睡觉 là động từ + tân ngữ (ngủ + giấc), xem bài 14.",
        example: s("我晚上十一点睡觉。", "Wǒ wǎnshang shíyī diǎn shuìjiào.", "Tôi đi ngủ lúc 11 giờ tối."),
      }),
      w("时候", "shíhou", "thời hậu", "lúc, khi", {
        pos: "danh từ",
        note: "什么时候 = khi nào.",
        example: s("你什么时候起床？", "Nǐ shénme shíhou qǐchuáng?", "Khi nào bạn dậy?"),
      }),
      w("昨天", "zuótiān", "tạc thiên", "hôm qua", {
        pos: "danh từ",
        example: s("昨天我很忙。", "Zuótiān wǒ hěn máng.", "Hôm qua tôi rất bận."),
      }),
      w("说", "shuō", "thuyết", "nói", {
        pos: "động từ",
        note: "“Thuyết” như “thuyết trình”.",
        example: s("你会说中文吗？", "Nǐ huì shuō Zhōngwén ma?", "Bạn có biết nói tiếng Trung không?"),
      }),
      w("问", "wèn", "vấn", "hỏi", {
        pos: "động từ",
        note: "“Vấn” như “phỏng vấn”. Đã gặp trong 请问.",
        example: s("我问老师。", "Wǒ wèn lǎoshī.", "Tôi hỏi cô giáo."),
      }),
      w("找", "zhǎo", "trảo", "tìm; tìm gặp", {
        pos: "động từ",
        note: "Gọi điện tìm ai: 我找王明 = Cho tôi gặp Vương Minh.",
        example: s("我找王明。", "Wǒ zhǎo Wáng Míng.", "Tôi tìm Vương Minh."),
      }),
      w("知道", "zhīdào", "tri đạo", "biết (một thông tin)", {
        pos: "động từ",
        note: "“Tri” như “tri thức”. Khác 会 (biết làm gì) và 认识 (quen biết ai).",
        example: s("我不知道。", "Wǒ bù zhīdào.", "Tôi không biết."),
      }),
      w("要", "yào", "yếu", "muốn; cần; sẽ, định", {
        pos: "động từ năng nguyện",
        note: "要 dứt khoát hơn 想: 想 là mong muốn, 要 là đã quyết định làm.",
        example: s("我要去超市。", "Wǒ yào qù chāoshì.", "Tôi sẽ đi siêu thị."),
      }),
      w("正在", "zhèngzài", "chính tại", "đang (đúng lúc này)", {
        pos: "phó từ",
        note: "Giống 在 nhưng nhấn mạnh “ngay lúc này”.",
        example: s("他正在睡觉呢。", "Tā zhèngzài shuìjiào ne.", "Cậu ấy đang ngủ."),
      }),
    ],
    dialogues: [
      {
        title: "Em trai của Minh",
        scene: "Lan xem ảnh trong điện thoại của Minh.",
        lines: [
          l("Lan", "王明，这个小朋友是谁？", "Wáng Míng, zhège xiǎopéngyǒu shì shéi?", "Minh ơi, bé này là ai thế?"),
          l("Minh", "他是我弟弟，今年八岁。", "Tā shì wǒ dìdi, jīnnián bā suì.", "Em trai mình đấy, năm nay tám tuổi."),
          l("Lan", "你弟弟喜欢不喜欢学中文？", "Nǐ dìdi xǐhuan bu xǐhuan xué Zhōngwén?", "Em trai bạn có thích học tiếng Trung không?"),
          l("Minh", "他不喜欢学习，他喜欢车，他想开车！", "Tā bù xǐhuan xuéxí, tā xǐhuan chē, tā xiǎng kāichē!", "Nó không thích học, nó thích xe, nó muốn lái xe cơ!"),
          l("Lan", "小朋友不能开车！", "Xiǎopéngyǒu bù néng kāichē!", "Trẻ con không được lái xe đâu!"),
        ],
      },
      {
        title: "Chị gái của Lan",
        scene: "Minh hỏi về chị gái của Lan.",
        lines: [
          l("Minh", "你姐姐做什么工作？", "Nǐ jiějie zuò shénme gōngzuò?", "Chị bạn làm nghề gì?"),
          l("Lan", "她不工作，她读大学呢。", "Tā bù gōngzuò, tā dú dàxué ne.", "Chị ấy chưa đi làm, chị ấy đang học đại học."),
          l("Minh", "她学什么？", "Tā xué shénme?", "Chị ấy học ngành gì?"),
          l("Lan", "她在大学学医。", "Tā zài dàxué xué yī.", "Chị ấy học y ở đại học."),
          l("Minh", "她要做医生吗？", "Tā yào zuò yīshēng ma?", "Chị ấy định làm bác sĩ à?"),
          l("Lan", "对，她说她要做医生。", "Duì, tā shuō tā yào zuò yīshēng.", "Ừ, chị ấy nói chị ấy sẽ làm bác sĩ."),
        ],
      },
      {
        title: "Gọi điện tìm Minh",
        scene: "10 giờ sáng Chủ nhật, Lan gọi điện đến nhà Minh. Mẹ Minh nghe máy.",
        lines: [
          l("Lan", "喂，您好！请问王明在吗？我找王明。", "Wéi, nín hǎo! Qǐngwèn Wáng Míng zài ma? Wǒ zhǎo Wáng Míng.", "Alô, cháu chào bác! Cho cháu hỏi Minh có nhà không ạ? Cháu muốn gặp Minh."),
          l("Mẹ Minh", "他正在睡觉呢。", "Tā zhèngzài shuìjiào ne.", "Nó đang ngủ."),
          l("Lan", "现在十点，他还在睡觉？", "Xiànzài shí diǎn, tā hái zài shuìjiào?", "Bây giờ 10 giờ rồi, bạn ấy vẫn đang ngủ ạ?"),
          l("Mẹ Minh", "对，他昨天晚上很晚睡。", "Duì, tā zuótiān wǎnshang hěn wǎn shuì.", "Ừ, tối qua nó ngủ muộn lắm."),
          l("Lan", "他什么时候起床？", "Tā shénme shíhou qǐchuáng?", "Khi nào bạn ấy dậy ạ?"),
          l("Mẹ Minh", "我不知道。你有什么事？", "Wǒ bù zhīdào. Nǐ yǒu shénme shì?", "Bác không biết. Cháu có việc gì thế?"),
          l("Lan", "我想问他，明天我们在哪里见。", "Wǒ xiǎng wèn tā, míngtiān wǒmen zài nǎli jiàn.", "Cháu muốn hỏi bạn ấy mai chúng cháu gặp nhau ở đâu ạ."),
        ],
      },
      {
        title: "Đi xe của Minh",
        scene: "Buổi chiều, Minh gọi lại cho Lan.",
        lines: [
          l("Minh", "明天我们在西安饭店见。你知道那里吗？", "Míngtiān wǒmen zài Xī'ān Fàndiàn jiàn. Nǐ zhīdào nàli ma?", "Mai mình gặp ở khách sạn Tây An nhé. Bạn biết chỗ đó không?"),
          l("Lan", "知道，那里的菜很好吃！", "Zhīdào, nàli de cài hěn hǎochī!", "Biết chứ, đồ ăn ở đó ngon lắm!"),
          l("Minh", "我开车去。你要不要坐我的车？", "Wǒ kāichē qù. Nǐ yào bu yào zuò wǒ de chē?", "Mình lái xe đi. Bạn có muốn đi xe mình không?"),
          l("Lan", "要！谢谢你！", "Yào! Xièxie nǐ!", "Có chứ! Cảm ơn bạn!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu hỏi chính phản: A 不 A",
        pattern: "Chủ ngữ + Động từ/Tính từ + 不 + Động từ/Tính từ (+ Tân ngữ)？",
        explanation:
          "Lặp động từ hoặc tính từ ở dạng khẳng định và phủ định để hỏi: 是不是 (có phải không), 忙不忙 (bận không), 要不要 (có muốn không). Câu kiểu này KHÔNG thêm 吗 ở cuối. 不 ở giữa đọc nhẹ.",
        compareVi: "Giống “có … không” của tiếng Việt: 你忙不忙？= Bạn có bận không? Đừng nói 你忙不忙吗.",
        examples: [
          s("你是不是大学生？", "Nǐ shì bu shì dàxuéshēng?", "Bạn có phải sinh viên đại học không?"),
          s("你忙不忙？", "Nǐ máng bu máng?", "Bạn có bận không?"),
          s("你要不要坐我的车？", "Nǐ yào bu yào zuò wǒ de chē?", "Bạn có muốn đi xe mình không?"),
        ],
      },
      {
        title: "Phó từ thời gian 在 / 正在: đang",
        pattern: "Chủ ngữ + 在 / 正在 + Động từ (+ 呢)",
        explanation:
          "在 và 正在 đứng trước động từ để nói việc đang diễn ra. 正在 nhấn mạnh “đúng lúc này”. Cuối câu hay thêm 呢. Phủ định: 没在 + động từ.",
        compareVi: "在 / 正在 = “đang”: 他正在睡觉呢 = Cậu ấy đang ngủ.",
        examples: [
          s("他正在睡觉呢。", "Tā zhèngzài shuìjiào ne.", "Cậu ấy đang ngủ."),
          s("我在学中文。", "Wǒ zài xué Zhōngwén.", "Tôi đang học tiếng Trung."),
          s("妈妈正在做饭。", "Māma zhèngzài zuò fàn.", "Mẹ đang nấu cơm."),
        ],
      },
      {
        title: "Động từ năng nguyện 要: muốn, sẽ",
        pattern: "Chủ ngữ + 要 + Động từ (+ Tân ngữ)",
        explanation:
          "要 + động từ nói ý muốn đã quyết định hoặc việc sẽ làm. So với 想 (mong muốn), 要 dứt khoát hơn. Phủ định thường dùng 不想 (không muốn).",
        compareVi: "我想去 = “Tôi muốn đi” (mong); 我要去 = “Tôi sẽ đi / Tôi phải đi” (quyết).",
        examples: [
          s("我要去超市。", "Wǒ yào qù chāoshì.", "Tôi sẽ đi siêu thị."),
          s("她要做医生。", "Tā yào zuò yīshēng.", "Chị ấy sẽ làm bác sĩ."),
          s("明天我要上班。", "Míngtiān wǒ yào shàngbān.", "Ngày mai tôi phải đi làm."),
        ],
      },
    ],
    characters: [
      c("车", "chē", "xa", "xe", "Nhìn từ trên xuống: một chiếc xe có trục và bánh."),
      c("说", "shuō", "thuyết", "nói", "Có bộ 讠(lời nói) – là “nói”.", "讠(ngôn) + 兑"),
      c("问", "wèn", "vấn", "hỏi", "Ghé miệng (口) vào cửa (门) để hỏi.", "门 (môn – cửa) + 口 (khẩu)"),
      c("找", "zhǎo", "trảo", "tìm", "Tay (扌) cầm ngọn giáo (戈) đi tìm kiếm.", "扌 (thủ – tay) + 戈 (qua – ngọn giáo)"),
      c("知", "zhī", "tri", "biết", "Nói (口) nhanh như tên bắn (矢) – vì đã biết rõ.", "矢 (thỉ – mũi tên) + 口 (khẩu)"),
    ],
    arrange: [
      { vi: "Bạn có phải sinh viên đại học không?", tokens: ["你", "是不是", "大学生"], pinyin: "Nǐ shì bu shì dàxuéshēng?" },
      { vi: "Cậu ấy đang ngủ.", tokens: ["他", "正在", "睡觉", "呢"], pinyin: "Tā zhèngzài shuìjiào ne." },
      { vi: "Chị tôi đang học đại học.", tokens: ["我姐姐", "读", "大学", "呢"], pinyin: "Wǒ jiějie dú dàxué ne." },
    ],
    culture: {
      title: "Sinh viên Trung Quốc sống thế nào?",
      body:
        "Người Trung Quốc nói 读大学 hoặc 上大学 cho “học đại học”. Phần lớn sinh viên ở ký túc xá trong trường (宿舍 sùshè), 4–6 người một phòng, ăn ở căng tin (食堂 shítáng) rất rẻ. Gọi điện tìm ai thì mở đầu bằng 喂，我找… (Alô, cho tôi gặp…).",
    },
  },

  /* ============================== BÀI 12 ============================== */
  {
    kind: "hsk",
    slug: "bai-12-troi-lanh",
    number: 12,
    hsk3: { level: 1, lesson: 12 },
    title: "Thời tiết và sức khoẻ",
    titleZh: "昨天下雪了",
    titlePinyin: "Zuótiān xià xuě le",
    description: "Nói về thời tiết, báo tình hình đã thay đổi với 了, kể chuyện bị ốm và đi khám.",
    goals: ["Nói trời mưa, tuyết, nóng, lạnh", "Dùng 了 cuối câu để báo sự thay đổi", "Cảm thán với 太……了, nói “hơi…” với 有点儿"],
    icon: "雪",
    words: [
      w("天气", "tiānqì", "thiên khí", "thời tiết", {
        pos: "danh từ",
        note: "“Thiên khí” – khí trời.",
        example: s("今天天气很好。", "Jīntiān tiānqì hěn hǎo.", "Hôm nay thời tiết rất đẹp."),
      }),
      w("天", "tiān", "thiên", "trời; ngày", {
        pos: "danh từ",
        note: "Đã gặp trong 今天, 明天. Đứng một mình: 天冷了 = trời lạnh rồi.",
        example: s("天冷了。", "Tiān lěng le.", "Trời lạnh rồi."),
      }),
      w("冷", "lěng", "lãnh", "lạnh", {
        pos: "tính từ",
        note: "“Lãnh” như “lãnh đạm” (lạnh nhạt).",
        example: s("今天太冷了！", "Jīntiān tài lěng le!", "Hôm nay lạnh quá!"),
      }),
      w("热", "rè", "nhiệt", "nóng", {
        pos: "tính từ",
        note: "“Nhiệt” như “nhiệt độ”.",
        example: s("越南的天气很热。", "Yuènán de tiānqì hěn rè.", "Thời tiết ở Việt Nam rất nóng."),
      }),
      w("下雨", "xià yǔ", "hạ vũ", "mưa (trời mưa)", {
        pos: "động từ",
        note: "下 “hạ” = xuống, 雨 “vũ” = mưa → mưa rơi xuống. Tuyết rơi: 下雪.",
        example: s("下雨了！", "Xià yǔ le!", "Mưa rồi!"),
      }),
      w("雨", "yǔ", "vũ", "mưa", {
        pos: "danh từ",
        note: "“Vũ” như “vũ bão”.",
        example: s("今天的雨很大。", "Jīntiān de yǔ hěn dà.", "Mưa hôm nay rất to."),
      }),
      w("雪", "xuě", "tuyết", "tuyết", {
        pos: "danh từ",
        note: "下雪 = tuyết rơi (giống 下雨 = mưa).",
        example: s("昨天下雪了。", "Zuótiān xià xuě le.", "Hôm qua tuyết rơi."),
      }),
      w("了", "le", "liễu", "rồi (báo việc đã xảy ra, đã thay đổi)", {
        pos: "trợ từ",
        note: "Đặt cuối câu: tình hình đã khác trước. Đặt sau động từ: việc đã làm xong (bài 14).",
        example: s("下雪了。", "Xià xuě le.", "Tuyết rơi rồi."),
      }),
      w("有点儿", "yǒudiǎnr", "hữu điểm nhi", "hơi, có chút (thường điều không vừa ý)", {
        pos: "phó từ",
        note: "有点儿 + tính từ: 有点儿冷 = hơi lạnh. Khác 一点儿 (một chút) đứng sau động từ hoặc tính từ.",
        example: s("今天有点儿冷。", "Jīntiān yǒudiǎnr lěng.", "Hôm nay hơi lạnh."),
      }),
      w("一点儿", "yìdiǎnr", "nhất điểm nhi", "một chút, một ít", {
        pos: "số lượng từ",
        note: "Động từ + 一点儿 + danh từ: 喝一点儿水. Tính từ + 一点儿: 好一点儿 = khá hơn một chút.",
        example: s("我想喝一点儿水。", "Wǒ xiǎng hē yìdiǎnr shuǐ.", "Tôi muốn uống một chút nước."),
      }),
      w("喝", "hē", "hát", "uống", {
        pos: "động từ",
        note: "Hán Việt “hát” (nghĩa gốc là quát) – không liên quan đến ca hát!",
        example: s("你想喝什么？", "Nǐ xiǎng hē shénme?", "Bạn muốn uống gì?"),
      }),
      w("水", "shuǐ", "thuỷ", "nước", {
        pos: "danh từ",
        note: "“Thuỷ” như “thuỷ triều”. 热水 = nước nóng.",
        example: s("你要多喝水。", "Nǐ yào duō hē shuǐ.", "Bạn phải uống nhiều nước."),
      }),
      w("病", "bìng", "bệnh", "bệnh; ốm", {
        pos: "danh từ / động từ",
        note: "“Bệnh” – giống tiếng Việt. 我病了 = Tôi ốm rồi.",
        example: s("我病了。", "Wǒ bìng le.", "Tôi bị ốm rồi."),
      }),
      w("生病", "shēngbìng", "sinh bệnh", "bị ốm", {
        pos: "động từ",
        note: "“Sinh bệnh” – sinh ra bệnh, tức bị ốm.",
        example: s("妈妈生病了。", "Māma shēngbìng le.", "Mẹ bị ốm rồi."),
      }),
      w("看病", "kànbìng", "khán bệnh", "đi khám bệnh; khám bệnh", {
        pos: "động từ",
        note: "Bệnh nhân 看病 = đi khám; bác sĩ 看病 = khám cho người bệnh.",
        example: s("我去医院看病。", "Wǒ qù yīyuàn kànbìng.", "Tôi đến bệnh viện khám bệnh."),
      }),
      w("药", "yào", "dược", "thuốc", {
        pos: "danh từ",
        note: "“Dược” như “dược phẩm”. Uống thuốc là 吃药 (ăn thuốc).",
        example: s("你吃药了吗？", "Nǐ chī yào le ma?", "Bạn uống thuốc chưa?"),
      }),
      w("觉得", "juéde", "giác đắc", "cảm thấy, thấy rằng", {
        pos: "động từ",
        note: "“Giác” như “cảm giác”.",
        example: s("我觉得有点儿冷。", "Wǒ juéde yǒudiǎnr lěng.", "Tôi thấy hơi lạnh."),
      }),
      w("回", "huí", "hồi", "về, trở về", {
        pos: "động từ",
        note: "“Hồi” như “hồi hương”. 回家 = về nhà.",
        example: s("我回家了。", "Wǒ huí jiā le.", "Tôi về nhà rồi."),
      }),
      w("来", "lái", "lai", "đến, tới (phía người nói)", {
        pos: "động từ",
        note: "“Lai” như “tương lai”. 来 là đi về phía người nói, 去 là đi xa khỏi người nói.",
        example: s("你来我家吧！", "Nǐ lái wǒ jiā ba!", "Bạn đến nhà mình chơi đi!"),
      }),
      w("公司", "gōngsī", "công ty", "công ty", {
        pos: "danh từ",
        note: "Đọc gần giống “công ty” – rất dễ nhớ.",
        example: s("爸爸在公司工作。", "Bàba zài gōngsī gōngzuò.", "Bố làm việc ở công ty."),
      }),
      w("再", "zài", "tái", "lại, nữa; (để) sau rồi mới", {
        pos: "phó từ",
        note: "“Tái” như “tái bản”. Đã gặp trong 再见. 明天再说 = mai hẵng nói.",
        example: s("明天再说吧。", "Míngtiān zài shuō ba.", "Để mai hẵng nói nhé."),
      }),
      w("这里", "zhèli", "giá lý", "ở đây, chỗ này", {
        pos: "đại từ",
        note: "Nghĩa như 这儿.",
        example: s("这里的天气怎么样？", "Zhèli de tiānqì zěnmeyàng?", "Thời tiết ở đây thế nào?"),
      }),
    ],
    dialogues: [
      {
        title: "Tuyết rơi",
        scene: "Mẹ Lan gọi điện từ Việt Nam sang.",
        lines: [
          l("Mẹ Lan", "兰兰，那里的天气怎么样？", "Lánlan, nàli de tiānqì zěnmeyàng?", "Lan ơi, thời tiết bên đó thế nào con?"),
          l("Lan", "太冷了！昨天下雪了。", "Tài lěng le! Zuótiān xià xuě le.", "Lạnh lắm mẹ ạ! Hôm qua tuyết rơi."),
          l("Mẹ Lan", "下雪了？这里很热。", "Xià xuě le? Zhèli hěn rè.", "Tuyết rơi rồi à? Ở đây nóng lắm."),
          l("Lan", "我很喜欢雪，非常漂亮！", "Wǒ hěn xǐhuan xuě, fēicháng piàoliang!", "Con thích tuyết lắm, đẹp cực kỳ!"),
          l("Mẹ Lan", "天冷了，你要多喝热水。", "Tiān lěng le, nǐ yào duō hē rè shuǐ.", "Trời lạnh rồi, con phải uống nhiều nước nóng nhé."),
          l("Lan", "好的，妈妈。", "Hǎo de, māma.", "Vâng ạ, mẹ."),
        ],
      },
      {
        title: "Minh bị ốm",
        scene: "Minh không đến lớp, Lan gọi điện hỏi thăm.",
        lines: [
          l("Lan", "喂，王明，你今天怎么没来上课？", "Wéi, Wáng Míng, nǐ jīntiān zěnme méi lái shàngkè?", "Alô, Minh à, sao hôm nay bạn không đến lớp?"),
          l("Minh", "我生病了。", "Wǒ shēngbìng le.", "Mình bị ốm rồi."),
          l("Lan", "你去医院看病了吗？", "Nǐ qù yīyuàn kànbìng le ma?", "Bạn đi bệnh viện khám chưa?"),
          l("Minh", "去了。医生说我要多喝水，多休息。", "Qù le. Yīshēng shuō wǒ yào duō hē shuǐ, duō xiūxi.", "Đi rồi. Bác sĩ bảo mình phải uống nhiều nước, nghỉ ngơi nhiều."),
          l("Lan", "你吃药了吗？", "Nǐ chī yào le ma?", "Bạn uống thuốc chưa?"),
          l("Minh", "吃了。我觉得好一点儿了。", "Chī le. Wǒ juéde hǎo yìdiǎnr le.", "Uống rồi. Mình thấy đỡ hơn một chút rồi."),
          l("Lan", "你好好休息，明天再来上课吧。", "Nǐ hǎohǎo xiūxi, míngtiān zài lái shàngkè ba.", "Bạn nghỉ ngơi cho khoẻ, mai hẵng đi học nhé."),
        ],
      },
      {
        title: "Trời mưa",
        scene: "Tan học, trời bỗng đổ mưa.",
        lines: [
          l("Minh", "下雨了！", "Xià yǔ le!", "Mưa rồi!"),
          l("Lan", "雨太大了！我们怎么回家？", "Yǔ tài dà le! Wǒmen zěnme huí jiā?", "Mưa to quá! Chúng mình về nhà bằng gì đây?"),
          l("Minh", "我爸爸的公司在这里，他开车来。", "Wǒ bàba de gōngsī zài zhèli, tā kāichē lái.", "Công ty bố mình ở gần đây, bố sẽ lái xe đến."),
          l("Lan", "太好了！", "Tài hǎo le!", "Tuyệt quá!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu không có chủ ngữ: 下雨了",
        pattern: "下雨 / 下雪 (+ 了)",
        explanation:
          "Khi nói về hiện tượng tự nhiên như mưa, tuyết, câu không cần chủ ngữ: 下雨了 (mưa rồi), 下雪了 (tuyết rơi rồi). Thêm thời gian ở đầu câu: 昨天下雪了.",
        compareVi: "Giống tiếng Việt “Mưa rồi!” – cũng không có chủ ngữ.",
        examples: [s("下雨了！", "Xià yǔ le!", "Mưa rồi!"), s("昨天下雪了。", "Zuótiān xià xuě le.", "Hôm qua tuyết rơi."), s("明天下雨吗？", "Míngtiān xià yǔ ma?", "Mai có mưa không?")],
      },
      {
        title: "Trợ từ ngữ khí 了 (1): tình hình đã thay đổi",
        pattern: "Câu + 了",
        explanation:
          "了 ở cuối câu báo một tình hình mới, khác trước, hoặc việc đã xảy ra: 天冷了 (trời đã lạnh, trước đó chưa lạnh). Hỏi: …了吗？ Phủ định: 没 + động từ, bỏ 了: 我没去.",
        compareVi: "了 cuối câu giống chữ “rồi”: 天冷了 = Trời lạnh rồi; 我生病了 = Tôi ốm rồi.",
        examples: [
          s("天冷了。", "Tiān lěng le.", "Trời lạnh rồi."),
          s("我生病了。", "Wǒ shēngbìng le.", "Tôi bị ốm rồi."),
          s("你吃药了吗？", "Nǐ chī yào le ma?", "Bạn uống thuốc chưa?"),
        ],
      },
      {
        title: "Cấu trúc 太……了: quá…",
        pattern: "太 + Tính từ + 了",
        explanation:
          "Dùng để cảm thán, mức độ cao: 太冷了 (lạnh quá), 太好了 (tuyệt quá). Phủ định: 不太 + tính từ (không … lắm), lúc này KHÔNG có 了.",
        compareVi: "太冷了 = “Lạnh quá!”; 不太冷 = “Không lạnh lắm”.",
        examples: [s("今天太冷了！", "Jīntiān tài lěng le!", "Hôm nay lạnh quá!"), s("雨太大了！", "Yǔ tài dà le!", "Mưa to quá!"), s("太好了！", "Tài hǎo le!", "Tuyệt quá!")],
      },
    ],
    characters: [
      c("雨", "yǔ", "vũ", "mưa", "Bầu trời (冂) với những hạt mưa đang rơi xuống."),
      c("冷", "lěng", "lãnh", "lạnh", "Bộ 冫 (hai chấm băng đá) – trời “lạnh” đóng băng.", "冫(băng) + 令 (lệnh)"),
      c("热", "rè", "nhiệt", "nóng", "Bốn chấm lửa (灬) bên dưới – “nóng”.", "执 + 灬 (hoả – lửa)"),
      c("病", "bìng", "bệnh", "bệnh", "Bộ 疒 trông như người nằm trên giường bệnh – mọi chữ về bệnh tật đều có bộ này.", "疒 (nạch – bệnh tật) + 丙 (bính)"),
      c("药", "yào", "dược", "thuốc", "Thuốc ngày xưa làm từ cỏ cây (艹) – thảo dược.", "艹 (thảo – cỏ) + 约 (ước)"),
    ],
    arrange: [
      { vi: "Hôm qua tuyết rơi.", tokens: ["昨天", "下", "雪", "了"], pinyin: "Zuótiān xià xuě le." },
      { vi: "Hôm nay lạnh quá!", tokens: ["今天", "太", "冷", "了"], pinyin: "Jīntiān tài lěng le!" },
      { vi: "Tôi thấy hơi lạnh.", tokens: ["我", "觉得", "有点儿", "冷"], pinyin: "Wǒ juéde yǒudiǎnr lěng." },
    ],
    culture: {
      title: "多喝热水 – uống nhiều nước nóng",
      body:
        "“Uống nhiều nước nóng” là lời khuyên quen thuộc nhất của người Trung Quốc cho mọi bệnh, từ cảm cúm đến đau bụng. Trường học, nhà ga, văn phòng đều có máy nước nóng miễn phí, và người Trung Quốc ít uống nước đá hơn người Việt.",
    },
  },

  /* ============================== BÀI 13 ============================== */
  {
    kind: "hsk",
    slug: "bai-13-goi-mon",
    number: 13,
    hsk3: { level: 1, lesson: 13 },
    title: "Gọi món",
    titleZh: "请给我一杯茶",
    titlePinyin: "Qǐng gěi wǒ yì bēi chá",
    description: "Gọi đồ ăn sáng ở quán, xin phép với 可以, làm gì “một chút” với 一下, gọi điện hỏi thầy cô.",
    goals: ["Gọi món: 请给我…", "Xin phép và cho phép với 可以", "Nói nhẹ nhàng hơn với Động từ + 一下"],
    icon: "茶",
    words: [
      w("请", "qǐng", "thỉnh", "mời; xin, làm ơn", {
        pos: "động từ",
        note: "“Thỉnh” như “thỉnh cầu”. Đã gặp trong 请问. 请坐 = Mời ngồi.",
        example: s("请坐！", "Qǐng zuò!", "Mời ngồi!"),
      }),
      w("给", "gěi", "cấp", "cho, đưa", {
        pos: "động từ / giới từ",
        note: "“Cấp” như “cung cấp”. 给 + người + vật = đưa cho ai cái gì.",
        example: s("请给我一杯茶。", "Qǐng gěi wǒ yì bēi chá.", "Cho tôi một tách trà."),
      }),
      w("杯", "bēi", "bôi", "cốc, ly, tách (lượng từ)", {
        pos: "lượng từ",
        note: "Đã gặp trong 杯子. 一杯水 = một cốc nước.",
        example: s("我要一杯水。", "Wǒ yào yì bēi shuǐ.", "Cho tôi một cốc nước."),
      }),
      w("茶", "chá", "trà", "trà, chè", {
        pos: "danh từ",
        note: "“Trà” – y hệt tiếng Việt.",
        example: s("你喝茶吗？", "Nǐ hē chá ma?", "Bạn uống trà không?"),
      }),
      w("服务员", "fúwùyuán", "phục vụ viên", "nhân viên phục vụ", {
        pos: "danh từ",
        note: "Gọi người phục vụ trong quán: 服务员！ (giống “em ơi!”).",
        example: s("服务员，我们要两杯茶。", "Fúwùyuán, wǒmen yào liǎng bēi chá.", "Em ơi, cho bọn chị hai tách trà."),
      }),
      w("先生", "xiānsheng", "tiên sinh", "ông, anh (cách gọi lịch sự với nam)", {
        pos: "danh từ",
        note: "Họ + 先生: 王先生 = ông Vương. Còn có nghĩa là “chồng”.",
        example: s("先生，您要什么？", "Xiānsheng, nín yào shénme?", "Thưa anh, anh dùng gì ạ?"),
      }),
      w("女士", "nǚshì", "nữ sĩ", "bà, chị, quý cô (cách gọi lịch sự với nữ)", {
        pos: "danh từ",
        note: "Họ + 女士: 李女士 = bà Lý.",
        example: s("女士，请坐。", "Nǚshì, qǐng zuò.", "Mời chị ngồi."),
      }),
      w("早饭", "zǎofàn", "tảo phạn", "bữa sáng", {
        pos: "danh từ",
        note: "早饭 – 午饭 – 晚饭: bữa sáng, trưa, tối.",
        example: s("你吃早饭了吗？", "Nǐ chī zǎofàn le ma?", "Bạn ăn sáng chưa?"),
      }),
      w("面包", "miànbāo", "diện bao", "bánh mì", {
        pos: "danh từ",
        note: "面 = bột mì, 包 = bọc (như 包子).",
        example: s("我早饭吃面包。", "Wǒ zǎofàn chī miànbāo.", "Bữa sáng tôi ăn bánh mì."),
      }),
      w("鸡蛋", "jīdàn", "kê đản", "trứng gà", {
        pos: "danh từ",
        note: "鸡 kê = gà, 蛋 đản = trứng.",
        example: s("我要两个鸡蛋。", "Wǒ yào liǎng ge jīdàn.", "Cho tôi hai quả trứng."),
      }),
      w("一半", "yíbàn", "nhất bán", "một nửa", {
        pos: "số lượng từ",
        example: s("我吃一半，你吃一半。", "Wǒ chī yíbàn, nǐ chī yíbàn.", "Mình ăn một nửa, bạn ăn một nửa."),
      }),
      w("卖", "mài", "mại", "bán", {
        pos: "động từ",
        note: "mài (thanh 4) = BÁN, mǎi (thanh 3) = MUA. “Mại” như “thương mại”.",
        example: s("这里卖面包吗？", "Zhèli mài miànbāo ma?", "Ở đây có bán bánh mì không?"),
      }),
      w("这个", "zhège", "giá cá", "cái này", {
        pos: "đại từ",
        note: "Văn nói thường đọc là zhèige.",
        example: s("这个多少钱？", "Zhège duōshao qián?", "Cái này bao nhiêu tiền?"),
      }),
      w("可以", "kěyǐ", "khả dĩ", "có thể, được (phép)", {
        pos: "động từ năng nguyện",
        note: "“Khả dĩ” – có thể được.",
        example: s("我可以坐这里吗？", "Wǒ kěyǐ zuò zhèli ma?", "Tôi ngồi đây được không?"),
      }),
      w("一下", "yíxià", "nhất hạ", "một chút, thử", {
        pos: "số lượng từ",
        note: "Đặt sau động từ cho lời nói nhẹ nhàng: 看一下 = xem chút.",
        example: s("我看一下。", "Wǒ kàn yíxià.", "Để tôi xem chút."),
      }),
      w("问题", "wèntí", "vấn đề", "câu hỏi; vấn đề", {
        pos: "danh từ",
        note: "Vừa là “vấn đề”, vừa là “câu hỏi”.",
        example: s("我有一个问题。", "Wǒ yǒu yí ge wèntí.", "Tôi có một câu hỏi."),
      }),
      w("打电话", "dǎ diànhuà", "đả điện thoại", "gọi điện thoại", {
        pos: "động từ",
        note: "打 = đánh: “đánh điện thoại”. 给 + người + 打电话 = gọi cho ai.",
        example: s("我给妈妈打电话。", "Wǒ gěi māma dǎ diànhuà.", "Tôi gọi điện cho mẹ."),
      }),
    ],
    dialogues: [
      {
        title: "Ăn sáng ở quán",
        scene: "Sáng thứ Bảy, Lan và Minh đi ăn sáng.",
        lines: [
          l("Phục vụ", "先生，女士，早上好！请坐。", "Xiānsheng, nǚshì, zǎoshang hǎo! Qǐng zuò.", "Chào anh chị buổi sáng! Mời anh chị ngồi."),
          l("Minh", "服务员，这里卖面包吗？", "Fúwùyuán, zhèli mài miànbāo ma?", "Em ơi, ở đây có bán bánh mì không?"),
          l("Phục vụ", "卖。我们这里的面包很好吃。", "Mài. Wǒmen zhèli de miànbāo hěn hǎochī.", "Có ạ. Bánh mì ở quán em ngon lắm."),
          l("Minh", "请给我一个面包，两个鸡蛋。", "Qǐng gěi wǒ yí ge miànbāo, liǎng ge jīdàn.", "Cho anh một cái bánh mì, hai quả trứng."),
          l("Lan", "请给我一杯茶。", "Qǐng gěi wǒ yì bēi chá.", "Cho chị một tách trà."),
          l("Phục vụ", "好的。", "Hǎo de.", "Vâng ạ."),
        ],
      },
      {
        title: "Chia đôi",
        scene: "Đồ ăn mang ra, chiếc bánh mì to quá.",
        lines: [
          l("Lan", "这个面包真大！我们一人一半，可以吗？", "Zhège miànbāo zhēn dà! Wǒmen yì rén yíbàn, kěyǐ ma?", "Cái bánh mì này to thật! Mỗi người một nửa nhé, được không?"),
          l("Minh", "可以！你吃一下这个鸡蛋，很好吃。", "Kěyǐ! Nǐ chī yíxià zhège jīdàn, hěn hǎochī.", "Được! Bạn ăn thử quả trứng này đi, ngon lắm."),
          l("Lan", "真好吃！", "Zhēn hǎochī!", "Ngon thật!"),
        ],
      },
      {
        title: "Hỏi cô Lý",
        scene: "Lan không nhớ giờ học ngày mai.",
        lines: [
          l("Lan", "王明，我有一个问题。", "Wáng Míng, wǒ yǒu yí ge wèntí.", "Minh ơi, mình có một câu hỏi."),
          l("Minh", "什么问题？", "Shénme wèntí?", "Câu hỏi gì?"),
          l("Lan", "明天我们几点上课？", "Míngtiān wǒmen jǐ diǎn shàngkè?", "Mai mình vào lớp lúc mấy giờ?"),
          l("Minh", "我也不知道。你给李老师打电话，问一下吧。", "Wǒ yě bù zhīdào. Nǐ gěi Lǐ lǎoshī dǎ diànhuà, wèn yíxià ba.", "Mình cũng không biết. Bạn gọi cho cô Lý hỏi thử xem."),
          l("Lan", "李老师，您好！我可以问您一个问题吗？", "Lǐ lǎoshī, nín hǎo! Wǒ kěyǐ wèn nín yí ge wèntí ma?", "Em chào cô Lý ạ! Em có thể hỏi cô một câu được không ạ?"),
          l("Cô Lý", "可以，你问吧。", "Kěyǐ, nǐ wèn ba.", "Được, em hỏi đi."),
        ],
      },
    ],
    grammar: [
      {
        title: "Động từ năng nguyện 可以: được, có thể",
        pattern: "Chủ ngữ + 可以 + Động từ · …，可以吗？",
        explanation:
          "可以 hay dùng để xin phép và cho phép: 我可以…吗？ (Tôi … được không?). Trả lời đồng ý: 可以. Từ chối: 不可以 hoặc 不能. Đặt 可以吗 sau một đề nghị để hỏi ý kiến.",
        compareVi: "能 (bài 8) nghiêng về khả năng, điều kiện; 可以 nghiêng về sự cho phép. Cả hai đều dịch là “được, có thể”.",
        examples: [
          s("我可以坐这里吗？", "Wǒ kěyǐ zuò zhèli ma?", "Tôi ngồi đây được không?"),
          s("可以，请坐。", "Kěyǐ, qǐng zuò.", "Được, mời ngồi."),
          s("你可以问李老师。", "Nǐ kěyǐ wèn Lǐ lǎoshī.", "Bạn có thể hỏi cô Lý."),
        ],
      },
      {
        title: "Động từ + 一下: một chút, thử",
        pattern: "Động từ + 一下 (+ Tân ngữ)",
        explanation: "一下 sau động từ cho biết làm nhanh, làm thử, hoặc làm lời nói, lời nhờ vả nhẹ nhàng hơn: 看一下 (xem chút), 问一下 (hỏi thử).",
        compareVi: "Giống “… chút”, “… thử” trong tiếng Việt: 你吃一下 = Bạn ăn thử đi.",
        examples: [
          s("我看一下。", "Wǒ kàn yíxià.", "Để tôi xem chút."),
          s("你问一下李老师吧。", "Nǐ wèn yíxià Lǐ lǎoshī ba.", "Bạn hỏi thử cô Lý xem."),
          s("你吃一下这个。", "Nǐ chī yíxià zhège.", "Bạn ăn thử cái này đi."),
        ],
      },
      {
        title: "Câu hai tân ngữ (1): đưa ai cái gì, hỏi ai điều gì",
        pattern: "Chủ ngữ + 给 / 问 + Người + Vật / Việc",
        explanation: "Một số động từ có hai tân ngữ: người đứng trước, vật hoặc việc đứng sau. 给我一杯茶 (đưa tôi một tách trà), 问您一个问题 (hỏi cô một câu).",
        compareVi: "Trật tự giống tiếng Việt: “cho tôi một tách trà”, “hỏi cô một câu”.",
        examples: [
          s("请给我一杯茶。", "Qǐng gěi wǒ yì bēi chá.", "Cho tôi một tách trà."),
          s("我可以问您一个问题吗？", "Wǒ kěyǐ wèn nín yí ge wèntí ma?", "Em có thể hỏi cô một câu được không?"),
          s("妈妈给我一个面包。", "Māma gěi wǒ yí ge miànbāo.", "Mẹ đưa tôi một cái bánh mì."),
        ],
      },
    ],
    characters: [
      c("茶", "chá", "trà", "trà", "Người (人) đứng giữa cỏ (艹) và cây (木) hái lá “trà”.", "艹 (thảo – cỏ) + 人 (nhân) + 木 (mộc – cây)"),
      c("请", "qǐng", "thỉnh", "mời", "Lời nói (讠) trong trẻo (青) – lời mời lịch sự.", "讠 (ngôn – lời nói) + 青 (thanh)"),
      c("给", "gěi", "cấp", "cho", "Sợi tơ (纟) gom lại (合) đem tặng – “cấp” cho người khác.", "纟(mịch – sợi tơ) + 合 (hợp)"),
      c("卖", "mài", "mại", "bán", "Mua (买) về rồi cộng thêm (十) tiền lãi ở trên – đem “bán”!", "十 + 买"),
      c("杯", "bēi", "bôi", "cốc, chén", "Chén cốc ngày xưa làm bằng gỗ (木); 不 gợi âm bēi.", "木 (mộc – gỗ) + 不 (bất)"),
    ],
    arrange: [
      { vi: "Cho tôi một tách trà.", tokens: ["请", "给", "我", "一杯", "茶"], pinyin: "Qǐng gěi wǒ yì bēi chá." },
      { vi: "Tôi ngồi đây được không?", tokens: ["我", "可以", "坐", "这里", "吗"], pinyin: "Wǒ kěyǐ zuò zhèli ma?" },
      { vi: "Bạn gọi cho cô Lý hỏi thử xem.", tokens: ["你", "给李老师", "打电话", "问一下"], pinyin: "Nǐ gěi Lǐ lǎoshī dǎ diànhuà wèn yíxià." },
    ],
    culture: {
      title: "Ở quán ăn Trung Quốc",
      body:
        "Muốn gọi nhân viên, cứ nói to 服务员！ – không ai thấy bất lịch sự. Người Trung Quốc hay uống trà nóng trong bữa ăn và thường giành nhau trả tiền (我请客 – để tôi mời), rất giống người Việt.",
    },
  },

  /* ============================== BÀI 14 ============================== */
  {
    kind: "hsk",
    slug: "bai-14-da-lam-gi",
    number: 14,
    hsk3: { level: 1, lesson: 14 },
    title: "Hôm qua làm gì?",
    titleZh: "我看了一个电影",
    titlePinyin: "Wǒ kàn le yí ge diànyǐng",
    description: "Kể việc đã làm với 了, nói “đều” với 都, nói về trường lớp và chữ Hán.",
    goals: ["Kể việc đã làm xong với Động từ + 了", "Nói tất cả đều… với 都", "Nói về các cấp học: tiểu học, trung học, đại học"],
    icon: "字",
    words: [
      w("他们", "tāmen", "tha môn", "họ, các anh ấy", { pos: "đại từ", example: s("他们是我的朋友。", "Tāmen shì wǒ de péngyou.", "Họ là bạn của tôi.") }),
      w("她们", "tāmen", "tha môn", "họ, các cô ấy (toàn nữ)", {
        pos: "đại từ",
        note: "Đọc giống 他们. Nhóm có cả nam và nữ thì viết 他们.",
        example: s("她们都是老师。", "Tāmen dōu shì lǎoshī.", "Các cô ấy đều là giáo viên."),
      }),
      w("它们", "tāmen", "tha môn", "chúng nó (con vật, đồ vật)", {
        pos: "đại từ",
        example: s("我有两只猫，它们都很小。", "Wǒ yǒu liǎng zhī māo, tāmen dōu hěn xiǎo.", "Tôi có hai con mèo, chúng đều rất nhỏ."),
      }),
      w("都", "dōu", "đô", "đều, tất cả", {
        pos: "phó từ",
        note: "Đứng sau chủ ngữ, trước động từ.",
        example: s("我们都是学生。", "Wǒmen dōu shì xuésheng.", "Chúng tôi đều là học sinh."),
      }),
      w("有的", "yǒude", "hữu đích", "có (người, cái) …", {
        pos: "đại từ",
        note: "Hay dùng thành cặp: 有的…，有的… = có người…, có người…",
        example: s("有的人喜欢喝茶，有的人喜欢喝水。", "Yǒude rén xǐhuan hē chá, yǒude rén xǐhuan hē shuǐ.", "Có người thích uống trà, có người thích uống nước."),
      }),
      w("有些", "yǒuxiē", "hữu ta", "có một số, có vài", {
        pos: "đại từ",
        example: s("有些书很贵。", "Yǒuxiē shū hěn guì.", "Có vài quyển sách rất đắt."),
      }),
      w("哪些", "nǎxiē", "na ta", "những … nào", {
        pos: "đại từ",
        note: "哪 + 些: hỏi về nhiều thứ. Cùng nhóm với 这些, 那些.",
        example: s("你喜欢哪些水果？", "Nǐ xǐhuan nǎxiē shuǐguǒ?", "Bạn thích những loại quả nào?"),
      }),
      w("听", "tīng", "thính", "nghe", {
        pos: "động từ",
        note: "“Thính” như “thính giả”. Đã gặp trong 好听.",
        example: s("我喜欢听中文歌。", "Wǒ xǐhuan tīng Zhōngwén gē.", "Tôi thích nghe nhạc tiếng Trung."),
      }),
      w("听见", "tīngjiàn", "thính kiến", "nghe thấy", {
        pos: "động từ",
        note: "Giống 看 → 看见: 听 là lắng nghe, 听见 là nghe được.",
        example: s("你听见了吗？", "Nǐ tīngjiàn le ma?", "Bạn nghe thấy chưa?"),
      }),
      w("说话", "shuōhuà", "thuyết thoại", "nói chuyện", {
        pos: "động từ",
        note: "Từ ly hợp: 说 + 话 (lời).",
        example: s("请不要说话。", "Qǐng búyào shuōhuà.", "Xin đừng nói chuyện."),
      }),
      w("不要", "búyào", "bất yếu", "đừng; không cần, không muốn", {
        pos: "phó từ",
        note: "不要 + động từ = đừng làm gì. 不 đọc bú vì đứng trước thanh 4.",
        example: s("不要说话！", "Búyào shuōhuà!", "Đừng nói chuyện!"),
      }),
      w("写", "xiě", "tả", "viết", {
        pos: "động từ",
        note: "“Tả” như “miêu tả”.",
        example: s("你会写汉字吗？", "Nǐ huì xiě Hànzì ma?", "Bạn có biết viết chữ Hán không?"),
      }),
      w("字", "zì", "tự", "chữ", {
        pos: "danh từ",
        note: "“Tự” như “văn tự”. Đã gặp trong 名字.",
        example: s("这个字怎么写？", "Zhège zì zěnme xiě?", "Chữ này viết thế nào?"),
      }),
      w("汉字", "Hànzì", "Hán tự", "chữ Hán", {
        pos: "danh từ",
        note: "“Hán tự” = chữ của người Hán.",
        example: s("我会写一百个汉字。", "Wǒ huì xiě yìbǎi ge Hànzì.", "Tôi biết viết một trăm chữ Hán."),
      }),
      w("汉语", "Hànyǔ", "Hán ngữ", "tiếng Hán, tiếng Trung", {
        pos: "danh từ",
        note: "“Hán ngữ” – ngôn ngữ của người Hán. 汉语 và 中文 đều là tiếng Trung.",
        example: s("我学了六个月汉语。", "Wǒ xué le liù ge yuè Hànyǔ.", "Tôi đã học tiếng Trung sáu tháng."),
      }),
      w("晚", "wǎn", "vãn", "muộn, trễ", {
        pos: "tính từ",
        note: "Đã gặp trong 晚上, 晚饭. 来晚了 = đến muộn rồi.",
        example: s("对不起，我来晚了！", "Duìbuqǐ, wǒ lái wǎn le!", "Xin lỗi, tôi đến muộn!"),
      }),
      w("中午", "zhōngwǔ", "trung ngọ", "buổi trưa", {
        pos: "danh từ",
        example: s("中午我们去吃饭吧。", "Zhōngwǔ wǒmen qù chī fàn ba.", "Trưa nay chúng mình đi ăn nhé."),
      }),
      w("开", "kāi", "khai", "mở; lái; (xe, tàu) chạy", {
        pos: "động từ",
        note: "“Khai” như “khai trương”. 火车开 = tàu chạy.",
        example: s("火车几点开？", "Huǒchē jǐ diǎn kāi?", "Tàu mấy giờ chạy?"),
      }),
      w("火车", "huǒchē", "hoả xa", "tàu hoả", {
        pos: "danh từ",
        note: "火 = lửa, 车 = xe: “xe lửa” – giống tiếng Việt!",
        example: s("我坐火车去。", "Wǒ zuò huǒchē qù.", "Tôi đi tàu hoả."),
      }),
      w("明年", "míngnián", "minh niên", "năm sau", {
        pos: "danh từ",
        note: "明天 → ngày mai, 明年 → năm sau.",
        example: s("明年我去中国。", "Míngnián wǒ qù Zhōngguó.", "Năm sau tôi đi Trung Quốc."),
      }),
      w("上学", "shàngxué", "thượng học", "đi học", {
        pos: "động từ",
        example: s("我弟弟七点上学。", "Wǒ dìdi qī diǎn shàngxué.", "Em trai tôi đi học lúc 7 giờ."),
      }),
      w("小学", "xiǎoxué", "tiểu học", "trường tiểu học", {
        pos: "danh từ",
        note: "Hán Việt “tiểu học” – giống tiếng Việt.",
        example: s("我弟弟读小学。", "Wǒ dìdi dú xiǎoxué.", "Em trai tôi học tiểu học."),
      }),
      w("小学生", "xiǎoxuéshēng", "tiểu học sinh", "học sinh tiểu học", {
        pos: "danh từ",
        example: s("他是小学生。", "Tā shì xiǎoxuéshēng.", "Cậu bé là học sinh tiểu học."),
      }),
      w("中学", "zhōngxué", "trung học", "trường trung học", {
        pos: "danh từ",
        example: s("我哥哥读中学。", "Wǒ gēge dú zhōngxué.", "Anh tôi học trung học."),
      }),
      w("中学生", "zhōngxuéshēng", "trung học sinh", "học sinh trung học", {
        pos: "danh từ",
        example: s("她是中学生。", "Tā shì zhōngxuéshēng.", "Cô bé là học sinh trung học."),
      }),
    ],
    dialogues: [
      {
        title: "Chủ nhật làm gì?",
        scene: "Sáng thứ Hai, Lan và Minh gặp nhau ở lớp.",
        lines: [
          l("Lan", "王明，星期天你做什么了？", "Wáng Míng, xīngqītiān nǐ zuò shénme le?", "Minh ơi, Chủ nhật bạn làm gì?"),
          l("Minh", "我看了一个电影。你呢？", "Wǒ kàn le yí ge diànyǐng. Nǐ ne?", "Mình xem một bộ phim. Còn bạn?"),
          l("Lan", "我在家写了很多汉字，也听了很多中文歌。", "Wǒ zài jiā xiě le hěn duō Hànzì, yě tīng le hěn duō Zhōngwén gē.", "Mình ở nhà viết rất nhiều chữ Hán, còn nghe rất nhiều bài hát tiếng Trung."),
          l("Minh", "你学了几个月汉语？", "Nǐ xué le jǐ ge yuè Hànyǔ?", "Bạn học tiếng Trung được mấy tháng rồi?"),
          l("Lan", "我学了六个月。", "Wǒ xué le liù ge yuè.", "Mình học được sáu tháng."),
        ],
      },
      {
        title: "Nhà Tiểu Lý đông người",
        scene: "Tiểu Lý cho Lan xem ảnh gia đình.",
        lines: [
          l("Lan", "这些孩子是谁？", "Zhèxiē háizi shì shéi?", "Mấy đứa trẻ này là ai thế?"),
          l("Tiểu Lý", "他们都是我的弟弟妹妹。", "Tāmen dōu shì wǒ de dìdi mèimei.", "Đều là em trai em gái mình."),
          l("Lan", "他们都上学吗？", "Tāmen dōu shàngxué ma?", "Các em đều đi học à?"),
          l("Tiểu Lý", "都上学。有的是小学生，有的是中学生。", "Dōu shàngxué. Yǒude shì xiǎoxuéshēng, yǒude shì zhōngxuéshēng.", "Đều đi học cả. Có đứa học tiểu học, có đứa học trung học."),
          l("Lan", "那两只猫呢？", "Nà liǎng zhī māo ne?", "Còn hai con mèo kia?"),
          l("Tiểu Lý", "它们是我妹妹的猫。", "Tāmen shì wǒ mèimei de māo.", "Chúng là mèo của em gái mình."),
        ],
      },
      {
        title: "Trong lớp",
        scene: "Cô Lý bắt đầu giờ tập viết.",
        lines: [
          l("Cô Lý", "同学们，不要说话！", "Tóngxuémen, búyào shuōhuà!", "Các em, đừng nói chuyện nữa!"),
          l("Cô Lý", "今天我们写汉字。你们听见了吗？", "Jīntiān wǒmen xiě Hànzì. Nǐmen tīngjiàn le ma?", "Hôm nay chúng ta tập viết chữ Hán. Các em nghe thấy chưa?"),
          l("Cả lớp", "听见了！", "Tīngjiàn le!", "Nghe thấy rồi ạ!"),
          l("Minh", "对不起，老师，我来晚了！", "Duìbuqǐ, lǎoshī, wǒ lái wǎn le!", "Em xin lỗi cô, em đến muộn ạ!"),
          l("Cô Lý", "没关系，请坐。", "Méi guānxi, qǐng zuò.", "Không sao, em ngồi đi."),
        ],
      },
      {
        title: "Đi Tây An bằng tàu",
        scene: "Giờ nghỉ, Minh kể kế hoạch năm sau.",
        lines: [
          l("Minh", "明年我想坐火车去西安。你去不去？", "Míngnián wǒ xiǎng zuò huǒchē qù Xī'ān. Nǐ qù bu qù?", "Năm sau mình muốn đi tàu đến Tây An. Bạn có đi không?"),
          l("Lan", "去！火车几点开？", "Qù! Huǒchē jǐ diǎn kāi?", "Đi chứ! Tàu mấy giờ chạy?"),
          l("Minh", "中午十二点开。", "Zhōngwǔ shí'èr diǎn kāi.", "12 giờ trưa chạy."),
        ],
      },
    ],
    grammar: [
      {
        title: "Trợ từ động thái 了 (2): đã làm xong",
        pattern: "Động từ + 了 + (Số lượng) + Tân ngữ",
        explanation:
          "了 đứng ngay sau động từ cho biết hành động đã hoàn thành. Tân ngữ phía sau thường có số lượng hoặc từ bổ nghĩa: 看了一个电影, 写了很多汉字. Hỏi: …了吗？ Phủ định: 没 + động từ (bỏ 了).",
        compareVi: "Giống “đã … rồi” của tiếng Việt. Không dùng 了 cho thói quen: “Hồi nhỏ tôi hay đọc sách” không thêm 了.",
        examples: [
          s("我看了一个电影。", "Wǒ kàn le yí ge diànyǐng.", "Tôi đã xem một bộ phim."),
          s("她写了很多汉字。", "Tā xiě le hěn duō Hànzì.", "Cô ấy đã viết rất nhiều chữ Hán."),
          s("我昨天没去上课。", "Wǒ zuótiān méi qù shàngkè.", "Hôm qua tôi không đi học."),
        ],
      },
      {
        title: "Từ ly hợp (1)",
        pattern: "Động từ + (了 / số lượng) + Tân ngữ: 说话, 睡觉, 上课, 唱歌, 开车",
        explanation:
          "Một số từ thật ra là “động từ + tân ngữ” ghép lại: 说 + 话, 睡 + 觉, 上 + 课, 唱 + 歌, 开 + 车. Chúng có thể tách ra để chèn 了 hoặc số lượng vào giữa: 唱了一个歌. Vì đã có tân ngữ bên trong, chúng không mang thêm tân ngữ khác.",
        compareVi: "Giống “hát” và “hát một bài” trong tiếng Việt: 唱歌 → 唱了一个中文歌 (đã hát một bài tiếng Trung).",
        examples: [
          s("不要说话！", "Búyào shuōhuà!", "Đừng nói chuyện!"),
          s("他唱了一个中文歌。", "Tā chàng le yí ge Zhōngwén gē.", "Cậu ấy đã hát một bài tiếng Trung."),
          s("我今天开了一天车。", "Wǒ jīntiān kāi le yì tiān chē.", "Hôm nay tôi lái xe cả ngày."),
        ],
      },
      {
        title: "Phó từ phạm vi 都: đều",
        pattern: "Chủ ngữ (nhiều người / vật) + 都 + Động từ / Tính từ",
        explanation:
          "都 đứng sau chủ ngữ và trước động từ, nói tất cả người hoặc vật trong chủ ngữ đều như vậy. 都不 = đều không. Không bao giờ đặt 都 trước chủ ngữ.",
        compareVi: "“Chúng tôi đều là sinh viên” → 我们都是学生. Không nói 都我们是学生.",
        examples: [
          s("我们都是学生。", "Wǒmen dōu shì xuésheng.", "Chúng tôi đều là học sinh."),
          s("他们都上学。", "Tāmen dōu shàngxué.", "Họ đều đi học."),
          s("她们都不喜欢喝茶。", "Tāmen dōu bù xǐhuan hē chá.", "Các cô ấy đều không thích uống trà."),
        ],
      },
    ],
    characters: [
      c("字", "zì", "tự", "chữ", "Đứa trẻ (子) ngồi trong nhà (宀) tập viết “chữ”.", "宀 (mái nhà) + 子 (tử)"),
      c("写", "xiě", "tả", "viết", "Tờ giấy (冖) phủ xuống, bên dưới là bàn tay (与) đang đưa bút – viết.", "冖 + 与"),
      c("她", "tā", "tha", "cô ấy", "Bộ 女 (nữ) cho biết người này là “cô ấy”.", "女 (nữ) + 也 (dã)"),
      c("火", "huǒ", "hoả", "lửa", "Ngọn lửa đang bốc cháy với hai tia lửa hai bên."),
      c("开", "kāi", "khai", "mở", "Hai tay (廾) đẩy then cửa (一) – mở.", "一 + 廾 (củng – hai tay)"),
    ],
    arrange: [
      { vi: "Tôi đã xem một bộ phim.", tokens: ["我", "看了", "一个", "电影"], pinyin: "Wǒ kàn le yí ge diànyǐng." },
      { vi: "Họ đều là học sinh.", tokens: ["他们", "都", "是", "学生"], pinyin: "Tāmen dōu shì xuésheng." },
      { vi: "Các em, đừng nói chuyện!", tokens: ["同学们", "不要", "说话"], pinyin: "Tóngxuémen, búyào shuōhuà!" },
    ],
    culture: {
      title: "Trường lớp ở Trung Quốc",
      body:
        "Trẻ em Trung Quốc học 小学 (tiểu học) 6 năm, rồi 中学 (trung học) 6 năm, gồm 3 năm 初中 và 3 năm 高中. Cuối cùng là kỳ thi 高考 để vào 大学 – kỳ thi quan trọng nhất đời học sinh, giống kỳ thi tốt nghiệp và tuyển sinh đại học ở Việt Nam.",
    },
  },

  /* ============================== BÀI 15 ============================== */
  {
    kind: "hsk",
    slug: "bai-15-san-bay",
    number: 15,
    hsk3: { level: 1, lesson: 15 },
    title: "Hẹn gặp ở sân bay",
    titleZh: "大兴机场见！",
    titlePinyin: "Dàxīng Jīchǎng jiàn!",
    description: "Đón người thân ở sân bay, nói thời gian kéo dài bao lâu, kể nhiều việc nối tiếp với 还 / 也.",
    goals: ["Hẹn đón người ở sân bay", "Nói mất bao lâu: … 个小时", "Nối hai ý với …，还 / 也 …"],
    icon: "飞",
    words: [
      w("家人", "jiārén", "gia nhân", "người nhà, gia đình", {
        pos: "danh từ",
        note: "Bẫy: “gia nhân” tiếng Việt là người giúp việc, còn 家人 là người trong gia đình.",
        example: s("我的家人都在越南。", "Wǒ de jiārén dōu zài Yuènán.", "Gia đình tôi đều ở Việt Nam."),
      }),
      w("爱", "ài", "ái", "yêu; rất thích", {
        pos: "động từ",
        note: "“Ái” như “ái mộ”. 爱 + động từ = rất thích làm gì: 爱吃 = mê ăn.",
        example: s("我爱你，妈妈！", "Wǒ ài nǐ, māma!", "Con yêu mẹ!"),
      }),
      w("男朋友", "nánpéngyou", "nam bằng hữu", "bạn trai (người yêu)", {
        pos: "danh từ",
        note: "Đối lại với 女朋友 (bạn gái) đã học ở bài 3.",
        example: s("她有男朋友吗？", "Tā yǒu nánpéngyou ma?", "Cô ấy có bạn trai chưa?"),
      }),
      w("哪个", "nǎge", "na cá", "cái nào, người nào", {
        pos: "đại từ",
        example: s("你是哪个学校的学生？", "Nǐ shì nǎge xuéxiào de xuésheng?", "Bạn là học sinh trường nào?"),
      }),
      w("年", "nián", "niên", "năm", {
        pos: "danh từ",
        note: "Đã gặp trong 今年, 明年. 一年 = một năm.",
        example: s("我在中国住了一年。", "Wǒ zài Zhōngguó zhù le yì nián.", "Tôi đã sống ở Trung Quốc một năm."),
      }),
      w("去年", "qùnián", "khứ niên", "năm ngoái", {
        pos: "danh từ",
        note: "去 = đã qua: “năm đã qua”.",
        example: s("去年我去了西安。", "Qùnián wǒ qù le Xī'ān.", "Năm ngoái tôi đã đi Tây An."),
      }),
      w("住", "zhù", "trú", "ở, sống", {
        pos: "động từ",
        note: "“Trú” như “cư trú”. 住在 + nơi = sống ở đâu.",
        example: s("你住在哪儿？", "Nǐ zhù zài nǎr?", "Bạn sống ở đâu?"),
      }),
      w("时间", "shíjiān", "thời gian", "thời gian", {
        pos: "danh từ",
        note: "“Thời gian” – giống hệt tiếng Việt. 有时间 = rảnh.",
        example: s("明天你有时间吗？", "Míngtiān nǐ yǒu shíjiān ma?", "Mai bạn có rảnh không?"),
      }),
      w("小时", "xiǎoshí", "tiểu thời", "giờ, tiếng (đồng hồ)", {
        pos: "danh từ",
        note: "Đếm thời lượng: 一个小时 = một tiếng. Khác với 点 (lúc mấy giờ).",
        example: s("坐飞机要四个小时。", "Zuò fēijī yào sì ge xiǎoshí.", "Đi máy bay mất bốn tiếng."),
      }),
      w("早", "zǎo", "tảo", "sớm", {
        pos: "tính từ",
        note: "Đã gặp trong 早上, 早饭. Chào buổi sáng ngắn gọn: 早！",
        example: s("我来早了。", "Wǒ lái zǎo le.", "Tôi đến sớm quá."),
      }),
      w("北京", "Běijīng", "Bắc Kinh", "Bắc Kinh (thủ đô Trung Quốc)", {
        pos: "danh từ riêng",
        note: "“Bắc Kinh” = kinh đô phía Bắc.",
        example: s("我爸爸妈妈明天来北京。", "Wǒ bàba māma míngtiān lái Běijīng.", "Ngày mai bố mẹ tôi đến Bắc Kinh."),
      }),
      w("飞机", "fēijī", "phi cơ", "máy bay", {
        pos: "danh từ",
        note: "“Phi cơ” – máy bay.",
        example: s("我坐飞机去北京。", "Wǒ zuò fēijī qù Běijīng.", "Tôi đi máy bay đến Bắc Kinh."),
      }),
      w("机场", "jīchǎng", "cơ trường", "sân bay", {
        pos: "danh từ",
        note: "机 = máy (bay), 场 = bãi: “bãi máy bay”.",
        example: s("北京有两个机场。", "Běijīng yǒu liǎng ge jīchǎng.", "Bắc Kinh có hai sân bay."),
      }),
      w("接", "jiē", "tiếp", "đón", {
        pos: "động từ",
        note: "“Tiếp” như “tiếp đón”. 去机场接人 = ra sân bay đón người.",
        example: s("明天我去机场接你。", "Míngtiān wǒ qù jīchǎng jiē nǐ.", "Mai tôi ra sân bay đón bạn."),
      }),
      w("好玩儿", "hǎowánr", "hảo ngoạn nhi", "vui, thú vị (để chơi)", {
        pos: "tính từ",
        note: "好 + 玩儿 (chơi) = chơi vui. Cùng kiểu với 好吃, 好看, 好听.",
        example: s("北京很好玩儿。", "Běijīng hěn hǎowánr.", "Bắc Kinh chơi rất vui."),
      }),
    ],
    dialogues: [
      {
        title: "Gia đình sang thăm",
        scene: "Gia đình Lan sắp sang Bắc Kinh thăm cô.",
        lines: [
          l("Minh", "阮兰，你的家人什么时候来北京？", "Ruǎn Lán, nǐ de jiārén shénme shíhou lái Běijīng?", "Lan ơi, khi nào gia đình bạn sang Bắc Kinh?"),
          l("Lan", "明天中午。我爸爸妈妈来，我姐姐和她男朋友也来。", "Míngtiān zhōngwǔ. Wǒ bàba māma lái, wǒ jiějie hé tā nánpéngyou yě lái.", "Trưa mai. Bố mẹ mình sang, chị mình và bạn trai chị ấy cũng sang."),
          l("Minh", "他们坐飞机来吗？", "Tāmen zuò fēijī lái ma?", "Họ đi máy bay sang à?"),
          l("Lan", "对，坐飞机要四个小时。", "Duì, zuò fēijī yào sì ge xiǎoshí.", "Ừ, đi máy bay mất bốn tiếng."),
          l("Minh", "他们到哪个机场？", "Tāmen dào nǎge jīchǎng?", "Họ đến sân bay nào?"),
          l("Lan", "大兴机场。我去机场接他们。", "Dàxīng Jīchǎng. Wǒ qù jīchǎng jiē tāmen.", "Sân bay Đại Hưng. Mình ra sân bay đón họ."),
          l("Minh", "我有时间，我开车去接他们吧！", "Wǒ yǒu shíjiān, wǒ kāichē qù jiē tāmen ba!", "Mình rảnh, để mình lái xe đi đón cùng!"),
          l("Lan", "太好了！谢谢你！大兴机场见！", "Tài hǎo le! Xièxie nǐ! Dàxīng Jīchǎng jiàn!", "Tuyệt quá! Cảm ơn bạn! Hẹn gặp ở sân bay Đại Hưng!"),
        ],
      },
      {
        title: "Kế hoạch đi chơi",
        scene: "Minh hỏi gia đình Lan định đi đâu.",
        lines: [
          l("Minh", "他们住在哪儿？", "Tāmen zhù zài nǎr?", "Họ ở đâu?"),
          l("Lan", "他们住在学校那边的饭店。", "Tāmen zhù zài xuéxiào nàbiān de fàndiàn.", "Họ ở khách sạn phía bên trường."),
          l("Minh", "他们想去哪儿玩儿？", "Tāmen xiǎng qù nǎr wánr?", "Họ muốn đi chơi những đâu?"),
          l("Lan", "他们想在北京玩儿三天，还想去西安。", "Tāmen xiǎng zài Běijīng wánr sān tiān, hái xiǎng qù Xī'ān.", "Họ muốn chơi ở Bắc Kinh ba ngày, còn muốn đi Tây An nữa."),
          l("Minh", "西安很好玩儿！我去年去了西安。西安的菜很好吃，也很便宜。", "Xī'ān hěn hǎowánr! Wǒ qùnián qù le Xī'ān. Xī'ān de cài hěn hǎochī, yě hěn piányi.", "Tây An vui lắm! Năm ngoái mình đi Tây An rồi. Đồ ăn ở Tây An rất ngon, lại rẻ."),
          l("Lan", "我爸爸妈妈都爱吃中国菜！", "Wǒ bàba māma dōu ài chī Zhōngguó cài!", "Bố mẹ mình đều mê món Trung Quốc!"),
        ],
      },
      {
        title: "Ở sân bay",
        scene: "Trưa hôm sau, ở sân bay Đại Hưng.",
        lines: [
          l("Lan", "王明，你来了！", "Wáng Míng, nǐ lái le!", "Minh, bạn đến rồi à!"),
          l("Minh", "我来早了，飞机还没到。", "Wǒ lái zǎo le, fēijī hái méi dào.", "Mình đến sớm quá, máy bay vẫn chưa tới."),
          l("Lan", "他们的飞机一点到，还有一个小时。", "Tāmen de fēijī yī diǎn dào, hái yǒu yí ge xiǎoshí.", "Máy bay của họ 1 giờ mới đến, còn một tiếng nữa."),
          l("Minh", "没关系，我们在这里喝杯茶吧。", "Méi guānxi, wǒmen zài zhèli hē bēi chá ba.", "Không sao, mình ngồi đây uống tách trà đã."),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu ghép song song: …，还 / 也 …",
        pattern: "Vế 1，(Chủ ngữ) + 还 / 也 + Vế 2",
        explanation:
          "Nối hai việc hoặc hai đặc điểm cùng lúc. 也 = cũng: vế sau giống, song song với vế trước. 还 = còn, ngoài ra còn: thêm một việc nữa, nhấn mạnh hơn. 还 và 也 luôn đứng trước động từ, tính từ của vế sau.",
        compareVi: "Giống “…, còn … nữa” và “…, cũng …” của tiếng Việt.",
        examples: [
          s("他们想去北京，还想去西安。", "Tāmen xiǎng qù Běijīng, hái xiǎng qù Xī'ān.", "Họ muốn đi Bắc Kinh, còn muốn đi Tây An nữa."),
          s("西安的菜很好吃，也很便宜。", "Xī'ān de cài hěn hǎochī, yě hěn piányi.", "Đồ ăn ở Tây An rất ngon, lại cũng rẻ."),
          s("我会说汉语，还会写汉字。", "Wǒ huì shuō Hànyǔ, hái huì xiě Hànzì.", "Tôi biết nói tiếng Trung, còn biết viết chữ Hán."),
        ],
      },
      {
        title: "Ôn tập: nói thời lượng",
        pattern: "Động từ + (了) + Thời lượng · 要 + Thời lượng",
        explanation:
          "Thời lượng (bao lâu) đứng SAU động từ: 住了一年 (sống một năm), 学了六个月. Muốn nói việc gì “mất” bao lâu, dùng 要 + thời lượng: 坐飞机要四个小时.",
        compareVi: "Khác với thời điểm (lúc nào) đứng trước động từ: 我八点上课 (học lúc 8 giờ), nhưng 我学了六个月 (học sáu tháng).",
        examples: [
          s("我在中国住了一年。", "Wǒ zài Zhōngguó zhù le yì nián.", "Tôi đã sống ở Trung Quốc một năm."),
          s("坐飞机要四个小时。", "Zuò fēijī yào sì ge xiǎoshí.", "Đi máy bay mất bốn tiếng."),
          s("还有一个小时。", "Hái yǒu yí ge xiǎoshí.", "Còn một tiếng nữa."),
        ],
      },
    ],
    characters: [
      c("飞", "fēi", "phi", "bay", "Hình cánh chim đang dang rộng bay vút lên."),
      c("住", "zhù", "trú", "ở, sống", "Người (亻) làm chủ (主) một nơi – là “cư trú” tại đó.", "亻(nhân đứng) + 主 (chủ)"),
      c("爱", "ài", "ái", "yêu", "Bàn tay (爫) che chở (冖) người bạn (友) – yêu thương.", "爫 (trảo) + 冖 + 友 (hữu)"),
      c("年", "nián", "niên", "năm", "Hình người vác bó lúa trên vai – mỗi năm một mùa gặt."),
      c("时", "shí", "thời", "thời gian, giờ", "Mặt trời (日) đi từng tấc (寸) trên mặt đồng hồ mặt trời – đó là “thời” gian.", "日 (nhật) + 寸 (thốn)"),
    ],
    arrange: [
      { vi: "Hẹn gặp ở sân bay Đại Hưng!", tokens: ["大兴", "机场", "见"], pinyin: "Dàxīng Jīchǎng jiàn!" },
      { vi: "Mai tôi ra sân bay đón bạn.", tokens: ["明天", "我", "去机场", "接", "你"], pinyin: "Míngtiān wǒ qù jīchǎng jiē nǐ." },
      { vi: "Họ muốn đi Bắc Kinh, còn muốn đi Tây An nữa.", tokens: ["他们", "想去北京", "还", "想去西安"], pinyin: "Tāmen xiǎng qù Běijīng, hái xiǎng qù Xī'ān." },
    ],
    culture: {
      title: "Hai sân bay của Bắc Kinh",
      body:
        "Bắc Kinh có hai sân bay quốc tế: 首都机场 (Thủ Đô) và 大兴机场 (Đại Hưng). Đại Hưng mở cửa năm 2019, nhìn từ trên cao giống một con sao biển và là một trong những nhà ga lớn nhất thế giới. Ra sân bay đón người thân (接人) là việc người Trung Quốc rất coi trọng.",
    },
  },
];
