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

  /* ============================== BÀI 10 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-10-muon-vo",
    number: 40,
    hsk3: { level: 3, lesson: 10 },
    title: "Mượn vở ghi",
    titleZh: "把笔记给我看看",
    titlePinyin: "Bǎ bǐjì gěi wǒ kànkan",
    description: "Ôn thi và học cách học: câu chữ 把 để nói đặt vật ở đâu (把书放在桌子上) và đưa vật cho ai (把书还给我), cùng 在……上 / 中 / 下 (về mặt…, trong…, dưới sự…).",
    goals: ["Đặt vào đâu: 把名字写在这儿", "Đưa cho ai: 你明天再把笔记还给我", "Về mặt / trong / nhờ: 在学习上, 在老师的帮助下"],
    icon: "把",
    words: [
      w("把", "bǎ", "bả", "(giới từ đưa tân ngữ lên trước động từ)", {
        pos: "giới từ",
        note: "把 + vật + động từ + chỗ / người: xử lý vật đó thế nào. 把书放在桌子上 = đặt sách lên bàn.",
        example: s("请把书放在桌子上。", "Qǐng bǎ shū fàng zài zhuōzi shang.", "Hãy đặt sách lên bàn."),
      }),
      w("复习", "fùxí", "phục tập", "ôn tập", {
        pos: "động từ",
        note: "复 = lại, 习 = học: học lại.",
        example: s("明天考试，今天得复习。", "Míngtiān kǎoshì, jīntiān děi fùxí.", "Mai thi, hôm nay phải ôn bài."),
      }),
      w("笔记", "bǐjì", "bút ký", "ghi chép, vở ghi", {
        pos: "danh từ",
        note: "“Bút ký” – ghi chép. 记笔记 = ghi bài.",
        example: s("上课的时候你记笔记吗？", "Shàng kè de shíhou nǐ jì bǐjì ma?", "Lúc học bạn có ghi chép không?"),
      }),
      w("作业", "zuòyè", "tác nghiệp", "bài tập về nhà", {
        pos: "danh từ",
        note: "写作业 = làm bài tập.",
        example: s("今天的作业很多。", "Jīntiān de zuòyè hěn duō.", "Bài tập hôm nay nhiều lắm."),
      }),
      w("黑板", "hēibǎn", "hắc bản", "bảng đen", {
        pos: "danh từ",
        note: "黑 = đen, 板 = tấm ván.",
        example: s("老师把题写在黑板上。", "Lǎoshī bǎ tí xiě zài hēibǎn shang.", "Cô viết đề bài lên bảng."),
      }),
      w("讲", "jiǎng", "giảng", "giảng, nói, kể", {
        pos: "động từ",
        note: "“Giảng” như “giảng bài”. 讲故事 = kể chuyện.",
        example: s("老师讲得很清楚。", "Lǎoshī jiǎng de hěn qīngchu.", "Thầy giảng rất rõ."),
      }),
      w("清楚", "qīngchu", "thanh sở", "rõ ràng", {
        pos: "tính từ",
        note: "听清楚 = nghe rõ, 写清楚 = viết rõ.",
        example: s("我没听清楚，请再说一遍。", "Wǒ méi tīng qīngchu, qǐng zài shuō yí biàn.", "Tôi nghe không rõ, nói lại lần nữa nhé."),
      }),
      w("明白", "míngbai", "minh bạch", "hiểu, rõ", {
        pos: "động từ / tính từ",
        note: "Bẫy: không phải “minh bạch” (trong sạch). 明白了 = hiểu rồi.",
        example: s("这个问题我明白了。", "Zhège wèntí wǒ míngbai le.", "Vấn đề này tôi hiểu rồi."),
      }),
      w("遍", "biàn", "biến", "lượt, lần (từ đầu đến cuối)", {
        pos: "lượng từ",
        note: "Khác 次: 遍 nhấn mạnh làm trọn vẹn một lượt. 看了两遍 = đọc hai lượt.",
        example: s("这本书我看了三遍。", "Zhè běn shū wǒ kàn le sān biàn.", "Quyển sách này tôi đọc ba lượt."),
      }),
      w("页", "yè", "hiệt", "trang", {
        pos: "lượng từ",
        note: "第十页 = trang 10.",
        example: s("请看第二十页。", "Qǐng kàn dì èrshí yè.", "Mời xem trang 20."),
      }),
      w("句子", "jùzi", "cú tử", "câu", {
        pos: "danh từ",
        note: "“Cú” như “cú pháp”.",
        example: s("这个句子很难。", "Zhège jùzi hěn nán.", "Câu này khó lắm."),
      }),
      w("句", "jù", "cú", "câu (lượng từ)", {
        pos: "lượng từ",
        note: "说几句话 = nói vài câu.",
        example: s("我想说几句话。", "Wǒ xiǎng shuō jǐ jù huà.", "Tôi muốn nói vài câu."),
      }),
      w("对话", "duìhuà", "đối thoại", "hội thoại, đối thoại", {
        pos: "danh từ / động từ",
        note: "“Đối thoại” – giống tiếng Việt.",
        example: s("我们练习一下这个对话吧。", "Wǒmen liànxí yíxià zhège duìhuà ba.", "Mình luyện đoạn hội thoại này nhé."),
      }),
      w("难", "nán", "nan", "khó", {
        pos: "tính từ",
        note: "Đã gặp trong 难过, 难看. Trái nghĩa với 容易.",
        example: s("这个题太难了。", "Zhège tí tài nán le.", "Bài này khó quá."),
      }),
      w("差", "chà", "sai", "kém; thiếu", {
        pos: "tính từ / động từ",
        note: "成绩很差 = điểm kém. 差五分八点 = tám giờ kém năm.",
        example: s("我的数学成绩很差。", "Wǒ de shùxué chéngjì hěn chà.", "Điểm toán của tôi kém lắm."),
      }),
      w("数学", "shùxué", "số học", "toán", {
        pos: "danh từ",
        note: "Bẫy: 数学 là môn TOÁN nói chung, không chỉ “số học”.",
        example: s("他的数学很好。", "Tā de shùxué hěn hǎo.", "Anh ấy giỏi toán."),
      }),
      w("历史", "lìshǐ", "lịch sử", "lịch sử", {
        pos: "danh từ",
        note: "“Lịch sử” – giống hệt tiếng Việt.",
        example: s("我对中国历史很感兴趣。", "Wǒ duì Zhōngguó lìshǐ hěn gǎn xìngqù.", "Tôi rất thích lịch sử Trung Quốc."),
      }),
      w("外语", "wàiyǔ", "ngoại ngữ", "ngoại ngữ", {
        pos: "danh từ",
        note: "“Ngoại ngữ” – giống hệt tiếng Việt.",
        example: s("你会说几门外语？", "Nǐ huì shuō jǐ mén wàiyǔ?", "Bạn nói được mấy ngoại ngữ?"),
      }),
      w("年级", "niánjí", "niên cấp", "khối lớp, năm học", {
        pos: "danh từ",
        note: "大学二年级 = sinh viên năm hai.",
        example: s("你上几年级？", "Nǐ shàng jǐ niánjí?", "Bạn học năm mấy?"),
      }),
      w("一般", "yìbān", "nhất ban", "thường, thông thường; bình thường", {
        pos: "tính từ / phó từ",
        note: "我一般七点起床 = tôi thường dậy lúc bảy giờ. 很一般 = cũng thường thôi.",
        example: s("我一般晚上复习。", "Wǒ yìbān wǎnshang fùxí.", "Tôi thường ôn bài buổi tối."),
      }),
      w("认真", "rènzhēn", "nhận chân", "chăm chỉ, nghiêm túc", {
        pos: "tính từ",
        note: "认真学习 = học hành nghiêm túc.",
        example: s("她学习很认真。", "Tā xuéxí hěn rènzhēn.", "Cô ấy học rất chăm."),
      }),
      w("努力", "nǔlì", "nỗ lực", "cố gắng, nỗ lực", {
        pos: "tính từ / động từ",
        note: "“Nỗ lực” – giống hệt tiếng Việt.",
        example: s("你很努力，一定能考好。", "Nǐ hěn nǔlì, yídìng néng kǎo hǎo.", "Bạn rất cố gắng, nhất định thi tốt."),
      }),
      w("提高", "tígāo", "đề cao", "nâng cao", {
        pos: "động từ",
        note: "Bẫy: không phải “đề cao” (coi trọng). 提高水平 = nâng cao trình độ.",
        example: s("我想提高我的中文水平。", "Wǒ xiǎng tígāo wǒ de Zhōngwén shuǐpíng.", "Tôi muốn nâng cao trình độ tiếng Trung."),
      }),
      w("要求", "yāoqiú", "yêu cầu", "yêu cầu", {
        pos: "danh từ / động từ",
        note: "“Yêu cầu” – giống hệt tiếng Việt.",
        example: s("老师的要求很高。", "Lǎoshī de yāoqiú hěn gāo.", "Yêu cầu của cô rất cao."),
      }),
      w("遇到", "yùdào", "ngộ đáo", "gặp (phải)", {
        pos: "động từ",
        note: "遇到问题 = gặp vấn đề. 遇到老朋友 = tình cờ gặp bạn cũ.",
        example: s("遇到不会的题，你怎么办？", "Yùdào bú huì de tí, nǐ zěnme bàn?", "Gặp bài không biết làm, bạn làm thế nào?"),
      }),
      w("当然", "dāngrán", "đương nhiên", "đương nhiên, tất nhiên", {
        pos: "phó từ",
        note: "“Đương nhiên” – giống hệt tiếng Việt.",
        example: s("当然可以！", "Dāngrán kěyǐ!", "Đương nhiên được!"),
      }),
      w("办公室", "bàngōngshì", "biện công thất", "văn phòng", {
        pos: "danh từ",
        note: "办公 = làm việc công, 室 = phòng.",
        example: s("李老师在办公室。", "Lǐ lǎoshī zài bàngōngshì.", "Cô Lý ở văn phòng."),
      }),
      w("后年", "hòunián", "hậu niên", "năm sau nữa", {
        pos: "danh từ",
        note: "今年 → 明年 → 后年.",
        example: s("我后年想去中国学习。", "Wǒ hòunián xiǎng qù Zhōngguó xuéxí.", "Năm sau nữa tôi muốn sang Trung Quốc học."),
      }),
    ],
    dialogues: [
      {
        title: "Mượn vở",
        scene: "Sắp thi, Lan tìm Minh ở thư viện.",
        lines: [
          l("Lan", "下个星期考试，我有好多问题还不明白。你上课记笔记了吗？", "Xià ge xīngqī kǎoshì, wǒ yǒu hǎoduō wèntí hái bù míngbai. Nǐ shàng kè jì bǐjì le ma?", "Tuần sau thi rồi, mình còn nhiều chỗ chưa hiểu. Cậu có ghi bài không?"),
          l("Minh", "当然记了。老师把重要的题都写在黑板上，我都记在本子上了。", "Dāngrán jì le. Lǎoshī bǎ zhòngyào de tí dōu xiě zài hēibǎn shang, wǒ dōu jì zài běnzi shang le.", "Ghi chứ. Cô viết hết các bài quan trọng lên bảng, mình chép cả vào vở rồi."),
          l("Lan", "你能把笔记给我看看吗？", "Nǐ néng bǎ bǐjì gěi wǒ kànkan ma?", "Cậu cho mình xem vở được không?"),
          l("Minh", "可以。你复习完了，明天再把笔记还给我吧。", "Kěyǐ. Nǐ fùxí wán le, míngtiān zài bǎ bǐjì huán gěi wǒ ba.", "Được. Ôn xong thì mai trả vở cho mình nhé."),
          l("Lan", "好，我不会把它丢了的。", "Hǎo, wǒ bú huì bǎ tā diū le de.", "Ừ, mình sẽ không làm mất đâu."),
        ],
      },
      {
        title: "Cách học của Minh",
        scene: "Ở thư viện, Lan hỏi Minh cách học.",
        lines: [
          l("Lan", "你的数学成绩为什么那么好？", "Nǐ de shùxué chéngjì wèishénme nàme hǎo?", "Sao điểm toán của cậu tốt thế?"),
          l("Minh", "我上课很认真，老师讲的我都听清楚。遇到不会的题，我就去办公室问老师。", "Wǒ shàng kè hěn rènzhēn, lǎoshī jiǎng de wǒ dōu tīng qīngchu. Yùdào bú huì de tí, wǒ jiù qù bàngōngshì wèn lǎoshī.", "Mình học rất nghiêm túc, cô giảng gì mình cũng nghe cho rõ. Gặp bài không biết làm thì mình lên văn phòng hỏi cô."),
          l("Lan", "我的历史成绩很差，我也得更努力。", "Wǒ de lìshǐ chéngjì hěn chà, wǒ yě děi gèng nǔlì.", "Điểm lịch sử của mình kém lắm, mình cũng phải cố gắng hơn."),
          l("Minh", "在学习上，我可以帮助你。在你的帮助下，我的越南语也提高了不少！", "Zài xuéxí shang, wǒ kěyǐ bāngzhù nǐ. Zài nǐ de bāngzhù xià, wǒ de Yuènányǔ yě tígāo le bù shǎo!", "Về chuyện học, mình có thể giúp cậu. Nhờ cậu giúp mà tiếng Việt của mình cũng tiến bộ nhiều!"),
        ],
      },
      {
        title: "Học ngoại ngữ",
        scene: "Tối về nhà, Nguyệt hỏi chị cách học ngoại ngữ.",
        lines: [
          l("Nguyệt", "姐姐，你上大学几年级了？", "Jiějie, nǐ shàng dàxué jǐ niánjí le?", "Chị ơi, chị học đại học năm mấy rồi?"),
          l("Lan", "三年级。后年我就回越南工作了。", "Sān niánjí. Hòunián wǒ jiù huí Yuènán gōngzuò le.", "Năm ba. Năm sau nữa chị về Việt Nam đi làm rồi."),
          l("Nguyệt", "学外语有什么好方法？我的中文老师要求很高。", "Xué wàiyǔ yǒu shénme hǎo fāngfǎ? Wǒ de Zhōngwén lǎoshī yāoqiú hěn gāo.", "Học ngoại ngữ có cách nào hay không ạ? Cô dạy tiếng Trung của em yêu cầu cao lắm."),
          l("Lan", "我一般把每个对话听三遍，再把重要的句子写在本子上。每天看几页书，多说几句话。", "Wǒ yìbān bǎ měi ge duìhuà tīng sān biàn, zài bǎ zhòngyào de jùzi xiě zài běnzi shang. Měi tiān kàn jǐ yè shū, duō shuō jǐ jù huà.", "Chị thường nghe mỗi đoạn hội thoại ba lượt, rồi chép các câu quan trọng vào vở. Mỗi ngày đọc vài trang sách, nói thêm vài câu."),
          l("Nguyệt", "不难啊！我明天就开始。", "Bù nán a! Wǒ míngtiān jiù kāishǐ.", "Không khó lắm! Mai em bắt đầu luôn."),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu chữ 把 (1): đặt vật vào đâu",
        pattern: "Chủ ngữ + (不 / 没 / 能…) + 把 + Vật + Động từ + 在 / 到 + Nơi chốn",
        explanation:
          "Câu chữ 把 nói một người làm gì với một vật ĐÃ XÁC ĐỊNH để nó chuyển chỗ: 把书放在桌子上 (đặt sách lên bàn). Phủ định 不 / 没 và động từ năng nguyện (能, 会, 要) đứng TRƯỚC 把.",
        compareVi: "Tiếng Việt nói “đặt sách lên bàn”; tiếng Trung kéo vật lên trước động từ bằng 把: 把书 + 放 + 在桌子上.",
        examples: [
          s("我会把这些题都记在本子上。", "Wǒ huì bǎ zhèxiē tí dōu jì zài běnzi shang.", "Tôi sẽ ghi hết những bài này vào vở."),
          s("老师把作业放到桌子上了。", "Lǎoshī bǎ zuòyè fàng dào zhuōzi shang le.", "Cô đặt bài tập lên bàn rồi."),
          s("你不能把名字写在这里。", "Nǐ bù néng bǎ míngzi xiě zài zhèli.", "Bạn không được viết tên ở đây."),
        ],
      },
      {
        title: "在……上 / 中 / 下: về mặt…, trong…, dưới (sự)…",
        pattern: "在 + Danh từ + 上 (về mặt) · 在 + … + 中 (trong lúc / trong) · 在 + … 的 + Động từ hai chữ + 下 (nhờ, dưới)",
        explanation:
          "在……上 nói phạm vi, phương diện: 在学习上 (về mặt học tập). 在……中 nói hoàn cảnh, quá trình: 在学习中 (trong quá trình học). 在……下 nói điều kiện, thường là 在 + ai + 的帮助 / 要求 + 下: 在老师的帮助下 (nhờ thầy giúp đỡ).",
        compareVi: "Giống “về mặt…”, “trong…”, “dưới sự… / nhờ…” trong tiếng Việt.",
        examples: [
          s("在学习上，他帮了我很多。", "Zài xuéxí shang, tā bāng le wǒ hěn duō.", "Về mặt học tập, anh ấy giúp tôi rất nhiều."),
          s("在比赛中，他越打越好。", "Zài bǐsài zhōng, tā yuè dǎ yuè hǎo.", "Trong trận đấu, anh ấy càng đánh càng hay."),
          s("在老师的帮助下，我的成绩提高了。", "Zài lǎoshī de bāngzhù xià, wǒ de chéngjì tígāo le.", "Nhờ thầy giúp đỡ, điểm của tôi đã tiến bộ."),
        ],
      },
      {
        title: "Câu chữ 把 (2): đưa vật cho ai",
        pattern: "Chủ ngữ + 把 + Vật + Động từ + 给 + Người",
        explanation:
          "Câu chữ 把 còn nói một vật xác định được chuyển sang tay người khác: 把书还给我 (trả sách cho tôi), 把礼物送给她 (tặng quà cho cô ấy). Động từ hay gặp: 还, 送, 借, 带, 交.",
        compareVi: "Giống “đưa / trả / tặng … cho ai”. Vật đứng sau 把, người đứng sau 给.",
        examples: [
          s("你明天再把书还给我。", "Nǐ míngtiān zài bǎ shū huán gěi wǒ.", "Mai bạn trả sách cho tôi nhé."),
          s("我把礼物送给她了。", "Wǒ bǎ lǐwù sòng gěi tā le.", "Tôi tặng quà cho cô ấy rồi."),
          s("请你把这本书带给老师。", "Qǐng nǐ bǎ zhè běn shū dài gěi lǎoshī.", "Nhờ bạn mang quyển sách này cho thầy."),
        ],
      },
    ],
    characters: [
      c("把", "bǎ", "bả", "cầm; (giới từ 把)", "Bàn tay (扌) nắm chặt – cầm lấy vật mà xử lý.", "扌 (thủ – tay) + 巴 (ba)"),
      c("复", "fù", "phục", "lại, lặp lại", "Người đi (夂) rồi quay lại – lặp lại.", "𠂉 + 日 + 夂 (truy – đi chậm)"),
      c("讲", "jiǎng", "giảng", "giảng, nói", "Lời nói (讠) trình bày ngay ngắn (井).", "讠 (ngôn – lời nói) + 井 (tỉnh)"),
      c("清", "qīng", "thanh", "trong, rõ", "Nước (氵) xanh (青) – trong veo.", "氵 (thuỷ) + 青 (thanh – xanh)"),
      c("努", "nǔ", "nỗ", "cố sức", "Dùng sức (力) như người nô (奴) làm việc.", "奴 (nô) + 力 (lực – sức)"),
    ],
    arrange: [
      { vi: "Hãy đặt sách lên bàn.", tokens: ["请", "把书", "放", "在桌子上"], pinyin: "Qǐng bǎ shū fàng zài zhuōzi shang." },
      { vi: "Mai bạn trả sách cho tôi nhé.", tokens: ["你", "明天", "再", "把书", "还给我"], pinyin: "Nǐ míngtiān zài bǎ shū huán gěi wǒ." },
      { vi: "Nhờ thầy giúp đỡ, điểm của tôi đã tiến bộ.", tokens: ["在老师的", "帮助下，", "我的成绩", "提高了"], pinyin: "Zài lǎoshī de bāngzhù xià, wǒ de chéngjì tígāo le." },
    ],
    culture: {
      title: "Học sinh Trung Quốc học thế nào?",
      body:
        "Học sinh Trung Quốc chịu áp lực thi cử rất lớn, nhất là kỳ thi đại học 高考 cuối cấp ba. Nhiều em học từ sáng sớm đến tối muộn, cuối tuần đi học thêm. Ở đại học, thư viện luôn đông người tự học, mùa thi phải xếp hàng giữ chỗ từ sáng. Mượn vở ghi (借笔记) của bạn học chăm chỉ là chuyện rất phổ biến.",
    },
  },

  /* ============================== BÀI 11 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-11-thuc-tap",
    number: 41,
    hsk3: { level: 3, lesson: 11 },
    title: "Đi thực tập",
    titleZh: "对我来说，生活也很重要",
    titlePinyin: "Duì wǒ lái shuō, shēnghuó yě hěn zhòngyào",
    description: "Đi làm ở công ty: họp, gửi email, xin nghỉ, chọn công việc. Phân biệt 还是 (hỏi) và 或者 (kể), đoán với 看来, câu chữ 把 với bổ ngữ kết quả (把工作做完), nói quan điểm với 对……来说.",
    goals: ["Hỏi hay kể: 今天还是明天？/ 今天或者明天都行", "Xem ra: 看来他今天不来了", "Làm xong việc: 把工作做完, 把电脑接好"],
    icon: "会",
    words: [
      w("经理", "jīnglǐ", "kinh lý", "giám đốc, quản lý", {
        pos: "danh từ",
        note: "Người quản lý một bộ phận hay công ty. 张经理 = giám đốc Trương.",
        example: s("经理在办公室吗？", "Jīnglǐ zài bàngōngshì ma?", "Giám đốc có ở văn phòng không?"),
      }),
      w("同事", "tóngshì", "đồng sự", "đồng nghiệp", {
        pos: "danh từ",
        note: "“Đồng sự” – người cùng làm việc.",
        example: s("他是我的同事。", "Tā shì wǒ de tóngshì.", "Anh ấy là đồng nghiệp của tôi."),
      }),
      w("开会", "kāihuì", "khai hội", "họp", {
        pos: "động từ",
        note: "Từ ly hợp: 开了两个小时会.",
        example: s("下午三点开会。", "Xiàwǔ sān diǎn kāihuì.", "Ba giờ chiều họp."),
      }),
      w("会议", "huìyì", "hội nghị", "cuộc họp, hội nghị", {
        pos: "danh từ",
        note: "“Hội nghị” – dùng cho cả cuộc họp nhỏ trong công ty.",
        example: s("明天的会议很重要。", "Míngtiān de huìyì hěn zhòngyào.", "Cuộc họp ngày mai rất quan trọng."),
      }),
      w("室", "shì", "thất", "phòng", {
        pos: "danh từ",
        note: "Thường đứng cuối từ ghép: 会议室 (phòng họp), 办公室, 教室.",
        example: s("我们在会议室开会。", "Wǒmen zài huìyìshì kāihuì.", "Chúng tôi họp ở phòng họp."),
      }),
      w("地点", "dìdiǎn", "địa điểm", "địa điểm", {
        pos: "danh từ",
        note: "“Địa điểm” – giống hệt tiếng Việt.",
        example: s("会议的时间和地点换了。", "Huìyì de shíjiān hé dìdiǎn huàn le.", "Thời gian và địa điểm họp đổi rồi."),
      }),
      w("后天", "hòutiān", "hậu thiên", "ngày kia", {
        pos: "danh từ",
        note: "今天 → 明天 → 后天.",
        example: s("会议换到后天了。", "Huìyì huàn dào hòutiān le.", "Cuộc họp dời sang ngày kia rồi."),
      }),
      w("发", "fā", "phát", "gửi, phát", {
        pos: "động từ",
        note: "发邮件 = gửi email, 发短信 = nhắn tin.",
        example: s("我给你发了一个邮件。", "Wǒ gěi nǐ fā le yí ge yóujiàn.", "Tôi gửi bạn một email rồi."),
      }),
      w("邮箱", "yóuxiāng", "bưu tương", "hộp thư, địa chỉ email", {
        pos: "danh từ",
        note: "邮 = bưu, 箱 = hộp.",
        example: s("你的邮箱是什么？", "Nǐ de yóuxiāng shì shénme?", "Email của bạn là gì?"),
      }),
      w("笔记本", "bǐjìběn", "bút ký bản", "vở ghi; máy tính xách tay", {
        pos: "danh từ",
        note: "笔记本电脑 = laptop, nói gọn là 笔记本.",
        example: s("我用笔记本电脑工作。", "Wǒ yòng bǐjìběn diànnǎo gōngzuò.", "Tôi làm việc bằng laptop."),
      }),
      w("或者", "huòzhě", "hoặc giả", "hoặc", {
        pos: "liên từ",
        note: "Dùng trong câu kể. Câu hỏi lựa chọn dùng 还是.",
        example: s("今天或者明天都可以。", "Jīntiān huòzhě míngtiān dōu kěyǐ.", "Hôm nay hoặc mai đều được."),
      }),
      w("或", "huò", "hoặc", "hoặc", {
        pos: "liên từ",
        note: "Như 或者, hay dùng trong văn viết.",
        example: s("你可以坐地铁或打车去。", "Nǐ kěyǐ zuò dìtiě huò dǎchē qù.", "Bạn có thể đi tàu điện ngầm hoặc taxi."),
      }),
      w("看来", "kànlái", "khán lai", "xem ra, có vẻ", {
        pos: "phó từ",
        note: "Đưa ra kết luận sau khi quan sát.",
        example: s("看来他今天不会来了。", "Kànlái tā jīntiān bú huì lái le.", "Xem ra hôm nay anh ấy không đến rồi."),
      }),
      w("办法", "bànfǎ", "biện pháp", "cách, biện pháp", {
        pos: "danh từ",
        note: "没办法 = hết cách, đành chịu.",
        example: s("我们想想办法吧。", "Wǒmen xiǎngxiang bànfǎ ba.", "Mình nghĩ cách đi."),
      }),
      w("解决", "jiějué", "giải quyết", "giải quyết", {
        pos: "động từ",
        note: "“Giải quyết” – giống hệt tiếng Việt.",
        example: s("这个问题解决了。", "Zhège wèntí jiějué le.", "Vấn đề này giải quyết xong rồi."),
      }),
      w("只能", "zhǐ néng", "chỉ năng", "chỉ có thể, đành", {
        pos: "cụm từ",
        note: "只 = chỉ, 能 = có thể.",
        example: s("电梯坏了，我们只能走上去。", "Diàntī huài le, wǒmen zhǐ néng zǒu shàngqu.", "Thang máy hỏng, mình đành đi bộ lên."),
      }),
      w("请假", "qǐngjià", "thỉnh giả", "xin nghỉ", {
        pos: "động từ",
        note: "Từ ly hợp: 请两天假 = xin nghỉ hai ngày.",
        example: s("我想请两天假。", "Wǒ xiǎng qǐng liǎng tiān jià.", "Tôi muốn xin nghỉ hai ngày."),
      }),
      w("休假", "xiūjià", "hưu giả", "nghỉ phép", {
        pos: "động từ",
        note: "Nghỉ theo chế độ, thường dài ngày.",
        example: s("经理下个月休假。", "Jīnglǐ xià ge yuè xiūjià.", "Tháng sau giám đốc nghỉ phép."),
      }),
      w("机会", "jīhuì", "cơ hội", "cơ hội", {
        pos: "danh từ",
        note: "“Cơ hội” – giống hệt tiếng Việt.",
        example: s("这是一个好机会。", "Zhè shì yí ge hǎo jīhuì.", "Đây là một cơ hội tốt."),
      }),
      w("城市", "chéngshì", "thành thị", "thành phố", {
        pos: "danh từ",
        note: "“Thành thị” – thành phố.",
        example: s("北京这个城市很大。", "Běijīng zhège chéngshì hěn dà.", "Thành phố Bắc Kinh rất rộng lớn."),
      }),
      w("离开", "líkāi", "ly khai", "rời khỏi, rời xa", {
        pos: "động từ",
        note: "离开 + nơi / người: 离开北京.",
        example: s("我不想离开北京。", "Wǒ bù xiǎng líkāi Běijīng.", "Tôi không muốn rời Bắc Kinh."),
      }),
      w("生活", "shēnghuó", "sinh hoạt", "cuộc sống; sống", {
        pos: "danh từ / động từ",
        note: "Bẫy: 生活 thường là CUỘC SỐNG, không chỉ “sinh hoạt” hằng ngày.",
        example: s("我很喜欢在这儿的生活。", "Wǒ hěn xǐhuan zài zhèr de shēnghuó.", "Tôi rất thích cuộc sống ở đây."),
      }),
      w("愿意", "yuànyì", "nguyện ý", "muốn, sẵn lòng", {
        pos: "động từ năng nguyện",
        note: "“Nguyện ý” – sẵn lòng làm.",
        example: s("你愿意去上海工作吗？", "Nǐ yuànyì qù Shànghǎi gōngzuò ma?", "Bạn có muốn đi Thượng Hải làm việc không?"),
      }),
      w("怕", "pà", "phạ", "sợ", {
        pos: "động từ",
        note: "怕 + điều gì: 我怕冷 = tôi sợ lạnh.",
        example: s("我怕一个人生活。", "Wǒ pà yí ge rén shēnghuó.", "Tôi sợ sống một mình."),
      }),
      { ...w("为", "wèi", "vị", "vì, cho", {
        pos: "giới từ",
        note: "为 + ai / việc gì = vì… Đã gặp trong 为什么, 为了.",
        example: s("我不愿意为工作离开家人。", "Wǒ bú yuànyì wèi gōngzuò líkāi jiārén.", "Tôi không muốn vì công việc mà xa gia đình."),
      }), id: "w-为-wei" },
      w("别人", "biérén", "biệt nhân", "người khác", {
        pos: "đại từ",
        note: "别人 = người khác (ngoài mình ra). 别的 + danh từ = cái khác.",
        example: s("别人怎么说，我不关心。", "Biérén zěnme shuō, wǒ bù guānxīn.", "Người khác nói gì, tôi không quan tâm."),
      }),
      w("声音", "shēngyīn", "thanh âm", "tiếng, âm thanh", {
        pos: "danh từ",
        note: "“Thanh âm” – tiếng, giọng.",
        example: s("你的声音太小了，我听不清楚。", "Nǐ de shēngyīn tài xiǎo le, wǒ tīng bu qīngchu.", "Giọng bạn nhỏ quá, tôi nghe không rõ."),
      }),
    ],
    dialogues: [
      {
        title: "Cuộc họp đổi giờ",
        scene: "Lan đang thực tập ở một công ty. Sáng nay, đồng nghiệp Lão Trương ghé bàn Lan.",
        lines: [
          l("Lão Trương", "阮兰，今天下午不开会了。经理说会议换到后天了。", "Ruǎn Lán, jīntiān xiàwǔ bù kāihuì le. Jīnglǐ shuō huìyì huàn dào hòutiān le.", "Lan à, chiều nay không họp nữa. Giám đốc bảo cuộc họp dời sang ngày kia."),
          l("Lan", "地点还在会议室吗？我用会议室的电脑还是自己的笔记本？", "Dìdiǎn hái zài huìyìshì ma? Wǒ yòng huìyìshì de diànnǎo háishi zìjǐ de bǐjìběn?", "Địa điểm vẫn ở phòng họp chứ ạ? Em dùng máy của phòng họp hay laptop của mình?"),
          l("Lão Trương", "会议室的电脑或者你的笔记本都可以。你给大家发个邮件吧，说一声。", "Huìyìshì de diànnǎo huòzhě nǐ de bǐjìběn dōu kěyǐ. Nǐ gěi dàjiā fā ge yóujiàn ba, shuō yì shēng.", "Máy phòng họp hay laptop của em đều được. Em gửi email báo mọi người một tiếng nhé."),
          l("Lan", "好的。我先把这些工作做完，再发邮件。", "Hǎo de. Wǒ xiān bǎ zhèxiē gōngzuò zuò wán, zài fā yóujiàn.", "Vâng ạ. Em làm xong mấy việc này trước rồi gửi email."),
        ],
      },
      {
        title: "Máy tính hỏng",
        scene: "Chiều hôm đó, Lan gặp sự cố.",
        lines: [
          l("Lan", "张老师，我的电脑开不了机了，邮件也发不出去。", "Zhāng lǎoshī, wǒ de diànnǎo kāi bu liǎo jī le, yóujiàn yě fā bu chūqu.", "Anh Trương ơi, máy tính em không bật lên được, email cũng không gửi đi được."),
          l("Lão Trương", "我看看……看来我也没办法解决这个问题。", "Wǒ kànkan…… Kànlái wǒ yě méi bànfǎ jiějué zhège wèntí.", "Để anh xem… Xem ra anh cũng không giải quyết được vụ này."),
          l("Lan", "那怎么办？大家的邮箱我都有。", "Nà zěnme bàn? Dàjiā de yóuxiāng wǒ dōu yǒu.", "Vậy làm sao bây giờ? Email mọi người em có cả rồi."),
          l("Lão Trương", "你只能先用我的电脑了。明天我请同事把这个问题解决好。", "Nǐ zhǐ néng xiān yòng wǒ de diànnǎo le. Míngtiān wǒ qǐng tóngshì bǎ zhège wèntí jiějué hǎo.", "Em đành dùng tạm máy anh vậy. Mai anh nhờ đồng nghiệp xử lý vụ này cho xong."),
        ],
      },
      {
        title: "Đi hay ở?",
        scene: "Cuối tuần, Lan kể với Minh.",
        lines: [
          l("Lan", "经理问我愿意不愿意明年去上海工作。这是一个好机会。", "Jīnglǐ wèn wǒ yuànyì bu yuànyì míngnián qù Shànghǎi gōngzuò. Zhè shì yí ge hǎo jīhuì.", "Giám đốc hỏi mình có muốn sang năm đi Thượng Hải làm không. Đây là một cơ hội tốt."),
          l("Minh", "上海这个城市很大，机会多。可是你愿意离开北京吗？", "Shànghǎi zhège chéngshì hěn dà, jīhuì duō. Kěshì nǐ yuànyì líkāi Běijīng ma?", "Thượng Hải là thành phố lớn, nhiều cơ hội. Nhưng bạn có muốn rời Bắc Kinh không?"),
          l("Lan", "对我来说，生活也很重要。我怕一个人在新的城市生活。", "Duì wǒ lái shuō, shēnghuó yě hěn zhòngyào. Wǒ pà yí ge rén zài xīn de chéngshì shēnghuó.", "Với mình, cuộc sống cũng quan trọng. Mình sợ sống một mình ở thành phố mới."),
          l("Minh", "别人的想法不重要，你应该为自己选择。", "Biérén de xiǎngfǎ bú zhòngyào, nǐ yīnggāi wèi zìjǐ xuǎnzé.", "Người khác nghĩ gì không quan trọng, bạn nên chọn vì bản thân."),
          l("Lan", "对。我先请两天假，好好想想。", "Duì. Wǒ xiān qǐng liǎng tiān jià, hǎohāo xiǎngxiang.", "Đúng. Mình xin nghỉ hai hôm trước đã, nghĩ cho kỹ."),
        ],
      },
    ],
    grammar: [
      {
        title: "Phân biệt 还是 và 或者",
        pattern: "A 还是 B？(câu hỏi) · A 或者 B (câu kể)",
        explanation:
          "Cả hai đều là “hay / hoặc”. 还是 dùng trong CÂU HỎI, mong người nghe chọn một: 今天去还是明天去？ 或者 chỉ dùng trong CÂU KỂ: 今天或者明天都可以 (hôm nay hoặc mai đều được).",
        compareVi: "Tiếng Việt dùng “hay” cho cả hai trường hợp. Mẹo: có dấu hỏi → 还是; không có → 或者.",
        examples: [
          s("我们用会议室的电脑还是自己的笔记本？", "Wǒmen yòng huìyìshì de diànnǎo háishi zìjǐ de bǐjìběn?", "Mình dùng máy phòng họp hay laptop của mình?"),
          s("会议室的电脑或者自己的电脑都可以。", "Huìyìshì de diànnǎo huòzhě zìjǐ de diànnǎo dōu kěyǐ.", "Máy phòng họp hoặc máy của mình đều được."),
          s("你可以坐地铁或者打车去。", "Nǐ kěyǐ zuò dìtiě huòzhě dǎchē qù.", "Bạn có thể đi tàu điện ngầm hoặc taxi."),
        ],
      },
      {
        title: "看来: xem ra",
        pattern: "(Tình huống)，看来 + Kết luận",
        explanation:
          "看来 đứng trước một kết luận người nói rút ra sau khi quan sát, suy nghĩ: 这么晚了，看来他今天不会来了 (muộn thế này, xem ra hôm nay anh ấy không đến rồi).",
        compareVi: "Giống “xem ra”, “có vẻ như”, “chắc là”.",
        examples: [
          s("看来我没办法解决这个问题。", "Kànlái wǒ méi bànfǎ jiějué zhège wèntí.", "Xem ra tôi không giải quyết được vấn đề này."),
          s("这么晚了，看来他今天不会来了。", "Zhème wǎn le, kànlái tā jīntiān bú huì lái le.", "Muộn thế này rồi, xem ra hôm nay anh ấy không đến."),
          s("电梯坏了，看来咱们只能走下去了。", "Diàntī huài le, kànlái zánmen zhǐ néng zǒu xiàqu le.", "Thang máy hỏng rồi, xem ra mình đành đi bộ xuống."),
        ],
      },
      {
        title: "Câu chữ 把 (3): làm cho vật có kết quả",
        pattern: "Chủ ngữ + 把 + Vật + Động từ + Bổ ngữ kết quả (+ 了)",
        explanation:
          "Câu chữ 把 nói hành động tạo ra kết quả trên một vật xác định: 把工作做完 (làm xong việc), 把衣服洗干净 (giặt sạch quần áo), 把作业写完 (làm xong bài tập). Sau động từ phải có thành phần khác, không đứng trơ trọi.",
        compareVi: "Giống “làm … xong / sạch / tốt” trong tiếng Việt, nhưng vật đứng sau 把, trước động từ.",
        examples: [
          s("我先把这些工作做完。", "Wǒ xiān bǎ zhèxiē gōngzuò zuò wán.", "Tôi làm xong mấy việc này trước đã."),
          s("妈妈把衣服洗干净了。", "Māma bǎ yīfu xǐ gānjìng le.", "Mẹ giặt sạch quần áo rồi."),
          s("他还没把作业写完呢。", "Tā hái méi bǎ zuòyè xiě wán ne.", "Nó vẫn chưa làm xong bài tập."),
        ],
      },
      {
        title: "对……来说: đối với…",
        pattern: "对 + Người + 来说，+ Nhận xét",
        explanation:
          "Nêu rõ quan điểm, cảm nhận hay tình huống là của ai: 对我来说，生活也很重要 (đối với tôi, cuộc sống cũng quan trọng).",
        compareVi: "Giống “đối với…”, “với…” đứng đầu câu.",
        examples: [
          s("对我来说，生活也很重要。", "Duì wǒ lái shuō, shēnghuó yě hěn zhòngyào.", "Đối với tôi, cuộc sống cũng rất quan trọng."),
          s("对她来说，学中文很有意思。", "Duì tā lái shuō, xué Zhōngwén hěn yǒu yìsi.", "Đối với cô ấy, học tiếng Trung rất thú vị."),
          s("对孩子来说，玩也是学习。", "Duì háizi lái shuō, wán yě shì xuéxí.", "Đối với trẻ con, chơi cũng là học."),
        ],
      },
    ],
    characters: [
      c("经", "jīng", "kinh", "trải qua; quản lý", "Sợi (纟) dọc trên khung cửi – đường chính, quản lý.", "纟 (mịch – sợi) + 圣"),
      c("议", "yì", "nghị", "bàn bạc", "Lời nói (讠) đúng nghĩa (义) – bàn bạc.", "讠 (ngôn) + 义 (nghĩa)"),
      c("解", "jiě", "giải", "cởi, giải", "Dùng dao (刀) xẻ sừng (角) trâu (牛) – tách ra, giải quyết.", "角 (giác – sừng) + 刀 (đao) + 牛 (ngưu)"),
      c("怕", "pà", "phạ", "sợ", "Lòng (忄) trắng bệch (白) – sợ hãi.", "忄 (tâm – lòng) + 白 (bạch – trắng)"),
      c("城", "chéng", "thành", "thành, thành phố", "Đất (土) đắp thành (成) tường bao – thành trì.", "土 (thổ – đất) + 成 (thành)"),
    ],
    arrange: [
      { vi: "Hôm nay hoặc mai đều được.", tokens: ["今天", "或者", "明天", "都可以"], pinyin: "Jīntiān huòzhě míngtiān dōu kěyǐ." },
      { vi: "Xem ra hôm nay anh ấy không đến rồi.", tokens: ["看来", "他", "今天", "不会来了"], pinyin: "Kànlái tā jīntiān bú huì lái le." },
      { vi: "Tôi làm xong mấy việc này trước đã.", tokens: ["我", "先", "把这些工作", "做完"], pinyin: "Wǒ xiān bǎ zhèxiē gōngzuò zuò wán." },
    ],
    culture: {
      title: "Văn hoá công sở Trung Quốc",
      body:
        "Ở công ty Trung Quốc, đồng nghiệp lớn tuổi hơn thường được gọi thân mật là 老 + họ (老张, 老王), người trẻ là 小 + họ (小李). Cấp trên gọi theo họ + chức vụ: 张经理, 王老师. Mọi trao đổi công việc gần như đều qua WeChat; email dùng cho việc trang trọng hơn. Nhiều công ty trẻ có văn hoá làm thêm giờ, nhưng gần đây người trẻ ngày càng coi trọng cân bằng giữa công việc và cuộc sống.",
    },
  },

  /* ============================== BÀI 12 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-12-bon-mua",
    number: 42,
    hsk3: { level: 3, lesson: 12 },
    title: "Bốn mùa ở Bắc Kinh",
    titleZh: "北京的四季",
    titlePinyin: "Běijīng de sìjì",
    description: "Thời tiết và mùa trong năm: chọn giữa các khả năng với 或者……或者……, “bắt đầu…” với 起来 (下起雨来), “chỉ” và “riêng” với 就, “trải qua được” với 下来 (住下来, 跑下来).",
    goals: ["Hoặc… hoặc…: 或者去公园，或者在家", "Bắt đầu: 下起雨来了, 热起来了", "Chỉ / riêng: 就下了一次, 就今天没带伞"],
    icon: "季",
    words: [
      w("季节", "jìjié", "quý tiết", "mùa", {
        pos: "danh từ",
        note: "Bẫy: 季节 là MÙA, không phải “quý” hay “tiết”.",
        example: s("你最喜欢哪个季节？", "Nǐ zuì xǐhuan nǎge jìjié?", "Bạn thích mùa nào nhất?"),
      }),
      w("四季", "sìjì", "tứ quý", "bốn mùa", {
        pos: "danh từ",
        note: "“Tứ quý” – bốn mùa.",
        example: s("北京四季很清楚。", "Běijīng sìjì hěn qīngchu.", "Bắc Kinh bốn mùa rõ rệt."),
      }),
      w("春天", "chūntiān", "xuân thiên", "mùa xuân", {
        pos: "danh từ",
        note: "春 xuân, 天 = trời, mùa.",
        example: s("春天到了，花都开了。", "Chūntiān dào le, huā dōu kāi le.", "Xuân đến rồi, hoa nở cả rồi."),
      }),
      w("夏天", "xiàtiān", "hạ thiên", "mùa hè", {
        pos: "danh từ",
        note: "夏 hạ = mùa hè.",
        example: s("北京的夏天很热。", "Běijīng de xiàtiān hěn rè.", "Mùa hè Bắc Kinh rất nóng."),
      }),
      w("秋天", "qiūtiān", "thu thiên", "mùa thu", {
        pos: "danh từ",
        note: "秋 thu = mùa thu.",
        example: s("秋天是北京最好的季节。", "Qiūtiān shì Běijīng zuì hǎo de jìjié.", "Mùa thu là mùa đẹp nhất ở Bắc Kinh."),
      }),
      w("冬天", "dōngtiān", "đông thiên", "mùa đông", {
        pos: "danh từ",
        note: "冬 đông = mùa đông.",
        example: s("冬天你得多穿衣服。", "Dōngtiān nǐ děi duō chuān yīfu.", "Mùa đông bạn phải mặc nhiều áo vào."),
      }),
      w("凉快", "liángkuai", "lương khoái", "mát mẻ", {
        pos: "tính từ",
        note: "凉 lương = mát.",
        example: s("今天很凉快。", "Jīntiān hěn liángkuai.", "Hôm nay mát mẻ quá."),
      }),
      w("风", "fēng", "phong", "gió", {
        pos: "danh từ",
        note: "“Phong” như “phong ba”. 刮风 = nổi gió.",
        example: s("今天风很大。", "Jīntiān fēng hěn dà.", "Hôm nay gió to lắm."),
      }),
      w("刮", "guā", "quát", "thổi (gió); cạo", {
        pos: "động từ",
        note: "刮风 = gió thổi.",
        example: s("外面刮风了。", "Wàimian guā fēng le.", "Bên ngoài nổi gió rồi."),
      }),
      w("变", "biàn", "biến", "thay đổi, biến", {
        pos: "động từ",
        note: "天变了 = trời đổi rồi.",
        example: s("天气变了。", "Tiānqì biàn le.", "Thời tiết thay đổi rồi."),
      }),
      w("变化", "biànhuà", "biến hoá", "thay đổi, biến đổi", {
        pos: "danh từ / động từ",
        note: "“Biến hoá” – sự thay đổi.",
        example: s("这个季节天气变化很快。", "Zhège jìjié tiānqì biànhuà hěn kuài.", "Mùa này thời tiết thay đổi rất nhanh."),
      }),
      w("变成", "biànchéng", "biến thành", "biến thành, trở thành", {
        pos: "động từ",
        note: "A 变成 B = A biến thành B.",
        example: s("叶子变成了红色。", "Yèzi biànchéng le hóngsè.", "Lá đã chuyển sang màu đỏ."),
      }),
      w("叶子", "yèzi", "diệp tử", "lá cây", {
        pos: "danh từ",
        note: "“Diệp” như “diệp lục”. Từ vượt chuẩn HSK 3.",
        example: s("秋天的叶子很好看。", "Qiūtiān de yèzi hěn hǎokàn.", "Lá mùa thu rất đẹp."),
      }),
      w("开花", "kāihuā", "khai hoa", "nở hoa", {
        pos: "động từ",
        note: "Từ ly hợp: 开了很多花.",
        example: s("公园里的树都开花了。", "Gōngyuán li de shù dōu kāihuā le.", "Cây trong công viên đều nở hoa rồi."),
      }),
      w("公园", "gōngyuán", "công viên", "công viên", {
        pos: "danh từ",
        note: "“Công viên” – giống hệt tiếng Việt.",
        example: s("我们去公园走走吧。", "Wǒmen qù gōngyuán zǒuzou ba.", "Mình ra công viên đi dạo nhé."),
      }),
      w("船", "chuán", "thuyền", "thuyền", {
        pos: "danh từ",
        note: "坐船 = đi thuyền.",
        example: s("我们在公园里坐船吧。", "Wǒmen zài gōngyuán li zuò chuán ba.", "Mình đi thuyền trong công viên nhé."),
      }),
      w("街", "jiē", "nhai", "phố, đường phố", {
        pos: "danh từ",
        note: "逛街 = dạo phố. 街上 = ngoài phố.",
        example: s("这条街很安静。", "Zhè tiáo jiē hěn ānjìng.", "Con phố này rất yên tĩnh."),
      }),
      w("地方", "dìfang", "địa phương", "nơi, chỗ", {
        pos: "danh từ",
        note: "Bẫy: 地方 thường chỉ là NƠI, CHỖ, không phải “địa phương” (vùng).",
        example: s("这个地方很漂亮。", "Zhège dìfang hěn piàoliang.", "Chỗ này rất đẹp."),
      }),
      w("伞", "sǎn", "tản", "ô, dù", {
        pos: "danh từ",
        note: "Chữ trông như chiếc ô đang mở. 雨伞 = ô che mưa.",
        example: s("下雨了，你带伞了吗？", "Xià yǔ le, nǐ dài sǎn le ma?", "Mưa rồi, bạn có mang ô không?"),
      }),
      { ...w("把", "bǎ", "bả", "cái, chiếc (lượng từ cho vật có cán, có tay cầm)", {
        pos: "lượng từ",
        note: "一把伞 (một chiếc ô), 一把椅子 (một cái ghế). Khác 把 giới từ ở bài 40.",
        example: s("我买了一把新伞。", "Wǒ mǎi le yì bǎ xīn sǎn.", "Tôi mua một chiếc ô mới."),
      }), id: "w-把-luong-tu" },
      w("雨衣", "yǔyī", "vũ y", "áo mưa", {
        pos: "danh từ",
        note: "雨 = mưa, 衣 = áo.",
        example: s("骑自行车的时候要穿雨衣。", "Qí zìxíngchē de shíhou yào chuān yǔyī.", "Lúc đạp xe phải mặc áo mưa."),
      }),
      w("借", "jiè", "tá", "mượn; cho mượn", {
        pos: "động từ",
        note: "借给 + ai = cho ai mượn; 跟 + ai + 借 = mượn của ai.",
        example: s("你能把伞借给我吗？", "Nǐ néng bǎ sǎn jiè gěi wǒ ma?", "Bạn cho mình mượn ô được không?"),
      }),
      w("刚才", "gāngcái", "cương tài", "vừa nãy, lúc nãy", {
        pos: "danh từ",
        note: "Chỉ một lúc trước, ngay trong ngày.",
        example: s("刚才还是晴天，现在下雨了。", "Gāngcái hái shì qíngtiān, xiànzài xià yǔ le.", "Vừa nãy còn nắng, giờ mưa rồi."),
      }),
      w("常常", "chángcháng", "thường thường", "thường, hay", {
        pos: "phó từ",
        note: "Như 常, 经常.",
        example: s("春天北京常常刮风。", "Chūntiān Běijīng chángcháng guā fēng.", "Mùa xuân Bắc Kinh hay có gió."),
      }),
      w("新闻", "xīnwén", "tân văn", "tin tức, thời sự", {
        pos: "danh từ",
        note: "Bẫy: không phải “tân văn”. 看新闻 = xem thời sự.",
        example: s("你看今天的新闻了吗？", "Nǐ kàn jīntiān de xīnwén le ma?", "Bạn xem thời sự hôm nay chưa?"),
      }),
      w("关注", "guānzhù", "quan chú", "quan tâm theo dõi", {
        pos: "động từ",
        note: "Trên mạng: 关注 = theo dõi (follow).",
        example: s("我很关注天气的变化。", "Wǒ hěn guānzhù tiānqì de biànhuà.", "Tôi rất để ý thời tiết thay đổi."),
      }),
      w("工作日", "gōngzuòrì", "công tác nhật", "ngày làm việc", {
        pos: "danh từ",
        note: "Từ thứ Hai đến thứ Sáu. Ngược lại: 周末.",
        example: s("工作日公园里人不多。", "Gōngzuòrì gōngyuán li rén bù duō.", "Ngày thường công viên ít người."),
      }),
    ],
    dialogues: [
      {
        title: "Đi đâu cuối tuần?",
        scene: "Thứ Sáu, Lan và Nguyệt bàn kế hoạch.",
        lines: [
          l("Nguyệt", "姐姐，公园里的花都开了，我们明天去公园坐船吧！", "Jiějie, gōngyuán li de huā dōu kāi le, wǒmen míngtiān qù gōngyuán zuò chuán ba!", "Chị ơi, hoa trong công viên nở hết rồi, mai mình đi công viên đi thuyền đi!"),
          l("Lan", "我刚才看了新闻，明天刮大风。", "Wǒ gāngcái kàn le xīnwén, míngtiān guā dà fēng.", "Lúc nãy chị xem thời sự, mai gió to đấy."),
          l("Nguyệt", "那我们或者后天去，或者在家看电影。", "Nà wǒmen huòzhě hòutiān qù, huòzhě zài jiā kàn diànyǐng.", "Vậy mình hoặc ngày kia đi, hoặc ở nhà xem phim."),
          l("Lan", "后天是工作日，公园里人不多，就后天去吧。", "Hòutiān shì gōngzuòrì, gōngyuán li rén bù duō, jiù hòutiān qù ba.", "Ngày kia là ngày thường, công viên ít người, đi ngày kia đi."),
        ],
      },
      {
        title: "Mưa bất chợt",
        scene: "Hai chị em đang đi dạo trên phố thì trời đổi.",
        lines: [
          l("Nguyệt", "刚才还是晴天，怎么突然刮起风来了？", "Gāngcái hái shì qíngtiān, zěnme tūrán guā qǐ fēng lái le?", "Vừa nãy còn nắng, sao tự dưng nổi gió thế?"),
          l("Lan", "你看，下起雨来了！这个季节天气变化很快。", "Nǐ kàn, xià qǐ yǔ lái le! Zhège jìjié tiānqì biànhuà hěn kuài.", "Nhìn kìa, mưa rồi! Mùa này thời tiết thay đổi nhanh lắm."),
          l("Nguyệt", "我每天都带着伞，就今天没带。", "Wǒ měi tiān dōu dài zhe sǎn, jiù jīntiān méi dài.", "Ngày nào em cũng mang ô, chỉ riêng hôm nay không mang."),
          l("Lan", "我就带了一把伞。你穿我的雨衣吧。", "Wǒ jiù dài le yì bǎ sǎn. Nǐ chuān wǒ de yǔyī ba.", "Chị chỉ mang có một chiếc ô. Em mặc áo mưa của chị đi."),
          l("Nguyệt", "前面的商店也可以借伞，我们去那个地方看看。", "Qiánmian de shāngdiàn yě kěyǐ jiè sǎn, wǒmen qù nàge dìfang kànkan.", "Cửa hàng phía trước cũng cho mượn ô, mình ra chỗ đó xem thử."),
        ],
      },
      {
        title: "Mùa nào đẹp nhất?",
        scene: "Tối, Lan gọi điện cho Minh.",
        lines: [
          l("Minh", "你决定去上海了吗？", "Nǐ juédìng qù Shànghǎi le ma?", "Bạn quyết định đi Thượng Hải chưa?"),
          l("Lan", "我决定不去了。在北京这一年住下来，我还是更喜欢北京的四季。", "Wǒ juédìng bú qù le. Zài Běijīng zhè yì nián zhù xiàlai, wǒ háishi gèng xǐhuan Běijīng de sìjì.", "Mình quyết định không đi nữa. Sống ở Bắc Kinh một năm nay, mình vẫn thích bốn mùa ở Bắc Kinh hơn."),
          l("Minh", "你最喜欢哪个季节？", "Nǐ zuì xǐhuan nǎge jìjié?", "Bạn thích mùa nào nhất?"),
          l("Lan", "秋天。天气凉快，叶子变成红色，好看极了。春天常常刮风，夏天太热，冬天太冷。", "Qiūtiān. Tiānqì liángkuai, yèzi biànchéng hóngsè, hǎokàn jí le. Chūntiān chángcháng guā fēng, xiàtiān tài rè, dōngtiān tài lěng.", "Mùa thu. Trời mát mẻ, lá chuyển sang màu đỏ, đẹp cực. Mùa xuân hay có gió, mùa hè nóng quá, mùa đông lạnh quá."),
          l("Minh", "哈哈，我也很关注北京的天气变化！", "Hāha, wǒ yě hěn guānzhù Běijīng de tiānqì biànhuà!", "Ha ha, mình cũng rất để ý thời tiết Bắc Kinh thay đổi!"),
        ],
      },
    ],
    grammar: [
      {
        title: "或者……，或者……: hoặc… hoặc…",
        pattern: "或者 A，或者 B (，或者 C)",
        explanation:
          "Đưa ra hai hay nhiều khả năng để chọn một, dùng trong câu kể: 或者明天去，或者后天去 (hoặc mai đi, hoặc ngày kia đi). Không dùng trong câu hỏi (câu hỏi dùng 还是).",
        compareVi: "Giống hệt “hoặc… hoặc…” trong tiếng Việt.",
        examples: [
          s("或者明天去，或者后天去，我给你打电话。", "Huòzhě míngtiān qù, huòzhě hòutiān qù, wǒ gěi nǐ dǎ diànhuà.", "Hoặc mai đi, hoặc ngày kia đi, mình sẽ gọi cho bạn."),
          s("我们或者去公园，或者在家看电影。", "Wǒmen huòzhě qù gōngyuán, huòzhě zài jiā kàn diànyǐng.", "Chúng ta hoặc ra công viên, hoặc ở nhà xem phim."),
          s("晚饭你自己选，或者吃面，或者吃米饭。", "Wǎnfàn nǐ zìjǐ xuǎn, huòzhě chī miàn, huòzhě chī mǐfàn.", "Bữa tối bạn tự chọn, hoặc ăn mì, hoặc ăn cơm."),
        ],
      },
      {
        title: "Nghĩa mở rộng của bổ ngữ xu hướng (2): 起来 = bắt đầu",
        pattern: "Động từ / Tính từ + 起来 · Động từ + 起 + Tân ngữ + 来",
        explanation:
          "起来 sau động từ, tính từ cho biết hành động bắt đầu hoặc chuyển sang trạng thái mới: 热起来了 (bắt đầu nóng lên). Nếu động từ có tân ngữ, tân ngữ đứng GIỮA 起 và 来: 下起雨来 (bắt đầu mưa), 刮起风来 (nổi gió).",
        compareVi: "Giống “… lên”, “bắt đầu…”, “đổ…” trong tiếng Việt: trời nóng lên, đổ mưa.",
        examples: [
          s("雨已经下起来了。", "Yǔ yǐjīng xià qǐlai le.", "Mưa đã bắt đầu rơi rồi."),
          s("最近天气热起来了。", "Zuìjìn tiānqì rè qǐlai le.", "Dạo này trời bắt đầu nóng lên rồi."),
          s("怎么突然刮起风来了？", "Zěnme tūrán guā qǐ fēng lái le?", "Sao tự dưng nổi gió thế?"),
        ],
      },
      {
        title: "Phó từ phạm vi 就: chỉ; riêng",
        pattern: "就 + Động từ + Số lượng (chỉ…) · 就 + Danh từ / Chủ ngữ (riêng…)",
        explanation:
          "就 trước động từ có số lượng: người nói thấy ít, ngắn: 今年就下了一次雪 (năm nay chỉ có một trận tuyết). 就 trước danh từ hay chủ ngữ: nói ngoại lệ: 每天都带伞，就今天没带 (ngày nào cũng mang ô, riêng hôm nay không mang).",
        compareVi: "Giống “chỉ…” và “riêng…, mỗi…” trong tiếng Việt.",
        examples: [
          s("他昨天就看了十分钟书。", "Tā zuótiān jiù kàn le shí fēnzhōng shū.", "Hôm qua anh ấy chỉ đọc sách có mười phút."),
          s("我每天都带着伞，就今天没带。", "Wǒ měi tiān dōu dài zhe sǎn, jiù jīntiān méi dài.", "Ngày nào tôi cũng mang ô, riêng hôm nay không mang."),
          s("大家都来了，就他没来。", "Dàjiā dōu lái le, jiù tā méi lái.", "Mọi người đến cả rồi, mỗi anh ấy chưa đến."),
        ],
      },
      {
        title: "Nghĩa mở rộng của bổ ngữ xu hướng (3): 下来 = trải qua được",
        pattern: "(Khoảng thời gian) + Động từ + 下来",
        explanation:
          "下来 sau động từ cho biết đã làm xong một việc tốn thời gian, công sức hoặc khó khăn: 住下来 (sống qua), 练下来 (tập qua), 跑下来 (chạy hết). Hay đi kèm khoảng thời gian: 这一年住下来 (sống qua một năm nay).",
        compareVi: "Giống “… được”, “… hết”, “… qua” trong tiếng Việt: chạy hết được 5000 mét.",
        examples: [
          s("在北京这一年住下来，我还是更喜欢北京的四季。", "Zài Běijīng zhè yì nián zhù xiàlai, wǒ háishi gèng xǐhuan Běijīng de sìjì.", "Sống ở Bắc Kinh một năm nay, tôi vẫn thích bốn mùa Bắc Kinh hơn."),
          s("这半年练下来，他的水平提高了不少。", "Zhè bàn nián liàn xiàlai, tā de shuǐpíng tígāo le bù shǎo.", "Tập luyện nửa năm nay, trình độ anh ấy tiến bộ nhiều."),
          s("五千米的比赛，我跑下来了！", "Wǔqiān mǐ de bǐsài, wǒ pǎo xiàlai le!", "Cuộc thi 5000 mét, tôi chạy hết được rồi!"),
        ],
      },
    ],
    characters: [
      c("季", "jì", "quý", "mùa", "Cây lúa (禾) và đứa con (子) – mỗi mùa một vụ.", "禾 (hoà – lúa) + 子 (tử – con)"),
      c("春", "chūn", "xuân", "mùa xuân", "Mặt trời (日) sưởi ấm, cây cỏ nhú mầm – mùa xuân.", "𡗗 + 日 (nhật)"),
      c("秋", "qiū", "thu", "mùa thu", "Lúa (禾) chín vàng như lửa (火) – mùa thu hoạch.", "禾 (hoà – lúa) + 火 (hoả – lửa)"),
      c("冬", "dōng", "đông", "mùa đông", "Bước chân (夂) trên hai giọt băng (⺀) – mùa đông.", "夂 (truy) + ⺀ (băng)"),
      c("伞", "sǎn", "tản", "ô, dù", "Hình chiếc ô đang mở, có cán ở giữa."),
    ],
    arrange: [
      { vi: "Hoặc mai đi, hoặc ngày kia đi.", tokens: ["或者", "明天去，", "或者", "后天去"], pinyin: "Huòzhě míngtiān qù, huòzhě hòutiān qù." },
      { vi: "Sao tự dưng nổi gió thế?", tokens: ["怎么", "突然", "刮起", "风", "来了"], pinyin: "Zěnme tūrán guā qǐ fēng lái le?" },
      { vi: "Ngày nào tôi cũng mang ô, riêng hôm nay không mang.", tokens: ["我每天", "都带着伞，", "就", "今天", "没带"], pinyin: "Wǒ měi tiān dōu dài zhe sǎn, jiù jīntiān méi dài." },
    ],
    culture: {
      title: "Bốn mùa ở Bắc Kinh",
      body:
        "Bắc Kinh có bốn mùa rất rõ. Mùa xuân ngắn, hay có gió và bão cát. Mùa hè nóng, mưa nhiều vào tháng 7–8. Mùa thu (tháng 9–10) trời trong, mát, lá đỏ lá vàng khắp nơi – được xem là mùa đẹp nhất. Mùa đông lạnh và khô, có thể xuống −10 °C, nhưng trong nhà có hệ thống sưởi chung nên rất ấm.",
    },
  },
];
