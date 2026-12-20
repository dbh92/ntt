import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

/*
 * HSK 3 theo chuẩn HSK 3.0 · Chặng 8 (bài 7–12 của giáo trình 《新HSK教程 3》, số 37–42 trên lộ trình).
 * Mỗi bài khớp bộ từ và điểm ngữ pháp của bài cùng số trong giáo trình (xem docs/hsk-3.0/tu-vung-hsk3.md).
 * Hội thoại, ví dụ, giải thích do khoá học tự viết. Câu chỉ dùng từ đã học đến bài đó (content:check kiểm tra).
 * Nhân vật: Lan (阮兰), em gái Nguyệt (阮月), Minh (王明), Tiểu Lý (小李), cô Lý (李老师).
 */

export const hsk3Chang2: HskLesson[] = [
  /* ============================== BÀI 7 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-7-di-cho",
    number: 37,
    hsk3: { level: 3, lesson: 7 },
    title: "Mua quà cưới",
    titleZh: "这条裙子不比那条贵",
    titlePinyin: "Zhè tiáo qúnzi bù bǐ nà tiáo guì",
    description: "Đi chợ, mua quần áo và quà cưới: so sánh “cũng chẳng hơn” với 不比, khen “cực kỳ” với 极了, “không những… mà còn…” với 不但……而且……, làm hai việc cùng lúc với 着.",
    goals: ["Không hơn bao nhiêu: 不比那条贵多少", "Cực kỳ: 甜极了, 热极了", "Không những… mà còn…: 不但便宜，而且新鲜"],
    icon: "裙",
    words: [
      w("结婚", "jiéhūn", "kết hôn", "kết hôn, cưới", {
        pos: "động từ",
        note: "“Kết hôn” – giống tiếng Việt. Từ ly hợp: 结了婚. 跟……结婚 = cưới ai.",
        example: s("李老师下个月结婚。", "Lǐ lǎoshī xià ge yuè jiéhūn.", "Tháng sau cô Lý cưới."),
      }),
      w("决定", "juédìng", "quyết định", "quyết định", {
        pos: "động từ / danh từ",
        note: "“Quyết định” – giống hệt tiếng Việt.",
        example: s("我决定买这个。", "Wǒ juédìng mǎi zhège.", "Tôi quyết định mua cái này."),
      }),
      w("裙子", "qúnzi", "quần tử", "váy", {
        pos: "danh từ",
        note: "Bẫy: 裙 đọc “quần” nhưng nghĩa là VÁY. Quần dài là 裤子. Lượng từ: 一条裙子.",
        example: s("这条裙子很漂亮。", "Zhè tiáo qúnzi hěn piàoliang.", "Chiếc váy này rất đẹp."),
      }),
      w("短裤", "duǎnkù", "đoản khố", "quần soóc, quần đùi", {
        pos: "danh từ",
        note: "短 = ngắn, 裤 = quần.",
        example: s("天气热的时候，我喜欢穿短裤。", "Tiānqì rè de shíhou, wǒ xǐhuan chuān duǎnkù.", "Lúc trời nóng, tôi thích mặc quần soóc."),
      }),
      w("黄色", "huángsè", "hoàng sắc", "màu vàng", {
        pos: "danh từ",
        note: "“Hoàng” như “hoàng kim”.",
        example: s("我喜欢黄色的裙子。", "Wǒ xǐhuan huángsè de qúnzi.", "Tôi thích váy màu vàng."),
      }),
      w("大小", "dàxiǎo", "đại tiểu", "cỡ, kích cỡ", {
        pos: "danh từ",
        note: "Ghép “to” + “nhỏ” = kích cỡ.",
        example: s("这件衣服大小怎么样？", "Zhè jiàn yīfu dàxiǎo zěnmeyàng?", "Áo này cỡ thế nào?"),
      }),
      w("合适", "héshì", "hợp thích", "vừa, hợp", {
        pos: "tính từ",
        note: "“Hợp” + “thích hợp”. 大小很合适 = vừa cỡ.",
        example: s("这条裙子你穿很合适。", "Zhè tiáo qúnzi nǐ chuān hěn héshì.", "Chiếc váy này bạn mặc rất vừa."),
      }),
      w("旧", "jiù", "cựu", "cũ", {
        pos: "tính từ",
        note: "“Cựu” như “cựu sinh viên”. Trái nghĩa với 新.",
        example: s("我的手机太旧了。", "Wǒ de shǒujī tài jiù le.", "Điện thoại của tôi cũ quá rồi."),
      }),
      w("开机", "kāijī", "khai cơ", "bật máy, mở máy", {
        pos: "động từ",
        note: "开 = mở, 机 = máy. Ngược lại: 关机 (tắt máy).",
        example: s("我的手机开不了机了。", "Wǒ de shǒujī kāi bu liǎo jī le.", "Điện thoại của tôi không bật lên được nữa."),
      }),
      w("声", "shēng", "thanh", "tiếng, âm thanh", {
        pos: "danh từ / lượng từ",
        note: "“Thanh” như “âm thanh”. 说一声 = nói một tiếng (báo cho biết).",
        example: s("你到了给我说一声。", "Nǐ dào le gěi wǒ shuō yì shēng.", "Bạn đến thì báo mình một tiếng."),
      }),
      w("辆", "liàng", "lượng", "chiếc (lượng từ cho xe)", {
        pos: "lượng từ",
        note: "一辆车, 一辆自行车.",
        example: s("他买了一辆新车。", "Tā mǎi le yí liàng xīn chē.", "Anh ấy mua một chiếc xe mới."),
      }),
      w("自行车", "zìxíngchē", "tự hành xa", "xe đạp", {
        pos: "danh từ",
        note: "“Xe tự đi” – phải tự đạp. 骑自行车 = đạp xe.",
        example: s("我每天骑自行车去学校。", "Wǒ měi tiān qí zìxíngchē qù xuéxiào.", "Hằng ngày tôi đạp xe đến trường."),
      }),
      w("矮", "ǎi", "ải", "thấp, lùn", {
        pos: "tính từ",
        note: "Trái nghĩa với 高 khi nói người, cây, nhà. Thấp (giá, nhiệt độ) dùng 低.",
        example: s("我比我妹妹矮一点儿。", "Wǒ bǐ wǒ mèimei ǎi yìdiǎnr.", "Tôi thấp hơn em gái một chút."),
      }),
      w("香蕉", "xiāngjiāo", "hương tiêu", "chuối", {
        pos: "danh từ",
        note: "香 = thơm, 蕉 = cây chuối.",
        example: s("香蕉多少钱一斤？", "Xiāngjiāo duōshao qián yì jīn?", "Chuối bao nhiêu tiền một cân?"),
      }),
      w("西瓜", "xīguā", "tây qua", "dưa hấu", {
        pos: "danh từ",
        note: "“Dưa phương Tây”.",
        example: s("天气热的时候吃西瓜特别舒服。", "Tiānqì rè de shíhou chī xīguā tèbié shūfu.", "Trời nóng ăn dưa hấu dễ chịu lắm."),
      }),
      w("冰", "bīng", "băng", "đá, băng; ướp lạnh", {
        pos: "danh từ / tính từ",
        note: "Đã gặp trong 冰箱. 冰西瓜 = dưa hấu ướp lạnh. Từ vượt chuẩn HSK 3.",
        example: s("我要一杯冰水。", "Wǒ yào yì bēi bīng shuǐ.", "Cho tôi một cốc nước đá."),
      }),
      w("甜", "tián", "điềm", "ngọt", {
        pos: "tính từ",
        note: "“Điềm” như “điềm đạm” (ngọt ngào, êm).",
        example: s("这个西瓜很甜。", "Zhège xīguā hěn tián.", "Quả dưa hấu này rất ngọt."),
      }),
      w("新鲜", "xīnxiān", "tân tiên", "tươi", {
        pos: "tính từ",
        note: "新 = mới, 鲜 = tươi.",
        example: s("这些水果很新鲜。", "Zhèxiē shuǐguǒ hěn xīnxiān.", "Hoa quả này rất tươi."),
      }),
      w("极", "jí", "cực", "cực, vô cùng", {
        pos: "phó từ",
        note: "Tính từ + 极了 = … cực kỳ: 好极了.",
        example: s("这个主意好极了！", "Zhège zhǔyi hǎo jí le!", "Ý này hay cực!"),
      }),
      w("公斤", "gōngjīn", "công cân", "ki-lô-gam", {
        pos: "lượng từ",
        note: "一公斤 = 两斤 (1 kg = 2 cân Trung Quốc).",
        example: s("这个西瓜有五公斤。", "Zhège xīguā yǒu wǔ gōngjīn.", "Quả dưa hấu này nặng năm cân (kg)."),
      }),
      w("毛", "máo", "mao", "hào (1/10 đồng tệ); lông", {
        pos: "lượng từ / danh từ",
        note: "Khẩu ngữ: 一块五毛 = 1,5 tệ. Viết trang trọng là 角.",
        example: s("香蕉三块五毛一斤。", "Xiāngjiāo sān kuài wǔ máo yì jīn.", "Chuối ba tệ rưỡi một cân."),
      }),
      w("一共", "yígòng", "nhất cộng", "tổng cộng", {
        pos: "phó từ",
        note: "一共多少钱？ = Tổng cộng bao nhiêu tiền?",
        example: s("一共多少钱？", "Yígòng duōshao qián?", "Tổng cộng bao nhiêu tiền?"),
      }),
      w("不但", "búdàn", "bất đãn", "không những", {
        pos: "liên từ",
        note: "不但……，而且…… = không những… mà còn….",
        example: s("他不但会唱歌，而且唱得很好。", "Tā búdàn huì chàng gē, érqiě chàng de hěn hǎo.", "Anh ấy không những biết hát mà còn hát rất hay."),
      }),
      w("而且", "érqiě", "nhi thả", "mà còn, hơn nữa", {
        pos: "liên từ",
        note: "Đứng đầu vế sau, thêm một ý mạnh hơn.",
        example: s("这儿的水果很便宜，而且很新鲜。", "Zhèr de shuǐguǒ hěn piányi, érqiě hěn xīnxiān.", "Hoa quả ở đây rẻ, mà còn tươi nữa."),
      }),
    ],
    dialogues: [
      {
        title: "Cô Lý sắp cưới",
        scene: "Sau giờ học, Lan và Minh bàn chuyện mua quà.",
        lines: [
          l("Minh", "你听说了吗？李老师下个月结婚！", "Nǐ tīngshuō le ma? Lǐ lǎoshī xià ge yuè jiéhūn!", "Bạn nghe gì chưa? Tháng sau cô Lý cưới!"),
          l("Lan", "太好了！我们应该送她一个礼物。", "Tài hǎo le! Wǒmen yīnggāi sòng tā yí ge lǐwù.", "Hay quá! Mình nên tặng cô một món quà."),
          l("Minh", "送什么好呢？她的手机太旧了，常常开不了机。", "Sòng shénme hǎo ne? Tā de shǒujī tài jiù le, chángcháng kāi bu liǎo jī.", "Tặng gì thì hay nhỉ? Điện thoại của cô cũ quá, hay không bật lên được."),
          l("Lan", "手机太贵了。我们走着去商店看看吧，我决定了再告诉大家一声。", "Shǒujī tài guì le. Wǒmen zǒu zhe qù shāngdiàn kànkan ba, wǒ juédìng le zài gàosu dàjiā yì shēng.", "Điện thoại đắt quá. Mình đi bộ ra cửa hàng xem đi, quyết xong mình báo mọi người một tiếng."),
        ],
      },
      {
        title: "Chọn váy",
        scene: "Ở cửa hàng quần áo, Nguyệt đi cùng chị.",
        lines: [
          l("Nguyệt", "姐姐，你看这条黄色的裙子！", "Jiějie, nǐ kàn zhè tiáo huángsè de qúnzi!", "Chị ơi, chị xem chiếc váy màu vàng này!"),
          l("Lan", "我比你矮，穿裙子不好看。我想买短裤。", "Wǒ bǐ nǐ ǎi, chuān qúnzi bù hǎokàn. Wǒ xiǎng mǎi duǎnkù.", "Chị thấp hơn em, mặc váy không đẹp. Chị muốn mua quần soóc."),
          l("Nguyệt", "裙子不比短裤贵多少，而且你穿上一定很好看。你试试吧！", "Qúnzi bù bǐ duǎnkù guì duōshao, érqiě nǐ chuān shang yídìng hěn hǎokàn. Nǐ shìshi ba!", "Váy cũng chẳng đắt hơn quần soóc bao nhiêu, mà chị mặc vào chắc chắn đẹp. Chị thử đi!"),
          l("Lan", "大小正合适！这条裙子不但好看，而且很便宜。", "Dàxiǎo zhèng héshì! Zhè tiáo qúnzi búdàn hǎokàn, érqiě hěn piányi.", "Vừa đúng cỡ! Chiếc váy này không những đẹp mà còn rẻ."),
          l("Nguyệt", "那我们就买这条吧。", "Nà wǒmen jiù mǎi zhè tiáo ba.", "Vậy mình mua chiếc này nhé."),
        ],
      },
      {
        title: "Ở hàng hoa quả",
        scene: "Trên đường về, hai chị em ghé hàng hoa quả.",
        lines: [
          l("Nguyệt", "您好，香蕉多少钱一斤？", "Nín hǎo, xiāngjiāo duōshao qián yì jīn?", "Chú ơi, chuối bao nhiêu một cân?"),
          l("Người bán", "三块五毛一斤。西瓜也很新鲜，这个冰西瓜甜极了！", "Sān kuài wǔ máo yì jīn. Xīguā yě hěn xīnxiān, zhège bīng xīguā tián jí le!", "Ba tệ rưỡi một cân. Dưa hấu cũng tươi lắm, quả dưa ướp lạnh này ngọt cực!"),
          l("Lan", "这个西瓜有几公斤？", "Zhège xīguā yǒu jǐ gōngjīn?", "Quả dưa này nặng mấy ký?"),
          l("Người bán", "四公斤。两斤香蕉、一个西瓜，一共四十块。", "Sì gōngjīn. Liǎng jīn xiāngjiāo, yí ge xīguā, yígòng sìshí kuài.", "Bốn ký. Hai cân chuối, một quả dưa, tổng cộng bốn mươi tệ."),
          l("Nguyệt", "太重了，我们骑自行车拿不回去吧？", "Tài zhòng le, wǒmen qí zìxíngchē ná bu huíqu ba?", "Nặng quá, mình đạp xe chắc không mang về được nhỉ?"),
          l("Lan", "没问题，我们拿着东西走回去。", "Méi wèntí, wǒmen ná zhe dōngxi zǒu huíqu.", "Không sao, mình xách đồ đi bộ về."),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu liên động (2): làm việc này theo cách kia (着)",
        pattern: "Động từ 1 + 着 (+ Tân ngữ 1) + Động từ 2 (+ Tân ngữ 2)",
        explanation:
          "着 sau động từ thứ nhất cho biết cách thức hoặc trạng thái khi làm việc thứ hai: 走着去 (đi bộ đến), 坐着看电视 (ngồi xem ti vi), 拿着东西走 (dắt xe đạp đi). Ôn lại và mở rộng điểm 着 đã học ở HSK 2.",
        compareVi: "Tiếng Việt chỉ cần đặt hai động từ cạnh nhau (đi bộ đến, ngồi xem). Tiếng Trung thêm 着 sau động từ đầu.",
        examples: [
          s("咱们可以走着去。", "Zánmen kěyǐ zǒu zhe qù.", "Chúng mình có thể đi bộ đến."),
          s("他们坐着看电视。", "Tāmen zuò zhe kàn diànshì.", "Họ ngồi xem ti vi."),
          s("弟弟吃着香蕉看书。", "Dìdi chī zhe xiāngjiāo kàn shū.", "Em trai vừa ăn chuối vừa đọc sách."),
        ],
      },
      {
        title: "Câu so sánh (10): A 不比 B + tính từ",
        pattern: "A + 不比 + B + Tính từ (+ 多少)",
        explanation:
          "A 不比 B + tính từ KHÔNG có nghĩa “A kém B”, mà là “A cũng chẳng hơn B”, hai bên gần như nhau. Hay dùng để phản bác ý người khác: 裙子不比短裤贵多少 (váy cũng chẳng đắt hơn quần soóc bao nhiêu).",
        compareVi: "Giống “A cũng chẳng … hơn B”. Muốn nói “A không … bằng B” thì dùng 没有: A 没有 B 那么贵.",
        examples: [
          s("裙子不比短裤贵多少。", "Qúnzi bù bǐ duǎnkù guì duōshao.", "Váy cũng chẳng đắt hơn quần soóc bao nhiêu."),
          s("他的中文不比你好。", "Tā de Zhōngwén bù bǐ nǐ hǎo.", "Tiếng Trung của anh ấy cũng chẳng giỏi hơn bạn."),
          s("他跑得不比我快多少。", "Tā pǎo de bù bǐ wǒ kuài duōshao.", "Anh ấy chạy cũng chẳng nhanh hơn tôi bao nhiêu."),
        ],
      },
      {
        title: "Bổ ngữ mức độ (3): 极了",
        pattern: "Tính từ / Động từ tâm lý + 极了",
        explanation:
          "极了 đặt sau tính từ hoặc động từ chỉ cảm xúc để nói mức độ cao nhất: 甜极了 (ngọt cực), 热极了 (nóng cực), 喜欢极了 (thích vô cùng). Không dùng thêm 很 trước tính từ.",
        compareVi: "Giống “… cực kỳ”, “… hết sức”, “… vô cùng” đứng sau tính từ.",
        examples: [
          s("这个冰西瓜甜极了。", "Zhège bīng xīguā tián jí le.", "Quả dưa hấu ướp lạnh này ngọt cực."),
          s("今天热极了。", "Jīntiān rè jí le.", "Hôm nay nóng cực."),
          s("这本书我喜欢极了。", "Zhè běn shū wǒ xǐhuan jí le.", "Quyển sách này tôi thích vô cùng."),
        ],
      },
      {
        title: "不但……，而且……: không những… mà còn…",
        pattern: "(Chủ ngữ) + 不但 + A，而且 + B",
        explanation:
          "Vế sau nói thêm một ý mạnh hơn vế trước. Nếu hai vế cùng chủ ngữ, chủ ngữ đứng TRƯỚC 不但: 这条裙子不但好看，而且很便宜.",
        compareVi: "Giống hệt “không những… mà còn…”. Vế sau hay có thêm 也 / 还: 而且也….",
        examples: [
          s("这条裙子不但好看，而且很便宜。", "Zhè tiáo qúnzi búdàn hǎokàn, érqiě hěn piányi.", "Chiếc váy này không những đẹp mà còn rẻ."),
          s("他不但会唱歌，而且会跳舞。", "Tā búdàn huì chàng gē, érqiě huì tiàowǔ.", "Anh ấy không những biết hát mà còn biết nhảy."),
          s("这儿的水果不但新鲜，而且很甜。", "Zhèr de shuǐguǒ búdàn xīnxiān, érqiě hěn tián.", "Hoa quả ở đây không những tươi mà còn ngọt."),
        ],
      },
    ],
    characters: [
      c("裙", "qún", "quần", "váy", "Đồ mặc (衤) che từ eo xuống, nhiều người (君) mặc.", "衤 (y – áo) + 君 (quân)"),
      c("裤", "kù", "khố", "quần", "Đồ mặc (衤) như cái kho (库) chứa hai chân.", "衤 (y – áo) + 库 (khố – kho)"),
      c("甜", "tián", "điềm", "ngọt", "Lưỡi (舌) nếm thấy vị ngọt (甘).", "舌 (thiệt – lưỡi) + 甘 (cam – ngọt)"),
      c("旧", "jiù", "cựu", "cũ", "Một (丨) ngày (日) đã qua – cũ rồi.", "丨 + 日 (nhật)"),
      c("矮", "ǎi", "ải", "thấp, lùn", "Mũi tên (矢) ngắn và cây lúa (禾) cúi đầu – thấp.", "矢 (thỉ) + 委 (uỷ)"),
    ],
    arrange: [
      { vi: "Váy cũng chẳng đắt hơn quần soóc bao nhiêu.", tokens: ["裙子", "不比", "短裤", "贵", "多少"], pinyin: "Qúnzi bù bǐ duǎnkù guì duōshao." },
      { vi: "Quả dưa hấu này ngọt cực.", tokens: ["这个西瓜", "甜", "极了"], pinyin: "Zhège xīguā tián jí le." },
      { vi: "Chiếc váy này không những đẹp mà còn rẻ.", tokens: ["这条裙子", "不但", "好看，", "而且", "很便宜"], pinyin: "Zhè tiáo qúnzi búdàn hǎokàn, érqiě hěn piányi." },
    ],
    culture: {
      title: "Mua sắm và quà cưới ở Trung Quốc",
      body:
        "Người Trung Quốc ngày nay mua sắm chủ yếu trên mạng, nhưng chợ và hàng hoa quả vẫn đông khách vì đồ tươi, được trả giá. Hoa quả tính theo 斤 (nửa ký), tiền lẻ nói 块 và 毛. Đi đám cưới, khách thường mừng phong bao đỏ (红包), số tiền hay là số chẵn và tránh số 4. Quà cưới tránh tặng đồng hồ để bàn (送钟 nghe như “tiễn đưa người chết”).",
    },
  },

  /* ============================== BÀI 8 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-8-ra-vien",
    number: 38,
    hsk3: { level: 3, lesson: 8 },
    title: "Minh ra viện",
    titleZh: "王明出院了",
    titlePinyin: "Wáng Míng chūyuàn le",
    description: "Ốm, nằm viện và giữ sức khoẻ: 下去 chỉ việc còn tiếp tục, xen bổ ngữ vào giữa từ ly hợp (住了三天院), nói “đã… được bao lâu” với động từ không kéo dài (出院一个星期了), và 睡前 / 下课后.",
    goals: ["Tiếp tục: 不能再胖下去了", "Từ ly hợp: 住了三天院, 游完泳", "Được bao lâu rồi: 他出院一个星期了"],
    icon: "康",
    words: [
      w("最近", "zuìjìn", "tối cận", "gần đây, dạo này", {
        pos: "danh từ",
        note: "最 = nhất, 近 = gần.",
        example: s("你最近忙吗？", "Nǐ zuìjìn máng ma?", "Dạo này bạn bận không?"),
      }),
      w("常", "cháng", "thường", "thường, hay", {
        pos: "phó từ",
        note: "Như 常常, 经常. 不常 = không hay.",
        example: s("我们常一起学习。", "Wǒmen cháng yìqǐ xuéxí.", "Chúng tôi hay học cùng nhau."),
      }),
      w("体育馆", "tǐyùguǎn", "thể dục quán", "nhà thi đấu thể thao", {
        pos: "danh từ",
        note: "体育 = thể dục, thể thao; 馆 = toà nhà.",
        example: s("我们去体育馆打球吧。", "Wǒmen qù tǐyùguǎn dǎ qiú ba.", "Mình đến nhà thi đấu chơi bóng nhé."),
      }),
      w("羽毛球", "yǔmáoqiú", "vũ mao cầu", "cầu lông", {
        pos: "danh từ",
        note: "Nghĩa đen “quả bóng lông vũ”. 打羽毛球 = đánh cầu lông.",
        example: s("你会打羽毛球吗？", "Nǐ huì dǎ yǔmáoqiú ma?", "Bạn biết đánh cầu lông không?"),
      }),
      w("突然", "tūrán", "đột nhiên", "đột nhiên, bỗng nhiên", {
        pos: "phó từ / tính từ",
        note: "“Đột nhiên” – giống tiếng Việt.",
        example: s("他突然不舒服了。", "Tā tūrán bù shūfu le.", "Anh ấy đột nhiên thấy khó chịu."),
      }),
      w("腿", "tuǐ", "thối", "chân (phần đùi, cẳng)", {
        pos: "danh từ",
        note: "腿 là cả cái chân; bàn chân là 脚.",
        example: s("我的腿很疼。", "Wǒ de tuǐ hěn téng.", "Chân tôi đau lắm."),
      }),
      w("耳朵", "ěrduo", "nhĩ đoá", "tai", {
        pos: "danh từ",
        note: "耳 nhĩ = tai (như 耳机).",
        example: s("游完泳以后，我的耳朵不舒服。", "Yóu wán yǒng yǐhòu, wǒ de ěrduo bù shūfu.", "Bơi xong tai tôi thấy khó chịu."),
      }),
      w("感冒", "gǎnmào", "cảm mạo", "bị cảm; cảm cúm", {
        pos: "động từ / danh từ",
        note: "“Cảm mạo” – bị cảm.",
        example: s("我感冒了。", "Wǒ gǎnmào le.", "Tôi bị cảm rồi."),
      }),
      w("发烧", "fāshāo", "phát thiêu", "sốt", {
        pos: "động từ",
        note: "Từ ly hợp: 发了三天烧 = sốt ba ngày.",
        example: s("你发烧了吗？", "Nǐ fāshāo le ma?", "Bạn có sốt không?"),
      }),
      w("低", "dī", "đê", "thấp", {
        pos: "tính từ",
        note: "Dùng cho mức độ, giá, nhiệt độ, tiếng: 低烧 = sốt nhẹ. Từ vượt chuẩn HSK 3.",
        example: s("他有点儿低烧。", "Tā yǒudiǎnr dīshāo.", "Anh ấy hơi sốt nhẹ."),
      }),
      w("住院", "zhùyuàn", "trú viện", "nằm viện", {
        pos: "động từ",
        note: "Từ ly hợp: 住了三天院 = nằm viện ba ngày.",
        example: s("他住了三天院。", "Tā zhù le sān tiān yuàn.", "Anh ấy nằm viện ba ngày."),
      }),
      w("出院", "chūyuàn", "xuất viện", "ra viện, xuất viện", {
        pos: "động từ",
        note: "“Xuất viện” – giống tiếng Việt.",
        example: s("他今天出院了。", "Tā jīntiān chūyuàn le.", "Hôm nay anh ấy ra viện rồi."),
      }),
      w("担心", "dānxīn", "đảm tâm", "lo lắng", {
        pos: "động từ",
        note: "担 = gánh; 担心 = gánh trong lòng → lo.",
        example: s("别担心，我没事儿。", "Bié dānxīn, wǒ méi shìr.", "Đừng lo, tôi không sao."),
      }),
      w("关心", "guānxīn", "quan tâm", "quan tâm", {
        pos: "động từ",
        note: "“Quan tâm” – giống hệt tiếng Việt.",
        example: s("谢谢你们的关心。", "Xièxie nǐmen de guānxīn.", "Cảm ơn các bạn đã quan tâm."),
      }),
      w("心里", "xīnli", "tâm lý", "trong lòng", {
        pos: "danh từ",
        note: "Bẫy: KHÔNG phải “tâm lý” trong tiếng Việt (心理). 心里 = trong lòng.",
        example: s("我心里很高兴。", "Wǒ xīnli hěn gāoxìng.", "Trong lòng tôi rất vui."),
      }),
      w("开心", "kāixīn", "khai tâm", "vui vẻ", {
        pos: "tính từ",
        note: "“Mở lòng” → vui. 开心地笑 = cười vui vẻ.",
        example: s("今天我特别开心。", "Jīntiān wǒ tèbié kāixīn.", "Hôm nay tôi vui lắm."),
      }),
      { ...w("得", "děi", "đắc", "phải", {
        pos: "động từ năng nguyện",
        note: "Khẩu ngữ, nghĩa như 必须 / 要. Khác 得 de (trợ từ) và 得 dé (được).",
        example: s("时间不早了，我得回家了。", "Shíjiān bù zǎo le, wǒ děi huí jiā le.", "Muộn rồi, tôi phải về nhà thôi."),
      }), id: "w-得-dei" },
      w("注意", "zhùyì", "chú ý", "chú ý, để ý", {
        pos: "động từ",
        note: "“Chú ý” – giống hệt tiếng Việt.",
        example: s("你得注意身体。", "Nǐ děi zhùyì shēntǐ.", "Bạn phải chú ý sức khoẻ."),
      }),
      w("健康", "jiànkāng", "kiện khang", "khoẻ mạnh; sức khoẻ", {
        pos: "tính từ / danh từ",
        note: "“Kiện khang” – khoẻ mạnh.",
        example: s("身体健康最重要。", "Shēntǐ jiànkāng zuì zhòngyào.", "Sức khoẻ là quan trọng nhất."),
      }),
      w("习惯", "xíguàn", "tập quán", "thói quen; quen với", {
        pos: "danh từ / động từ",
        note: "“Tập quán” – thói quen. 习惯了 = quen rồi.",
        example: s("早睡是一个好习惯。", "Zǎo shuì shì yí ge hǎo xíguàn.", "Ngủ sớm là một thói quen tốt."),
      }),
      w("方法", "fāngfǎ", "phương pháp", "cách, phương pháp", {
        pos: "danh từ",
        note: "“Phương pháp” – giống tiếng Việt.",
        example: s("这是一个好方法。", "Zhè shì yí ge hǎo fāngfǎ.", "Đây là một cách hay."),
      }),
      w("种", "zhǒng", "chủng", "loại, kiểu", {
        pos: "lượng từ",
        note: "“Chủng” như “chủng loại”. 这种药 = loại thuốc này.",
        example: s("这种药每天吃两次。", "Zhè zhǒng yào měi tiān chī liǎng cì.", "Loại thuốc này mỗi ngày uống hai lần."),
      }),
      w("其他", "qítā", "kỳ tha", "khác, những cái khác", {
        pos: "đại từ",
        note: "其他人 = những người khác.",
        example: s("其他人都去了。", "Qítā rén dōu qù le.", "Những người khác đều đi rồi."),
      }),
      w("胖", "pàng", "bàn", "béo, mập", {
        pos: "tính từ",
        note: "Trái nghĩa với 瘦. Nói người dùng 胖, nói thịt động vật dùng 肥.",
        example: s("我最近胖了。", "Wǒ zuìjìn pàng le.", "Dạo này tôi béo lên."),
      }),
      w("差不多", "chàbuduō", "sai bất đa", "gần như, xấp xỉ; tàm tạm", {
        pos: "phó từ / tính từ",
        note: "Nghĩa đen “chênh không nhiều”.",
        example: s("我的病差不多好了。", "Wǒ de bìng chàbuduō hǎo le.", "Bệnh của tôi gần khỏi rồi."),
      }),
      w("以后", "yǐhòu", "dĩ hậu", "sau này; sau khi", {
        pos: "danh từ",
        note: "以后 = sau này; … 以后 = sau khi …. Ngược với 以前.",
        example: s("下课以后我去找你。", "Xià kè yǐhòu wǒ qù zhǎo nǐ.", "Tan học xong tôi đi tìm bạn."),
      }),
    ],
    dialogues: [
      {
        title: "Ở nhà thi đấu",
        scene: "Minh và Tiểu Lý đánh cầu lông ở nhà thi đấu của trường.",
        lines: [
          l("Tiểu Lý", "你最近常来体育馆打羽毛球吗？", "Nǐ zuìjìn cháng lái tǐyùguǎn dǎ yǔmáoqiú ma?", "Dạo này cậu hay đến nhà thi đấu đánh cầu lông à?"),
          l("Minh", "对，我今年胖了五公斤，不能再胖下去了。", "Duì, wǒ jīnnián pàng le wǔ gōngjīn, bù néng zài pàng xiàqu le.", "Ừ, năm nay mình béo lên năm ký, không thể béo thêm nữa."),
          l("Tiểu Lý", "那我们再打一个小时吧。……你怎么了？", "Nà wǒmen zài dǎ yí ge xiǎoshí ba. …… Nǐ zěnme le?", "Vậy mình đánh thêm một tiếng nữa. … Cậu sao thế?"),
          l("Minh", "我的腿突然很疼，走不了路了。", "Wǒ de tuǐ tūrán hěn téng, zǒu bu liǎo lù le.", "Chân mình đột nhiên đau quá, không đi được nữa."),
          l("Tiểu Lý", "别着急，我马上送你去医院。", "Bié zháojí, wǒ mǎshàng sòng nǐ qù yīyuàn.", "Đừng cuống, mình đưa cậu đi viện ngay."),
        ],
      },
      {
        title: "Vào viện thăm",
        scene: "Lan đến bệnh viện thăm Minh.",
        lines: [
          l("Lan", "听说你住院了，我担心得很！现在怎么样？", "Tīngshuō nǐ zhùyuàn le, wǒ dānxīn de hěn! Xiànzài zěnmeyàng?", "Nghe nói bạn nằm viện, mình lo lắm! Giờ thế nào rồi?"),
          l("Minh", "腿差不多好了。可是昨天我又感冒了，还有点儿低烧。", "Tuǐ chàbuduō hǎo le. Kěshì zuótiān wǒ yòu gǎnmào le, hái yǒudiǎnr dīshāo.", "Chân gần khỏi rồi. Nhưng hôm qua mình lại bị cảm, còn hơi sốt nhẹ."),
          l("Lan", "你得多喝水，多休息。医生说你什么时候能出院？", "Nǐ děi duō hē shuǐ, duō xiūxi. Yīshēng shuō nǐ shénme shíhou néng chūyuàn?", "Bạn phải uống nhiều nước, nghỉ nhiều. Bác sĩ bảo khi nào bạn được ra viện?"),
          l("Minh", "我已经住了五天院了，医生说明天就能出院。", "Wǒ yǐjīng zhù le wǔ tiān yuàn le, yīshēng shuō míngtiān jiù néng chūyuàn.", "Mình nằm viện năm ngày rồi, bác sĩ bảo mai là được ra."),
          l("Lan", "太好了！其他同学也很关心你。", "Tài hǎo le! Qítā tóngxué yě hěn guānxīn nǐ.", "Tốt quá! Các bạn khác cũng rất quan tâm bạn."),
          l("Minh", "谢谢大家！我心里很开心。", "Xièxie dàjiā! Wǒ xīnli hěn kāixīn.", "Cảm ơn mọi người! Mình thấy vui lắm."),
        ],
      },
      {
        title: "Thói quen tốt",
        scene: "Minh ra viện được một tuần, gặp cô Lý ở trường.",
        lines: [
          l("Cô Lý", "王明，你出院多长时间了？", "Wáng Míng, nǐ chūyuàn duō cháng shíjiān le?", "Minh, em ra viện được bao lâu rồi?"),
          l("Minh", "出院一个星期了。现在我很注意身体。", "Chūyuàn yí ge xīngqī le. Xiànzài wǒ hěn zhùyì shēntǐ.", "Em ra viện được một tuần rồi ạ. Giờ em rất chú ý sức khoẻ."),
          l("Cô Lý", "有什么好方法？", "Yǒu shénme hǎo fāngfǎ?", "Em có cách gì hay không?"),
          l("Minh", "睡前不看手机，下课后去跑步。这种习惯对健康很好。", "Shuì qián bú kàn shǒujī, xià kè hòu qù pǎobù. Zhè zhǒng xíguàn duì jiànkāng hěn hǎo.", "Trước khi ngủ không xem điện thoại, tan học thì đi chạy bộ. Thói quen này rất tốt cho sức khoẻ."),
          l("Cô Lý", "说得好！你说下去，我也想学学。", "Shuō de hǎo! Nǐ shuō xiàqu, wǒ yě xiǎng xuéxue.", "Hay đấy! Em nói tiếp đi, cô cũng muốn học theo."),
        ],
      },
    ],
    grammar: [
      {
        title: "Nghĩa mở rộng của bổ ngữ xu hướng (1): 下去 = tiếp tục",
        pattern: "Động từ / Tính từ + 下去",
        explanation:
          "下去 ngoài nghĩa “đi xuống” còn chỉ việc hoặc trạng thái đã bắt đầu và sẽ còn tiếp diễn: 说下去 (nói tiếp), 学下去 (học tiếp), 不能再胖下去了 (không thể béo thêm nữa).",
        compareVi: "Giống “… tiếp”, “… mãi” trong tiếng Việt: nói tiếp, cứ thế mãi.",
        examples: [
          s("我今年胖了五公斤，不能再胖下去了。", "Wǒ jīnnián pàng le wǔ gōngjīn, bù néng zài pàng xiàqu le.", "Năm nay tôi béo lên năm ký, không thể béo thêm nữa."),
          s("你说下去，我在听。", "Nǐ shuō xiàqu, wǒ zài tīng.", "Bạn nói tiếp đi, tôi đang nghe."),
          s("中文很有意思，我想一直学下去。", "Zhōngwén hěn yǒu yìsi, wǒ xiǎng yìzhí xué xiàqu.", "Tiếng Trung rất thú vị, tôi muốn học mãi."),
        ],
      },
      {
        title: "Từ ly hợp (2): bổ ngữ đứng giữa",
        pattern: "Phần đầu + 了 / Bổ ngữ / Số lượng + Phần sau",
        explanation:
          "Từ ly hợp (住院, 游泳, 发烧, 睡觉, 见面…) không mang tân ngữ trực tiếp. Bổ ngữ, 了, 过, thời lượng đặt VÀO GIỮA hai phần: 住了五天院 (nằm viện năm ngày), 游完泳 (bơi xong), 发了三天烧 (sốt ba ngày).",
        compareVi: "Tiếng Việt nói “nằm viện năm ngày”, tiếng Trung tách đôi: 住 + 了五天 + 院.",
        examples: [
          s("他住了五天院。", "Tā zhù le wǔ tiān yuàn.", "Anh ấy nằm viện năm ngày."),
          s("游完泳以后，我的耳朵不舒服。", "Yóu wán yǒng yǐhòu, wǒ de ěrduo bù shūfu.", "Bơi xong tai tôi thấy khó chịu."),
          s("我们见过两次面。", "Wǒmen jiànguo liǎng cì miàn.", "Chúng tôi đã gặp nhau hai lần."),
        ],
      },
      {
        title: "Bổ ngữ thời lượng (2): đã… được bao lâu",
        pattern: "Động từ không kéo dài (+ Tân ngữ) + Thời lượng + 了",
        explanation:
          "Có động từ xảy ra trong chốc lát rồi xong (出院, 来, 到, 结婚, 认识…). Thời lượng đặt sau chúng cho biết từ lúc việc xong đến giờ đã bao lâu: 他出院一个星期了 (anh ấy ra viện được một tuần rồi).",
        compareVi: "Giống “đã… được … rồi”: cưới được hai năm rồi, đến Bắc Kinh được ba tháng rồi.",
        examples: [
          s("他出院一个星期了。", "Tā chūyuàn yí ge xīngqī le.", "Anh ấy ra viện được một tuần rồi."),
          s("我来北京三个月了。", "Wǒ lái Běijīng sān ge yuè le.", "Tôi đến Bắc Kinh được ba tháng rồi."),
          s("他们结婚两年了。", "Tāmen jiéhūn liǎng nián le.", "Họ cưới nhau được hai năm rồi."),
        ],
      },
      {
        title: "……以前 / 以后 / 前 / 后: trước khi, sau khi",
        pattern: "Thời gian / Sự việc + 以前 (前) / 以后 (后)",
        explanation:
          "Đặt 以前 / 前 sau một thời điểm hay việc để nói “trước khi…”, 以后 / 后 để nói “sau khi…”. 前 / 后 ngắn gọn, hay dùng với từ một hai chữ: 睡前 (trước khi ngủ), 下课后 (sau khi tan học).",
        compareVi: "Tiếng Việt đặt “trước khi / sau khi” ĐẦU cụm; tiếng Trung đặt 以前 / 以后 CUỐI cụm: 睡觉以前 = trước khi ngủ.",
        examples: [
          s("这种药睡前吃。", "Zhè zhǒng yào shuì qián chī.", "Loại thuốc này uống trước khi ngủ."),
          s("下课后我们一起去跑步吧。", "Xià kè hòu wǒmen yìqǐ qù pǎobù ba.", "Tan học xong mình cùng đi chạy bộ nhé."),
          s("考完试以后，咱们去旅游吧。", "Kǎo wán shì yǐhòu, zánmen qù lǚyóu ba.", "Thi xong rồi chúng mình đi du lịch nhé."),
        ],
      },
    ],
    characters: [
      c("腿", "tuǐ", "thối", "chân", "Phần thịt (月) giúp người lùi (退) bước – cái chân.", "月 (nhục – thịt) + 退 (thoái – lùi)"),
      c("胖", "pàng", "bàn", "béo", "Thịt (月) nhiều gấp rưỡi (半) – béo.", "月 (nhục – thịt) + 半 (bán – nửa)"),
      c("担", "dān", "đảm", "gánh", "Dùng tay (扌) gánh qua vai lúc sáng sớm (旦).", "扌 (thủ – tay) + 旦 (đán)"),
      c("康", "kāng", "khang", "khoẻ", "Khang trong 健康 – khoẻ mạnh, yên vui."),
      c("惯", "guàn", "quán", "quen", "Lòng (忄) đã quen như xâu tiền (贯) xâu mãi.", "忄 (tâm – lòng) + 贯 (quán – xâu)"),
    ],
    arrange: [
      { vi: "Anh ấy nằm viện năm ngày.", tokens: ["他", "住了", "五天", "院"], pinyin: "Tā zhù le wǔ tiān yuàn." },
      { vi: "Anh ấy ra viện được một tuần rồi.", tokens: ["他", "出院", "一个星期", "了"], pinyin: "Tā chūyuàn yí ge xīngqī le." },
      { vi: "Bạn nói tiếp đi, tôi đang nghe.", tokens: ["你", "说", "下去，", "我在听"], pinyin: "Nǐ shuō xiàqu, wǒ zài tīng." },
    ],
    culture: {
      title: "Đi khám bệnh ở Trung Quốc",
      body:
        "Ở Trung Quốc, người ta thường đến thẳng bệnh viện thay vì phòng khám tư. Việc đầu tiên là 挂号 (đăng ký khám, lấy số), nay hầu hết làm trên ứng dụng. Bệnh viện lớn có cả khoa Tây y lẫn Trung y. Đi thăm người ốm, người Trung Quốc hay mang hoa quả hoặc sữa, và nói 祝你早日康复 (chúc bạn sớm bình phục).",
    },
  },

  /* ============================== BÀI 9 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-9-hoi-thao",
    number: 39,
    hsk3: { level: 3, lesson: 9 },
    title: "Hội thao của trường",
    titleZh: "校园运动会",
    titlePinyin: "Xiàoyuán yùndònghuì",
    description: "Tập luyện và thi đấu ở hội thao: nói mục đích với 为了, “có thể / không thể làm được” với bổ ngữ khả năng (打得好, 听不懂), “càng… càng…” với 越 A 越 B.",
    goals: ["Để…: 为了参加比赛，他每天练习", "Làm được không: 打得好 / 打不好, 看得懂吗", "Càng… càng…: 越练越好, 越看越喜欢"],
    icon: "球",
    words: [
      w("校园", "xiàoyuán", "hiệu viên", "khuôn viên trường", {
        pos: "danh từ",
        note: "校 = trường, 园 = vườn, khu.",
        example: s("我们的校园很大。", "Wǒmen de xiàoyuán hěn dà.", "Khuôn viên trường chúng tôi rất rộng."),
      }),
      w("体育", "tǐyù", "thể dục", "thể thao; môn thể dục", {
        pos: "danh từ",
        note: "体育课 = giờ thể dục. Đã gặp trong 体育馆.",
        example: s("我很喜欢体育。", "Wǒ hěn xǐhuan tǐyù.", "Tôi rất thích thể thao."),
      }),
      w("运动会", "yùndònghuì", "vận động hội", "hội thao, đại hội thể thao", {
        pos: "danh từ",
        note: "运动 = thể thao, 会 = hội.",
        example: s("下个月学校有运动会。", "Xià ge yuè xuéxiào yǒu yùndònghuì.", "Tháng sau trường có hội thao."),
      }),
      w("运动员", "yùndòngyuán", "vận động viên", "vận động viên", {
        pos: "danh từ",
        note: "“Vận động viên” – giống hệt tiếng Việt.",
        example: s("他是一个网球运动员。", "Tā shì yí ge wǎngqiú yùndòngyuán.", "Anh ấy là vận động viên quần vợt."),
      }),
      w("比赛", "bǐsài", "tỉ tái", "cuộc thi đấu; thi đấu", {
        pos: "danh từ / động từ",
        note: "比 = so, 赛 = đua.",
        example: s("比赛几点开始？", "Bǐsài jǐ diǎn kāishǐ?", "Trận đấu mấy giờ bắt đầu?"),
      }),
      w("参加", "cānjiā", "tham gia", "tham gia", {
        pos: "động từ",
        note: "“Tham gia” – giống hệt tiếng Việt.",
        example: s("你参加运动会吗？", "Nǐ cānjiā yùndònghuì ma?", "Bạn có tham gia hội thao không?"),
      }),
      w("为了", "wèile", "vị liễu", "để, vì (mục đích)", {
        pos: "giới từ",
        note: "为了 + mục đích, …: đứng đầu câu.",
        example: s("为了参加比赛，他每天练习。", "Wèile cānjiā bǐsài, tā měi tiān liànxí.", "Để thi đấu, ngày nào anh ấy cũng tập."),
      }),
      w("练", "liàn", "luyện", "luyện, tập", {
        pos: "động từ",
        note: "Hay đi với từ khác: 练球 (tập bóng), 练字 (luyện chữ).",
        example: s("他每天练两个小时。", "Tā měi tiān liàn liǎng ge xiǎoshí.", "Ngày nào anh ấy cũng tập hai tiếng."),
      }),
      w("练习", "liànxí", "luyện tập", "luyện tập; bài tập", {
        pos: "động từ / danh từ",
        note: "“Luyện tập” – giống tiếng Việt.",
        example: s("你得多练习。", "Nǐ děi duō liànxí.", "Bạn phải luyện tập nhiều vào."),
      }),
      w("网球", "wǎngqiú", "võng cầu", "quần vợt, tennis", {
        pos: "danh từ",
        note: "网 = lưới, 球 = bóng: bóng đánh qua lưới.",
        example: s("你会打网球吗？", "Nǐ huì dǎ wǎngqiú ma?", "Bạn biết chơi quần vợt không?"),
      }),
      w("球场", "qiúchǎng", "cầu trường", "sân bóng, sân đấu", {
        pos: "danh từ",
        note: "球 = bóng, 场 = sân.",
        example: s("我们在球场见吧。", "Wǒmen zài qiúchǎng jiàn ba.", "Mình gặp nhau ở sân bóng nhé."),
      }),
      w("男生", "nánshēng", "nam sinh", "nam sinh, bạn nam", {
        pos: "danh từ",
        note: "Ngược lại: 女生 (nữ sinh).",
        example: s("我们班男生比女生多。", "Wǒmen bān nánshēng bǐ nǚshēng duō.", "Lớp tôi nam nhiều hơn nữ."),
      }),
      w("紧张", "jǐnzhāng", "khẩn trương", "căng thẳng, hồi hộp", {
        pos: "tính từ",
        note: "Bẫy: tiếng Việt “khẩn trương” là gấp rút, còn 紧张 thường là HỒI HỘP, căng thẳng. Từ vượt chuẩn HSK 3.",
        example: s("比赛以前我有点儿紧张。", "Bǐsài yǐqián wǒ yǒudiǎnr jǐnzhāng.", "Trước trận đấu tôi hơi hồi hộp."),
      }),
      w("几乎", "jīhū", "cơ hồ", "gần như, hầu như", {
        pos: "phó từ",
        note: "“Cơ hồ” – gần như.",
        example: s("我几乎每天都去跑步。", "Wǒ jīhū měi tiān dōu qù pǎobù.", "Hầu như ngày nào tôi cũng đi chạy."),
      }),
      w("好多", "hǎoduō", "hảo đa", "rất nhiều", {
        pos: "tính từ",
        note: "Khẩu ngữ, như 很多.",
        example: s("球场上有好多人。", "Qiúchǎng shang yǒu hǎoduō rén.", "Trên sân có rất nhiều người."),
      }),
      w("得分", "défēn", "đắc phân", "ghi điểm; điểm số", {
        pos: "động từ / danh từ",
        note: "得 dé = được, 分 = điểm.",
        example: s("他又得分了！", "Tā yòu défēn le!", "Anh ấy lại ghi điểm rồi!"),
      }),
      w("得到", "dédào", "đắc đáo", "được, nhận được", {
        pos: "động từ",
        note: "得到帮助 = được giúp đỡ.",
        example: s("他得到了第一名。", "Tā dédào le dì yī míng.", "Anh ấy được giải nhất."),
      }),
      w("成绩", "chéngjì", "thành tích", "thành tích, kết quả, điểm", {
        pos: "danh từ",
        note: "“Thành tích” – giống tiếng Việt; cũng là điểm thi: 考试成绩.",
        example: s("他的成绩很好。", "Tā de chéngjì hěn hǎo.", "Thành tích của anh ấy rất tốt."),
      }),
      w("受到", "shòudào", "thụ đáo", "nhận được, bị, được", {
        pos: "động từ",
        note: "Đi với danh từ trừu tượng: 受到欢迎 (được hoan nghênh), 受到影响 (bị ảnh hưởng).",
        example: s("这个运动受到很多人的欢迎。", "Zhège yùndòng shòudào hěn duō rén de huānyíng.", "Môn thể thao này được nhiều người yêu thích."),
      }),
      w("影响", "yǐngxiǎng", "ảnh hưởng", "ảnh hưởng", {
        pos: "động từ / danh từ",
        note: "“Ảnh hưởng” – giống hệt tiếng Việt.",
        example: s("下雨会影响比赛。", "Xià yǔ huì yǐngxiǎng bǐsài.", "Mưa sẽ ảnh hưởng đến trận đấu."),
      }),
      w("世界", "shìjiè", "thế giới", "thế giới", {
        pos: "danh từ",
        note: "“Thế giới” – giống hệt tiếng Việt.",
        example: s("他是世界上最好的运动员。", "Tā shì shìjiè shang zuì hǎo de yùndòngyuán.", "Anh ấy là vận động viên giỏi nhất thế giới."),
      }),
      w("主要", "zhǔyào", "chủ yếu", "chủ yếu, chính", {
        pos: "tính từ",
        note: "“Chủ yếu” – giống tiếng Việt.",
        example: s("我主要想练练身体。", "Wǒ zhǔyào xiǎng liànlian shēntǐ.", "Chủ yếu tôi muốn rèn luyện cơ thể."),
      }),
      w("只是", "zhǐshì", "chỉ thị", "chỉ là; có điều", {
        pos: "phó từ / liên từ",
        note: "Bẫy: không phải “chỉ thị”. 只是 = chỉ là, chẳng qua là.",
        example: s("我只是有点儿累。", "Wǒ zhǐshì yǒudiǎnr lèi.", "Tôi chỉ hơi mệt thôi."),
      }),
      { ...w("回", "huí", "hồi", "lần, chuyện (lượng từ cho sự việc)", {
        pos: "lượng từ",
        note: "Khác 回 “về”. 怎么回事？ = chuyện gì thế? 两回事 = hai chuyện khác nhau.",
        example: s("这是怎么回事？", "Zhè shì zěnme huí shì?", "Chuyện này là thế nào?"),
      }), id: "w-回-luong-tu" },
      w("卡", "kǎ", "tạp", "thẻ", {
        pos: "danh từ",
        note: "Đã gặp trong 信用卡. 银行卡, 公交卡.",
        example: s("我的公交卡里没钱了。", "Wǒ de gōngjiāo kǎ li méi qián le.", "Thẻ xe buýt của tôi hết tiền rồi."),
      }),
      w("啤酒", "píjiǔ", "bì tửu", "bia", {
        pos: "danh từ",
        note: "啤 phiên âm từ “beer”, 酒 = rượu.",
        example: s("比赛以后我们去喝啤酒吧！", "Bǐsài yǐhòu wǒmen qù hē píjiǔ ba!", "Thi đấu xong mình đi uống bia nhé!"),
      }),
    ],
    dialogues: [
      {
        title: "Đăng ký hội thao",
        scene: "Ở khuôn viên trường, Tiểu Lý cầm vợt tennis gặp Lan.",
        lines: [
          l("Lan", "下个月的校园运动会，你参加吗？", "Xià ge yuè de xiàoyuán yùndònghuì, nǐ cānjiā ma?", "Hội thao trường tháng sau, cậu có tham gia không?"),
          l("Tiểu Lý", "参加。我参加网球比赛。为了得到好成绩，我几乎每天都来球场练习。", "Cānjiā. Wǒ cānjiā wǎngqiú bǐsài. Wèile dédào hǎo chéngjì, wǒ jīhū měi tiān dōu lái qiúchǎng liànxí.", "Có. Mình thi quần vợt. Để có thành tích tốt, gần như ngày nào mình cũng ra sân tập."),
          l("Lan", "你打得好吗？", "Nǐ dǎ de hǎo ma?", "Cậu đánh có giỏi không?"),
          l("Tiểu Lý", "以前打不好，越练越好了。打不好也没关系，我主要是想练练身体。", "Yǐqián dǎ bu hǎo, yuè liàn yuè hǎo le. Dǎ bu hǎo yě méi guānxi, wǒ zhǔyào shì xiǎng liànlian shēntǐ.", "Trước đánh không giỏi, càng tập càng khá lên. Đánh không giỏi cũng không sao, chủ yếu mình muốn rèn luyện cơ thể."),
        ],
      },
      {
        title: "Ngày thi đấu",
        scene: "Ngày hội thao, Lan và Minh đứng xem bên sân.",
        lines: [
          l("Lan", "球场上有好多人！小李看起来有点儿紧张。", "Qiúchǎng shang yǒu hǎoduō rén! Xiǎo Lǐ kàn qǐlai yǒudiǎnr jǐnzhāng.", "Sân đông người quá! Tiểu Lý trông hơi hồi hộp."),
          l("Minh", "别担心，他只是第一次参加比赛。你看，他得分了！", "Bié dānxīn, tā zhǐshì dì yī cì cānjiā bǐsài. Nǐ kàn, tā défēn le!", "Đừng lo, cậu ấy chỉ là lần đầu thi đấu thôi. Nhìn kìa, cậu ấy ghi điểm rồi!"),
          l("Lan", "他越打越好了！那个男生是谁？", "Tā yuè dǎ yuè hǎo le! Nàge nánshēng shì shéi?", "Cậu ấy càng đánh càng hay! Bạn nam kia là ai thế?"),
          l("Minh", "是体育学院的运动员，听说他得过好多次第一。", "Shì tǐyù xuéyuàn de yùndòngyuán, tīngshuō tā déguo hǎoduō cì dì yī.", "Là vận động viên của học viện thể thao, nghe nói từng giành giải nhất nhiều lần."),
          l("Lan", "他打得真好！", "Tā dǎ de zhēn hǎo!", "Cậu ấy đánh hay thật!"),
        ],
      },
      {
        title: "Sau trận đấu",
        scene: "Tiểu Lý thua sát nút nhưng vẫn vui.",
        lines: [
          l("Tiểu Lý", "今天的比赛成绩不太好，可是我心里很开心。", "Jīntiān de bǐsài chéngjì bú tài hǎo, kěshì wǒ xīnli hěn kāixīn.", "Kết quả hôm nay không tốt lắm, nhưng trong lòng mình rất vui."),
          l("Minh", "你打得很好！比赛受到了天气的影响，今天太热了。", "Nǐ dǎ de hěn hǎo! Bǐsài shòudào le tiānqì de yǐngxiǎng, jīntiān tài rè le.", "Cậu đánh hay lắm! Trận đấu bị ảnh hưởng bởi thời tiết, hôm nay nóng quá."),
          l("Lan", "我第一次看网球比赛，越看越喜欢。", "Wǒ dì yī cì kàn wǎngqiú bǐsài, yuè kàn yuè xǐhuan.", "Lần đầu mình xem quần vợt, càng xem càng thích."),
          l("Tiểu Lý", "走，我请你们喝啤酒！我刷卡。", "Zǒu, wǒ qǐng nǐmen hē píjiǔ! Wǒ shuā kǎ.", "Đi thôi, mình mời các cậu uống bia! Mình quẹt thẻ."),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu chỉ mục đích 为了……，……",
        pattern: "为了 + Mục đích，Chủ ngữ + Hành động",
        explanation:
          "为了 nêu mục đích, thường đứng ĐẦU câu; vế sau là việc làm để đạt mục đích đó: 为了得到好成绩，他每天练习 (để có thành tích tốt, ngày nào anh ấy cũng tập).",
        compareVi: "Giống “để…”, “vì muốn…”. Tiếng Việt hay đặt “để…” ở cuối câu, tiếng Trung đặt 为了 lên đầu.",
        examples: [
          s("为了参加比赛，他每天都练习。", "Wèile cānjiā bǐsài, tā měi tiān dōu liànxí.", "Để thi đấu, ngày nào anh ấy cũng tập."),
          s("为了身体健康，我每天跑步。", "Wèile shēntǐ jiànkāng, wǒ měi tiān pǎobù.", "Để khoẻ mạnh, ngày nào tôi cũng chạy bộ."),
          s("为了去中国，她学了两年中文。", "Wèile qù Zhōngguó, tā xué le liǎng nián Zhōngwén.", "Để đi Trung Quốc, cô ấy học tiếng Trung hai năm."),
        ],
      },
      {
        title: "Bổ ngữ khả năng: làm được / không làm được",
        pattern: "Động từ + 得 / 不 + Bổ ngữ kết quả / xu hướng",
        explanation:
          "Chèn 得 hoặc 不 giữa động từ và bổ ngữ để nói có thể / không thể đạt kết quả: 打得好 (đánh giỏi được), 打不好 (đánh không giỏi được), 听不懂 (nghe không hiểu). Câu hỏi: 看得懂看不懂? hoặc 看得懂吗?",
        compareVi: "Giống “… được” / “không … được” trong tiếng Việt: nghe hiểu được, mang về không được.",
        examples: [
          s("打不好没关系。", "Dǎ bu hǎo méi guānxi.", "Đánh không giỏi cũng không sao."),
          s("这本书你看得懂看不懂？", "Zhè běn shū nǐ kàn de dǒng kàn bu dǒng?", "Quyển sách này bạn đọc có hiểu không?"),
          s("东西太多了，我拿不回去。", "Dōngxi tài duō le, wǒ ná bu huíqu.", "Đồ nhiều quá, tôi không mang về được."),
        ],
      },
      {
        title: "越 A 越 B: càng… càng…",
        pattern: "Chủ ngữ + 越 + A + 越 + B",
        explanation:
          "B thay đổi theo A: A càng tăng thì B càng tăng. Hay gặp: 越练越好 (càng tập càng giỏi), 越看越喜欢 (càng xem càng thích), 越跑越快 (càng chạy càng nhanh). Khác 越来越 (chỉ theo thời gian).",
        compareVi: "Giống hệt “càng… càng…” trong tiếng Việt.",
        examples: [
          s("他越练越好。", "Tā yuè liàn yuè hǎo.", "Anh ấy càng tập càng giỏi."),
          s("这个比赛我越看越喜欢。", "Zhège bǐsài wǒ yuè kàn yuè xǐhuan.", "Trận đấu này tôi càng xem càng thích."),
          s("雨越下越大。", "Yǔ yuè xià yuè dà.", "Mưa càng lúc càng to."),
        ],
      },
    ],
    characters: [
      c("赛", "sài", "tái", "thi đua", "Mang của quý (贝) ra để đua tài.", "宀 + 共 + 贝 (bối – của quý)"),
      c("练", "liàn", "luyện", "luyện tập", "Luyện tơ (纟) cho mềm, mượt.", "纟 (mịch – sợi) + 东"),
      c("网", "wǎng", "võng", "lưới; mạng", "Hình tấm lưới có mắt đan chéo."),
      c("影", "yǐng", "ảnh", "bóng; hình", "Cảnh (景) dưới nắng in thành những vệt bóng (彡).", "景 (cảnh) + 彡 (sam)"),
      c("界", "jiè", "giới", "ranh giới", "Ruộng (田) được chia ranh giới (介).", "田 (điền) + 介 (giới)"),
    ],
    arrange: [
      { vi: "Để thi đấu, ngày nào anh ấy cũng tập.", tokens: ["为了", "参加比赛，", "他", "每天", "都练习"], pinyin: "Wèile cānjiā bǐsài, tā měi tiān dōu liànxí." },
      { vi: "Đánh không giỏi cũng không sao.", tokens: ["打", "不", "好", "没关系"], pinyin: "Dǎ bu hǎo méi guānxi." },
      { vi: "Anh ấy càng tập càng giỏi.", tokens: ["他", "越", "练", "越", "好"], pinyin: "Tā yuè liàn yuè hǎo." },
    ],
    culture: {
      title: "Lưu Trường Xuân và Thế vận hội",
      body:
        "Năm 1932, vận động viên điền kinh 刘长春 (Lưu Trường Xuân) là người Trung Quốc đầu tiên dự 奥运会 (Thế vận hội), ở Los Angeles. Ông thi chạy 100 m và 200 m nhưng không vào vòng sau. 76 năm sau, năm 2008, Bắc Kinh tổ chức Thế vận hội. Ở các trường đại học Trung Quốc, hội thao mùa thu (校园运动会) là dịp cả lớp cùng ra sân cổ vũ.",
    },
  },
];
