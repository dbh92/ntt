import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

/*
 * HSK 2 theo chuẩn HSK 3.0 · Chặng 4 (bài 1–5 của giáo trình 《新HSK教程 2》, số 16–20 trên lộ trình).
 * Mỗi bài khớp bộ từ và điểm ngữ pháp của bài cùng số trong giáo trình (xem docs/hsk-3.0/tu-vung-hsk2.md).
 * Hội thoại, ví dụ, giải thích do khoá học tự viết. Câu chỉ dùng từ đã học đến bài đó (content:check kiểm tra).
 * Nhân vật xuyên suốt: Lan (阮兰), Minh (王明), cô Lý (李老师).
 */

export const hsk2Chang1: HskLesson[] = [
  /* ============================== BÀI 1 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-1-vit-quay",
    number: 16,
    hsk3: { level: 2, lesson: 1 },
    title: "Bữa vịt quay Bắc Kinh",
    titleZh: "李老师请我们吃烤鸭",
    titlePinyin: "Lǐ lǎoshī qǐng wǒmen chī kǎoyā",
    description: "Kể lại một bữa ăn đã qua với 是……的, đoán ý người khác với 吧, nhờ vả và bảo ai làm gì với 请 / 让 / 叫.",
    goals: ["Nhấn mạnh lúc nào, với ai, bằng cách nào với 是……的", "Đoán rồi hỏi lại với …吧？", "Mời, bảo ai làm gì: 请 / 让 / 叫"],
    icon: "帮",
    words: [
      w("帮忙", "bāngmáng", "bang mang", "giúp, giúp đỡ", {
        pos: "động từ (ly hợp)",
        note: "Từ ly hợp: nói 帮我一个忙 (giúp tôi một việc), không nói 帮忙我.",
        example: s("你能帮我一个忙吗？", "Nǐ néng bāng wǒ yí ge máng ma?", "Bạn giúp mình một việc được không?"),
      }),
      w("不好意思", "bù hǎoyìsi", "bất hảo ý tư", "ngại quá, xin lỗi (nhẹ)", {
        pos: "cụm từ",
        note: "Nhẹ hơn 对不起: dùng khi làm phiền, đến muộn, nhờ vả.",
        example: s("不好意思，我来晚了。", "Bù hǎoyìsi, wǒ lái wǎn le.", "Ngại quá, mình đến muộn."),
      }),
      w("次", "cì", "thứ", "lần", {
        pos: "lượng từ",
        note: "“Thứ” như “thứ tự”. 两次 = hai lần, 第一次 = lần đầu.",
        example: s("这是我第一次吃饺子。", "Zhè shì wǒ dì yī cì chī jiǎozi.", "Đây là lần đầu tôi ăn sủi cảo."),
      }),
      w("懂", "dǒng", "đổng", "hiểu", {
        pos: "động từ",
        note: "听懂 = nghe hiểu, 看懂 = đọc hiểu.",
        example: s("你懂我的意思吗？", "Nǐ dǒng wǒ de yìsi ma?", "Bạn hiểu ý mình không?"),
      }),
      w("介绍", "jièshào", "giới thiệu", "giới thiệu", {
        pos: "động từ",
        note: "“Giới thiệu” – giống hệt tiếng Việt. 我介绍一下 = để tôi giới thiệu chút.",
        example: s("我介绍一下，这是我姐姐。", "Wǒ jièshào yíxià, zhè shì wǒ jiějie.", "Để mình giới thiệu, đây là chị mình."),
      }),
      w("就", "jiù", "tựu", "ngay, là… (sớm, nhanh, dễ)", {
        pos: "phó từ",
        note: "Nhấn mạnh sớm, nhanh hoặc dễ: 十分钟就到 = mười phút là tới.",
        example: s("我十分钟就到。", "Wǒ shí fēnzhōng jiù dào.", "Mười phút nữa là mình tới."),
      }),
      w("旅游", "lǚyóu", "lữ du", "du lịch", {
        pos: "động từ",
        note: "“Lữ” như “lữ khách”, “du” như “du lịch”.",
        example: s("我想去北京旅游。", "Wǒ xiǎng qù Běijīng lǚyóu.", "Tôi muốn đi du lịch Bắc Kinh."),
      }),
      w("让", "ràng", "nhượng", "bảo, để (cho), khiến", {
        pos: "động từ",
        note: "Nghĩa gốc là “nhường” (nhượng bộ). 让 + ai + làm gì = bảo ai làm gì.",
        example: s("妈妈让我买水果。", "Māma ràng wǒ mǎi shuǐguǒ.", "Mẹ bảo tôi mua hoa quả."),
      }),
      w("已经", "yǐjīng", "dĩ kinh", "đã", {
        pos: "phó từ",
        note: "Thường đi với 了: 已经…了 = đã… rồi.",
        example: s("我已经吃饭了。", "Wǒ yǐjīng chī fàn le.", "Tôi ăn cơm rồi."),
      }),
      w("意思", "yìsi", "ý tư", "ý nghĩa, ý", {
        pos: "danh từ",
        note: "这是什么意思？ = Cái này nghĩa là gì?",
        example: s("这个字是什么意思？", "Zhège zì shì shénme yìsi?", "Chữ này nghĩa là gì?"),
      }),
      w("有时", "yǒushí", "hữu thời", "có khi, đôi khi", {
        pos: "phó từ",
        note: "有时…，有时… = lúc thì…, lúc thì…",
        example: s("我有时喝茶，有时喝牛奶。", "Wǒ yǒushí hē chá, yǒushí hē niúnǎi.", "Tôi lúc thì uống trà, lúc thì uống sữa."),
      }),
    ],
    dialogues: [
      {
        title: "Hôm qua đi đâu?",
        scene: "Sáng thứ Hai, Minh gặp Lan ở trường.",
        lines: [
          l("Minh", "阮兰，昨天你去哪儿了？", "Ruǎn Lán, zuótiān nǐ qù nǎr le?", "Lan ơi, hôm qua bạn đi đâu thế?"),
          l("Lan", "我去吃北京烤鸭了。", "Wǒ qù chī Běijīng kǎoyā le.", "Mình đi ăn vịt quay Bắc Kinh."),
          l("Minh", "你是和谁去的？", "Nǐ shì hé shéi qù de?", "Bạn đi với ai thế?"),
          l("Lan", "我是和李老师一家去的。李老师请我们吃饭。", "Wǒ shì hé Lǐ lǎoshī yì jiā qù de. Lǐ lǎoshī qǐng wǒmen chī fàn.", "Mình đi với cả nhà cô Lý. Cô Lý mời bọn mình ăn."),
          l("Minh", "你们是怎么去的？", "Nǐmen shì zěnme qù de?", "Mọi người đi bằng gì?"),
          l("Lan", "我们是坐出租车去的。", "Wǒmen shì zuò chūzūchē qù de.", "Bọn mình đi taxi."),
          l("Minh", "北京烤鸭好吃吗？你是第一次吃吧？", "Běijīng kǎoyā hǎochī ma? Nǐ shì dì yī cì chī ba?", "Vịt quay ngon không? Chắc là lần đầu bạn ăn nhỉ?"),
          l("Lan", "是第一次。非常好吃！", "Shì dì yī cì. Fēicháng hǎochī!", "Lần đầu đấy. Ngon cực kỳ!"),
        ],
      },
      {
        title: "Từ này nghĩa là gì?",
        scene: "Lan đọc sách, gặp một từ không hiểu.",
        lines: [
          l("Lan", "王明，不好意思，你能帮我一个忙吗？", "Wáng Míng, bù hǎoyìsi, nǐ néng bāng wǒ yí ge máng ma?", "Minh ơi, ngại quá, bạn giúp mình một việc được không?"),
          l("Minh", "可以，什么事？", "Kěyǐ, shénme shì?", "Được, việc gì thế?"),
          l("Lan", "“旅游”是什么意思？我不懂。", "“Lǚyóu” shì shénme yìsi? Wǒ bù dǒng.", "“旅游” nghĩa là gì? Mình không hiểu."),
          l("Minh", "我们明年去北京玩儿几天，这就是旅游。", "Wǒmen míngnián qù Běijīng wánr jǐ tiān, zhè jiù shì lǚyóu.", "Sang năm mình đi Bắc Kinh chơi mấy ngày, đó chính là du lịch."),
          l("Lan", "我懂了，谢谢你！", "Wǒ dǒng le, xièxie nǐ!", "Mình hiểu rồi, cảm ơn bạn!"),
          l("Minh", "不客气。你有问题就问我。", "Bú kèqi. Nǐ yǒu wèntí jiù wèn wǒ.", "Không có gì. Có câu hỏi thì cứ hỏi mình."),
        ],
      },
      {
        title: "Cô Lý dặn",
        scene: "Tan học, Minh nhắn lại lời cô Lý.",
        lines: [
          l("Minh", "李老师让我们明天八点到学校。", "Lǐ lǎoshī ràng wǒmen míngtiān bā diǎn dào xuéxiào.", "Cô Lý bảo bọn mình mai 8 giờ có mặt ở trường."),
          l("Lan", "我已经知道了。李老师给我打电话了。", "Wǒ yǐjīng zhīdào le. Lǐ lǎoshī gěi wǒ dǎ diànhuà le.", "Mình biết rồi. Cô Lý đã gọi điện cho mình."),
          l("Minh", "你早上几点起床？", "Nǐ zǎoshang jǐ diǎn qǐchuáng?", "Buổi sáng bạn dậy lúc mấy giờ?"),
          l("Lan", "我有时六点起床，有时七点起床。", "Wǒ yǒushí liù diǎn qǐchuáng, yǒushí qī diǎn qǐchuáng.", "Mình lúc thì dậy 6 giờ, lúc thì 7 giờ."),
          l("Minh", "明天我给你打电话，叫你起床吧！", "Míngtiān wǒ gěi nǐ dǎ diànhuà, jiào nǐ qǐchuáng ba!", "Mai mình gọi điện đánh thức bạn nhé!"),
          l("Lan", "太好了，谢谢你！", "Tài hǎo le, xièxie nǐ!", "Tuyệt quá, cảm ơn bạn!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Trợ từ 吧 (2): đoán rồi hỏi lại",
        pattern: "Câu trần thuật + 吧？",
        explanation:
          "Ở HSK 1, 吧 cuối câu dùng để rủ rê, đề nghị (我们去吧). Ở đây 吧 cho biết người nói đã đoán gần chắc, chỉ hỏi lại cho chắc: 你是越南人吧？ (Bạn là người Việt Nam phải không?).",
        compareVi: "Giống “… nhỉ?”, “… phải không?”, “chắc là … rồi”. Câu hỏi với 吗 thì người hỏi chưa đoán được gì.",
        examples: [
          s("你是越南人吧？", "Nǐ shì Yuènán rén ba?", "Bạn là người Việt Nam phải không?"),
          s("她是你姐姐吧？", "Tā shì nǐ jiějie ba?", "Chị ấy là chị gái bạn nhỉ?"),
          s("你已经吃饭了吧？", "Nǐ yǐjīng chī fàn le ba?", "Chắc bạn ăn cơm rồi nhỉ?"),
        ],
      },
      {
        title: "Câu 是……的: nhấn mạnh lúc nào, với ai, bằng cách nào",
        pattern: "Chủ ngữ + (是) + Thời gian / Nơi chốn / Cách thức / Người cùng + Động từ + 的",
        explanation:
          "Khi việc đã xảy ra rồi và ta muốn hỏi hay nói rõ lúc nào, ở đâu, với ai, bằng cách nào, đặt phần cần nhấn mạnh giữa 是 và 的. Câu khẳng định có thể bỏ 是; câu phủ định thì phải giữ: 我不是坐出租车来的.",
        compareVi: "Giống “… là … đấy”: Tôi là đi taxi đến đấy. Cả câu nói về việc ĐÃ xảy ra.",
        examples: [
          s("你是什么时候来的？", "Nǐ shì shénme shíhou lái de?", "Bạn đến lúc nào thế?"),
          s("我是昨天来的。", "Wǒ shì zuótiān lái de.", "Tôi đến hôm qua."),
          s("我们是坐出租车去的。", "Wǒmen shì zuò chūzūchē qù de.", "Bọn tôi đi bằng taxi."),
        ],
      },
      {
        title: "Câu kiêm ngữ: 请 / 让 / 叫 ai làm gì",
        pattern: "A + 请 / 让 / 叫 + B + Động từ (+ Tân ngữ)",
        explanation:
          "B vừa là tân ngữ của 请 / 让 / 叫, vừa là người làm hành động phía sau. 请 = mời (lịch sự), 让 và 叫 = bảo, để cho.",
        compareVi: "Trật tự y như tiếng Việt: Mẹ bảo tôi mua hoa quả = 妈妈让我买水果.",
        examples: [
          s("李老师请我们吃北京烤鸭。", "Lǐ lǎoshī qǐng wǒmen chī Běijīng kǎoyā.", "Cô Lý mời chúng tôi ăn vịt quay Bắc Kinh."),
          s("妈妈让我买水果。", "Māma ràng wǒ mǎi shuǐguǒ.", "Mẹ bảo tôi mua hoa quả."),
          s("老师叫我们写汉字。", "Lǎoshī jiào wǒmen xiě Hànzì.", "Cô giáo bảo chúng tôi viết chữ Hán."),
        ],
      },
    ],
    characters: [
      c("帮", "bāng", "bang", "giúp", "Đưa chiếc khăn (巾) giúp người trong nước (邦) – giúp đỡ.", "邦 (bang – nước) + 巾 (cân – khăn)"),
      c("让", "ràng", "nhượng", "nhường; bảo", "Lời nói (讠) mời người khác lên trên (上) trước – nhường.", "讠 (ngôn – lời nói) + 上 (thượng)"),
      c("次", "cì", "thứ", "lần", "Hai chấm (冫) như số hai đứng trước – thứ tự, lần thứ.", "冫 + 欠 (khiếm)"),
      c("意", "yì", "ý", "ý", "Âm thanh (音) phát ra từ trái tim (心) – ý nghĩ.", "音 (âm) + 心 (tâm)"),
      c("懂", "dǒng", "đổng", "hiểu", "Lòng (忄) thông suốt – hiểu.", "忄 (tâm) + 董 (đổng)"),
    ],
    arrange: [
      { vi: "Tôi đi taxi đến.", tokens: ["我", "是", "坐", "出租车", "来", "的"], pinyin: "Wǒ shì zuò chūzūchē lái de." },
      { vi: "Mẹ bảo tôi mua hoa quả.", tokens: ["妈妈", "让", "我", "买", "水果"], pinyin: "Māma ràng wǒ mǎi shuǐguǒ." },
      { vi: "Chữ này nghĩa là gì?", tokens: ["这个", "字", "是", "什么", "意思"], pinyin: "Zhège zì shì shénme yìsi?" },
    ],
    culture: {
      title: "Được mời đi ăn",
      body:
        "Người Trung Quốc nói 我请客 (để tôi mời) và người mời trả tiền cả bàn, ít khi chia tiền như phương Tây. Lần sau, bạn mời lại là đẹp. Vịt quay Bắc Kinh được thái lát mỏng, cuốn với bánh tráng mỏng, hành, dưa chuột và tương ngọt – ăn bằng tay, rất giống món cuốn của Việt Nam.",
    },
  },

  /* ============================== BÀI 2 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-2-di-bac-dai",
    number: 17,
    hsk3: { level: 2, lesson: 2 },
    title: "Đi Đại học Bắc Kinh",
    titleZh: "北大远不远？",
    titlePinyin: "Běidà yuǎn bu yuǎn?",
    description: "Bàn cách đi lại, chọn phương án với 还是……吧, nói số ước lượng “hơn …” với 多, mua vé trên mạng.",
    goals: ["Chọn phương án: 我们还是…吧", "Nói “hơn …”: 一百多块, 一个多小时", "Gắn cụm động từ trước danh từ: 我买的票"],
    icon: "票",
    words: [
      w("啊", "a", "a", "à, nhé, quá (trợ từ cuối câu)", {
        pos: "trợ từ",
        note: "Làm giọng nói tự nhiên, thân mật: 好啊！ (Được thôi!), 真大啊！ (To thật đấy!).",
        example: s("好啊！明天去吧。", "Hǎo a! Míngtiān qù ba.", "Được thôi! Mai đi nhé."),
      }),
      w("别", "bié", "biệt", "đừng", {
        pos: "phó từ",
        note: "别…了 = đừng… nữa.",
        example: s("别喝了！", "Bié hē le!", "Đừng uống nữa!"),
      }),
      w("车站", "chēzhàn", "xa trạm", "bến xe, nhà ga", {
        pos: "danh từ",
        note: "车 = xe, 站 = trạm. Bến xe buýt cũng gọi là 车站.",
        example: s("车站在哪儿？", "Chēzhàn zài nǎr?", "Bến xe ở đâu?"),
      }),
      w("打车", "dǎchē", "đả xa", "bắt taxi, gọi xe", {
        pos: "động từ",
        note: "Văn nói, nghĩa như 坐出租车.",
        example: s("我们打车去吧。", "Wǒmen dǎchē qù ba.", "Mình bắt taxi đi nhé."),
      }),
      w("但", "dàn", "đãn", "nhưng", {
        pos: "liên từ",
        note: "Nối hai ý trái nhau, đứng đầu vế sau.",
        example: s("这件衣服很漂亮，但太贵了。", "Zhè jiàn yīfu hěn piàoliang, dàn tài guì le.", "Cái áo này đẹp, nhưng đắt quá."),
      }),
      w("公交车", "gōngjiāochē", "công giao xa", "xe buýt", {
        pos: "danh từ",
        note: "公交 = giao thông công cộng, 车 = xe.",
        example: s("我坐公交车去学校。", "Wǒ zuò gōngjiāochē qù xuéxiào.", "Tôi đi xe buýt đến trường."),
      }),
      w("过来", "guòlai", "quá lai", "qua đây, lại đây", {
        pos: "động từ",
        note: "过 = qua, 来 = hướng về phía người nói.",
        example: s("你过来一下！", "Nǐ guòlai yíxià!", "Bạn lại đây một chút!"),
      }),
      w("还是", "háishi", "hoàn thị", "hay là, thôi thì (chọn phương án)", {
        pos: "phó từ",
        note: "还是…吧 = thôi thì… đi. 还 ở đây đọc hái.",
        example: s("太远了，我们还是打车去吧。", "Tài yuǎn le, wǒmen háishi dǎchē qù ba.", "Xa quá, thôi mình bắt taxi đi."),
      }),
      w("间", "jiān", "gian", "gian, phòng (lượng từ cho phòng)", {
        pos: "lượng từ",
        note: "“Gian” như “gian phòng”: 一间教室, 一间房间.",
        example: s("这间房间很大。", "Zhè jiān fángjiān hěn dà.", "Căn phòng này rất rộng."),
      }),
      w("教室", "jiàoshì", "giáo thất", "phòng học", {
        pos: "danh từ",
        note: "室 thất = phòng (như “cung thất”).",
        example: s("我们的教室在哪儿？", "Wǒmen de jiàoshì zài nǎr?", "Phòng học của bọn mình ở đâu?"),
      }),
      w("名", "míng", "danh", "(lượng từ cho người, trang trọng); hạng", {
        pos: "lượng từ",
        note: "一名学生 = một học sinh (trang trọng hơn 个). 第一名 = hạng nhất.",
        example: s("这个学校有一千多名学生。", "Zhège xuéxiào yǒu yìqiān duō míng xuésheng.", "Trường này có hơn một nghìn học sinh."),
      }),
      w("票", "piào", "phiếu", "vé", {
        pos: "danh từ",
        note: "“Phiếu” như “phiếu bầu”. 电影票 = vé xem phim.",
        example: s("我在网上买票。", "Wǒ zài wǎngshang mǎi piào.", "Tôi mua vé trên mạng."),
      }),
      w("外国", "wàiguó", "ngoại quốc", "nước ngoài", {
        pos: "danh từ",
        note: "“Ngoại quốc” – y hệt tiếng Việt. 外国人 = người nước ngoài.",
        example: s("他是外国人。", "Tā shì wàiguó rén.", "Anh ấy là người nước ngoài."),
      }),
      w("万", "wàn", "vạn", "vạn, mười nghìn", {
        pos: "số từ",
        note: "Người Trung Quốc đếm theo vạn: 一万 = 10.000, 十万 = 100.000.",
        example: s("这个电脑一万多块钱。", "Zhège diànnǎo yíwàn duō kuài qián.", "Cái máy tính này hơn mười nghìn tệ."),
      }),
      w("网上", "wǎngshang", "võng thượng", "trên mạng", {
        pos: "danh từ",
        note: "网 = lưới, mạng. 在网上买东西 = mua đồ trên mạng.",
        example: s("我在网上买东西。", "Wǒ zài wǎngshang mǎi dōngxi.", "Tôi mua đồ trên mạng."),
      }),
      w("远", "yuǎn", "viễn", "xa", {
        pos: "tính từ",
        note: "“Viễn” như “viễn thông”, “vĩnh viễn”.",
        example: s("北京大学远吗？", "Běijīng Dàxué yuǎn ma?", "Đại học Bắc Kinh có xa không?"),
      }),
    ],
    dialogues: [
      {
        title: "Đi bằng gì?",
        scene: "Thứ Sáu, Lan rủ Minh đi thăm Đại học Bắc Kinh.",
        lines: [
          l("Lan", "王明，明天我们去北京大学玩儿吧！", "Wáng Míng, míngtiān wǒmen qù Běijīng Dàxué wánr ba!", "Minh ơi, mai mình đi Đại học Bắc Kinh chơi nhé!"),
          l("Minh", "好啊！北大远吗？", "Hǎo a! Běidà yuǎn ma?", "Được thôi! Bắc Đại có xa không?"),
          l("Lan", "有点儿远。坐公交车要一个多小时。", "Yǒudiǎnr yuǎn. Zuò gōngjiāochē yào yí ge duō xiǎoshí.", "Hơi xa. Đi xe buýt mất hơn một tiếng."),
          l("Minh", "一个多小时？太远了。我们还是打车去吧。", "Yí ge duō xiǎoshí? Tài yuǎn le. Wǒmen háishi dǎchē qù ba.", "Hơn một tiếng á? Xa quá. Thôi mình bắt taxi đi."),
          l("Lan", "打车很贵吧？", "Dǎchē hěn guì ba?", "Đi taxi chắc đắt nhỉ?"),
          l("Minh", "不贵，一百多块钱。我们两个人，一人五十多块。", "Bú guì, yìbǎi duō kuài qián. Wǒmen liǎng ge rén, yì rén wǔshí duō kuài.", "Không đắt, hơn trăm tệ. Hai đứa mình, mỗi người hơn năm mươi tệ."),
          l("Lan", "好，那我们打车去。", "Hǎo, nà wǒmen dǎchē qù.", "Ừ, vậy mình đi taxi."),
        ],
      },
      {
        title: "Mua vé trên mạng",
        scene: "Tối hôm đó, Lan cắm cúi bấm điện thoại.",
        lines: [
          l("Minh", "你在做什么呢？", "Nǐ zài zuò shénme ne?", "Bạn đang làm gì thế?"),
          l("Lan", "我在网上买电影票。明天晚上我们看电影吧。", "Wǒ zài wǎngshang mǎi diànyǐng piào. Míngtiān wǎnshang wǒmen kàn diànyǐng ba.", "Mình đang mua vé xem phim trên mạng. Tối mai mình đi xem phim nhé."),
          l("Minh", "好啊。你买的是什么电影？", "Hǎo a. Nǐ mǎi de shì shénme diànyǐng?", "Được đấy. Bạn mua vé phim gì thế?"),
          l("Lan", "是一个外国电影，很多人都说好看。", "Shì yí ge wàiguó diànyǐng, hěn duō rén dōu shuō hǎokàn.", "Một bộ phim nước ngoài, nhiều người khen hay lắm."),
          l("Minh", "网上的票便宜吗？", "Wǎngshang de piào piányi ma?", "Vé trên mạng có rẻ không?"),
          l("Lan", "便宜，但你别说话了，我在买呢！", "Piányi, dàn nǐ bié shuōhuà le, wǒ zài mǎi ne!", "Rẻ, nhưng bạn đừng nói nữa, mình đang mua mà!"),
        ],
      },
      {
        title: "Ở Bắc Đại",
        scene: "Hôm sau, hai bạn dạo quanh trường.",
        lines: [
          l("Lan", "北京大学真大啊！", "Běijīng Dàxué zhēn dà a!", "Đại học Bắc Kinh rộng thật đấy!"),
          l("Minh", "是啊。这里的学生很多，也有很多外国学生。", "Shì a. Zhèli de xuésheng hěn duō, yě yǒu hěn duō wàiguó xuésheng.", "Đúng thế. Ở đây sinh viên rất đông, cũng có nhiều sinh viên nước ngoài."),
          l("Lan", "你看，那间教室里有二十多个人。", "Nǐ kàn, nà jiān jiàoshì li yǒu èrshí duō ge rén.", "Bạn nhìn kìa, phòng học kia có hơn hai mươi người."),
          l("Minh", "他们在上中文课吧？", "Tāmen zài shàng Zhōngwén kè ba?", "Chắc họ đang học tiếng Trung nhỉ?"),
          l("Cô giáo", "你们是来上课的吧？请过来坐！", "Nǐmen shì lái shàngkè de ba? Qǐng guòlai zuò!", "Các em đến học phải không? Mời qua đây ngồi!"),
          l("Lan", "不好意思，我们不是这里的学生。", "Bù hǎoyìsi, wǒmen bú shì zhèli de xuésheng.", "Dạ xin lỗi cô, bọn em không phải sinh viên ở đây ạ."),
        ],
      },
    ],
    grammar: [
      {
        title: "还是……吧: thôi thì …, hay là … đi",
        pattern: "(Chủ ngữ) + 还是 + Động từ … + 吧",
        explanation:
          "Sau khi cân nhắc, người nói chọn một phương án và đề nghị: 还是打车去吧 (thôi, đi taxi đi). Thường đi sau một câu nêu lý do.",
        compareVi: "Giống “thôi thì… đi”, “hay là… đi” trong tiếng Việt.",
        examples: [
          s("太远了，我们还是打车去吧。", "Tài yuǎn le, wǒmen háishi dǎchē qù ba.", "Xa quá, thôi mình bắt taxi đi."),
          s("下雨了，你还是别去了吧。", "Xià yǔ le, nǐ háishi bié qù le ba.", "Trời mưa rồi, thôi bạn đừng đi nữa."),
          s("这件太贵了，还是买那件吧。", "Zhè jiàn tài guì le, háishi mǎi nà jiàn ba.", "Cái này đắt quá, thôi mua cái kia đi."),
        ],
      },
      {
        title: "多 chỉ số ước lượng: hơn …",
        pattern: "Số tròn chục / trăm + 多 + Lượng từ · Số 1–9 + Lượng từ + 多",
        explanation:
          "Với số tròn chục, trăm, nghìn, vạn, 多 đứng TRƯỚC lượng từ: 二十多个人 (hơn hai mươi người), 一百多块钱. Với số từ 1 đến 9 và các đơn vị đo có thể chia nhỏ (小时, 块, 斤…), 多 đứng SAU lượng từ: 一个多小时 (hơn một tiếng), 三块多钱 (hơn ba tệ).",
        compareVi: "Tiếng Việt chỉ có một cách nói “hơn”. Tiếng Trung phải để ý vị trí của 多 so với lượng từ.",
        examples: [
          s("教室里有二十多个学生。", "Jiàoshì li yǒu èrshí duō ge xuésheng.", "Trong lớp có hơn hai mươi học sinh."),
          s("坐公交车要一个多小时。", "Zuò gōngjiāochē yào yí ge duō xiǎoshí.", "Đi xe buýt mất hơn một tiếng."),
          s("这件衣服三百多块钱。", "Zhè jiàn yīfu sānbǎi duō kuài qián.", "Cái áo này hơn ba trăm tệ."),
        ],
      },
      {
        title: "Động từ, cụm chủ – vị làm định ngữ",
        pattern: "Động từ / Cụm chủ – vị + 的 + Danh từ",
        explanation:
          "Muốn nói “cái … mà ai đó làm”, đặt cả cụm động từ trước 的 rồi mới đến danh từ: 我买的票 (vé tôi mua), 去北京的车 (xe đi Bắc Kinh). Phần bổ nghĩa luôn đứng TRƯỚC danh từ.",
        compareVi: "Ngược tiếng Việt: “vé (mà) tôi mua” → 我买的票 (tôi mua – 的 – vé).",
        examples: [
          s("这是我买的票。", "Zhè shì wǒ mǎi de piào.", "Đây là vé tôi mua."),
          s("妈妈做的菜很好吃。", "Māma zuò de cài hěn hǎochī.", "Món mẹ nấu rất ngon."),
          s("去北京的火车几点开？", "Qù Běijīng de huǒchē jǐ diǎn kāi?", "Tàu đi Bắc Kinh mấy giờ chạy?"),
        ],
      },
    ],
    characters: [
      c("站", "zhàn", "trạm", "đứng; trạm", "Đứng (立) chiếm (占) một chỗ – trạm dừng.", "立 (lập – đứng) + 占 (chiếm)"),
      c("票", "piào", "phiếu", "vé", "Mảnh giấy để trình ra (示) khi qua cửa – vé.", "覀 + 示 (thị)"),
      c("远", "yuǎn", "viễn", "xa", "Phải bước đi (辶) mãi mới tới – xa.", "辶 (sước – bước đi) + 元 (nguyên)"),
      c("别", "bié", "biệt", "đừng; chia tay", "Dùng dao (刂) tách ra – chia biệt.", "另 + 刂 (đao – con dao)"),
      c("教", "jiào", "giáo", "dạy", "Người lớn tuổi (耂) cầm roi (攵) dạy con (子) – giáo dục.", "耂 + 子 (tử) + 攵 (phộc – cầm roi)"),
    ],
    arrange: [
      { vi: "Thôi mình bắt taxi đi.", tokens: ["我们", "还是", "打车", "去", "吧"], pinyin: "Wǒmen háishi dǎchē qù ba." },
      { vi: "Đi xe buýt mất hơn một tiếng.", tokens: ["坐", "公交车", "要", "一个多", "小时"], pinyin: "Zuò gōngjiāochē yào yí ge duō xiǎoshí." },
      { vi: "Đây là vé tôi mua.", tokens: ["这", "是", "我", "买", "的", "票"], pinyin: "Zhè shì wǒ mǎi de piào." },
    ],
    culture: {
      title: "Đi lại ở thành phố lớn",
      body:
        "Ở Bắc Kinh, Thượng Hải… người ta gọi xe bằng ứng dụng trên điện thoại và trả tiền bằng mã QR, rất ít dùng tiền mặt. Xe buýt và tàu điện ngầm rẻ, chỉ vài tệ một lượt. Người Trung Quốc thích nói tắt tên trường: Đại học Bắc Kinh là 北大, Đại học Thanh Hoa là 清华.",
    },
  },

  /* ============================== BÀI 3 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-3-ke-hoach",
    number: 18,
    hsk3: { level: 2, lesson: 3 },
    title: "Kế hoạch cuối tuần và kỳ nghỉ",
    titleZh: "你为什么想去越南？",
    titlePinyin: "Nǐ wèishénme xiǎng qù Yuènán?",
    description: "Nói đã làm xong việc gì với bổ ngữ kết quả, làm gì “một chút” bằng cách lặp động từ, rủ bạn đi chơi và lên kế hoạch du lịch.",
    goals: ["Nói kết quả: 做完, 听懂, 看见", "Lặp động từ: 看看, 休息休息, 洗洗手", "Hỏi lý do với 为什么"],
    icon: "完",
    words: [
      w("不错", "búcuò", "bất thác", "khá tốt, không tệ", {
        pos: "tính từ",
        note: "Nghĩa đen “không sai” → khá tốt, được đấy.",
        example: s("这个饭店的菜不错。", "Zhège fàndiàn de cài búcuò.", "Món ở nhà hàng này khá ngon."),
      }),
      w("出去", "chūqu", "xuất khứ", "đi ra (ngoài)", {
        pos: "động từ",
        note: "出 = ra, 去 = hướng ra xa người nói.",
        example: s("我们出去玩儿吧！", "Wǒmen chūqu wánr ba!", "Mình ra ngoài chơi đi!"),
      }),
      w("回来", "huílai", "hồi lai", "quay về (đây)", {
        pos: "động từ",
        note: "Về phía người nói: mẹ ở nhà hỏi con 你几点回来？",
        example: s("你什么时候回来？", "Nǐ shénme shíhou huílai?", "Khi nào bạn về?"),
      }),
      w("回去", "huíqu", "hồi khứ", "quay về (đó)", {
        pos: "động từ",
        note: "Rời xa người nói: 我明年回去 = sang năm tôi về (quê).",
        example: s("我明年回去看妈妈。", "Wǒ míngnián huíqu kàn māma.", "Sang năm tôi về thăm mẹ."),
      }),
      w("累", "lèi", "luỵ", "mệt", {
        pos: "tính từ",
        note: "“Luỵ” như “mệt luỵ”.",
        example: s("我今天很累。", "Wǒ jīntiān hěn lèi.", "Hôm nay tôi rất mệt."),
      }),
      w("每", "měi", "mỗi", "mỗi", {
        pos: "đại từ",
        note: "“Mỗi” – âm Hán Việt giống hệt tiếng Việt. Thường đi với 都: 每天都….",
        example: s("我每天都很忙。", "Wǒ měi tiān dōu hěn máng.", "Ngày nào tôi cũng bận."),
      }),
      w("拿", "ná", "nã", "cầm, lấy", {
        pos: "động từ",
        note: "Trên là 合 (hợp), dưới là 手 (tay): chụm tay lại để cầm.",
        example: s("我帮你拿吧。", "Wǒ bāng nǐ ná ba.", "Để mình cầm giúp bạn."),
      }),
      w("手", "shǒu", "thủ", "tay", {
        pos: "danh từ",
        note: "Đã gặp trong 手机 (máy cầm tay). 洗手 = rửa tay.",
        example: s("吃饭前要洗手。", "Chī fàn qián yào xǐ shǒu.", "Trước khi ăn phải rửa tay."),
      }),
      w("送", "sòng", "tống", "tặng; tiễn, đưa", {
        pos: "động từ",
        note: "“Tống” như “tống tiễn”. 送你 = tặng bạn / tiễn bạn.",
        example: s("我送你去机场。", "Wǒ sòng nǐ qù jīchǎng.", "Mình đưa bạn ra sân bay."),
      }),
      w("完", "wán", "hoàn", "xong, hết", {
        pos: "động từ",
        note: "“Hoàn” như “hoàn thành”. Hay đứng sau động từ: 吃完 = ăn xong.",
        example: s("我吃完了。", "Wǒ chī wán le.", "Tôi ăn xong rồi."),
      }),
      w("为什么", "wèishénme", "vị thập ma", "tại sao", {
        pos: "đại từ",
        note: "为 = vì, 什么 = cái gì: “vì cái gì?”.",
        example: s("你为什么不去？", "Nǐ wèishénme bú qù?", "Sao bạn không đi?"),
      }),
      w("洗", "xǐ", "tẩy", "rửa, giặt", {
        pos: "động từ",
        note: "洗衣服 giặt quần áo, 洗手 rửa tay. “Tẩy” như “tẩy rửa”.",
        example: s("我在洗衣服。", "Wǒ zài xǐ yīfu.", "Tôi đang giặt quần áo."),
      }),
      w("一起", "yìqǐ", "nhất khởi", "cùng nhau", {
        pos: "phó từ",
        note: "Đứng trước động từ: 一起去, 一起吃饭.",
        example: s("我们一起去吧！", "Wǒmen yìqǐ qù ba!", "Mình cùng đi nhé!"),
      }),
      w("这么", "zhème", "giá ma", "thế này, như vậy, … thế", {
        pos: "đại từ",
        note: "这么 + tính từ: 这么冷 = lạnh thế này!",
        example: s("今天这么冷！", "Jīntiān zhème lěng!", "Hôm nay lạnh thế!"),
      }),
      w("自己", "zìjǐ", "tự kỷ", "tự mình, bản thân", {
        pos: "đại từ",
        note: "“Tự kỷ” ở đây là “chính mình”: 我自己做 = tôi tự làm.",
        example: s("我自己做饭。", "Wǒ zìjǐ zuò fàn.", "Tôi tự nấu cơm."),
      }),
    ],
    dialogues: [
      {
        title: "Thứ Bảy bận rộn",
        scene: "Thứ Sáu, Minh gọi điện cho Lan.",
        lines: [
          l("Minh", "喂，阮兰，星期六我们一起出去玩儿吧！", "Wéi, Ruǎn Lán, xīngqīliù wǒmen yìqǐ chūqu wánr ba!", "Alô, Lan à, thứ Bảy mình cùng đi chơi nhé!"),
          l("Lan", "不好意思，星期六我要洗衣服，还要做饭。", "Bù hǎoyìsi, xīngqīliù wǒ yào xǐ yīfu, hái yào zuò fàn.", "Ngại quá, thứ Bảy mình phải giặt đồ, còn phải nấu cơm."),
          l("Minh", "你每个星期六都洗衣服吗？", "Nǐ měi ge xīngqīliù dōu xǐ yīfu ma?", "Thứ Bảy nào bạn cũng giặt đồ à?"),
          l("Lan", "是啊。我一个人住，什么事都要自己做。", "Shì a. Wǒ yí ge rén zhù, shénme shì dōu yào zìjǐ zuò.", "Ừ. Mình sống một mình, việc gì cũng phải tự làm."),
          l("Minh", "那你洗完衣服，我们一起去看电影，怎么样？", "Nà nǐ xǐ wán yīfu, wǒmen yìqǐ qù kàn diànyǐng, zěnmeyàng?", "Vậy giặt đồ xong, mình đi xem phim nhé, thế nào?"),
          l("Lan", "好啊！我下午三点能做完。", "Hǎo a! Wǒ xiàwǔ sān diǎn néng zuò wán.", "Được đấy! Ba giờ chiều là mình làm xong."),
        ],
      },
      {
        title: "Minh muốn sang Việt Nam",
        scene: "Sau giờ học, hai bạn nói về kỳ nghỉ hè.",
        lines: [
          l("Minh", "今年八月，我想去越南旅游。", "Jīnnián bāyuè, wǒ xiǎng qù Yuènán lǚyóu.", "Tháng tám năm nay, mình muốn đi du lịch Việt Nam."),
          l("Lan", "太好了！你为什么想去越南？", "Tài hǎo le! Nǐ wèishénme xiǎng qù Yuènán?", "Tuyệt quá! Sao bạn muốn đi Việt Nam?"),
          l("Minh", "我觉得越南菜很好吃，我也想看看你的国家。", "Wǒ juéde Yuènán cài hěn hǎochī, wǒ yě xiǎng kànkan nǐ de guójiā.", "Mình thấy món Việt rất ngon, mình cũng muốn xem đất nước của bạn."),
          l("Lan", "八月我也回去看爸爸妈妈。我们一起去吧！", "Bāyuè wǒ yě huíqu kàn bàba māma. Wǒmen yìqǐ qù ba!", "Tháng tám mình cũng về thăm bố mẹ. Mình đi cùng nhau nhé!"),
          l("Minh", "好啊！那你什么时候回来？", "Hǎo a! Nà nǐ shénme shíhou huílai?", "Được đấy! Thế bao giờ bạn quay lại đây?"),
          l("Lan", "九月一号回来上课。", "Jiǔyuè yī hào huílai shàngkè.", "Mùng một tháng chín mình về đi học."),
        ],
      },
      {
        title: "Nhiều đồ quá",
        scene: "Minh xách một túi to vào lớp.",
        lines: [
          l("Lan", "王明，你拿这么多东西，累不累？", "Wáng Míng, nǐ ná zhème duō dōngxi, lèi bu lèi?", "Minh ơi, bạn cầm nhiều đồ thế, có mệt không?"),
          l("Minh", "有点儿累。我妈妈送大家一些水果。", "Yǒudiǎnr lèi. Wǒ māma sòng dàjiā yìxiē shuǐguǒ.", "Hơi mệt. Mẹ mình gửi tặng mọi người ít hoa quả."),
          l("Lan", "你妈妈真好！我帮你拿吧。", "Nǐ māma zhēn hǎo! Wǒ bāng nǐ ná ba.", "Mẹ bạn tốt quá! Để mình cầm giúp."),
          l("Minh", "谢谢！你看看，这些苹果怎么样？", "Xièxie! Nǐ kànkan, zhèxiē píngguǒ zěnmeyàng?", "Cảm ơn! Bạn xem thử mấy quả táo này thế nào?"),
          l("Lan", "真不错！我先去洗洗手。", "Zhēn búcuò! Wǒ xiān qù xǐxi shǒu.", "Ngon thật! Để mình đi rửa tay đã."),
        ],
      },
    ],
    grammar: [
      {
        title: "Bổ ngữ kết quả: làm xong, nhìn thấy, nghe hiểu",
        pattern: "Động từ + 完 / 好 / 见 / 懂 / 对 … (+ 了) · 没 + Động từ + Kết quả",
        explanation:
          "Đặt sau động từ một động từ hoặc tính từ khác để nói KẾT QUẢ của hành động: 做完 (làm xong), 看见 (nhìn thấy), 听懂 (nghe hiểu), 写对 (viết đúng). Phủ định dùng 没, không dùng 不: 我没听懂.",
        compareVi: "Tiếng Việt cũng ghép như vậy: “làm xong”, “nghe hiểu”, “viết đúng”. Chỉ cần nhớ: chưa nghe hiểu = 没听懂.",
        examples: [
          s("我吃完了。", "Wǒ chī wán le.", "Tôi ăn xong rồi."),
          s("你听懂了吗？", "Nǐ tīng dǒng le ma?", "Bạn nghe hiểu chưa?"),
          s("我没看见王明。", "Wǒ méi kànjiàn Wáng Míng.", "Tôi không thấy Minh."),
        ],
      },
      {
        title: "Lặp động từ (1): làm thử, làm một chút",
        pattern: "AA / A一A (động từ một âm tiết) · ABAB (động từ hai âm tiết)",
        explanation:
          "Lặp động từ làm cho hành động nhẹ nhàng, ngắn, mang tính thử: 看看 (xem xem), 休息休息 (nghỉ ngơi một chút), 介绍介绍 (giới thiệu chút). Âm tiết lặp lại đọc nhẹ.",
        compareVi: "Giống “xem xem”, “nghỉ chút”. Nghĩa gần như Động từ + 一下 (HSK 1 bài 13).",
        examples: [
          s("你看看这个。", "Nǐ kànkan zhège.", "Bạn xem thử cái này."),
          s("我们休息休息吧。", "Wǒmen xiūxi xiūxi ba.", "Mình nghỉ một chút đi."),
          s("你给我们介绍介绍吧。", "Nǐ gěi wǒmen jièshào jièshào ba.", "Bạn giới thiệu cho bọn mình chút đi."),
        ],
      },
      {
        title: "Lặp động từ (2): động từ ly hợp và việc đã làm",
        pattern: "AAB (động từ ly hợp) · A了A (việc đã xảy ra)",
        explanation:
          "Động từ ly hợp (洗手, 唱歌, 睡觉…) chỉ lặp phần động từ: 洗洗手, 唱唱歌. Khi việc đã xảy ra, chèn 了 vào giữa: 看了看 (đã nhìn qua một cái).",
        compareVi: "Không nói 洗手洗手. Cứ lặp phần “làm”, giữ nguyên phần “cái gì”: rửa rửa tay → 洗洗手.",
        examples: [
          s("我去洗洗手。", "Wǒ qù xǐxi shǒu.", "Tôi đi rửa tay chút."),
          s("星期天我们唱唱歌，看看电影。", "Xīngqītiān wǒmen chàngchang gē, kànkan diànyǐng.", "Chủ nhật bọn tôi hát hò, xem phim."),
          s("他看了看我，没说话。", "Tā kàn le kàn wǒ, méi shuōhuà.", "Anh ấy nhìn tôi một cái, không nói gì."),
        ],
      },
    ],
    characters: [
      c("手", "shǒu", "thủ", "tay", "Hình bàn tay với các ngón xoè ra."),
      c("完", "wán", "hoàn", "xong", "Dưới mái nhà (宀), việc từ đầu (元 – nguyên) đến cuối đã làm hết – hoàn tất.", "宀 (miên – mái nhà) + 元 (nguyên)"),
      c("每", "měi", "mỗi", "mỗi", "Người mẹ (母) nào cũng chăm con ngày này qua ngày khác – “mỗi”.", "𠂉 + 母 (mẫu)"),
      c("洗", "xǐ", "tẩy", "rửa, giặt", "Muốn sạch thì dội nước (氵) trước (先) – rửa.", "氵 (thuỷ) + 先 (tiên)"),
      c("送", "sòng", "tống", "tặng; tiễn", "Bước đi (辶) tiễn khách ra tận cửa ải (关) – tiễn, tặng.", "辶 (sước) + 关 (quan)"),
    ],
    arrange: [
      { vi: "Tôi ăn xong rồi.", tokens: ["我", "吃", "完", "了"], pinyin: "Wǒ chī wán le." },
      { vi: "Bạn xem thử cái này đi.", tokens: ["你", "看看", "这个", "吧"], pinyin: "Nǐ kànkan zhège ba." },
      { vi: "Việc gì tôi cũng phải tự làm.", tokens: ["什么事", "都", "要", "自己", "做"], pinyin: "Shénme shì dōu yào zìjǐ zuò." },
    ],
    culture: {
      title: "Tuần lễ vàng",
      body:
        "Người Trung Quốc rất thích đi du lịch vào các kỳ nghỉ dài: Tết Âm lịch và Quốc khánh (từ 1/10, nghỉ khoảng một tuần, gọi là “tuần lễ vàng”). Những dịp đó tàu xe, khách sạn, điểm tham quan đông kín. Nếu muốn đi chơi thoải mái, hãy tránh các tuần này.",
    },
  },

  /* ============================== BÀI 4 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-4-mau-sac",
    number: 19,
    hsk3: { level: 2, lesson: 4 },
    title: "Đi mua quần áo",
    titleZh: "这条裤子怎么样？",
    titlePinyin: "Zhè tiáo kùzi zěnmeyàng?",
    description: "Kể trải nghiệm đã từng với 过, nói nguyên nhân – kết quả với 因为……所以……, chọn màu sắc và dùng cụm chữ 的 (cái màu đỏ, cái của tôi).",
    goals: ["Nói đã từng làm gì: 我去过北京", "Vì… nên…: 因为……，所以……", "Nói “cái màu đỏ” bằng 红色的"],
    icon: "红",
    words: [
      w("白色", "báisè", "bạch sắc", "màu trắng", {
        pos: "danh từ",
        note: "白 bạch = trắng, 色 sắc = màu.",
        example: s("我喜欢白色。", "Wǒ xǐhuan báisè.", "Tôi thích màu trắng."),
      }),
      w("黑色", "hēisè", "hắc sắc", "màu đen", {
        pos: "danh từ",
        note: "黑 hắc = đen (như “hắc ám”).",
        example: s("他穿黑色的衣服。", "Tā chuān hēisè de yīfu.", "Anh ấy mặc đồ màu đen."),
      }),
      w("红色", "hóngsè", "hồng sắc", "màu đỏ", {
        pos: "danh từ",
        note: "Bẫy: 红 hồng = ĐỎ, không phải màu hồng! Màu đỏ là màu may mắn với người Trung Quốc.",
        example: s("这件红色的衣服很漂亮。", "Zhè jiàn hóngsè de yīfu hěn piàoliang.", "Cái áo đỏ này rất đẹp."),
      }),
      w("绿色", "lǜsè", "lục sắc", "màu xanh lá", {
        pos: "danh từ",
        note: "“Lục” như “xanh lục”. Pinyin lǜ có hai chấm trên u.",
        example: s("我的书包是绿色的。", "Wǒ de shūbāo shì lǜsè de.", "Cặp sách của tôi màu xanh lá."),
      }),
      w("颜色", "yánsè", "nhan sắc", "màu sắc", {
        pos: "danh từ",
        note: "Bẫy: tiếng Việt “nhan sắc” là vẻ đẹp, còn 颜色 nghĩa là màu sắc.",
        example: s("你喜欢什么颜色？", "Nǐ xǐhuan shénme yánsè?", "Bạn thích màu gì?"),
      }),
      w("过去", "guòqu", "quá khứ", "qua đó, đi qua (phía kia)", {
        pos: "động từ",
        note: "Ngược với 过来 (bài 2): 过去 = đi qua phía xa người nói. Ở đây không phải “quá khứ”.",
        example: s("我们过去看看吧。", "Wǒmen guòqu kànkan ba.", "Mình qua đó xem thử đi."),
      }),
      w("过", "guo", "quá", "đã từng (trợ từ)", {
        pos: "trợ từ",
        note: "Đứng sau động từ, đọc nhẹ: 去过 = đã từng đi.",
        example: s("我去过北京。", "Wǒ qùguo Běijīng.", "Tôi từng đến Bắc Kinh."),
      }),
      w("进去", "jìnqu", "tiến khứ", "đi vào (trong đó)", {
        pos: "động từ",
        note: "进 = vào, 去 = xa người nói. Người nói đang ở ngoài.",
        example: s("我们进去吧。", "Wǒmen jìnqu ba.", "Mình vào trong đi."),
      }),
      w("裤子", "kùzi", "khố tử", "quần", {
        pos: "danh từ",
        note: "“Khố” – cái khố ngày xưa. 一条裤子 = một cái quần.",
        example: s("这条裤子多少钱？", "Zhè tiáo kùzi duōshao qián?", "Cái quần này bao nhiêu tiền?"),
      }),
      w("商场", "shāngchǎng", "thương trường", "trung tâm thương mại", {
        pos: "danh từ",
        note: "Bẫy: “thương trường” trong tiếng Việt là chốn kinh doanh, còn 商场 là trung tâm mua sắm.",
        example: s("星期天我们去商场买衣服。", "Xīngqītiān wǒmen qù shāngchǎng mǎi yīfu.", "Chủ nhật bọn tôi đi trung tâm thương mại mua quần áo."),
      }),
      w("书包", "shūbāo", "thư bao", "cặp sách", {
        pos: "danh từ",
        note: "书 = sách, 包 = túi: túi đựng sách.",
        example: s("这是我的新书包。", "Zhè shì wǒ de xīn shūbāo.", "Đây là cặp sách mới của tôi."),
      }),
      w("所以", "suǒyǐ", "sở dĩ", "cho nên", {
        pos: "liên từ",
        note: "Bẫy: tiếng Việt nói “sở dĩ… là vì…” (kết quả trước). 所以 thì đứng sau lý do, nghĩa là “cho nên”.",
        example: s("下雨了，所以我没出去。", "Xià yǔ le, suǒyǐ wǒ méi chūqu.", "Trời mưa, cho nên tôi không ra ngoài."),
      }),
      w("条", "tiáo", "điều", "cái, con, chiếc (lượng từ cho vật dài)", {
        pos: "lượng từ",
        note: "Dùng cho vật dài, mềm: 一条裤子 (cái quần), 一条狗 (con chó), 一条鱼 (con cá).",
        example: s("我想买一条裤子。", "Wǒ xiǎng mǎi yì tiáo kùzi.", "Tôi muốn mua một cái quần."),
      }),
      w("因为", "yīnwèi", "nhân vị", "bởi vì", {
        pos: "liên từ",
        note: "“Nhân” như “nguyên nhân”. Hay đi cặp với 所以.",
        example: s("因为我生病了，所以没去上课。", "Yīnwèi wǒ shēngbìng le, suǒyǐ méi qù shàngkè.", "Vì tôi bị ốm nên không đi học."),
      }),
      w("更", "gèng", "cánh", "càng, hơn", {
        pos: "phó từ",
        note: "更 + tính từ / động từ tâm lý: 更好看 (đẹp hơn), 更喜欢 (thích hơn).",
        example: s("我更喜欢白色的。", "Wǒ gèng xǐhuan báisè de.", "Tôi thích cái màu trắng hơn."),
      }),
      w("试", "shì", "thí", "thử", {
        pos: "động từ",
        note: "“Thí” như “thí nghiệm”. 试试 / 试一下 = thử xem.",
        example: s("我可以试试吗？", "Wǒ kěyǐ shìshi ma?", "Tôi thử được không?"),
      }),
    ],
    dialogues: [
      {
        title: "Trước cửa trung tâm thương mại",
        scene: "Chủ nhật, Lan rủ Minh đi mua đồ.",
        lines: [
          l("Lan", "王明，你来过这个商场吗？", "Wáng Míng, nǐ láiguo zhège shāngchǎng ma?", "Minh ơi, bạn đến trung tâm này bao giờ chưa?"),
          l("Minh", "来过两次。这里的衣服很漂亮，但有点儿贵。", "Láiguo liǎng cì. Zhèli de yīfu hěn piàoliang, dàn yǒudiǎnr guì.", "Đến hai lần rồi. Quần áo ở đây đẹp, nhưng hơi đắt."),
          l("Lan", "没关系，我们进去看看吧。", "Méi guānxi, wǒmen jìnqu kànkan ba.", "Không sao, mình vào xem thử đi."),
          l("Minh", "好。你想买什么？", "Hǎo. Nǐ xiǎng mǎi shénme?", "Ừ. Bạn muốn mua gì?"),
          l("Lan", "我想买一条裤子，还想买一个书包。", "Wǒ xiǎng mǎi yì tiáo kùzi, hái xiǎng mǎi yí ge shūbāo.", "Mình muốn mua một cái quần, còn muốn mua một cái cặp."),
        ],
      },
      {
        title: "Thử quần",
        scene: "Ở quầy quần áo.",
        lines: [
          l("Lan", "这条裤子的颜色真好看！有黑色的吗？", "Zhè tiáo kùzi de yánsè zhēn hǎokàn! Yǒu hēisè de ma?", "Màu cái quần này đẹp thật! Có cái màu đen không ạ?"),
          l("Người bán", "有，黑色的、白色的都有。你试试吧。", "Yǒu, hēisè de, báisè de dōu yǒu. Nǐ shìshi ba.", "Có, màu đen, màu trắng đều có. Bạn thử đi."),
          l("Lan", "王明，我穿黑色的怎么样？", "Wáng Míng, wǒ chuān hēisè de zěnmeyàng?", "Minh ơi, mình mặc cái đen thế nào?"),
          l("Minh", "很好看。但我觉得白色的更好看。", "Hěn hǎokàn. Dàn wǒ juéde báisè de gèng hǎokàn.", "Đẹp lắm. Nhưng mình thấy cái trắng đẹp hơn."),
          l("Lan", "我也更喜欢白色的。请给我拿一条白色的。", "Wǒ yě gèng xǐhuan báisè de. Qǐng gěi wǒ ná yì tiáo báisè de.", "Mình cũng thích cái trắng hơn. Lấy giúp em một cái màu trắng ạ."),
          l("Người bán", "好的。", "Hǎo de.", "Vâng."),
        ],
      },
      {
        title: "Cặp sách màu gì?",
        scene: "Ở khu bán cặp sách.",
        lines: [
          l("Minh", "你为什么要买新书包？", "Nǐ wèishénme yào mǎi xīn shūbāo?", "Sao bạn lại mua cặp mới?"),
          l("Lan", "因为我的书包太小了，所以我想买一个大的。", "Yīnwèi wǒ de shūbāo tài xiǎo le, suǒyǐ wǒ xiǎng mǎi yí ge dà de.", "Vì cặp của mình nhỏ quá, nên mình muốn mua một cái to."),
          l("Minh", "你看，那边有很多书包。我们过去看看。", "Nǐ kàn, nàbiān yǒu hěn duō shūbāo. Wǒmen guòqu kànkan.", "Bạn nhìn kìa, bên kia có nhiều cặp lắm. Mình qua đó xem đi."),
          l("Lan", "那个绿色的很大，红色的也不错。", "Nàge lǜsè de hěn dà, hóngsè de yě búcuò.", "Cái màu xanh lá kia to đấy, cái màu đỏ cũng được."),
          l("Minh", "买红色的吧！很多中国人喜欢红色。", "Mǎi hóngsè de ba! Hěn duō Zhōngguó rén xǐhuan hóngsè.", "Mua cái đỏ đi! Nhiều người Trung Quốc thích màu đỏ lắm."),
          l("Lan", "好，就买红色的！", "Hǎo, jiù mǎi hóngsè de!", "Được, mua cái đỏ!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Trợ từ 过: đã từng",
        pattern: "Chủ ngữ + Động từ + 过 (+ Tân ngữ) · 没 + Động từ + 过",
        explanation:
          "过 đứng sau động từ để nói về một trải nghiệm: đã từng làm việc gì đó (ít nhất một lần). Phủ định: 没 + Động từ + 过 (chưa từng). Câu hỏi: …过…吗？",
        compareVi: "Giống “đã từng”, “… bao giờ chưa”. Đừng nhầm với 了: 我吃了 (tôi ăn rồi – một việc cụ thể), 我吃过 (tôi từng ăn – trải nghiệm).",
        examples: [
          s("我去过北京。", "Wǒ qùguo Běijīng.", "Tôi từng đến Bắc Kinh."),
          s("你吃过北京烤鸭吗？", "Nǐ chīguo Běijīng kǎoyā ma?", "Bạn ăn vịt quay Bắc Kinh bao giờ chưa?"),
          s("我没看过这个电影。", "Wǒ méi kànguo zhège diànyǐng.", "Tôi chưa xem phim này bao giờ."),
        ],
      },
      {
        title: "因为……，所以……: vì… nên…",
        pattern: "因为 + Nguyên nhân，所以 + Kết quả",
        explanation:
          "Câu nguyên nhân – kết quả. Có thể dùng cả hai từ, hoặc chỉ dùng một: 因为下雨，我没出去. / 下雨了，所以我没出去.",
        compareVi: "Giống “vì… nên…”. Cẩn thận: “sở dĩ” trong tiếng Việt đứng trước kết quả, còn 所以 nghĩa là “cho nên”.",
        examples: [
          s("因为下雨了，所以我没出去。", "Yīnwèi xià yǔ le, suǒyǐ wǒ méi chūqu.", "Vì trời mưa nên tôi không ra ngoài."),
          s("因为我生病了，所以没去上课。", "Yīnwèi wǒ shēngbìng le, suǒyǐ méi qù shàngkè.", "Vì tôi bị ốm nên không đi học."),
          s("这里的衣服太贵了，所以我不买。", "Zhèli de yīfu tài guì le, suǒyǐ wǒ bù mǎi.", "Quần áo ở đây đắt quá, nên tôi không mua."),
        ],
      },
      {
        title: "Cụm chữ 的: cái màu đỏ, cái của tôi",
        pattern: "Tính từ / Danh từ / Đại từ / Động từ + 的 (thay cho danh từ)",
        explanation:
          "Khi người nghe đã biết đang nói về vật gì, bỏ danh từ đi, chỉ giữ “… 的”: 红色的 (cái màu đỏ), 我的 (cái của tôi), 新买的 (cái mới mua).",
        compareVi: "Giống “cái …” trong tiếng Việt: cái đỏ, cái của tôi, cái mới mua.",
        examples: [
          s("我要红色的。", "Wǒ yào hóngsè de.", "Tôi lấy cái màu đỏ."),
          s("这个书包是我的。", "Zhège shūbāo shì wǒ de.", "Cái cặp này là của tôi."),
          s("这是我新买的。", "Zhè shì wǒ xīn mǎi de.", "Đây là cái tôi mới mua."),
        ],
      },
    ],
    characters: [
      c("红", "hóng", "hồng", "đỏ", "Sợi tơ (纟) được nhuộm – màu đỏ rực.", "纟 (mịch – sợi tơ) + 工 (công)"),
      c("白", "bái", "bạch", "trắng", "Một tia sáng (丿) chiếu lên mặt trời (日) – trắng sáng."),
      c("黑", "hēi", "hắc", "đen", "Phía dưới là lửa (灬), khói bốc lên ám đen – màu đen.", "里 + 灬 (hoả – lửa)"),
      c("试", "shì", "thí", "thử", "Dùng lời (讠) theo khuôn phép (式) để thử – thi.", "讠 (ngôn) + 式 (thức)"),
      c("因", "yīn", "nhân", "nguyên nhân", "Người (大) nằm gọn trong khung (囗) – mọi chuyện đều có nguyên do.", "囗 (vi – vòng bao) + 大 (đại)"),
    ],
    arrange: [
      { vi: "Tôi từng đến Bắc Kinh.", tokens: ["我", "去", "过", "北京"], pinyin: "Wǒ qùguo Běijīng." },
      { vi: "Vì trời mưa nên tôi không ra ngoài.", tokens: ["因为", "下雨了", "所以", "我", "没", "出去"], pinyin: "Yīnwèi xià yǔ le, suǒyǐ wǒ méi chūqu." },
      { vi: "Tôi thích cái màu trắng hơn.", tokens: ["我", "更", "喜欢", "白色的"], pinyin: "Wǒ gèng xǐhuan báisè de." },
    ],
    culture: {
      title: "Màu sắc trong văn hoá Trung Quốc",
      body:
        "Màu đỏ tượng trưng cho may mắn: đám cưới, Tết, bao lì xì (红包) đều màu đỏ. Màu trắng gắn với tang lễ, nên tránh mặc toàn đồ trắng khi đi đám cưới. Người Trung Quốc còn có câu “đội mũ xanh lá” (戴绿帽子) ám chỉ bị vợ phản bội – đừng tặng nam giới chiếc mũ màu xanh lá nhé!",
    },
  },

  /* ============================== BÀI 5 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-5-den-nha-ban",
    number: 20,
    hsk3: { level: 2, lesson: 5 },
    title: "Đến nhà bạn chơi",
    titleZh: "爷爷奶奶好！",
    titlePinyin: "Yéye nǎinai hǎo!",
    description: "Lần đầu đến nhà bạn: chào ông bà, tặng quà, chỉ hướng lên – xuống – vào – ra với 来 / 去, và than “đã muộn rồi” với 都……了.",
    goals: ["Chỉ hướng với 来 / 去: 进来, 下去, 回来", "Đặt nơi chốn giữa: 进教室来, 回家去", "Nhấn mạnh “đã… rồi” với 都……了"],
    icon: "爷",
    words: [
      w("等", "děng", "đẳng", "đợi, chờ", {
        pos: "động từ",
        note: "等一下 / 等一会儿 = đợi một chút.",
        example: s("你等一下。", "Nǐ děng yíxià.", "Bạn đợi một chút."),
      }),
      w("跟", "gēn", "căn", "với, cùng; đi theo", {
        pos: "giới từ / động từ",
        note: "跟 + người + 一起 = cùng với ai. Nghĩa gần 和.",
        example: s("我跟你一起去。", "Wǒ gēn nǐ yìqǐ qù.", "Mình đi cùng bạn."),
      }),
      w("进来", "jìnlai", "tiến lai", "đi vào (đây)", {
        pos: "động từ",
        note: "Người nói đang ở trong: 请进来！ = Mời vào!",
        example: s("请进来！", "Qǐng jìnlai!", "Mời vào!"),
      }),
      w("酒店", "jiǔdiàn", "tửu điếm", "khách sạn", {
        pos: "danh từ",
        note: "Bẫy: “tửu điếm” nghe như quán rượu, nhưng 酒店 = khách sạn.",
        example: s("我住在这个酒店。", "Wǒ zhù zài zhège jiǔdiàn.", "Tôi ở khách sạn này."),
      }),
      w("快", "kuài", "khoái", "nhanh; mau", {
        pos: "tính từ",
        note: "“Khoái” như “khoái mã” (ngựa nhanh). 快 + động từ = mau…: 快进来！",
        example: s("快进来吧！", "Kuài jìnlai ba!", "Mau vào đi!"),
      }),
      w("面", "miàn", "diện", "mì; mặt", {
        pos: "danh từ",
        note: "面 = bột mì, mì sợi (như 面条儿, 面包); cũng là “mặt, phía” như trong 下面.",
        example: s("我想吃面。", "Wǒ xiǎng chī miàn.", "Tôi muốn ăn mì."),
      }),
      w("奶茶", "nǎichá", "nãi trà", "trà sữa", {
        pos: "danh từ",
        note: "奶 = sữa, 茶 = trà.",
        example: s("我们去喝奶茶吧！", "Wǒmen qù hē nǎichá ba!", "Mình đi uống trà sữa đi!"),
      }),
      w("奶奶", "nǎinai", "nãi nãi", "bà nội", {
        pos: "danh từ",
        note: "Bà nội. (Bà ngoại là 姥姥 / 外婆.)",
        example: s("我奶奶今年八十岁了。", "Wǒ nǎinai jīnnián bāshí suì le.", "Bà nội tôi năm nay tám mươi tuổi."),
      }),
      w("爷爷", "yéye", "gia gia", "ông nội", {
        pos: "danh từ",
        note: "Ông nội. Cũng dùng gọi các cụ ông lớn tuổi.",
        example: s("爷爷在家吗？", "Yéye zài jiā ma?", "Ông có nhà không?"),
      }),
      w("上来", "shànglai", "thượng lai", "đi lên (đây)", {
        pos: "động từ",
        note: "Người nói ở trên: 你上来吧！",
        example: s("你上来吧！", "Nǐ shànglai ba!", "Bạn lên đây đi!"),
      }),
      w("上去", "shàngqu", "thượng khứ", "đi lên (đó)", {
        pos: "động từ",
        note: "Người nói ở dưới, cùng đi lên hoặc bảo người khác lên.",
        example: s("我们上去吧。", "Wǒmen shàngqu ba.", "Mình lên đi."),
      }),
      w("下来", "xiàlai", "hạ lai", "đi xuống (đây)", {
        pos: "động từ",
        note: "Người nói ở dưới: 你快下来！",
        example: s("你快下来！", "Nǐ kuài xiàlai!", "Bạn mau xuống đây!"),
      }),
      w("下去", "xiàqu", "hạ khứ", "đi xuống (đó)", {
        pos: "động từ",
        note: "Người nói ở trên, đi xuống dưới.",
        example: s("我下去接你。", "Wǒ xiàqu jiē nǐ.", "Mình xuống đón bạn."),
      }),
      w("下面", "xiàmian", "hạ diện", "phía dưới, bên dưới", {
        pos: "danh từ",
        note: "面 ở đây = phía. Đọc nhẹ: xiàmian.",
        example: s("我在你家下面。", "Wǒ zài nǐ jiā xiàmian.", "Mình đang ở dưới nhà bạn."),
      }),
      w("一会儿", "yíhuìr", "nhất hội nhi", "một lát, một lúc", {
        pos: "danh từ",
        note: "等一会儿 = đợi một lát. 一会儿见 = lát gặp.",
        example: s("你等一会儿。", "Nǐ děng yíhuìr.", "Bạn đợi một lát."),
      }),
      w("准备", "zhǔnbèi", "chuẩn bị", "chuẩn bị; định (làm gì)", {
        pos: "động từ",
        note: "“Chuẩn bị” – giống hệt tiếng Việt.",
        example: s("妈妈在准备晚饭。", "Māma zài zhǔnbèi wǎnfàn.", "Mẹ đang chuẩn bị bữa tối."),
      }),
      w("走", "zǒu", "tẩu", "đi (bộ); rời đi", {
        pos: "động từ",
        note: "“Tẩu” như “tẩu thoát”. 我走了 = tôi đi đây (chào ra về).",
        example: s("我走了，再见！", "Wǒ zǒu le, zàijiàn!", "Mình về đây, tạm biệt!"),
      }),
      w("礼物", "lǐwù", "lễ vật", "quà", {
        pos: "danh từ",
        note: "“Lễ vật” – món quà. 送礼物 = tặng quà.",
        example: s("这是我送你的礼物。", "Zhè shì wǒ sòng nǐ de lǐwù.", "Đây là quà mình tặng bạn."),
      }),
    ],
    dialogues: [
      {
        title: "Đến nơi",
        scene: "Lần đầu Lan đến nhà Minh, gọi điện từ dưới nhà.",
        lines: [
          l("Lan", "喂，王明，我已经到你家下面了。", "Wéi, Wáng Míng, wǒ yǐjīng dào nǐ jiā xiàmian le.", "Alô, Minh à, mình đến dưới nhà bạn rồi."),
          l("Minh", "好，你等一会儿，我下去接你。", "Hǎo, nǐ děng yíhuìr, wǒ xiàqu jiē nǐ.", "Ừ, bạn đợi một lát, mình xuống đón."),
          l("Minh", "你来了！我们上去吧，爷爷奶奶在等你呢。", "Nǐ lái le! Wǒmen shàngqu ba, yéye nǎinai zài děng nǐ ne.", "Bạn đến rồi! Mình lên thôi, ông bà đang đợi bạn đấy."),
          l("Lan", "好的。", "Hǎo de.", "Ừ."),
        ],
      },
      {
        title: "Chào ông bà",
        scene: "Trong nhà Minh.",
        lines: [
          l("Minh", "爷爷，奶奶，这是我的同学阮兰。", "Yéye, nǎinai, zhè shì wǒ de tóngxué Ruǎn Lán.", "Ông ơi, bà ơi, đây là bạn học của cháu, Lan."),
          l("Lan", "爷爷好！奶奶好！这是一点儿小礼物。", "Yéye hǎo! Nǎinai hǎo! Zhè shì yìdiǎnr xiǎo lǐwù.", "Cháu chào ông! Cháu chào bà! Đây là chút quà nhỏ ạ."),
          l("Bà", "谢谢你！快进来坐。你想喝什么？", "Xièxie nǐ! Kuài jìnlai zuò. Nǐ xiǎng hē shénme?", "Cảm ơn cháu! Mau vào ngồi đi. Cháu muốn uống gì?"),
          l("Lan", "我喝水就可以。", "Wǒ hē shuǐ jiù kěyǐ.", "Cháu uống nước là được ạ."),
          l("Ông", "我们准备了很多菜，还有面。你喜欢吃面吗？", "Wǒmen zhǔnbèi le hěn duō cài, hái yǒu miàn. Nǐ xǐhuan chī miàn ma?", "Ông bà chuẩn bị nhiều món lắm, còn có cả mì. Cháu thích ăn mì không?"),
          l("Lan", "喜欢！谢谢爷爷奶奶。", "Xǐhuan! Xièxie yéye nǎinai.", "Cháu thích ạ! Cháu cảm ơn ông bà."),
        ],
      },
      {
        title: "Muộn rồi",
        scene: "Mười giờ tối, Lan xin phép về.",
        lines: [
          l("Lan", "都十点了！我要走了。", "Dōu shí diǎn le! Wǒ yào zǒu le.", "Mười giờ rồi! Mình phải về đây."),
          l("Minh", "我跟你一起下去。", "Wǒ gēn nǐ yìqǐ xiàqu.", "Mình xuống cùng bạn."),
          l("Lan", "你别下去了，外边很冷。", "Nǐ bié xiàqu le, wàibian hěn lěng.", "Bạn đừng xuống nữa, ngoài trời lạnh lắm."),
          l("Minh", "没关系。你住的酒店远吗？", "Méi guānxi. Nǐ zhù de jiǔdiàn yuǎn ma?", "Không sao. Khách sạn bạn ở có xa không?"),
          l("Lan", "不远，走二十分钟就到。", "Bù yuǎn, zǒu èrshí fēnzhōng jiù dào.", "Không xa, đi bộ hai mươi phút là tới."),
          l("Minh", "那我送你回去吧。", "Nà wǒ sòng nǐ huíqu ba.", "Vậy để mình đưa bạn về."),
        ],
      },
    ],
    grammar: [
      {
        title: "Bổ ngữ xu hướng đơn (1): 来 và 去",
        pattern: "Động từ (上 / 下 / 进 / 出 / 回 / 过) + 来 / 去",
        explanation:
          "Sau các động từ di chuyển, thêm 来 nếu hành động hướng VỀ PHÍA người nói, thêm 去 nếu hướng RA XA người nói. Đang ở trên lầu gọi bạn: 你上来吧; cùng đứng dưới rủ nhau: 我们上去吧. 来 / 去 đọc nhẹ.",
        compareVi: "Giống “lên đây” – “lên đó”, “vào đây” – “vào đó”, “về đây” – “về đó”.",
        examples: [
          s("请进来！", "Qǐng jìnlai!", "Mời vào!"),
          s("我下去接你。", "Wǒ xiàqu jiē nǐ.", "Mình xuống đón bạn."),
          s("你什么时候回来？", "Nǐ shénme shíhou huílai?", "Khi nào bạn về?"),
        ],
      },
      {
        title: "Bổ ngữ xu hướng đơn (2): có nơi chốn",
        pattern: "Động từ + Nơi chốn + 来 / 去",
        explanation:
          "Nếu có tân ngữ chỉ nơi chốn, đặt nó GIỮA động từ và 来 / 去: 进教室来 (vào lớp), 回家去 (về nhà). Không nói 进来教室.",
        compareVi: "Tiếng Việt đặt nơi chốn ở cuối (vào lớp đi). Tiếng Trung kẹp nơi chốn vào giữa: 进 + 教室 + 来.",
        examples: [
          s("快进教室来吧！", "Kuài jìn jiàoshì lái ba!", "Mau vào lớp đi!"),
          s("我明年回越南去。", "Wǒ míngnián huí Yuènán qù.", "Sang năm tôi về Việt Nam."),
          s("他回家去了。", "Tā huí jiā qù le.", "Anh ấy về nhà rồi."),
        ],
      },
      {
        title: "都……了: đã … rồi (muộn quá, nhiều quá)",
        pattern: "都 + Thời gian / Tuổi / Số lượng + 了",
        explanation:
          "都…了 nhấn mạnh thời gian đã muộn, tuổi đã lớn hay số lượng đã nhiều, hơn người nói nghĩ: 都十点了！ (Đã mười giờ rồi!).",
        compareVi: "Giống “đã … rồi đấy!” khi ngạc nhiên hoặc giục giã.",
        examples: [
          s("都十点了，我要走了。", "Dōu shí diǎn le, wǒ yào zǒu le.", "Mười giờ rồi, mình phải về đây."),
          s("都八点了，快起床！", "Dōu bā diǎn le, kuài qǐchuáng!", "Tám giờ rồi, mau dậy đi!"),
          s("我都等你一个小时了！", "Wǒ dōu děng nǐ yí ge xiǎoshí le!", "Mình đợi bạn cả tiếng rồi đấy!"),
        ],
      },
    ],
    characters: [
      c("走", "zǒu", "tẩu", "đi", "Trên là người vung tay (土), dưới là bàn chân bước (龰) – đi.", "土 + 龰 (bàn chân)"),
      c("爷", "yé", "gia", "ông", "Cha (父) của cha – ông nội.", "父 (phụ – cha) + 卩"),
      c("快", "kuài", "khoái", "nhanh; vui", "Lòng (忄) đã quyết (夬) thì làm nhanh, thấy sướng.", "忄 (tâm) + 夬 (quyết)"),
      c("等", "děng", "đẳng", "đợi", "Những thẻ tre (⺮) xếp hàng chờ ở cửa chùa (寺) – đợi.", "⺮ (trúc) + 寺 (tự)"),
      c("进", "jìn", "tiến", "vào", "Bước (辶) vào bên trong – tiến vào.", "辶 (sước) + 井 (tỉnh)"),
    ],
    arrange: [
      { vi: "Bạn đợi một lát.", tokens: ["你", "等", "一会儿"], pinyin: "Nǐ děng yíhuìr." },
      { vi: "Mình xuống đón bạn.", tokens: ["我", "下去", "接", "你"], pinyin: "Wǒ xiàqu jiē nǐ." },
      { vi: "Mười giờ rồi, mình phải về đây.", tokens: ["都", "十点了", "我", "要", "走了"], pinyin: "Dōu shí diǎn le, wǒ yào zǒu le." },
    ],
    culture: {
      title: "Đến nhà người Trung Quốc",
      body:
        "Khi được mời đến nhà, nên mang chút quà như hoa quả, bánh hoặc trà. Chào ông bà, bố mẹ của bạn trước. Chủ nhà thường gắp thức ăn cho khách và mời ăn thêm nhiều lần – cứ khen 好吃 là chủ nhà vui. Lúc về, chủ nhà hay tiễn xuống tận dưới nhà, có khi ra tận bến xe.",
    },
  },
];
