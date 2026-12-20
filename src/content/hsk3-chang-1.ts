import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

/*
 * HSK 3 theo chuẩn HSK 3.0 · Chặng 7 (bài 1–6 của giáo trình 《新HSK教程 3》, số 31–36 trên lộ trình).
 * Mỗi bài khớp bộ từ và điểm ngữ pháp của bài cùng số trong giáo trình (xem docs/hsk-3.0/tu-vung-hsk3.md).
 * Hội thoại, ví dụ, giải thích do khoá học tự viết. Câu chỉ dùng từ đã học đến bài đó (content:check kiểm tra).
 * Nhân vật: Lan (阮兰), em gái Nguyệt (阮月), Minh (王明), Tiểu Lý (小李), cô Lý (李老师).
 */

export const hsk3Chang1: HskLesson[] = [
  /* ============================== BÀI 1 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-1-don-san-bay",
    number: 31,
    hsk3: { level: 3, lesson: 1 },
    title: "Đón ở sân bay",
    titleZh: "你看上去很年轻",
    titlePinyin: "Nǐ kàn shàngqu hěn niánqīng",
    description: "Ra sân bay đón người quen: tả ngoại hình (tóc, chiều cao, gầy), nói “trông có vẻ” với 看上去 / 看起来, xếp nhiều định ngữ trước danh từ, xử lý khi mất hộ chiếu.",
    goals: ["Tả ngoại hình: 头发很短, 身高一米六, 很瘦", "Trông có vẻ: 看上去 / 看起来", "Xếp nhiều định ngữ: 我妹妹的那个红色的箱子"],
    icon: "照",
    words: [
      w("年轻", "niánqīng", "niên khinh", "trẻ", {
        pos: "tính từ",
        note: "年 = tuổi, 轻 = nhẹ: tuổi còn nhẹ, trẻ.",
        example: s("她看上去很年轻。", "Tā kàn shàngqu hěn niánqīng.", "Cô ấy trông rất trẻ."),
      }),
      w("头发", "tóufa", "đầu phát", "tóc", {
        pos: "danh từ",
        note: "头 = đầu, 发 = tóc (như “phát” trong “tóc tai, râu phát”).",
        example: s("她的头发很长。", "Tā de tóufa hěn cháng.", "Tóc cô ấy rất dài."),
      }),
      w("短", "duǎn", "đoản", "ngắn", {
        pos: "tính từ",
        note: "“Đoản” như “đoản mệnh”. Trái nghĩa với 长 (dài).",
        example: s("我的头发很短。", "Wǒ de tóufa hěn duǎn.", "Tóc tôi rất ngắn."),
      }),
      w("身高", "shēngāo", "thân cao", "chiều cao (cơ thể)", {
        pos: "danh từ",
        note: "身高一米七 = cao 1 mét 70.",
        example: s("他身高一米八。", "Tā shēngāo yì mǐ bā.", "Anh ấy cao 1 mét 80."),
      }),
      w("米", "mǐ", "mễ", "mét; gạo", {
        pos: "lượng từ / danh từ",
        note: "Đã gặp trong 米饭 (cơm gạo). Ở đây là đơn vị mét: 一米六 = 1 mét 60.",
        example: s("这个箱子长一米。", "Zhège xiāngzi cháng yì mǐ.", "Cái va li này dài một mét."),
      }),
      w("瘦", "shòu", "sấu", "gầy", {
        pos: "tính từ",
        note: "Trái nghĩa với 胖 (béo). Quần áo 瘦 = chật.",
        example: s("你妹妹很瘦。", "Nǐ mèimei hěn shòu.", "Em gái bạn rất gầy."),
      }),
      { ...w("长", "zhǎng", "trưởng", "lớn lên; mọc; trông (như thế nào)", {
        pos: "động từ",
        note: "Khác 长 cháng (dài). 长大 = lớn lên, 长什么样 = trông thế nào.",
        example: s("她妹妹长什么样？", "Tā mèimei zhǎng shénme yàng?", "Em gái cô ấy trông thế nào?"),
      }), id: "w-长-zhang" },
      w("像", "xiàng", "tượng", "giống", {
        pos: "động từ",
        note: "Đã gặp trong 好像. A 像 B = A giống B.",
        example: s("你很像你姐姐。", "Nǐ hěn xiàng nǐ jiějie.", "Bạn rất giống chị bạn."),
      }),
      w("照片", "zhàopiàn", "chiếu phiến", "ảnh, tấm ảnh", {
        pos: "danh từ",
        note: "照 = chiếu, chụp; 片 = tấm. 一张照片 = một tấm ảnh.",
        example: s("这是我家人的照片。", "Zhè shì wǒ jiārén de zhàopiàn.", "Đây là ảnh gia đình tôi."),
      }),
      w("中间", "zhōngjiān", "trung gian", "ở giữa", {
        pos: "danh từ",
        note: "“Trung gian” – ở giữa.",
        example: s("中间那个人是我妹妹。", "Zhōngjiān nàge rén shì wǒ mèimei.", "Người ở giữa là em gái tôi."),
      }),
      w("带", "dài", "đới", "mang theo; dẫn", {
        pos: "động từ",
        note: "带 + đồ vật = mang theo; 带 + người = dẫn ai đi.",
        example: s("你带照片了吗？", "Nǐ dài zhàopiàn le ma?", "Bạn có mang ảnh không?"),
      }),
      w("以为", "yǐwéi", "dĩ vi", "tưởng (là)", {
        pos: "động từ",
        note: "Thường dùng khi điều mình nghĩ hoá ra SAI: 我以为你不来了 = tôi cứ tưởng bạn không đến.",
        example: s("我以为你不会说中文。", "Wǒ yǐwéi nǐ bú huì shuō Zhōngwén.", "Tôi cứ tưởng bạn không biết nói tiếng Trung."),
      }),
      w("护照", "hùzhào", "hộ chiếu", "hộ chiếu", {
        pos: "danh từ",
        note: "“Hộ chiếu” – giống hệt tiếng Việt.",
        example: s("请给我看一下你的护照。", "Qǐng gěi wǒ kàn yíxià nǐ de hùzhào.", "Cho tôi xem hộ chiếu của bạn."),
      }),
      w("不见", "bújiàn", "bất kiến", "mất, không thấy đâu", {
        pos: "động từ",
        note: "Thường nói …不见了 = … biến mất rồi.",
        example: s("我的手机不见了！", "Wǒ de shǒujī bújiàn le!", "Điện thoại của tôi không thấy đâu nữa!"),
      }),
      w("丢", "diū", "đâu", "đánh mất, làm rơi", {
        pos: "động từ",
        note: "丢了 = mất rồi. 别丢了 = đừng làm mất nhé.",
        example: s("我丢了一个箱子。", "Wǒ diū le yí ge xiāngzi.", "Tôi bị mất một cái va li."),
      }),
      w("着急", "zháojí", "trước cấp", "sốt ruột, cuống", {
        pos: "tính từ",
        note: "着 ở đây đọc zháo. 别着急 = đừng cuống, bình tĩnh.",
        example: s("别着急，我们一起找。", "Bié zháojí, wǒmen yìqǐ zhǎo.", "Đừng cuống, mình cùng tìm."),
      }),
      w("行李", "xíngli", "hành lý", "hành lý", {
        pos: "danh từ",
        note: "“Hành lý” – giống hệt tiếng Việt.",
        example: s("你的行李多吗？", "Nǐ de xíngli duō ma?", "Hành lý của bạn có nhiều không?"),
      }),
      w("箱子", "xiāngzi", "tương tử", "va li, cái thùng, hòm", {
        pos: "danh từ",
        note: "行李箱 = va li.",
        example: s("这个箱子是你的吗？", "Zhège xiāngzi shì nǐ de ma?", "Cái va li này của bạn à?"),
      }),
      w("发现", "fāxiàn", "phát hiện", "phát hiện, nhận ra", {
        pos: "động từ",
        note: "“Phát hiện” – giống tiếng Việt, nhưng dùng cả cho việc nhỏ hằng ngày: 我发现…= tôi nhận ra….",
        example: s("我发现护照在箱子里面。", "Wǒ fāxiàn hùzhào zài xiāngzi lǐmian.", "Tôi phát hiện hộ chiếu ở trong va li."),
      }),
      w("服务台", "fúwùtái", "phục vụ đài", "quầy dịch vụ, quầy lễ tân", {
        pos: "danh từ",
        note: "服务 = phục vụ, 台 = quầy.",
        example: s("你可以去服务台问问。", "Nǐ kěyǐ qù fúwùtái wènwen.", "Bạn có thể ra quầy dịch vụ hỏi thử."),
      }),
      w("重要", "zhòngyào", "trọng yếu", "quan trọng", {
        pos: "tính từ",
        note: "“Trọng yếu” – quan trọng.",
        example: s("护照很重要。", "Hùzhào hěn zhòngyào.", "Hộ chiếu rất quan trọng."),
      }),
      w("应该", "yīnggāi", "ưng cai", "nên, phải", {
        pos: "động từ năng nguyện",
        note: "应该 + động từ = nên làm gì. 不应该 = không nên.",
        example: s("你应该早点儿休息。", "Nǐ yīnggāi zǎo diǎnr xiūxi.", "Bạn nên nghỉ sớm một chút."),
      }),
      w("号码", "hàomǎ", "hiệu mã", "số (điện thoại, phòng…)", {
        pos: "danh từ",
        note: "手机号码 = số điện thoại di động.",
        example: s("你的手机号码是多少？", "Nǐ de shǒujī hàomǎ shì duōshao?", "Số điện thoại của bạn là bao nhiêu?"),
      }),
      w("帮助", "bāngzhù", "bang trợ", "giúp đỡ; sự giúp đỡ", {
        pos: "động từ / danh từ",
        note: "“Trợ” như “hỗ trợ”. 谢谢你的帮助 = cảm ơn bạn đã giúp đỡ.",
        example: s("谢谢你们的帮助！", "Xièxie nǐmen de bāngzhù!", "Cảm ơn các bạn đã giúp đỡ!"),
      }),
    ],
    dialogues: [
      {
        title: "Đợi ở sân bay",
        scene: "Lan trở lại Bắc Kinh cùng em gái. Minh và Tiểu Lý ra sân bay đón.",
        lines: [
          l("Tiểu Lý", "阮兰的飞机几点到？", "Ruǎn Lán de fēijī jǐ diǎn dào?", "Máy bay của Lan mấy giờ đến?"),
          l("Minh", "下午三点。我们早到了半个小时。", "Xiàwǔ sān diǎn. Wǒmen zǎo dào le bàn ge xiǎoshí.", "Ba giờ chiều. Bọn mình đến sớm nửa tiếng."),
          l("Tiểu Lý", "你看，那个人看上去很像阮兰！", "Nǐ kàn, nàge rén kàn shàngqu hěn xiàng Ruǎn Lán!", "Cậu nhìn kìa, người kia trông giống Lan lắm!"),
          l("Minh", "不是。阮兰的头发比她短。", "Bú shì. Ruǎn Lán de tóufa bǐ tā duǎn.", "Không phải. Tóc Lan ngắn hơn cô ấy."),
          l("Tiểu Lý", "阮兰的妹妹长什么样？", "Ruǎn Lán de mèimei zhǎng shénme yàng?", "Em gái Lan trông thế nào?"),
          l("Minh", "我也没见过。你看这个照片，中间那个很瘦的女孩儿就是她。", "Wǒ yě méi jiànguo. Nǐ kàn zhège zhàopiàn, zhōngjiān nàge hěn shòu de nǚháir jiù shì tā.", "Mình cũng chưa gặp. Cậu xem ảnh này, cô bé rất gầy ở giữa chính là em ấy."),
        ],
      },
      {
        title: "Gặp nhau",
        scene: "Lan và Nguyệt đẩy va li ra cửa.",
        lines: [
          l("Lan", "王明！小李！我们在这儿！", "Wáng Míng! Xiǎo Lǐ! Wǒmen zài zhèr!", "Minh ơi! Tiểu Lý ơi! Bọn mình ở đây!"),
          l("Minh", "你们好！这是你妹妹吧？她看起来很年轻。", "Nǐmen hǎo! Zhè shì nǐ mèimei ba? Tā kàn qǐlai hěn niánqīng.", "Chào hai bạn! Đây là em gái bạn nhỉ? Trông em ấy trẻ quá."),
          l("Nguyệt", "你们好，我叫阮月。我姐姐经常说起你们。", "Nǐmen hǎo, wǒ jiào Ruǎn Yuè. Wǒ jiějie jīngcháng shuō qǐ nǐmen.", "Chào các anh, em tên Nguyệt. Chị em hay kể về các anh lắm."),
          l("Tiểu Lý", "你的中文说得真好！我以为你不会说中文。", "Nǐ de Zhōngwén shuō de zhēn hǎo! Wǒ yǐwéi nǐ bú huì shuō Zhōngwén.", "Em nói tiếng Trung giỏi thật! Anh cứ tưởng em không biết nói tiếng Trung."),
          l("Nguyệt", "我学了一年了，还说得不太好。", "Wǒ xué le yì nián le, hái shuō de bú tài hǎo.", "Em học được một năm rồi, nói vẫn chưa giỏi lắm."),
        ],
      },
      {
        title: "Hộ chiếu đâu rồi?",
        scene: "Vừa định đi, Nguyệt hốt hoảng.",
        lines: [
          l("Nguyệt", "姐姐，我的护照不见了！", "Jiějie, wǒ de hùzhào bújiàn le!", "Chị ơi, hộ chiếu của em không thấy đâu rồi!"),
          l("Lan", "别着急。你是不是忘在飞机上了？", "Bié zháojí. Nǐ shì bu shì wàng zài fēijī shang le?", "Đừng cuống. Có phải em để quên trên máy bay không?"),
          l("Minh", "要不要去服务台问问？", "Yào bu yào qù fúwùtái wènwen?", "Có cần ra quầy dịch vụ hỏi thử không?"),
          l("Nguyệt", "等一下……我发现了！在我的行李中间，在这个箱子里面。", "Děng yíxià…… wǒ fāxiàn le! Zài wǒ de xíngli zhōngjiān, zài zhège xiāngzi lǐmian.", "Đợi chút… em thấy rồi! Ở giữa đống hành lý, trong cái va li này."),
          l("Lan", "护照很重要，你应该带好，别丢了。", "Hùzhào hěn zhòngyào, nǐ yīnggāi dài hǎo, bié diū le.", "Hộ chiếu rất quan trọng, em phải cầm cẩn thận, đừng làm mất."),
          l("Nguyệt", "知道了。谢谢你们的帮助！", "Zhīdào le. Xièxie nǐmen de bāngzhù!", "Em biết rồi. Cảm ơn mọi người đã giúp!"),
        ],
      },
    ],
    grammar: [
      {
        title: "看上去 / 看起来: trông có vẻ",
        pattern: "Chủ ngữ + 看上去 / 看起来 + Tính từ / Cụm động từ",
        explanation:
          "Dùng để nói ấn tượng khi nhìn thấy (hoặc cảm nhận) ai, cái gì: 她看上去很年轻 (cô ấy trông rất trẻ). Hai cách nói nghĩa như nhau.",
        compareVi: "Giống “trông có vẻ…”, “nhìn thì…” trong tiếng Việt.",
        examples: [
          s("她看上去很年轻。", "Tā kàn shàngqu hěn niánqīng.", "Cô ấy trông rất trẻ."),
          s("这个箱子看起来很重。", "Zhège xiāngzi kàn qǐlai hěn zhòng.", "Cái va li này trông nặng lắm."),
          s("你看起来有点儿累。", "Nǐ kàn qǐlai yǒudiǎnr lèi.", "Trông bạn hơi mệt."),
        ],
      },
      {
        title: "Đại từ nghi vấn dùng không để hỏi (1): cái gì đó, ở đâu đó",
        pattern: "什么 / 哪儿 / 谁 trong câu trần thuật",
        explanation:
          "什么, 哪儿, 谁 không phải lúc nào cũng để hỏi. Trong câu trần thuật, chúng chỉ một thứ, một nơi, một người không xác định: 我想吃点儿什么 (tôi muốn ăn chút gì đó), 我好像在哪儿见过她 (hình như tôi đã gặp cô ấy ở đâu đó).",
        compareVi: "Giống “gì đó”, “đâu đó”, “ai đó” trong tiếng Việt. Câu không có dấu hỏi.",
        examples: [
          s("我想吃点儿什么。", "Wǒ xiǎng chī diǎnr shénme.", "Tôi muốn ăn chút gì đó."),
          s("我好像在哪儿见过她。", "Wǒ hǎoxiàng zài nǎr jiànguo tā.", "Hình như tôi đã gặp cô ấy ở đâu đó."),
          s("外面好像有谁在叫你。", "Wàimian hǎoxiàng yǒu shéi zài jiào nǐ.", "Bên ngoài hình như có ai đó đang gọi bạn."),
        ],
      },
      {
        title: "Nhiều định ngữ trước một danh từ",
        pattern: "Sở hữu (我的) + Chỉ định, số lượng (那个) + Cụm động từ / tính từ (很瘦的) + Danh từ",
        explanation:
          "Khi có nhiều thành phần bổ nghĩa, thứ tự thường là: của ai → này/kia + lượng từ → miêu tả → danh từ. Ví dụ 我妹妹的那个红色的箱子 (cái va li màu đỏ đó của em gái tôi).",
        compareVi: "Tiếng Việt đặt gần như ngược lại: “cái va li – màu đỏ – đó – của em gái tôi”. Tiếng Trung đọc từ “của ai” vào đến danh từ.",
        examples: [
          s("这是我妹妹的那个红色的箱子。", "Zhè shì wǒ mèimei de nàge hóngsè de xiāngzi.", "Đây là cái va li màu đỏ đó của em gái tôi."),
          s("中间那个头发很短的女孩儿是我妹妹。", "Zhōngjiān nàge tóufa hěn duǎn de nǚháir shì wǒ mèimei.", "Cô bé tóc ngắn ở giữa là em gái tôi."),
          s("他是我们学校新来的老师。", "Tā shì wǒmen xuéxiào xīn lái de lǎoshī.", "Anh ấy là thầy giáo mới đến của trường chúng tôi."),
        ],
      },
    ],
    characters: [
      c("带", "dài", "đới", "mang; dải", "Chiếc dải thắt lưng có buộc khăn (巾) – đeo, mang theo bên mình.", "卅 + 冖 + 巾 (cân – khăn)"),
      c("短", "duǎn", "đoản", "ngắn", "Mũi tên (矢) chỉ dài bằng hạt đậu (豆) – ngắn.", "矢 (thỉ – mũi tên) + 豆 (đậu)"),
      c("瘦", "shòu", "sấu", "gầy", "Ốm (疒) lâu như ông lão (叟) – gầy gò.", "疒 (nạch – bệnh) + 叟 (tẩu – ông già)"),
      c("照", "zhào", "chiếu", "soi, chiếu; chụp", "Ánh sáng (昭) cùng lửa (灬) – soi chiếu, chụp ảnh.", "昭 (chiêu – sáng) + 灬 (hoả)"),
      c("箱", "xiāng", "tương", "hòm, thùng", "Cái hòm đan bằng tre (⺮); 相 gợi âm xiāng.", "⺮ (trúc) + 相 (tương)"),
    ],
    arrange: [
      { vi: "Cô ấy trông rất trẻ.", tokens: ["她", "看上去", "很", "年轻"], pinyin: "Tā kàn shàngqu hěn niánqīng." },
      { vi: "Tôi cứ tưởng bạn không biết nói tiếng Trung.", tokens: ["我", "以为", "你", "不会", "说中文"], pinyin: "Wǒ yǐwéi nǐ bú huì shuō Zhōngwén." },
      { vi: "Cô bé tóc ngắn ở giữa là em gái tôi.", tokens: ["中间那个", "头发很短的", "女孩儿", "是我妹妹"], pinyin: "Zhōngjiān nàge tóufa hěn duǎn de nǚháir shì wǒ mèimei." },
    ],
    culture: {
      title: "Vừa xuống sân bay Trung Quốc",
      body:
        "Ở Trung Quốc gần như mọi thứ đều trả bằng điện thoại (WeChat Pay, Alipay), nên việc đầu tiên khi đến nơi là có sim và mạng. Ra khỏi sân bay, nên xếp hàng ở điểm taxi chính thức hoặc gọi xe qua ứng dụng. Hộ chiếu cần mang theo khi làm thủ tục khách sạn, mua vé tàu, mở thẻ ngân hàng.",
    },
  },

  /* ============================== BÀI 2 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-2-di-an",
    number: 32,
    hsk3: { level: 3, lesson: 2 },
    title: "Muốn ăn gì cứ gọi",
    titleZh: "我又饿又渴",
    titlePinyin: "Wǒ yòu è yòu kě",
    description: "Đi ăn nhà hàng và gọi đồ ăn giao tận nơi: vừa… vừa… với 又……又……, “gì cũng…” với 什么都, “muốn gì gọi nấy” với cặp đại từ nghi vấn.",
    goals: ["Vừa… vừa…: 又饿又渴, 又便宜又好吃", "Gì cũng, ai cũng: 我什么都想尝尝", "Muốn gì gọi nấy: 想吃什么就点什么"],
    icon: "饿",
    words: [
      w("饿", "è", "ngạ", "đói", {
        pos: "tính từ",
        note: "“Ngạ” như “ngạ quỷ” (quỷ đói).",
        example: s("我饿了。", "Wǒ è le.", "Tôi đói rồi."),
      }),
      w("渴", "kě", "khát", "khát", {
        pos: "tính từ",
        note: "“Khát” – giống hệt tiếng Việt.",
        example: s("你渴不渴？", "Nǐ kě bu kě?", "Bạn có khát không?"),
      }),
      w("又", "yòu", "hựu", "lại; vừa… vừa…", {
        pos: "phó từ",
        note: "又……又…… = vừa… vừa…; 又 + động từ = lại (việc đã lặp lại).",
        example: s("他又来了。", "Tā yòu lái le.", "Anh ấy lại đến rồi."),
      }),
      w("马上", "mǎshàng", "mã thượng", "ngay, lập tức", {
        pos: "phó từ",
        note: "Nghĩa đen “trên lưng ngựa” → ngay lập tức.",
        example: s("我马上来！", "Wǒ mǎshàng lái!", "Tôi tới ngay!"),
      }),
      w("好久", "hǎojiǔ", "hảo cửu", "lâu lắm, rất lâu", {
        pos: "tính từ",
        note: "好久不见！ = Lâu lắm không gặp!",
        example: s("好久不见！", "Hǎojiǔ bú jiàn!", "Lâu lắm không gặp!"),
      }),
      w("客气", "kèqi", "khách khí", "khách sáo", {
        pos: "tính từ",
        note: "Giống hệt “khách khí” trong tiếng Việt. 别客气 = đừng khách sáo.",
        example: s("你别客气。", "Nǐ bié kèqi.", "Bạn đừng khách sáo."),
      }),
      w("热情", "rèqíng", "nhiệt tình", "nhiệt tình, nồng hậu", {
        pos: "tính từ",
        note: "“Nhiệt tình” – giống hệt tiếng Việt.",
        example: s("这里的人很热情。", "Zhèli de rén hěn rèqíng.", "Người ở đây rất nhiệt tình."),
      }),
      w("菜单", "càidān", "thái đơn", "thực đơn", {
        pos: "danh từ",
        note: "菜 = món ăn, 单 = tờ, danh sách.",
        example: s("请给我看看菜单。", "Qǐng gěi wǒ kànkan càidān.", "Cho tôi xem thực đơn."),
      }),
      w("服务", "fúwù", "phục vụ", "phục vụ; sự phục vụ", {
        pos: "động từ / danh từ",
        note: "Đã gặp trong 服务员. 服务很好 = phục vụ tốt.",
        example: s("这家饭馆的服务很好。", "Zhè jiā fànguǎn de fúwù hěn hǎo.", "Quán này phục vụ rất tốt."),
      }),
      w("员", "yuán", "viên", "nhân viên, thành viên", {
        pos: "danh từ",
        note: "Hậu tố chỉ người làm việc: 服务员, 售货员.",
        example: s("他是这家店的服务员。", "Tā shì zhè jiā diàn de fúwùyuán.", "Anh ấy là nhân viên phục vụ của quán này."),
      }),
      w("尝", "cháng", "thường", "nếm, ăn thử", {
        pos: "động từ",
        note: "尝尝 / 尝一下 = nếm thử.",
        example: s("你尝尝这个菜。", "Nǐ chángchang zhège cài.", "Bạn nếm thử món này đi."),
      }),
      w("鸡", "jī", "kê", "gà", {
        pos: "danh từ",
        note: "Đã gặp trong 鸡蛋. 鸡肉 = thịt gà.",
        example: s("我想吃鸡。", "Wǒ xiǎng chī jī.", "Tôi muốn ăn gà."),
      }),
      w("简单", "jiǎndān", "giản đơn", "đơn giản", {
        pos: "tính từ",
        note: "“Giản đơn” – giống tiếng Việt.",
        example: s("这个菜很简单。", "Zhège cài hěn jiǎndān.", "Món này rất đơn giản."),
      }),
      w("选", "xuǎn", "tuyển", "chọn", {
        pos: "động từ",
        note: "“Tuyển” như “tuyển chọn”.",
        example: s("你选一个吧。", "Nǐ xuǎn yí ge ba.", "Bạn chọn một cái đi."),
      }),
      w("饮料", "yǐnliào", "ẩm liệu", "đồ uống", {
        pos: "danh từ",
        note: "饮 ẩm = uống (như “ẩm thực”).",
        example: s("你们要什么饮料？", "Nǐmen yào shénme yǐnliào?", "Các bạn uống gì?"),
      }),
      w("双", "shuāng", "song", "đôi (lượng từ)", {
        pos: "lượng từ",
        note: "“Song” như “song song”. 一双筷子 = một đôi đũa.",
        example: s("请给我一双筷子。", "Qǐng gěi wǒ yì shuāng kuàizi.", "Cho tôi một đôi đũa."),
      }),
      w("筷子", "kuàizi", "khoái tử", "đũa", {
        pos: "danh từ",
        note: "Bộ ⺮ (tre): đũa làm từ tre.",
        example: s("你会用筷子吗？", "Nǐ huì yòng kuàizi ma?", "Bạn biết dùng đũa không?"),
      }),
      w("勺子", "sháozi", "chước tử", "cái thìa", {
        pos: "danh từ",
        note: "Ăn canh, ăn cơm rang người Trung Quốc hay dùng thìa.",
        example: s("请给我一个勺子。", "Qǐng gěi wǒ yí ge sháozi.", "Cho tôi một cái thìa."),
      }),
      w("碗", "wǎn", "uyển", "bát", {
        pos: "danh từ / lượng từ",
        note: "一碗米饭 = một bát cơm.",
        example: s("我要两碗米饭。", "Wǒ yào liǎng wǎn mǐfàn.", "Cho tôi hai bát cơm."),
      }),
      w("用", "yòng", "dụng", "dùng", {
        pos: "động từ",
        note: "“Dụng” như “sử dụng”.",
        example: s("我可以用你的手机吗？", "Wǒ kěyǐ yòng nǐ de shǒujī ma?", "Tôi dùng điện thoại của bạn được không?"),
      }),
      w("不用", "búyòng", "bất dụng", "không cần", {
        pos: "phó từ",
        note: "不用 + động từ = không cần làm gì. 不用谢 = không cần cảm ơn.",
        example: s("不用谢！", "Búyòng xiè!", "Không cần cảm ơn đâu!"),
      }),
      { ...w("只", "zhǐ", "chỉ", "chỉ", {
        pos: "phó từ",
        note: "Khác 只 zhī (lượng từ cho con vật, HSK 1). 只 + động từ = chỉ….",
        example: s("我只会用勺子。", "Wǒ zhǐ huì yòng sháozi.", "Tôi chỉ biết dùng thìa."),
      }), id: "w-只-chi" },
      w("张", "zhāng", "trương", "tờ, tấm (lượng từ cho vật mỏng, phẳng)", {
        pos: "lượng từ",
        note: "一张照片 (tấm ảnh), 一张桌子 (cái bàn), 一张票 (tấm vé).",
        example: s("我买了两张电影票。", "Wǒ mǎi le liǎng zhāng diànyǐng piào.", "Tôi mua hai vé xem phim."),
      }),
      w("记", "jì", "ký", "ghi; nhớ", {
        pos: "động từ",
        note: "Đã gặp trong 记得. 记一下 = ghi lại.",
        example: s("我记一下你的号码。", "Wǒ jì yíxià nǐ de hàomǎ.", "Để tôi ghi lại số của bạn."),
      }),
      w("外卖", "wàimài", "ngoại mại", "đồ ăn giao tận nơi", {
        pos: "danh từ",
        note: "叫外卖 / 点外卖 = gọi đồ ăn về.",
        example: s("我们叫外卖吧。", "Wǒmen jiào wàimài ba.", "Mình gọi đồ ăn về đi."),
      }),
      w("方便", "fāngbiàn", "phương tiện", "tiện, thuận tiện", {
        pos: "tính từ",
        note: "Bẫy: tiếng Việt “phương tiện” là danh từ (xe cộ…), còn 方便 là tính từ “tiện”.",
        example: s("叫外卖很方便。", "Jiào wàimài hěn fāngbiàn.", "Gọi đồ ăn về rất tiện."),
      }),
      w("方便面", "fāngbiànmiàn", "phương tiện diện", "mì ăn liền", {
        pos: "danh từ",
        note: "Nghĩa đen “mì tiện lợi”.",
        example: s("我不想吃方便面。", "Wǒ bù xiǎng chī fāngbiànmiàn.", "Tôi không muốn ăn mì ăn liền."),
      }),
    ],
    dialogues: [
      {
        title: "Đói rồi",
        scene: "Ra khỏi sân bay, cả nhóm đi ăn.",
        lines: [
          l("Nguyệt", "姐姐，我又饿又渴。", "Jiějie, wǒ yòu è yòu kě.", "Chị ơi, em vừa đói vừa khát."),
          l("Minh", "我们马上去吃饭。好久不见，今天我请客！", "Wǒmen mǎshàng qù chī fàn. Hǎojiǔ bú jiàn, jīntiān wǒ qǐngkè!", "Mình đi ăn ngay. Lâu lắm không gặp, hôm nay mình mời!"),
          l("Lan", "你别客气，我们自己给钱吧。", "Nǐ bié kèqi, wǒmen zìjǐ gěi qián ba.", "Bạn đừng khách sáo, bọn mình tự trả tiền."),
          l("Minh", "不用，不用！你们想吃什么就点什么。", "Búyòng, búyòng! Nǐmen xiǎng chī shénme jiù diǎn shénme.", "Không cần đâu! Các bạn muốn ăn gì cứ gọi nấy."),
        ],
      },
      {
        title: "Gọi món",
        scene: "Ở một quán ăn gần trường.",
        lines: [
          l("Phục vụ", "这是菜单，你们看看。", "Zhè shì càidān, nǐmen kànkan.", "Đây là thực đơn, mời anh chị xem."),
          l("Nguyệt", "我什么都想尝尝！", "Wǒ shénme dōu xiǎng chángchang!", "Món gì em cũng muốn nếm thử!"),
          l("Minh", "那我们要一个鸡，一个鱼，再要几个简单的菜。饮料你们选吧。", "Nà wǒmen yào yí ge jī, yí ge yú, zài yào jǐ ge jiǎndān de cài. Yǐnliào nǐmen xuǎn ba.", "Vậy mình gọi một món gà, một món cá, thêm vài món đơn giản. Đồ uống các bạn chọn nhé."),
          l("Nguyệt", "服务员，请给我一个勺子。我只会用勺子，不会用筷子。", "Fúwùyuán, qǐng gěi wǒ yí ge sháozi. Wǒ zhǐ huì yòng sháozi, bú huì yòng kuàizi.", "Anh ơi, cho em một cái thìa. Em chỉ biết dùng thìa, không biết dùng đũa."),
          l("Phục vụ", "好的，马上来。", "Hǎo de, mǎshàng lái.", "Vâng, có ngay."),
          l("Lan", "这里的服务员真热情，菜又便宜又好吃。", "Zhèli de fúwùyuán zhēn rèqíng, cài yòu piányi yòu hǎochī.", "Phục vụ ở đây nhiệt tình thật, đồ ăn vừa rẻ vừa ngon."),
        ],
      },
      {
        title: "Tối nay ăn gì?",
        scene: "Tối hôm sau, hai chị em ở nhà.",
        lines: [
          l("Nguyệt", "姐姐，晚上我们吃什么？", "Jiějie, wǎnshang wǒmen chī shénme?", "Chị ơi, tối nay mình ăn gì?"),
          l("Lan", "叫外卖吧，很方便。", "Jiào wàimài ba, hěn fāngbiàn.", "Gọi đồ ăn về đi, tiện lắm."),
          l("Nguyệt", "外卖有点儿贵，我们吃方便面吧。", "Wàimài yǒudiǎnr guì, wǒmen chī fāngbiànmiàn ba.", "Đồ ăn gọi về hơi đắt, mình ăn mì ăn liền đi."),
          l("Lan", "只吃方便面不好。你想吃什么就选什么，我记一下。", "Zhǐ chī fāngbiànmiàn bù hǎo. Nǐ xiǎng chī shénme jiù xuǎn shénme, wǒ jì yíxià.", "Chỉ ăn mì ăn liền không tốt đâu. Em muốn ăn gì cứ chọn, chị ghi lại."),
          l("Nguyệt", "那我要两碗面，一个鸡！", "Nà wǒ yào liǎng wǎn miàn, yí ge jī!", "Vậy em lấy hai bát mì, một con gà!"),
        ],
      },
    ],
    grammar: [
      {
        title: "又……又……: vừa… vừa…",
        pattern: "又 + Tính từ / Động từ + 又 + Tính từ / Động từ",
        explanation:
          "Nói hai đặc điểm hoặc hai trạng thái cùng có một lúc: 又饿又渴 (vừa đói vừa khát), 又便宜又好吃 (vừa rẻ vừa ngon). Hai vế thường cùng chiều: cùng tốt hoặc cùng xấu.",
        compareVi: "Giống hệt “vừa… vừa…” trong tiếng Việt.",
        examples: [
          s("我又饿又渴。", "Wǒ yòu è yòu kě.", "Tôi vừa đói vừa khát."),
          s("这个饭馆的菜又便宜又好吃。", "Zhège fànguǎn de cài yòu piányi yòu hǎochī.", "Món ở quán này vừa rẻ vừa ngon."),
          s("他又会唱歌又会跳舞。", "Tā yòu huì chàng gē yòu huì tiàowǔ.", "Anh ấy vừa biết hát vừa biết nhảy."),
        ],
      },
      {
        title: "Đại từ nghi vấn dùng không để hỏi (2): gì cũng, ai cũng, đâu cũng",
        pattern: "什么 / 谁 / 哪儿 + 都 / 也 + (不 / 没) + Động từ",
        explanation:
          "Đại từ nghi vấn đứng trước 都 / 也 chỉ TẤT CẢ, không trừ ai, cái gì: 我什么都想尝尝 (món gì tôi cũng muốn nếm), 谁都知道 (ai cũng biết). Câu phủ định: 我哪儿也不去 (tôi chẳng đi đâu cả).",
        compareVi: "Giống “gì cũng…”, “ai cũng…”, “chẳng… đâu cả”. Nhớ đặt 都 / 也 ngay sau đại từ.",
        examples: [
          s("我什么都想尝尝。", "Wǒ shénme dōu xiǎng chángchang.", "Món gì tôi cũng muốn nếm thử."),
          s("这件事谁都知道。", "Zhè jiàn shì shéi dōu zhīdào.", "Chuyện này ai cũng biết."),
          s("今天我哪儿也不去。", "Jīntiān wǒ nǎr yě bú qù.", "Hôm nay tôi chẳng đi đâu cả."),
        ],
      },
      {
        title: "Đại từ nghi vấn dùng không để hỏi (3): muốn gì gọi nấy",
        pattern: "… + Đại từ nghi vấn …，(…) 就 + … + cùng đại từ đó",
        explanation:
          "Cùng một đại từ nghi vấn xuất hiện ở hai vế, chỉ cùng một thứ: 想吃什么就点什么 (muốn ăn món gì thì gọi món đó), 谁先到谁买票 (ai đến trước thì người đó mua vé).",
        compareVi: "Giống “muốn gì gọi nấy”, “ai… người ấy…”, “đâu… đấy” trong tiếng Việt.",
        examples: [
          s("你们想吃什么就点什么。", "Nǐmen xiǎng chī shénme jiù diǎn shénme.", "Các bạn muốn ăn gì cứ gọi nấy."),
          s("谁先到谁买票。", "Shéi xiān dào shéi mǎi piào.", "Ai đến trước người đó mua vé."),
          s("哪儿近我们就去哪儿。", "Nǎr jìn wǒmen jiù qù nǎr.", "Chỗ nào gần thì mình đi chỗ đó."),
        ],
      },
    ],
    characters: [
      c("饿", "è", "ngạ", "đói", "“Tôi” (我) muốn ăn (饣) – đói rồi!", "饣 (thực – ăn) + 我 (ngã – tôi)"),
      c("渴", "kě", "khát", "khát", "Thèm nước (氵) – khát.", "氵 (thuỷ) + 曷 (hạt)"),
      c("筷", "kuài", "khoái", "đũa", "Đôi đũa bằng tre (⺮) giúp ăn nhanh (快).", "⺮ (trúc) + 快 (khoái – nhanh)"),
      c("碗", "wǎn", "uyển", "bát", "Chiếc bát ngày xưa làm bằng đá (石); 宛 gợi âm wǎn.", "石 (thạch – đá) + 宛 (uyển)"),
      c("用", "yòng", "dụng", "dùng", "Hình chiếc thùng gỗ có đai – đồ để dùng."),
    ],
    arrange: [
      { vi: "Tôi vừa đói vừa khát.", tokens: ["我", "又", "饿", "又", "渴"], pinyin: "Wǒ yòu è yòu kě." },
      { vi: "Món gì tôi cũng muốn nếm thử.", tokens: ["我", "什么", "都", "想", "尝尝"], pinyin: "Wǒ shénme dōu xiǎng chángchang." },
      { vi: "Các bạn muốn ăn gì cứ gọi nấy.", tokens: ["你们", "想吃什么", "就", "点什么"], pinyin: "Nǐmen xiǎng chī shénme jiù diǎn shénme." },
    ],
    culture: {
      title: "Văn hoá gọi đồ ăn",
      body:
        "Đồ ăn giao tận nơi (外卖) ở Trung Quốc rẻ và nhanh: chỉ cần mở ứng dụng, chọn món, 30 phút sau shipper đã gọi điện ở dưới nhà. Ở quán ăn, khách thường gọi to 服务员！ để gọi món hay xin thêm bát đũa. Khi chủ nhà nói 别客气, 多吃点儿！ (đừng khách sáo, ăn nhiều vào), cứ vui vẻ ăn thêm là được.",
    },
  },

  /* ============================== BÀI 3 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-3-chuyen-nha",
    number: 33,
    hsk3: { level: 3, lesson: 3 },
    title: "Chuyển nhà",
    titleZh: "我们搬家了",
    titlePinyin: "Wǒmen bānjiā le",
    description: "Tìm nhà, chuyển nhà, đi ngân hàng: khen “khá…” với 挺……的, nói mức độ với 累坏了 / 好多了, phân biệt 就 (sớm, nhanh) và 才 (muộn, chậm).",
    goals: ["Khen nhẹ: 挺好的, 挺大的", "Nói mức độ: 累坏了, 热得很", "就 hay 才: 九点就开门 / 九点才开门"],
    icon: "搬",
    words: [
      w("听说", "tīngshuō", "thính thuyết", "nghe nói", {
        pos: "động từ",
        note: "听说 + chuyện nghe được: 听说他回国了 = nghe nói anh ấy về nước rồi.",
        example: s("听说这个小区挺好的。", "Tīngshuō zhège xiǎoqū tǐng hǎo de.", "Nghe nói khu này khá tốt."),
      }),
      w("小区", "xiǎoqū", "tiểu khu", "khu dân cư, khu chung cư", {
        pos: "danh từ",
        note: "Khu nhà có tường bao, cổng, bảo vệ – kiểu nhà ở phổ biến nhất ở thành phố Trung Quốc.",
        example: s("我住在这个小区。", "Wǒ zhù zài zhège xiǎoqū.", "Tôi sống ở khu này."),
      }),
      w("挺", "tǐng", "đĩnh", "khá, rất", {
        pos: "phó từ",
        note: "Văn nói, thường đi với 的: 挺好的 = khá tốt.",
        example: s("这个房子挺大的。", "Zhège fángzi tǐng dà de.", "Căn nhà này khá rộng."),
      }),
      w("环境", "huánjìng", "hoàn cảnh", "môi trường, khung cảnh", {
        pos: "danh từ",
        note: "Bẫy: “hoàn cảnh” tiếng Việt là tình cảnh, còn 环境 là môi trường xung quanh.",
        example: s("这里的环境很好。", "Zhèli de huánjìng hěn hǎo.", "Môi trường ở đây rất tốt."),
      }),
      w("花园", "huāyuán", "hoa viên", "vườn hoa", {
        pos: "danh từ",
        note: "“Hoa viên” – vườn hoa.",
        example: s("小区里有一个花园。", "Xiǎoqū li yǒu yí ge huāyuán.", "Trong khu có một vườn hoa."),
      }),
      w("层", "céng", "tầng", "tầng", {
        pos: "lượng từ",
        note: "“Tầng” – giống tiếng Việt. 六层 = tầng sáu.",
        example: s("我家在六层。", "Wǒ jiā zài liù céng.", "Nhà tôi ở tầng sáu."),
      }),
      w("空调", "kōngtiáo", "không điều", "điều hoà", {
        pos: "danh từ",
        note: "Gọn của 空气调节器 (máy điều hoà không khí).",
        example: s("房间里有空调吗？", "Fángjiān li yǒu kōngtiáo ma?", "Trong phòng có điều hoà không?"),
      }),
      w("冰箱", "bīngxiāng", "băng tương", "tủ lạnh", {
        pos: "danh từ",
        note: "冰 = băng, đá; 箱 = thùng: “thùng đá”.",
        example: s("冰箱里有水果。", "Bīngxiāng li yǒu shuǐguǒ.", "Trong tủ lạnh có hoa quả."),
      }),
      w("洗衣机", "xǐyījī", "tẩy y cơ", "máy giặt", {
        pos: "danh từ",
        note: "洗衣 = giặt áo, 机 = máy.",
        example: s("这个洗衣机是新的。", "Zhège xǐyījī shì xīn de.", "Cái máy giặt này là đồ mới."),
      }),
      w("卫生间", "wèishēngjiān", "vệ sinh gian", "nhà vệ sinh, phòng tắm", {
        pos: "danh từ",
        note: "Như 洗手间, hay dùng cho nhà vệ sinh trong nhà.",
        example: s("卫生间在房间里面。", "Wèishēngjiān zài fángjiān lǐmian.", "Nhà vệ sinh ở trong phòng."),
      }),
      w("咱们", "zánmen", "ta môn", "chúng ta (gồm cả người nghe)", {
        pos: "đại từ",
        note: "咱们 luôn gồm cả người nghe; 我们 có thể không gồm.",
        example: s("咱们明天去看看吧。", "Zánmen míngtiān qù kànkan ba.", "Mai chúng mình đi xem thử nhé."),
      }),
      w("搬", "bān", "ban", "chuyển, khiêng", {
        pos: "động từ",
        note: "搬东西 = khiêng đồ, 搬走 = chuyển đi.",
        example: s("你帮我搬一下这个箱子。", "Nǐ bāng wǒ bān yíxià zhège xiāngzi.", "Bạn khiêng giúp mình cái thùng này."),
      }),
      w("搬家", "bānjiā", "ban gia", "chuyển nhà", {
        pos: "động từ",
        note: "Từ ly hợp: 搬了两次家.",
        example: s("我们下个星期搬家。", "Wǒmen xià ge xīngqī bānjiā.", "Tuần sau chúng tôi chuyển nhà."),
      }),
      w("才", "cái", "tài", "mới (muộn, chậm, khó)", {
        pos: "phó từ",
        note: "Ngược với 就: 十点才来 = mười giờ mới đến (muộn).",
        example: s("他十点才来。", "Tā shí diǎn cái lái.", "Mười giờ anh ấy mới đến."),
      }),
      w("打扫", "dǎsǎo", "đả tảo", "quét dọn", {
        pos: "động từ",
        note: "扫 tảo = quét. 打扫房间 = dọn phòng.",
        example: s("我已经打扫好了。", "Wǒ yǐjīng dǎsǎo hǎo le.", "Tôi dọn xong rồi."),
      }),
      w("灯", "dēng", "đăng", "đèn", {
        pos: "danh từ",
        note: "“Đăng” như “hải đăng”. 开灯 / 关灯 = bật / tắt đèn.",
        example: s("请开一下灯。", "Qǐng kāi yíxià dēng.", "Bật giúp đèn với."),
      }),
      w("关", "guān", "quan", "đóng, tắt", {
        pos: "động từ",
        note: "Ngược với 开: 关门 (đóng cửa), 关灯 (tắt đèn).",
        example: s("出门时别忘了关灯。", "Chūmén shí bié wàng le guān dēng.", "Ra khỏi nhà đừng quên tắt đèn."),
      }),
      w("需要", "xūyào", "nhu yếu", "cần", {
        pos: "động từ",
        note: "“Nhu yếu” như “nhu yếu phẩm”.",
        example: s("你需要帮助吗？", "Nǐ xūyào bāngzhù ma?", "Bạn có cần giúp không?"),
      }),
      w("银行", "yínháng", "ngân hàng", "ngân hàng", {
        pos: "danh từ",
        note: "“Ngân hàng” – giống hệt tiếng Việt. 行 ở đây đọc háng.",
        example: s("银行几点开门？", "Yínháng jǐ diǎn kāi mén?", "Ngân hàng mấy giờ mở cửa?"),
      }),
      w("办", "bàn", "biện", "làm, lo (thủ tục, việc)", {
        pos: "động từ",
        note: "办事 = làm việc, lo việc; 办卡 = làm thẻ.",
        example: s("我去银行办点儿事。", "Wǒ qù yínháng bàn diǎnr shì.", "Tôi ra ngân hàng làm chút việc."),
      }),
      w("信用卡", "xìnyòngkǎ", "tín dụng tạp", "thẻ tín dụng", {
        pos: "danh từ",
        note: "信用 = tín dụng, 卡 = thẻ.",
        example: s("可以用信用卡吗？", "Kěyǐ yòng xìnyòngkǎ ma?", "Trả bằng thẻ tín dụng được không?"),
      }),
      w("换", "huàn", "hoán", "đổi", {
        pos: "động từ",
        note: "“Hoán” như “hoán đổi”. 换钱 = đổi tiền.",
        example: s("我想换一点儿钱。", "Wǒ xiǎng huàn yìdiǎnr qián.", "Tôi muốn đổi một ít tiền."),
      }),
      { ...w("还", "huán", "hoàn", "trả (lại)", {
        pos: "động từ",
        note: "Khác 还 hái (còn, vẫn). 还钱 = trả tiền, 还书 = trả sách.",
        example: s("明天我还你钱。", "Míngtiān wǒ huán nǐ qián.", "Mai mình trả tiền bạn."),
      }), id: "w-还-huan" },
      w("纸", "zhǐ", "chỉ", "giấy", {
        pos: "danh từ",
        note: "一张纸 = một tờ giấy.",
        example: s("请给我一张纸。", "Qǐng gěi wǒ yì zhāng zhǐ.", "Cho tôi một tờ giấy."),
      }),
      w("初中", "chūzhōng", "sơ trung", "trung học cơ sở (cấp 2)", {
        pos: "danh từ",
        note: "初中 = cấp 2, 高中 = cấp 3.",
        example: s("我上初中的时候就想学中文。", "Wǒ shàng chūzhōng de shíhou jiù xiǎng xué Zhōngwén.", "Từ hồi học cấp 2 tôi đã muốn học tiếng Trung."),
      }),
    ],
    dialogues: [
      {
        title: "Tìm nhà",
        scene: "Lan và Nguyệt cần chỗ ở. Minh giới thiệu khu nhà của mình.",
        lines: [
          l("Lan", "听说你们小区挺好的，还有房子吗？", "Tīngshuō nǐmen xiǎoqū tǐng hǎo de, hái yǒu fángzi ma?", "Nghe nói khu nhà các bạn khá tốt, còn nhà trống không?"),
          l("Minh", "有。我们小区环境挺好，有花园，离地铁站也近。", "Yǒu. Wǒmen xiǎoqū huánjìng tǐng hǎo, yǒu huāyuán, lí dìtiě zhàn yě jìn.", "Có. Khu mình môi trường khá tốt, có vườn hoa, cũng gần ga tàu điện."),
          l("Nguyệt", "房子在几层？", "Fángzi zài jǐ céng?", "Nhà ở tầng mấy ạ?"),
          l("Minh", "六层。有空调、冰箱、洗衣机，卫生间也很大。", "Liù céng. Yǒu kōngtiáo, bīngxiāng, xǐyījī, wèishēngjiān yě hěn dà.", "Tầng sáu. Có điều hoà, tủ lạnh, máy giặt, nhà vệ sinh cũng rộng."),
          l("Lan", "太好了！咱们明天去看看吧。", "Tài hǎo le! Zánmen míngtiān qù kànkan ba.", "Tuyệt quá! Mai chúng mình đi xem nhé."),
        ],
      },
      {
        title: "Ngày chuyển nhà",
        scene: "Cuối tuần, Minh sang giúp hai chị em chuyển đồ.",
        lines: [
          l("Minh", "你们的东西真多！我们搬了两个小时才搬完。", "Nǐmen de dōngxi zhēn duō! Wǒmen bān le liǎng ge xiǎoshí cái bān wán.", "Đồ của các bạn nhiều thật! Bọn mình khiêng hai tiếng mới xong."),
          l("Nguyệt", "谢谢你帮我们搬家！你累坏了吧？", "Xièxie nǐ bāng wǒmen bānjiā! Nǐ lèi huài le ba?", "Cảm ơn anh giúp bọn em chuyển nhà! Anh mệt rã rời rồi nhỉ?"),
          l("Minh", "没事儿。房间我昨天已经打扫好了。", "Méi shìr. Fángjiān wǒ zuótiān yǐjīng dǎsǎo hǎo le.", "Không sao. Phòng thì hôm qua mình dọn xong rồi."),
          l("Lan", "这个灯怎么开？", "Zhège dēng zěnme kāi?", "Đèn này bật thế nào?"),
          l("Minh", "在门旁边。出门时别忘了关灯、关空调。", "Zài mén pángbiān. Chūmén shí bié wàng le guān dēng, guān kōngtiáo.", "Ở cạnh cửa. Ra khỏi nhà nhớ tắt đèn, tắt điều hoà."),
        ],
      },
      {
        title: "Ra ngân hàng",
        scene: "Sáng thứ Hai, Lan cần làm thẻ.",
        lines: [
          l("Lan", "我需要去银行办一张信用卡，还要换点儿钱。", "Wǒ xūyào qù yínháng bàn yì zhāng xìnyòngkǎ, hái yào huàn diǎnr qián.", "Mình cần ra ngân hàng làm một thẻ tín dụng, còn phải đổi ít tiền."),
          l("Minh", "银行九点才开门，现在八点，咱们等一会儿吧。", "Yínháng jiǔ diǎn cái kāi mén, xiànzài bā diǎn, zánmen děng yíhuìr ba.", "Chín giờ ngân hàng mới mở cửa, giờ mới tám giờ, mình đợi một lát nhé."),
          l("Lan", "好。换了钱，我就还你搬家的钱。", "Hǎo. Huàn le qián, wǒ jiù huán nǐ bānjiā de qián.", "Ừ. Đổi tiền xong mình trả bạn tiền chuyển nhà luôn."),
          l("Minh", "不用还了！", "Búyòng huán le!", "Không cần trả đâu!"),
          l("Nguyệt", "姐姐，我还需要买本子和纸。我上初中的时候就喜欢买本子。", "Jiějie, wǒ hái xūyào mǎi běnzi hé zhǐ. Wǒ shàng chūzhōng de shíhou jiù xǐhuan mǎi běnzi.", "Chị ơi, em còn cần mua vở với giấy. Từ hồi cấp 2 em đã thích mua vở rồi."),
        ],
      },
    ],
    grammar: [
      {
        title: "Phó từ mức độ 挺: khá, rất",
        pattern: "挺 + Tính từ / Động từ tâm lý + (的)",
        explanation:
          "挺 dùng trong văn nói, mức độ gần như 很 nhưng nhẹ nhàng, thân mật hơn, thường có 的 ở cuối: 挺好的 (khá tốt), 挺喜欢的 (khá thích).",
        compareVi: "Giống “khá”, “cũng được đấy” khi khen nhẹ nhàng.",
        examples: [
          s("这个小区挺好的。", "Zhège xiǎoqū tǐng hǎo de.", "Khu này khá tốt."),
          s("房子挺大的。", "Fángzi tǐng dà de.", "Căn nhà khá rộng."),
          s("他中文说得挺好的。", "Tā Zhōngwén shuō de tǐng hǎo de.", "Anh ấy nói tiếng Trung khá giỏi."),
        ],
      },
      {
        title: "Bổ ngữ mức độ (1): mệt rã rời, nóng lắm, đỡ nhiều rồi",
        pattern: "Tính từ / Động từ tâm lý + 得很 / 坏了 / 多了",
        explanation:
          "Đặt sau tính từ để nói mức độ rất cao: 热得很 (nóng lắm), 累坏了 (mệt rã rời), 饿坏了 (đói lả). 多了 khi so với trước: 我好多了 (tôi đỡ nhiều rồi). Còn có 极了 (cực kỳ): 好极了.",
        compareVi: "Giống “… lắm”, “… rã rời”, “… hơn nhiều rồi” đứng sau tính từ trong tiếng Việt.",
        examples: [
          s("今天热得很。", "Jīntiān rè de hěn.", "Hôm nay nóng lắm."),
          s("搬了一天家，我累坏了。", "Bān le yì tiān jiā, wǒ lèi huài le.", "Chuyển nhà cả ngày, tôi mệt rã rời."),
          s("吃了药，我好多了。", "Chī le yào, wǒ hǎo duō le.", "Uống thuốc xong tôi đỡ nhiều rồi."),
        ],
      },
      {
        title: "Phân biệt 就 và 才",
        pattern: "Thời gian / Số lượng + 就 + Động từ + 了 · Thời gian / Số lượng + 才 + Động từ",
        explanation:
          "就 cho biết sớm, nhanh, dễ hơn mong đợi và hay đi với 了: 八点就来了 (tám giờ đã đến rồi). 才 cho biết muộn, chậm, khó hơn mong đợi và KHÔNG dùng 了 ở cuối: 十点才来 (mười giờ mới đến).",
        compareVi: "就 giống “đã… rồi”, “là… rồi”; 才 giống “mới”. Ví dụ: hai tiếng mới khiêng xong → 两个小时才搬完.",
        examples: [
          s("他八点就来了。", "Tā bā diǎn jiù lái le.", "Tám giờ anh ấy đã đến rồi."),
          s("他十点才来。", "Tā shí diǎn cái lái.", "Mười giờ anh ấy mới đến."),
          s("我们搬了两个小时才搬完。", "Wǒmen bān le liǎng ge xiǎoshí cái bān wán.", "Chúng tôi khiêng hai tiếng mới xong."),
        ],
      },
    ],
    characters: [
      c("搬", "bān", "ban", "chuyển, khiêng", "Dùng tay (扌) chuyển đồ như chở thuyền (般).", "扌 (thủ – tay) + 般 (ban)"),
      c("灯", "dēng", "đăng", "đèn", "Ngọn lửa (火) cháy trên cây đinh (丁) – ngọn đèn.", "火 (hoả) + 丁 (đinh)"),
      c("换", "huàn", "hoán", "đổi", "Đưa tay (扌) trao qua đổi lại.", "扌 (thủ – tay) + 奂 (hoán)"),
      c("纸", "zhǐ", "chỉ", "giấy", "Giấy làm từ sợi (纟) xơ cây; 氏 gợi âm.", "纟 (mịch – sợi) + 氏 (thị)"),
      c("才", "cái", "tài", "mới; tài năng", "Mầm cây vừa nhú khỏi mặt đất – mới bắt đầu."),
    ],
    arrange: [
      { vi: "Khu này khá tốt.", tokens: ["这个小区", "挺", "好", "的"], pinyin: "Zhège xiǎoqū tǐng hǎo de." },
      { vi: "Mười giờ anh ấy mới đến.", tokens: ["他", "十点", "才", "来"], pinyin: "Tā shí diǎn cái lái." },
      { vi: "Ra khỏi nhà đừng quên tắt đèn.", tokens: ["出门时", "别忘了", "关灯"], pinyin: "Chūmén shí bié wàng le guān dēng." },
    ],
    culture: {
      title: "Sống trong “tiểu khu”",
      body:
        "Người thành phố Trung Quốc chủ yếu sống trong 小区: những khu chung cư có tường bao, cổng ra vào, bảo vệ, vườn hoa và chỗ tập thể dục. Tầng nhà đếm như Việt Nam (一层 là tầng trệt). Nhiều toà nhà kiêng số 4 vì 四 đọc gần 死 (chết), nên đôi khi không có tầng 4, 14.",
    },
  },
];
