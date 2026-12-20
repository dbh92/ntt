import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

/*
 * HSK 2 theo chuẩn HSK 3.0 · Chặng 6 (bài 11–15 của giáo trình 《新HSK教程 2》, số 26–30 trên lộ trình).
 * Mỗi bài khớp bộ từ và điểm ngữ pháp của bài cùng số trong giáo trình (xem docs/hsk-3.0/tu-vung-hsk2.md).
 * Hội thoại, ví dụ, giải thích do khoá học tự viết. Câu chỉ dùng từ đã học đến bài đó (content:check kiểm tra).
 * Nhân vật xuyên suốt: Lan (阮兰), Minh (王明), cô Lý (李老师); Tiểu Lý (小李) là bạn của Minh.
 */

export const hsk2Chang3: HskLesson[] = [
  /* ============================== BÀI 11 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-11-dau-dau",
    number: 26,
    hsk3: { level: 2, lesson: 11 },
    title: "Đau đầu",
    titleZh: "我头疼",
    titlePinyin: "Wǒ tóu téng",
    description: "Kể chỗ đau, đi hiệu thuốc, tả trạng thái đang duy trì với 着 (门开着, 坐着吃饭), nói “nhất” với 最.",
    goals: ["Nói chỗ đau: 我头疼", "Trạng thái và cách làm với 着: 门开着, 坐着休息", "Nói “nhất” với 最: 我最喜欢…"],
    icon: "疼",
    words: [
      w("身体", "shēntǐ", "thân thể", "cơ thể; sức khoẻ", {
        pos: "danh từ",
        note: "身体好 = khoẻ mạnh. 你身体怎么样？ = Bạn có khoẻ không?",
        example: s("我身体很好。", "Wǒ shēntǐ hěn hǎo.", "Tôi rất khoẻ."),
      }),
      w("头", "tóu", "đầu", "đầu", {
        pos: "danh từ",
        note: "“Đầu” – giống tiếng Việt.",
        example: s("我头疼。", "Wǒ tóu téng.", "Tôi đau đầu."),
      }),
      w("疼", "téng", "đông", "đau", {
        pos: "tính từ",
        note: "Bộ phận + 疼: 头疼 (đau đầu), 手疼 (đau tay).",
        example: s("我的手很疼。", "Wǒ de shǒu hěn téng.", "Tay tôi rất đau."),
      }),
      w("动", "dòng", "động", "cử động, động đậy", {
        pos: "động từ",
        note: "“Động” như “hoạt động”, “vận động”. 别动！ = Đừng động đậy!",
        example: s("别动！", "Bié dòng!", "Đừng động đậy!"),
      }),
      w("药店", "yàodiàn", "dược điếm", "hiệu thuốc", {
        pos: "danh từ",
        note: "药 = thuốc, 店 = cửa hàng.",
        example: s("药店在超市旁边。", "Yàodiàn zài chāoshì pángbiān.", "Hiệu thuốc ở cạnh siêu thị."),
      }),
      w("经常", "jīngcháng", "kinh thường", "thường xuyên, hay", {
        pos: "phó từ",
        note: "Đứng trước động từ: 经常去 = hay đi.",
        example: s("我经常去那个饭馆。", "Wǒ jīngcháng qù nàge fànguǎn.", "Tôi hay đến quán ăn đó."),
      }),
      w("路上", "lùshang", "lộ thượng", "trên đường", {
        pos: "danh từ",
        note: "路 = đường, 上 = trên. 路上小心 = đi đường cẩn thận.",
        example: s("路上人很多。", "Lùshang rén hěn duō.", "Trên đường rất đông người."),
      }),
      w("慢", "màn", "mạn", "chậm", {
        pos: "tính từ",
        note: "“Mạn” như “mạn tính” (bệnh kéo dài). 慢慢走 = đi từ từ.",
        example: s("请说慢一点儿。", "Qǐng shuō màn yìdiǎnr.", "Làm ơn nói chậm một chút."),
      }),
      w("时", "shí", "thời", "khi, lúc", {
        pos: "danh từ",
        note: "Cách nói gọn của 的时候: 上课时 = khi lên lớp.",
        example: s("上课时别说话。", "Shàngkè shí bié shuōhuà.", "Trong giờ học đừng nói chuyện."),
      }),
      w("进", "jìn", "tiến", "vào", {
        pos: "động từ",
        note: "“Tiến” như “tiến vào”. 请进！ = Mời vào!",
        example: s("请进！", "Qǐng jìn!", "Mời vào!"),
      }),
      w("着", "zhe", "trước", "(trợ từ: trạng thái đang duy trì)", {
        pos: "trợ từ",
        note: "Đứng sau động từ, đọc nhẹ: 开着 = đang mở, 坐着 = đang ngồi.",
        example: s("门开着。", "Mén kāizhe.", "Cửa đang mở."),
      }),
      w("最", "zuì", "tối", "nhất", {
        pos: "phó từ",
        note: "“Tối” như “tối đa”, “tối cao”. 最 + tính từ: 最好 = tốt nhất.",
        example: s("我最喜欢吃饺子。", "Wǒ zuì xǐhuan chī jiǎozi.", "Tôi thích ăn sủi cảo nhất."),
      }),
    ],
    dialogues: [
      {
        title: "Bạn sao thế?",
        scene: "Buổi sáng, Lan ngồi im ở bàn học.",
        lines: [
          l("Minh", "阮兰，你怎么了？身体不舒服吗？", "Ruǎn Lán, nǐ zěnme le? Shēntǐ bù shūfu ma?", "Lan ơi, bạn sao thế? Không khoẻ à?"),
          l("Lan", "我头疼，不想动。", "Wǒ tóu téng, bù xiǎng dòng.", "Mình đau đầu, chẳng muốn động đậy."),
          l("Minh", "你最近经常头疼吗？", "Nǐ zuìjìn jīngcháng tóu téng ma?", "Dạo này bạn hay đau đầu à?"),
          l("Lan", "是啊。我每天都睡得很晚。", "Shì a. Wǒ měi tiān dōu shuì de hěn wǎn.", "Ừ. Ngày nào mình cũng ngủ rất muộn."),
          l("Minh", "我们去药店买药吧。药店离这儿不远。", "Wǒmen qù yàodiàn mǎi yào ba. Yàodiàn lí zhèr bù yuǎn.", "Mình đi hiệu thuốc mua thuốc đi. Hiệu thuốc cách đây không xa."),
        ],
      },
      {
        title: "Ở hiệu thuốc",
        scene: "Trên đường tới hiệu thuốc.",
        lines: [
          l("Minh", "路上人多，我们慢慢走吧。", "Lùshang rén duō, wǒmen mànmàn zǒu ba.", "Đường đông người, mình đi từ từ thôi."),
          l("Lan", "你看，药店的门开着，我们进去吧。", "Nǐ kàn, yàodiàn de mén kāizhe, wǒmen jìnqu ba.", "Bạn xem, cửa hiệu thuốc đang mở, mình vào đi."),
          l("Người bán", "你好！你哪儿不舒服？", "Nǐ hǎo! Nǐ nǎr bù shūfu?", "Chào em! Em thấy khó chịu ở đâu?"),
          l("Lan", "我头疼。", "Wǒ tóu téng.", "Em đau đầu ạ."),
          l("Người bán", "这个药一天吃三次，吃药时多喝水。", "Zhège yào yì tiān chī sān cì, chī yào shí duō hē shuǐ.", "Thuốc này một ngày uống ba lần, khi uống thuốc nhớ uống nhiều nước."),
          l("Minh", "你坐着休息一下，我去给钱。", "Nǐ zuòzhe xiūxi yíxià, wǒ qù gěi qián.", "Bạn ngồi nghỉ chút đi, để mình đi trả tiền."),
        ],
      },
      {
        title: "Món mình thích nhất",
        scene: "Về đến nhà, Lan đã đỡ hơn.",
        lines: [
          l("Minh", "你最喜欢吃什么中国菜？", "Nǐ zuì xǐhuan chī shénme Zhōngguó cài?", "Bạn thích món Trung Quốc nào nhất?"),
          l("Lan", "我最喜欢吃饺子。", "Wǒ zuì xǐhuan chī jiǎozi.", "Mình thích ăn sủi cảo nhất."),
          l("Minh", "我妈妈做的饺子最好吃！你身体好了，我请你去我家吃。", "Wǒ māma zuò de jiǎozi zuì hǎochī! Nǐ shēntǐ hǎo le, wǒ qǐng nǐ qù wǒ jiā chī.", "Sủi cảo mẹ mình làm ngon nhất! Bạn khỏi bệnh rồi, mình mời bạn đến nhà ăn."),
          l("Lan", "太好了！谢谢你！", "Tài hǎo le! Xièxie nǐ!", "Tuyệt quá! Cảm ơn bạn!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Trợ từ 着 (1): trạng thái đang duy trì",
        pattern: "Động từ + 着 (+ Tân ngữ) · 没 + Động từ + 着",
        explanation:
          "着 đứng sau động từ cho biết một trạng thái đang được giữ nguyên: 门开着 (cửa đang mở), 他穿着红色的衣服 (anh ấy đang mặc áo đỏ). Phủ định dùng 没: 门没开着.",
        compareVi: "Giống “đang …” nhưng chỉ TRẠNG THÁI kéo dài (cửa mở, đang mặc), khác 在 / 正在 chỉ hành động đang diễn ra.",
        examples: [
          s("门开着。", "Mén kāizhe.", "Cửa đang mở."),
          s("他穿着红色的衣服。", "Tā chuānzhe hóngsè de yīfu.", "Anh ấy đang mặc áo đỏ."),
          s("药店的门没开着。", "Yàodiàn de mén méi kāizhe.", "Cửa hiệu thuốc không mở."),
        ],
      },
      {
        title: "Trợ từ 着 (2): làm việc này trong khi đang ở trạng thái kia",
        pattern: "Động từ 1 + 着 + Động từ 2",
        explanation:
          "Động từ 1 + 着 cho biết cách thức hay tư thế khi làm động từ 2: 坐着吃饭 (ngồi ăn cơm), 笑着说 (cười nói), 走着去 (đi bộ đến).",
        compareVi: "Giống “ngồi ăn”, “cười nói”, “đi bộ đến” trong tiếng Việt, chỉ cần thêm 着 sau động từ đầu.",
        examples: [
          s("你坐着休息一下。", "Nǐ zuòzhe xiūxi yíxià.", "Bạn ngồi nghỉ một chút."),
          s("她笑着说：“谢谢！”", "Tā xiàozhe shuō: “Xièxie!”", "Cô ấy cười nói: “Cảm ơn!”"),
          s("学校不远，我们走着去吧。", "Xuéxiào bù yuǎn, wǒmen zǒuzhe qù ba.", "Trường không xa, mình đi bộ đến đi."),
        ],
      },
      {
        title: "Phó từ mức độ 最: nhất",
        pattern: "最 + Tính từ / Động từ tâm lý (喜欢, 想…)",
        explanation: "最 đứng TRƯỚC tính từ hoặc động từ chỉ tình cảm để nói mức cao nhất: 最好 (tốt nhất), 最喜欢 (thích nhất).",
        compareVi: "Tiếng Việt đặt “nhất” sau (thích nhất), tiếng Trung đặt 最 trước (最喜欢).",
        examples: [
          s("我最喜欢吃饺子。", "Wǒ zuì xǐhuan chī jiǎozi.", "Tôi thích ăn sủi cảo nhất."),
          s("他是我们班最高的。", "Tā shì wǒmen bān zuì gāo de.", "Anh ấy cao nhất lớp tôi."),
          s("这个药店最近。", "Zhège yàodiàn zuì jìn.", "Hiệu thuốc này gần nhất."),
        ],
      },
    ],
    characters: [
      c("头", "tóu", "đầu", "đầu", "Hai chấm như đôi mắt trên khuôn mặt của một người (大) – cái đầu.", "丶丶 + 大"),
      c("疼", "téng", "đông", "đau", "Bệnh (疒) gặp mùa đông (冬) – đau nhức.", "疒 (nạch – bệnh) + 冬 (đông)"),
      c("最", "zuì", "tối", "nhất", "Dưới mặt trời (日), giành lấy (取) phần hơn cả – nhất.", "日 (nhật) + 取 (thủ – lấy)"),
      c("慢", "màn", "mạn", "chậm", "Lòng (忄) thong thả, không vội – chậm.", "忄 (tâm) + 曼 (mạn)"),
      c("体", "tǐ", "thể", "thân thể", "Cái gốc (本) của con người (亻) chính là thân thể.", "亻 (nhân) + 本 (bản)"),
    ],
    arrange: [
      { vi: "Cửa đang mở.", tokens: ["门", "开", "着"], pinyin: "Mén kāizhe." },
      { vi: "Bạn ngồi nghỉ một chút.", tokens: ["你", "坐着", "休息", "一下"], pinyin: "Nǐ zuòzhe xiūxi yíxià." },
      { vi: "Tôi thích ăn sủi cảo nhất.", tokens: ["我", "最", "喜欢", "吃", "饺子"], pinyin: "Wǒ zuì xǐhuan chī jiǎozi." },
    ],
    culture: {
      title: "Ốm thì uống nước nóng",
      body:
        "Người Trung Quốc tin rằng nước nóng tốt cho sức khoẻ: ốm, đau bụng, mệt, ai cũng sẽ khuyên 多喝热水 (uống nhiều nước nóng vào). Hiệu thuốc thường bán cả thuốc Tây lẫn thuốc Đông y (中药), và dược sĩ sẵn sàng tư vấn bệnh nhẹ.",
    },
  },

  /* ============================== BÀI 12 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-12-thoi-tiet",
    number: 27,
    hsk3: { level: 2, lesson: 12 },
    title: "Thời tiết hai nơi",
    titleZh: "越南比北京热多了",
    titlePinyin: "Yuènán bǐ Běijīng rè duō le",
    description: "So sánh thời tiết hai nơi, kể chuyện hồi nhỏ, so sánh với 比……更 / 还, 跑得比我快 và 跟……一样.",
    goals: ["So sánh nâng cao: 比……还 / 更", "So sánh cách làm: 我跑得比他快", "Giống / khác: A 跟 B 一样"],
    icon: "晴",
    words: [
      w("晴", "qíng", "tình", "nắng, quang đãng", {
        pos: "tính từ",
        note: "晴天 = trời nắng.",
        example: s("今天是晴天。", "Jīntiān shì qíngtiān.", "Hôm nay trời nắng."),
      }),
      w("阴", "yīn", "âm", "âm u, nhiều mây", {
        pos: "tính từ",
        note: "“Âm” như “âm u”. 阴天 = trời âm u.",
        example: s("明天是阴天。", "Míngtiān shì yīntiān.", "Ngày mai trời âm u."),
      }),
      { ...w("好", "hǎo", "hảo", "thật, quá (nhấn mạnh)", {
        pos: "phó từ",
        note: "Văn nói: 好 + tính từ + 啊 = … quá! 好冷啊！ = Lạnh quá!",
        example: s("今天好冷啊！", "Jīntiān hǎo lěng a!", "Hôm nay lạnh quá!"),
      }), id: "w-好-that" },
      w("外面", "wàimian", "ngoại diện", "bên ngoài", {
        pos: "danh từ",
        note: "Giống 外边. Trái nghĩa với 里面.",
        example: s("外面很冷。", "Wàimian hěn lěng.", "Bên ngoài rất lạnh."),
      }),
      w("正", "zhèng", "chính", "đang", {
        pos: "phó từ",
        note: "正 + động từ (+ 呢): việc đang diễn ra đúng lúc đó. Giống 正在.",
        example: s("外面正下雨呢。", "Wàimian zhèng xià yǔ ne.", "Bên ngoài đang mưa."),
      }),
      w("小时候", "xiǎoshíhou", "tiểu thời hậu", "hồi nhỏ", {
        pos: "danh từ",
        note: "小 = nhỏ, 时候 = lúc.",
        example: s("我小时候住在越南。", "Wǒ xiǎoshíhou zhù zài Yuènán.", "Hồi nhỏ tôi sống ở Việt Nam."),
      }),
      w("从小", "cóngxiǎo", "tòng tiểu", "từ nhỏ", {
        pos: "phó từ",
        note: "从 = từ, 小 = nhỏ. Hay đi với 就: 从小就喜欢….",
        example: s("我从小就喜欢画画儿。", "Wǒ cóngxiǎo jiù xǐhuan huà huàr.", "Từ nhỏ tôi đã thích vẽ."),
      }),
      w("地铁", "dìtiě", "địa thiết", "tàu điện ngầm", {
        pos: "danh từ",
        note: "地 = đất, 铁 = sắt: đường sắt dưới đất. 地铁站 = ga tàu điện ngầm.",
        example: s("我们坐地铁去吧。", "Wǒmen zuò dìtiě qù ba.", "Mình đi tàu điện ngầm nhé."),
      }),
      w("站", "zhàn", "trạm", "đứng", {
        pos: "động từ",
        note: "Đã gặp 车站 (trạm). Ở đây là động từ “đứng”.",
        example: s("他站在门口。", "Tā zhàn zài ménkǒu.", "Anh ấy đứng ở cửa."),
      }),
      w("楼", "lóu", "lâu", "toà nhà; tầng", {
        pos: "danh từ",
        note: "“Lâu” như “lâu đài”. 三楼 = tầng ba, 楼下 = dưới nhà.",
        example: s("我住在三楼。", "Wǒ zhù zài sān lóu.", "Tôi ở tầng ba."),
      }),
      w("事情", "shìqing", "sự tình", "việc, chuyện", {
        pos: "danh từ",
        note: "“Sự tình” – có chuyện gì? Gần nghĩa 事.",
        example: s("你有什么事情？", "Nǐ yǒu shénme shìqing?", "Bạn có chuyện gì thế?"),
      }),
    ],
    dialogues: [
      {
        title: "Gọi điện từ Việt Nam",
        scene: "Kỳ nghỉ hè, Lan ở Việt Nam gọi video cho Minh ở Bắc Kinh.",
        lines: [
          l("Minh", "喂，阮兰！越南天气怎么样？", "Wéi, Ruǎn Lán! Yuènán tiānqì zěnmeyàng?", "Alô, Lan à! Thời tiết Việt Nam thế nào?"),
          l("Lan", "好热啊！越南比北京热多了。北京呢？", "Hǎo rè a! Yuènán bǐ Běijīng rè duō le. Běijīng ne?", "Nóng quá! Việt Nam nóng hơn Bắc Kinh nhiều. Bắc Kinh thì sao?"),
          l("Minh", "北京今天是阴天，外面正下雨呢。", "Běijīng jīntiān shì yīntiān, wàimian zhèng xià yǔ ne.", "Bắc Kinh hôm nay trời âm u, bên ngoài đang mưa."),
          l("Lan", "越南今天是晴天，比昨天还热。", "Yuènán jīntiān shì qíngtiān, bǐ zuótiān hái rè.", "Việt Nam hôm nay nắng, còn nóng hơn hôm qua."),
        ],
      },
      {
        title: "Hồi nhỏ",
        scene: "Hai bạn tiếp tục trò chuyện.",
        lines: [
          l("Lan", "你小时候喜欢做什么？", "Nǐ xiǎoshíhou xǐhuan zuò shénme?", "Hồi nhỏ bạn thích làm gì?"),
          l("Minh", "我从小就喜欢坐地铁。地铁比公交车快多了。", "Wǒ cóngxiǎo jiù xǐhuan zuò dìtiě. Dìtiě bǐ gōngjiāochē kuài duō le.", "Từ nhỏ mình đã thích đi tàu điện ngầm. Tàu điện nhanh hơn xe buýt nhiều."),
          l("Lan", "我小时候最喜欢跑步。我跑得比我哥哥还快！", "Wǒ xiǎoshíhou zuì xǐhuan pǎobù. Wǒ pǎo de bǐ wǒ gēge hái kuài!", "Hồi nhỏ mình thích chạy nhất. Mình chạy còn nhanh hơn anh trai mình!"),
          l("Minh", "真的吗？我跟你一样，也喜欢跑步。", "Zhēn de ma? Wǒ gēn nǐ yíyàng, yě xǐhuan pǎobù.", "Thật à? Mình cũng giống bạn, cũng thích chạy bộ."),
        ],
      },
      {
        title: "Đứng đợi dưới nhà",
        scene: "Một tuần sau, Lan trở lại Bắc Kinh. Tiểu Lý thấy Minh đứng dưới nhà.",
        lines: [
          l("Tiểu Lý", "王明，你站在楼下做什么？", "Wáng Míng, nǐ zhàn zài lóu xià zuò shénme?", "Minh, cậu đứng dưới nhà làm gì thế?"),
          l("Minh", "我在等阮兰。她今天从越南回来。", "Wǒ zài děng Ruǎn Lán. Tā jīntiān cóng Yuènán huílai.", "Mình đang đợi Lan. Hôm nay bạn ấy từ Việt Nam về."),
          l("Tiểu Lý", "你们有什么事情吗？", "Nǐmen yǒu shénme shìqing ma?", "Hai người có việc gì à?"),
          l("Minh", "没什么事情，我们一起去吃饭。外面好冷啊，我们进去等吧。", "Méi shénme shìqing, wǒmen yìqǐ qù chī fàn. Wàimian hǎo lěng a, wǒmen jìnqu děng ba.", "Không có gì, bọn mình đi ăn cùng nhau. Ngoài này lạnh quá, mình vào trong đợi đi."),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu so sánh (4): A 比 B 更 / 还 + tính từ",
        pattern: "A + 比 + B + 更 / 还 + Tính từ",
        explanation:
          "Thêm 更 hoặc 还 trước tính từ khi B vốn đã như vậy rồi, A còn hơn nữa: 越南比北京还热 (Bắc Kinh đã nóng, Việt Nam còn nóng hơn). 还 mang sắc thái ngạc nhiên hơn.",
        compareVi: "Giống “còn … hơn”: còn nóng hơn. Nhắc lại: trước tính từ trong câu 比 không dùng 很.",
        examples: [
          s("越南比北京还热。", "Yuènán bǐ Běijīng hái rè.", "Việt Nam còn nóng hơn Bắc Kinh."),
          s("今天比昨天更冷。", "Jīntiān bǐ zuótiān gèng lěng.", "Hôm nay còn lạnh hơn hôm qua."),
          s("地铁比公交车更快。", "Dìtiě bǐ gōngjiāochē gèng kuài.", "Tàu điện còn nhanh hơn xe buýt."),
        ],
      },
      {
        title: "Câu so sánh (5): so sánh cách làm",
        pattern: "A + Động từ + 得 + 比 B + Tính từ · A + 比 B + Động từ + 得 + Tính từ",
        explanation: "Kết hợp 比 với bổ ngữ trạng thái (bài 22) để so ai làm giỏi, nhanh hơn: 我跑得比哥哥快 hoặc 我比哥哥跑得快. Hai cách đều đúng.",
        compareVi: "Tiếng Việt: “tôi chạy nhanh hơn anh trai”. Tiếng Trung có thể đặt 比 B trước động từ hoặc sau 得.",
        examples: [
          s("我跑得比哥哥快。", "Wǒ pǎo de bǐ gēge kuài.", "Tôi chạy nhanh hơn anh trai."),
          s("他比我说得好。", "Tā bǐ wǒ shuō de hǎo.", "Anh ấy nói hay hơn tôi."),
          s("她游得比我快多了。", "Tā yóu de bǐ wǒ kuài duō le.", "Cô ấy bơi nhanh hơn tôi nhiều."),
        ],
      },
      {
        title: "Câu so sánh (6): giống nhau, khác nhau",
        pattern: "A + 跟 + B + (不) 一样",
        explanation: "跟……一样 nói A và B giống nhau; 跟……不一样 nói khác nhau. Có thể dùng 和 thay 跟.",
        compareVi: "Giống “A giống B”, “A khác B”.",
        examples: [
          s("你的手机跟我的一样。", "Nǐ de shǒujī gēn wǒ de yíyàng.", "Điện thoại của bạn giống của tôi."),
          s("越南的天气跟北京不一样。", "Yuènán de tiānqì gēn Běijīng bù yíyàng.", "Thời tiết Việt Nam khác Bắc Kinh."),
          s("我跟你一样，也喜欢跑步。", "Wǒ gēn nǐ yíyàng, yě xǐhuan pǎobù.", "Tôi cũng giống bạn, cũng thích chạy bộ."),
        ],
      },
    ],
    characters: [
      c("晴", "qíng", "tình", "nắng", "Mặt trời (日) trên nền trời xanh (青) – trời quang.", "日 (nhật) + 青 (thanh)"),
      c("阴", "yīn", "âm", "âm u", "Gò đất (阝) che khuất, chỉ còn mặt trăng (月) – tối âm u.", "阝 (phụ – gò đất) + 月 (nguyệt)"),
      c("楼", "lóu", "lâu", "toà nhà", "Gỗ (木) chồng lên nhiều tầng – nhà lầu.", "木 (mộc) + 娄 (lâu)"),
      c("铁", "tiě", "thiết", "sắt", "Thứ kim loại (钅) dễ mất (失) màu vì gỉ – sắt.", "钅 (kim) + 失 (thất)"),
      c("正", "zhèng", "chính", "ngay; đang", "Dừng (止) đúng ngay một (一) vạch – ngay ngắn, chính xác.", "一 + 止 (chỉ – dừng)"),
    ],
    arrange: [
      { vi: "Việt Nam còn nóng hơn Bắc Kinh.", tokens: ["越南", "比", "北京", "还", "热"], pinyin: "Yuènán bǐ Běijīng hái rè." },
      { vi: "Tôi chạy nhanh hơn anh trai.", tokens: ["我", "跑得", "比", "哥哥", "快"], pinyin: "Wǒ pǎo de bǐ gēge kuài." },
      { vi: "Điện thoại của bạn giống của tôi.", tokens: ["你的手机", "跟", "我的", "一样"], pinyin: "Nǐ de shǒujī gēn wǒ de yíyàng." },
    ],
    culture: {
      title: "Bắc Kinh bốn mùa",
      body:
        "Bắc Kinh có bốn mùa rõ rệt: mùa hè nóng, mùa đông lạnh khô, có khi xuống dưới −10°C. Nhà ở phía bắc Trung Quốc có sưởi tập trung (暖气) từ giữa tháng 11 đến giữa tháng 3, nên trong nhà rất ấm. Người Việt sang học thường thấy mùa thu Bắc Kinh là đẹp nhất: trời xanh, nắng nhẹ, lá vàng.",
    },
  },

  /* ============================== BÀI 13 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-13-lop-tieng-trung",
    number: 28,
    hsk3: { level: 2, lesson: 13 },
    title: "Lớp tiếng Trung",
    titleZh: "李老师教我们中文",
    titlePinyin: "Lǐ lǎoshī jiāo wǒmen Zhōngwén",
    description: "Có bạn mới vào lớp: dùng 教 / 告诉 với hai tân ngữ, so sánh “bằng” với 跟……一样 + tính từ và 有……那么…….",
    goals: ["Dạy ai cái gì, nói cho ai việc gì: 教我们中文, 告诉你一件事", "So sánh bằng: 我跟她一样高", "Hỏi có bằng không: 他有你这么高吗？"],
    icon: "班",
    words: [
      w("班", "bān", "ban", "lớp", {
        pos: "danh từ",
        note: "“Ban” như “ban A”. 我们班 = lớp chúng tôi.",
        example: s("我们班有二十个学生。", "Wǒmen bān yǒu èrshí ge xuésheng.", "Lớp tôi có hai mươi học sinh."),
      }),
      w("教", "jiāo", "giáo", "dạy", {
        pos: "động từ",
        note: "Khi là động từ “dạy” đọc jiāo (thanh 1); trong 教室 đọc jiào.",
        example: s("李老师教我们中文。", "Lǐ lǎoshī jiāo wǒmen Zhōngwén.", "Cô Lý dạy chúng tôi tiếng Trung."),
      }),
      w("告诉", "gàosu", "cáo tố", "nói cho biết, báo", {
        pos: "động từ",
        note: "“Cáo” như “thông cáo”, “báo cáo”. 告诉 + người + việc.",
        example: s("我告诉你一件事。", "Wǒ gàosu nǐ yí jiàn shì.", "Mình kể bạn nghe một chuyện."),
      }),
      w("可能", "kěnéng", "khả năng", "có lẽ, có thể", {
        pos: "phó từ",
        note: "Bẫy: “khả năng” tiếng Việt thường là danh từ (năng lực), còn 可能 hay dùng như “có lẽ”.",
        example: s("明天可能下雨。", "Míngtiān kěnéng xià yǔ.", "Mai có lẽ trời mưa."),
      }),
      w("希望", "xīwàng", "hi vọng", "hi vọng, mong", {
        pos: "động từ",
        note: "“Hi vọng” – giống hệt tiếng Việt.",
        example: s("我希望明年去中国。", "Wǒ xīwàng míngnián qù Zhōngguó.", "Tôi mong sang năm được đi Trung Quốc."),
      }),
      w("上网", "shàngwǎng", "thượng võng", "lên mạng", {
        pos: "động từ",
        note: "上 = lên, 网 = mạng. Đã gặp 网上 (trên mạng).",
        example: s("我每天晚上上网。", "Wǒ měi tiān wǎnshang shàngwǎng.", "Tối nào tôi cũng lên mạng."),
      }),
      w("里面", "lǐmian", "lý diện", "bên trong", {
        pos: "danh từ",
        note: "Giống 里边. Trái nghĩa với 外面.",
        example: s("教室里面有很多人。", "Jiàoshì lǐmian yǒu hěn duō rén.", "Trong lớp có nhiều người."),
      }),
      w("上面", "shàngmian", "thượng diện", "bên trên", {
        pos: "danh từ",
        note: "Giống 上边. Trái nghĩa với 下面.",
        example: s("桌子上面有一本书。", "Zhuōzi shàngmian yǒu yì běn shū.", "Trên bàn có một quyển sách."),
      }),
      w("那样", "nàyàng", "na dạng", "như thế (kia)", {
        pos: "đại từ",
        note: "Cặp với 这样 (như thế này).",
        example: s("你别那样说。", "Nǐ bié nàyàng shuō.", "Bạn đừng nói như thế."),
      }),
      w("洗手间", "xǐshǒujiān", "tẩy thủ gian", "nhà vệ sinh", {
        pos: "danh từ",
        note: "Nghĩa đen “phòng rửa tay” – cách nói lịch sự.",
        example: s("请问，洗手间在哪儿？", "Qǐngwèn, xǐshǒujiān zài nǎr?", "Xin hỏi, nhà vệ sinh ở đâu?"),
      }),
      w("新年", "xīnnián", "tân niên", "năm mới", {
        pos: "danh từ",
        note: "新年快乐！ = Chúc mừng năm mới!",
        example: s("新年快乐！", "Xīnnián kuàilè!", "Chúc mừng năm mới!"),
      }),
    ],
    dialogues: [
      {
        title: "Lớp sắp có bạn mới",
        scene: "Đầu giờ học, cô Lý có tin vui.",
        lines: [
          l("Cô Lý", "同学们，新年快乐！我告诉你们一件事：下个星期我们班要来一个新同学。", "Tóngxuémen, xīnnián kuàilè! Wǒ gàosu nǐmen yí jiàn shì: xià ge xīngqī wǒmen bān yào lái yí ge xīn tóngxué.", "Chúc mừng năm mới các em! Cô báo các em một tin: tuần sau lớp mình có bạn mới."),
          l("Minh", "老师，新同学是哪国人？", "Lǎoshī, xīn tóngxué shì nǎ guó rén?", "Thưa cô, bạn mới là người nước nào ạ?"),
          l("Cô Lý", "可能是越南人。", "Kěnéng shì Yuènán rén.", "Có lẽ là người Việt Nam."),
          l("Lan", "太好了！我希望她跟我一样喜欢中文。", "Tài hǎo le! Wǒ xīwàng tā gēn wǒ yíyàng xǐhuan Zhōngwén.", "Tuyệt quá! Em mong bạn ấy cũng thích tiếng Trung như em."),
        ],
      },
      {
        title: "Nhà vệ sinh ở đâu?",
        scene: "Tuần sau, bạn mới đến lớp.",
        lines: [
          l("Bạn mới", "不好意思，请问洗手间在哪儿？", "Bù hǎoyìsi, qǐngwèn xǐshǒujiān zài nǎr?", "Xin lỗi, cho mình hỏi nhà vệ sinh ở đâu?"),
          l("Lan", "在楼上。你上去以后往右走，就在教室旁边。", "Zài lóu shàng. Nǐ shàngqu yǐhòu wǎng yòu zǒu, jiù zài jiàoshì pángbiān.", "Ở tầng trên. Bạn lên rồi rẽ phải, ngay cạnh phòng học."),
          l("Bạn mới", "谢谢！你的中文说得真好。", "Xièxie! Nǐ de Zhōngwén shuō de zhēn hǎo.", "Cảm ơn! Bạn nói tiếng Trung giỏi thật."),
          l("Lan", "哪里哪里。李老师教得好。", "Nǎlǐ nǎlǐ. Lǐ lǎoshī jiāo de hǎo.", "Đâu có. Là cô Lý dạy giỏi thôi."),
        ],
      },
      {
        title: "Học trên mạng",
        scene: "Buổi tối, Minh ghé phòng Lan.",
        lines: [
          l("Minh", "你在做什么？", "Nǐ zài zuò shénme?", "Bạn đang làm gì thế?"),
          l("Lan", "我在上网看中文电影。李老师告诉我们，看电影可以学中文。", "Wǒ zài shàngwǎng kàn Zhōngwén diànyǐng. Lǐ lǎoshī gàosu wǒmen, kàn diànyǐng kěyǐ xué Zhōngwén.", "Mình đang lên mạng xem phim tiếng Trung. Cô Lý bảo bọn mình xem phim cũng học được tiếng Trung."),
          l("Minh", "我也想那样学越南语。但是我的越南语没有你的中文那么好。", "Wǒ yě xiǎng nàyàng xué Yuènányǔ. Dànshì wǒ de Yuènányǔ méiyǒu nǐ de Zhōngwén nàme hǎo.", "Mình cũng muốn học tiếng Việt như thế. Nhưng tiếng Việt của mình không giỏi bằng tiếng Trung của bạn."),
          l("Lan", "我教你越南语，你教我中文，好吗？", "Wǒ jiāo nǐ Yuènányǔ, nǐ jiāo wǒ Zhōngwén, hǎo ma?", "Mình dạy bạn tiếng Việt, bạn dạy mình tiếng Trung, được không?"),
          l("Minh", "好啊！", "Hǎo a!", "Được đấy!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu hai tân ngữ (2): dạy ai cái gì, báo ai việc gì",
        pattern: "Chủ ngữ + 教 / 告诉 / 送 / 问 + Người + Vật / Việc",
        explanation:
          "Giống 给 và 问 (HSK 1 bài 13), các động từ 教, 告诉, 送 cũng có hai tân ngữ: người đứng trước, vật hoặc việc đứng sau.",
        compareVi: "Trật tự giống tiếng Việt: “dạy chúng tôi tiếng Trung”, “báo bạn một tin”.",
        examples: [
          s("李老师教我们中文。", "Lǐ lǎoshī jiāo wǒmen Zhōngwén.", "Cô Lý dạy chúng tôi tiếng Trung."),
          s("我告诉你一件事。", "Wǒ gàosu nǐ yí jiàn shì.", "Mình kể bạn nghe một chuyện."),
          s("他送我一本书。", "Tā sòng wǒ yì běn shū.", "Anh ấy tặng tôi một quyển sách."),
        ],
      },
      {
        title: "Câu so sánh (7): A 跟 B 一样 + tính từ",
        pattern: "A + 跟 + B + 一样 + Tính từ",
        explanation: "Thêm tính từ sau 一样 để nói A và B bằng nhau ở mặt nào: 我跟她一样高 (tôi cao bằng cô ấy).",
        compareVi: "Giống “A … bằng B”: cao bằng, đắt bằng.",
        examples: [
          s("我跟她一样高。", "Wǒ gēn tā yíyàng gāo.", "Tôi cao bằng cô ấy."),
          s("这个手机跟那个一样贵。", "Zhège shǒujī gēn nàge yíyàng guì.", "Điện thoại này đắt bằng cái kia."),
          s("今天跟昨天一样冷。", "Jīntiān gēn zuótiān yíyàng lěng.", "Hôm nay lạnh bằng hôm qua."),
        ],
      },
      {
        title: "Câu so sánh (8): A 有 B (这么 / 那么) + tính từ",
        pattern: "A + 有 + B + (这么 / 那么) + Tính từ · A + 没有 + B + (这么 / 那么) + Tính từ",
        explanation:
          "有 trong câu so sánh nghĩa là “đạt tới mức của B”, hay dùng trong câu hỏi: 他有你这么高吗？ Câu phủ định 没有…那么… đã học ở bài 24.",
        compareVi: "Giống “A có … bằng B không?”.",
        examples: [
          s("他有你这么高吗？", "Tā yǒu nǐ zhème gāo ma?", "Anh ấy có cao bằng bạn không?"),
          s("越南有北京那么冷吗？", "Yuènán yǒu Běijīng nàme lěng ma?", "Việt Nam có lạnh bằng Bắc Kinh không?"),
          s("我的越南语没有你的中文那么好。", "Wǒ de Yuènányǔ méiyǒu nǐ de Zhōngwén nàme hǎo.", "Tiếng Việt của tôi không giỏi bằng tiếng Trung của bạn."),
        ],
      },
    ],
    characters: [
      c("班", "bān", "ban", "lớp", "Con dao (刂) chia đôi viên ngọc (王 王) – chia thành từng lớp.", "王 + 刂 (đao) + 王"),
      c("告", "gào", "cáo", "báo", "Con bò (牛) rống lên bằng miệng (口) – báo tin cho mọi người.", "⺧ (ngưu – bò) + 口 (khẩu)"),
      c("网", "wǎng", "võng", "lưới, mạng", "Hình tấm lưới đánh cá căng trong khung."),
      c("希", "xī", "hi", "hiếm; mong", "Tấm vải (布) dệt thưa (㐅) – hiếm có, nên mong mỏi.", "㐅 + 布 (bố – vải)"),
    ],
    arrange: [
      { vi: "Cô Lý dạy chúng tôi tiếng Trung.", tokens: ["李老师", "教", "我们", "中文"], pinyin: "Lǐ lǎoshī jiāo wǒmen Zhōngwén." },
      { vi: "Tôi cao bằng cô ấy.", tokens: ["我", "跟", "她", "一样", "高"], pinyin: "Wǒ gēn tā yíyàng gāo." },
      { vi: "Xin hỏi, nhà vệ sinh ở đâu?", tokens: ["请问", "洗手间", "在", "哪儿"], pinyin: "Qǐngwèn, xǐshǒujiān zài nǎr?" },
    ],
    culture: {
      title: "Khiêm tốn khi được khen",
      body:
        "Khi được khen, người Trung Quốc thường không nói “cảm ơn” ngay mà đáp 哪里哪里 (đâu có, đâu có) hoặc 还差得远呢 (còn kém xa lắm). Người học tiếng Trung chỉ cần nói được vài câu là sẽ nghe khen 你的中文说得真好！ – hãy thử đáp 哪里哪里 xem người đối diện cười thích thú thế nào.",
    },
  },

  /* ============================== BÀI 14 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-14-an-tet",
    number: 29,
    hsk3: { level: 2, lesson: 14 },
    title: "Ăn Tết ở Bắc Kinh",
    titleZh: "一个人过年多没意思啊！",
    titlePinyin: "Yí ge rén guònián duō méi yìsi a!",
    description: "Đón Tết cùng gia đình Minh: gói sủi cảo, tả cảnh với câu tồn hiện (门口站着一个小孩儿), cảm thán 多……啊, bổ ngữ xu hướng kép (跑出去, 走进来).",
    goals: ["Tả nơi nào có ai đang làm gì: 门口站着一个小孩儿", "Cảm thán: 多漂亮啊！", "Chỉ hướng chi tiết: 跑出去, 走进来, 跑回家去"],
    icon: "年",
    words: [
      w("过年", "guònián", "quá niên", "ăn Tết, đón năm mới", {
        pos: "động từ",
        note: "过 = trải qua, 年 = năm. Tết Âm lịch cũng gọi 春节.",
        example: s("你在哪儿过年？", "Nǐ zài nǎr guònián?", "Bạn ăn Tết ở đâu?"),
      }),
      w("包", "bāo", "bao", "gói, bọc; cái túi", {
        pos: "động từ / danh từ",
        note: "“Bao” như “bao bọc”. 包饺子 = gói sủi cảo; 书包 = cặp sách.",
        example: s("我们一起包饺子吧！", "Wǒmen yìqǐ bāo jiǎozi ba!", "Mình cùng gói sủi cảo đi!"),
      }),
      w("没意思", "méi yìsi", "một ý tư", "chán, không thú vị", {
        pos: "tính từ",
        note: "Trái nghĩa với 有意思 (bài 23).",
        example: s("这个电影真没意思。", "Zhège diànyǐng zhēn méi yìsi.", "Phim này chán thật."),
      }),
      w("位", "wèi", "vị", "vị (lượng từ lịch sự cho người)", {
        pos: "lượng từ",
        note: "“Vị” như “quý vị”. 这位老师 = vị thầy này. Lịch sự hơn 个.",
        example: s("这位是李老师。", "Zhè wèi shì Lǐ lǎoshī.", "Vị này là cô Lý."),
      }),
      w("小孩儿", "xiǎoháir", "tiểu hài nhi", "trẻ con", {
        pos: "danh từ",
        note: "小 = nhỏ, 孩儿 = đứa trẻ.",
        example: s("这个小孩儿真可爱。", "Zhège xiǎoháir zhēn kě'ài.", "Đứa bé này dễ thương thật."),
      }),
      w("女孩儿", "nǚháir", "nữ hài nhi", "cô bé, con gái", {
        pos: "danh từ",
        note: "Cặp với 男孩儿 (bài 24).",
        example: s("那个女孩儿是我妹妹。", "Nàge nǚháir shì wǒ mèimei.", "Cô bé kia là em gái tôi."),
      }),
      w("姓", "xìng", "tính", "họ; mang họ", {
        pos: "động từ / danh từ",
        note: "Hán Việt “tính” như “danh tính”. 您贵姓？ = Ông/bà họ gì ạ?",
        example: s("我姓王。", "Wǒ xìng Wáng.", "Tôi họ Vương."),
      }),
      w("眼睛", "yǎnjing", "nhãn tình", "mắt", {
        pos: "danh từ",
        note: "“Nhãn” như “nhãn khoa”.",
        example: s("她的眼睛很大。", "Tā de yǎnjing hěn dà.", "Mắt cô ấy rất to."),
      }),
      w("前面", "qiánmiàn", "tiền diện", "phía trước", {
        pos: "danh từ",
        note: "Trái nghĩa với 后面 (bài 25).",
        example: s("前面有一个超市。", "Qiánmiàn yǒu yí ge chāoshì.", "Phía trước có một siêu thị."),
      }),
      w("跳舞", "tiàowǔ", "khiêu vũ", "nhảy, khiêu vũ", {
        pos: "động từ",
        note: "“Khiêu vũ” – giống hệt tiếng Việt. Từ ly hợp: 跳一会儿舞.",
        example: s("她跳舞跳得很好。", "Tā tiàowǔ tiào de hěn hǎo.", "Cô ấy nhảy rất đẹp."),
      }),
      w("房子", "fángzi", "phòng tử", "nhà, căn nhà", {
        pos: "danh từ",
        note: "房 = nhà, phòng (như 房间). 买房子 = mua nhà.",
        example: s("他们家的房子很大。", "Tāmen jiā de fángzi hěn dà.", "Nhà của họ rất rộng."),
      }),
    ],
    dialogues: [
      {
        title: "Tết này về đâu?",
        scene: "Gần Tết Âm lịch, Minh hỏi Lan.",
        lines: [
          l("Minh", "快过年了，你回越南吗？", "Kuài guònián le, nǐ huí Yuènán ma?", "Sắp Tết rồi, bạn có về Việt Nam không?"),
          l("Lan", "今年我不回去，我在北京过年。", "Jīnnián wǒ bù huíqu, wǒ zài Běijīng guònián.", "Năm nay mình không về, mình ăn Tết ở Bắc Kinh."),
          l("Minh", "一个人过年多没意思啊！你来我家过年吧。", "Yí ge rén guònián duō méi yìsi a! Nǐ lái wǒ jiā guònián ba.", "Ăn Tết một mình thì chán lắm! Bạn đến nhà mình ăn Tết đi."),
          l("Lan", "真的吗？太好了！", "Zhēn de ma? Tài hǎo le!", "Thật à? Tuyệt quá!"),
        ],
      },
      {
        title: "Gói sủi cảo",
        scene: "Đêm giao thừa ở nhà Minh.",
        lines: [
          l("Bà", "阮兰，你会包饺子吗？", "Ruǎn Lán, nǐ huì bāo jiǎozi ma?", "Lan à, cháu biết gói sủi cảo không?"),
          l("Lan", "不会，奶奶，您教我吧。", "Bú huì, nǎinai, nín jiāo wǒ ba.", "Cháu không biết, bà dạy cháu với ạ."),
          l("Bà", "你看，这样包。你包得多好啊！", "Nǐ kàn, zhèyàng bāo. Nǐ bāo de duō hǎo a!", "Cháu xem, gói thế này. Cháu gói khéo quá!"),
          l("Minh", "你们看，门口站着一个小孩儿。", "Nǐmen kàn, ménkǒu zhànzhe yí ge xiǎoháir.", "Mọi người nhìn kìa, ở cửa có một đứa bé đang đứng."),
          l("Bà", "是前面那家的女孩儿，她也姓王，跟我们一样。快进来吧！", "Shì qiánmiàn nà jiā de nǚháir, tā yě xìng Wáng, gēn wǒmen yíyàng. Kuài jìnlai ba!", "Là cô bé nhà phía trước, cũng họ Vương giống nhà mình. Mau vào đây cháu!"),
        ],
      },
      {
        title: "Ra xem múa",
        scene: "Bên ngoài, khu phố đang múa hát mừng năm mới.",
        lines: [
          l("Minh", "外面有很多人在跳舞，我们出去看看吧！", "Wàimian yǒu hěn duō rén zài tiàowǔ, wǒmen chūqu kànkan ba!", "Ngoài kia nhiều người đang nhảy múa, mình ra xem đi!"),
          l("Lan", "你看，那位老奶奶跳得多好啊！", "Nǐ kàn, nà wèi lǎo nǎinai tiào de duō hǎo a!", "Bạn xem, cụ bà kia nhảy đẹp quá!"),
          l("Minh", "那个小女孩儿也跑出来了。她的眼睛大大的，真可爱。", "Nàge xiǎo nǚháir yě pǎo chūlai le. Tā de yǎnjing dàdà de, zhēn kě'ài.", "Cô bé kia cũng chạy ra rồi. Mắt to tròn, dễ thương thật."),
          l("Lan", "她跑回家去了。今年过年真快乐！", "Tā pǎo huí jiā qù le. Jīnnián guònián zhēn kuàilè!", "Cô bé chạy về nhà rồi. Tết năm nay vui thật!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu tồn hiện (2) với 着: ở đâu có ai / cái gì đang…",
        pattern: "Nơi chốn + Động từ + 着 + Số lượng + Người / Vật",
        explanation:
          "Câu bắt đầu bằng nơi chốn, cho biết ở đó có ai, có cái gì đang ở trạng thái nào: 门口站着一个小孩儿 (ở cửa có một đứa bé đang đứng). Người, vật đứng SAU động từ.",
        compareVi: "Tiếng Việt cũng nói được kiểu này: “Ở cửa đứng một đứa bé”, “Trên vở viết tên tôi”.",
        examples: [
          s("门口站着一个小孩儿。", "Ménkǒu zhànzhe yí ge xiǎoháir.", "Ở cửa có một đứa bé đang đứng."),
          s("前面坐着一位老师。", "Qiánmiàn zuòzhe yí wèi lǎoshī.", "Phía trước có một thầy giáo đang ngồi."),
          s("本子上写着我的名字。", "Běnzi shang xiězhe wǒ de míngzi.", "Trên vở có ghi tên tôi."),
        ],
      },
      {
        title: "多……啊: … biết bao!",
        pattern: "多 + Tính từ + 啊",
        explanation: "Câu cảm thán: 多 ở đây không phải “nhiều” mà là “biết bao, quá”: 多漂亮啊！ (đẹp biết bao!).",
        compareVi: "Giống “… biết bao!”, “… quá đi!”.",
        examples: [
          s("这个小孩儿多可爱啊！", "Zhège xiǎoháir duō kě'ài a!", "Đứa bé này dễ thương quá!"),
          s("一个人过年多没意思啊！", "Yí ge rén guònián duō méi yìsi a!", "Ăn Tết một mình thì chán biết bao!"),
          s("你包得多好啊！", "Nǐ bāo de duō hǎo a!", "Bạn gói khéo quá!"),
        ],
      },
      {
        title: "Bổ ngữ xu hướng kép: chạy ra, đi vào, chạy về",
        pattern: "Động từ + 上 / 下 / 进 / 出 / 回 / 过 + 来 / 去",
        explanation:
          "Ghép một động từ hành động (跑, 走, 拿…) với bổ ngữ xu hướng đơn (bài 20): 跑出去 (chạy ra ngoài đó), 走进来 (đi vào đây), 拿出来 (lấy ra). Có nơi chốn thì đặt trước 来 / 去: 跑回家去.",
        compareVi: "Giống “chạy ra”, “đi vào”, “lấy ra” – tiếng Trung thêm 来 / 去 để rõ hướng về hay rời người nói.",
        examples: [
          s("他跑出去了。", "Tā pǎo chūqu le.", "Anh ấy chạy ra ngoài rồi."),
          s("请你拿出来看看。", "Qǐng nǐ ná chūlai kànkan.", "Bạn lấy ra cho xem thử."),
          s("小女孩儿跑回家去了。", "Xiǎo nǚháir pǎo huí jiā qù le.", "Cô bé chạy về nhà rồi."),
        ],
      },
    ],
    characters: [
      c("包", "bāo", "bao", "gói, bọc", "Cái vỏ (勹) bọc lấy bào thai (巳) bên trong – bao bọc.", "勹 (bao) + 巳 (tị)"),
      c("位", "wèi", "vị", "vị trí; vị", "Người (亻) đứng (立) đúng chỗ của mình – vị trí.", "亻 (nhân) + 立 (lập – đứng)"),
      c("姓", "xìng", "tính", "họ", "Người phụ nữ (女) sinh (生) con – thời xưa con mang họ mẹ.", "女 (nữ) + 生 (sinh)"),
      c("眼", "yǎn", "nhãn", "mắt", "Có bộ mục (目) – hình con mắt dựng đứng.", "目 (mục – mắt) + 艮 (cấn)"),
      c("跳", "tiào", "khiêu", "nhảy", "Chân (足) bật lên – nhảy.", "⻊ (túc – chân) + 兆 (triệu)"),
    ],
    arrange: [
      { vi: "Ở cửa có một đứa bé đang đứng.", tokens: ["门口", "站着", "一个", "小孩儿"], pinyin: "Ménkǒu zhànzhe yí ge xiǎoháir." },
      { vi: "Ăn Tết một mình thì chán biết bao!", tokens: ["一个人", "过年", "多", "没意思", "啊"], pinyin: "Yí ge rén guònián duō méi yìsi a!" },
      { vi: "Anh ấy chạy ra ngoài rồi.", tokens: ["他", "跑", "出去", "了"], pinyin: "Tā pǎo chūqu le." },
    ],
    culture: {
      title: "Tết ở phương Bắc",
      body:
        "Đêm giao thừa, gia đình miền Bắc Trung Quốc quây quần gói sủi cảo (饺子) – hình chiếc bánh giống thỏi bạc ngày xưa, tượng trưng cho tài lộc. Mọi người cùng xem chương trình Gala Tết trên truyền hình (春晚), trẻ con được lì xì phong bao đỏ (红包). Cũng như Việt Nam, Tết là dịp đoàn tụ quan trọng nhất trong năm.",
    },
  },

  /* ============================== BÀI 15 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-15-di-hoa-vien",
    number: 30,
    hsk3: { level: 2, lesson: 15 },
    title: "Đi Di Hoà Viên",
    titleZh: "我还想再去一次",
    titlePinyin: "Wǒ hái xiǎng zài qù yí cì",
    description: "Đi chơi Di Hoà Viên trước khi về nước: nói số lần làm gì (去过两次), mua vé, ra khỏi nhà, nói “có … để làm gì” với 有.",
    goals: ["Nói số lần: 去过两次, 见过他一次", "Mua vé vào cửa, vé máy bay", "Có… để làm gì: 我有时间去看你"],
    icon: "飞",
    words: [
      w("出门", "chūmén", "xuất môn", "ra khỏi nhà, ra ngoài", {
        pos: "động từ",
        note: "出 = ra, 门 = cửa.",
        example: s("我早上八点出门。", "Wǒ zǎoshang bā diǎn chūmén.", "Tôi ra khỏi nhà lúc tám giờ sáng."),
      }),
      w("门票", "ménpiào", "môn phiếu", "vé vào cửa", {
        pos: "danh từ",
        note: "门 = cửa, 票 = vé.",
        example: s("门票多少钱？", "Ménpiào duōshao qián?", "Vé vào cửa bao nhiêu tiền?"),
      }),
      w("姓名", "xìngmíng", "tính danh", "họ tên", {
        pos: "danh từ",
        note: "姓 = họ, 名 = tên. Hay gặp trên giấy tờ, phiếu điền.",
        example: s("请写一下你的姓名。", "Qǐng xiě yíxià nǐ de xìngmíng.", "Bạn viết họ tên vào đây nhé."),
      }),
      w("路", "lù", "lộ", "đường", {
        pos: "danh từ",
        note: "“Lộ” như “quốc lộ”. 一条路 = một con đường.",
        example: s("这条路很长。", "Zhè tiáo lù hěn cháng.", "Con đường này rất dài."),
      }),
      w("鸟", "niǎo", "điểu", "chim", {
        pos: "danh từ",
        note: "“Điểu” như “đà điểu”. 一只鸟 = một con chim.",
        example: s("这里的鸟很多。", "Zhèli de niǎo hěn duō.", "Ở đây có rất nhiều chim."),
      }),
      w("飞", "fēi", "phi", "bay", {
        pos: "động từ",
        note: "“Phi” như “phi cơ” (飞机).",
        example: s("鸟在天上飞。", "Niǎo zài tiān shang fēi.", "Chim bay trên trời."),
      }),
      w("好像", "hǎoxiàng", "hảo tượng", "hình như, dường như", {
        pos: "phó từ",
        note: "Nói khi chưa chắc chắn: 好像要下雨了 = hình như sắp mưa.",
        example: s("外面好像下雨了。", "Wàimian hǎoxiàng xià yǔ le.", "Bên ngoài hình như mưa rồi."),
      }),
      w("机票", "jīpiào", "cơ phiếu", "vé máy bay", {
        pos: "danh từ",
        note: "Gọn của 飞机票.",
        example: s("我在网上买了机票。", "Wǒ zài wǎngshang mǎi le jīpiào.", "Tôi mua vé máy bay trên mạng rồi."),
      }),
      w("出国", "chūguó", "xuất quốc", "ra nước ngoài", {
        pos: "động từ",
        note: "出 = ra, 国 = nước. 出国学习 = đi du học.",
        example: s("我希望明年出国学习。", "Wǒ xīwàng míngnián chūguó xuéxí.", "Tôi mong sang năm được ra nước ngoài học."),
      }),
      w("高中", "gāozhōng", "cao trung", "trung học phổ thông (cấp 3)", {
        pos: "danh từ",
        note: "高中 = cấp 3, 中学 = trung học nói chung, 小学 = tiểu học.",
        example: s("我妹妹在上高中。", "Wǒ mèimei zài shàng gāozhōng.", "Em gái tôi đang học cấp 3."),
      }),
    ],
    dialogues: [
      {
        title: "Đi Di Hoà Viên nhé?",
        scene: "Tuần cuối trước khi Lan về nước.",
        lines: [
          l("Minh", "你去过颐和园吗？", "Nǐ qùguo Yíhéyuán ma?", "Bạn đến Di Hoà Viên bao giờ chưa?"),
          l("Lan", "去过一次。我还想再去一次。", "Qùguo yí cì. Wǒ hái xiǎng zài qù yí cì.", "Mình đến một lần rồi. Mình còn muốn đi thêm lần nữa."),
          l("Minh", "那我们星期六去吧。早上八点出门，坐地铁去。", "Nà wǒmen xīngqīliù qù ba. Zǎoshang bā diǎn chūmén, zuò dìtiě qù.", "Vậy thứ Bảy mình đi nhé. Tám giờ sáng ra khỏi nhà, đi tàu điện ngầm."),
          l("Lan", "门票多少钱？", "Ménpiào duōshao qián?", "Vé vào cửa bao nhiêu tiền?"),
          l("Minh", "三十块。我在网上买吧，要写你的姓名。", "Sānshí kuài. Wǒ zài wǎngshang mǎi ba, yào xiě nǐ de xìngmíng.", "Ba mươi tệ. Để mình mua trên mạng, phải điền họ tên bạn."),
        ],
      },
      {
        title: "Trong Di Hoà Viên",
        scene: "Thứ Bảy, hai bạn dạo trong vườn.",
        lines: [
          l("Lan", "你看，那只鸟飞过来了！", "Nǐ kàn, nà zhī niǎo fēi guòlai le!", "Bạn nhìn kìa, con chim kia bay lại đây rồi!"),
          l("Minh", "这里的鸟很多。我小时候经常跟爸爸来这儿。", "Zhèli de niǎo hěn duō. Wǒ xiǎoshíhou jīngcháng gēn bàba lái zhèr.", "Ở đây nhiều chim lắm. Hồi nhỏ mình hay cùng bố đến đây."),
          l("Lan", "这条路好像很长。我们走了一个多小时了。", "Zhè tiáo lù hǎoxiàng hěn cháng. Wǒmen zǒu le yí ge duō xiǎoshí le.", "Con đường này hình như dài lắm. Bọn mình đi hơn một tiếng rồi."),
          l("Minh", "我们坐下来休息一会儿吧。", "Wǒmen zuò xiàlai xiūxi yíhuìr ba.", "Mình ngồi xuống nghỉ một lát đi."),
        ],
      },
      {
        title: "Hẹn gặp lại",
        scene: "Ngồi nghỉ bên đường, hai bạn nói về tương lai.",
        lines: [
          l("Minh", "你什么时候回越南？", "Nǐ shénme shíhou huí Yuènán?", "Khi nào bạn về Việt Nam?"),
          l("Lan", "下个月。机票已经买了。", "Xià ge yuè. Jīpiào yǐjīng mǎi le.", "Tháng sau. Vé máy bay mua rồi."),
          l("Minh", "你还会再来中国吗？", "Nǐ hái huì zài lái Zhōngguó ma?", "Bạn còn quay lại Trung Quốc nữa không?"),
          l("Lan", "会！我妹妹在上高中，她也想出国学中文。明年我跟她一起来。", "Huì! Wǒ mèimei zài shàng gāozhōng, tā yě xiǎng chūguó xué Zhōngwén. Míngnián wǒ gēn tā yìqǐ lái.", "Có chứ! Em gái mình đang học cấp 3, nó cũng muốn ra nước ngoài học tiếng Trung. Sang năm mình đi cùng em ấy."),
          l("Minh", "太好了！我有时间也去越南看你们。", "Tài hǎo le! Wǒ yǒu shíjiān yě qù Yuènán kàn nǐmen.", "Tuyệt quá! Khi nào có thời gian mình cũng sang Việt Nam thăm hai chị em."),
          l("Lan", "你来越南，我请你吃越南菜！", "Nǐ lái Yuènán, wǒ qǐng nǐ chī Yuènán cài!", "Bạn sang Việt Nam, mình mời bạn ăn món Việt!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Bổ ngữ động lượng (1): làm mấy lần",
        pattern: "Động từ + (了 / 过) + Số + 次",
        explanation: "Số lần làm việc gì đứng SAU động từ: 去过两次 (đã đến hai lần), 看了三次 (đã xem ba lần). 再 + Động từ + 一次 = làm thêm một lần nữa.",
        compareVi: "Giống tiếng Việt: “đi hai lần”, “xem ba lần”.",
        examples: [
          s("我去过两次。", "Wǒ qùguo liǎng cì.", "Tôi đến hai lần rồi."),
          s("这个电影我看了三次。", "Zhège diànyǐng wǒ kàn le sān cì.", "Phim này tôi xem ba lần rồi."),
          s("你再试一次吧。", "Nǐ zài shì yí cì ba.", "Bạn thử lại lần nữa đi."),
        ],
      },
      {
        title: "Bổ ngữ động lượng (2): có tân ngữ",
        pattern: "Động từ + Số lần + Nơi chốn / Vật · Động từ + Người + Số lần",
        explanation:
          "Tân ngữ là nơi chốn hoặc vật thì số lần thường đứng TRƯỚC tân ngữ: 去过两次颐和园. Tân ngữ là đại từ chỉ người thì số lần đứng SAU: 见过他一次 (không nói 见过一次他).",
        compareVi: "Tiếng Việt: “gặp anh ấy một lần”. Tiếng Trung giống vậy khi tân ngữ là đại từ.",
        examples: [
          s("我去过两次颐和园。", "Wǒ qùguo liǎng cì Yíhéyuán.", "Tôi đến Di Hoà Viên hai lần rồi."),
          s("我见过他一次。", "Wǒ jiànguo tā yí cì.", "Tôi gặp anh ấy một lần rồi."),
          s("我们一个星期上五次中文课。", "Wǒmen yí ge xīngqī shàng wǔ cì Zhōngwén kè.", "Mỗi tuần chúng tôi học năm buổi tiếng Trung."),
        ],
      },
      {
        title: "Câu chữ 有 (2): có … để làm gì",
        pattern: "(Chủ ngữ) + 有 / 没有 + Danh từ + Động từ",
        explanation:
          "Danh từ sau 有 vừa là thứ “có”, vừa là điều kiện hoặc người làm hành động phía sau: 我有时间去看你 (tôi có thời gian để đi thăm bạn), 门口有人找你 (ở cửa có người tìm bạn).",
        compareVi: "Giống tiếng Việt: “có thời gian đi thăm bạn”, “có người tìm bạn”, “không có tiền mua vé”.",
        examples: [
          s("我有时间去看你。", "Wǒ yǒu shíjiān qù kàn nǐ.", "Tôi có thời gian đi thăm bạn."),
          s("门口有人找你。", "Ménkǒu yǒu rén zhǎo nǐ.", "Ở cửa có người tìm bạn."),
          s("我没有钱买机票。", "Wǒ méiyǒu qián mǎi jīpiào.", "Tôi không có tiền mua vé máy bay."),
        ],
      },
    ],
    characters: [
      c("飞", "fēi", "phi", "bay", "Hình đôi cánh chim đang vỗ – bay."),
      c("鸟", "niǎo", "điểu", "chim", "Hình con chim: có mỏ, mắt (chấm), thân và đuôi."),
      c("像", "xiàng", "tượng", "giống", "Người (亻) trông giống con voi (象) – giống như.", "亻 (nhân) + 象 (tượng – voi)"),
      c("路", "lù", "lộ", "đường", "Mỗi (各) bàn chân (足) đi qua tạo nên con đường.", "⻊ (túc – chân) + 各 (các)"),
    ],
    arrange: [
      { vi: "Tôi đến hai lần rồi.", tokens: ["我", "去", "过", "两次"], pinyin: "Wǒ qùguo liǎng cì." },
      { vi: "Tôi gặp anh ấy một lần rồi.", tokens: ["我", "见过", "他", "一次"], pinyin: "Wǒ jiànguo tā yí cì." },
      { vi: "Tôi có thời gian đi thăm bạn.", tokens: ["我", "有时间", "去", "看你"], pinyin: "Wǒ yǒu shíjiān qù kàn nǐ." },
    ],
    culture: {
      title: "Di Hoà Viên",
      body:
        "Di Hoà Viên (颐和园) là cung điện mùa hè của hoàng gia nhà Thanh ở phía tây bắc Bắc Kinh, với hồ Côn Minh rộng và dãy hành lang dài hơn 700 mét vẽ đầy tranh. Gần đó là Đại học Bắc Kinh và Đại học Thanh Hoa. Đi tàu điện ngầm tuyến 4 đến ga Bắc Cung Môn (北宫门) là tiện nhất.",
    },
  },
];
