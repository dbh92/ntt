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
    goals: ["Khen nhẹ: 挺好的, 挺大的", "Nói mức độ: 累坏了, 饿坏了, 好多了", "就 hay 才: 九点就开门 / 九点才开门"],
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
        title: "Bổ ngữ mức độ (1): mệt rã rời, đói lả, đỡ nhiều rồi",
        pattern: "Tính từ / Động từ tâm lý + 坏了 / 多了",
        explanation:
          "Đặt ngay sau tính từ để nói mức độ rất cao. 坏了 dùng cho cảm giác khó chịu hoặc cảm xúc mạnh: 累坏了 (mệt rã rời), 饿坏了 (đói lả), 高兴坏了 (mừng quýnh). 多了 khi so với trước: 我好多了 (tôi đỡ nhiều rồi). Cách nói 得很 học ở bài 5.",
        compareVi: "Giống “… rã rời”, “… lả”, “… hơn nhiều rồi” đứng sau tính từ trong tiếng Việt.",
        examples: [
          s("我饿坏了，咱们去吃饭吧。", "Wǒ è huài le, zánmen qù chī fàn ba.", "Mình đói lả rồi, đi ăn thôi."),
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

  /* ============================== BÀI 4 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-4-thao-nguyen",
    number: 34,
    hsk3: { level: 3, lesson: 4 },
    title: "Kỳ nghỉ trên thảo nguyên",
    titleZh: "草原上的假期",
    titlePinyin: "Cǎoyuán shang de jiàqī",
    description: "Đi chơi thảo nguyên trong kỳ nghỉ: máy bay trễ giờ, khách sạn đặc biệt, cưỡi ngựa. Phủ định hoàn toàn với 一……也不, so sánh 跟……(不)一样, “ngoài… ra” với 除了……以外.",
    goals: ["Phủ định hoàn toàn: 一点儿也不累, 一个人也没有", "So sánh: 跟别的都不一样, 跟北京一样冷", "Ngoài… ra: 除了骑马以外，还可以…"],
    icon: "马",
    words: [
      w("假期", "jiàqī", "giả kỳ", "kỳ nghỉ", {
        pos: "danh từ",
        note: "假 jià = nghỉ (放假), 期 = thời kỳ.",
        example: s("这个假期你想去哪儿？", "Zhège jiàqī nǐ xiǎng qù nǎr?", "Kỳ nghỉ này bạn muốn đi đâu?"),
      }),
      w("草原", "cǎoyuán", "thảo nguyên", "thảo nguyên, đồng cỏ", {
        pos: "danh từ",
        note: "“Thảo nguyên” – giống hệt tiếng Việt. Từ vượt chuẩn HSK 3.",
        example: s("草原上的天气特别好。", "Cǎoyuán shang de tiānqì tèbié hǎo.", "Thời tiết trên thảo nguyên đẹp lắm."),
      }),
      w("先", "xiān", "tiên", "trước (tiên)", {
        pos: "phó từ",
        note: "先……，再…… = trước tiên…, sau đó…. 你先走 = bạn đi trước đi.",
        example: s("我们先吃饭，再去宾馆。", "Wǒmen xiān chī fàn, zài qù bīnguǎn.", "Mình ăn cơm trước, rồi về khách sạn."),
      }),
      w("一直", "yìzhí", "nhất trực", "luôn, suốt; thẳng", {
        pos: "phó từ",
        note: "一直 + động từ = làm liên tục không ngừng. 一直往前走 = đi thẳng về phía trước.",
        example: s("我一直在等你。", "Wǒ yìzhí zài děng nǐ.", "Mình đợi bạn suốt."),
      }),
      w("晚点", "wǎndiǎn", "vãn điểm", "trễ giờ, chậm chuyến (tàu, xe, máy bay)", {
        pos: "động từ",
        note: "飞机晚点了 = máy bay bị trễ.",
        example: s("飞机晚点了一个小时。", "Fēijī wǎndiǎn le yí ge xiǎoshí.", "Máy bay trễ một tiếng."),
      }),
      w("起飞", "qǐfēi", "khởi phi", "cất cánh", {
        pos: "động từ",
        note: "起 = lên, 飞 = bay.",
        example: s("飞机几点起飞？", "Fēijī jǐ diǎn qǐfēi?", "Máy bay mấy giờ cất cánh?"),
      }),
      w("刻", "kè", "khắc", "khắc (15 phút)", {
        pos: "lượng từ",
        note: "一刻 = 15 phút, 三刻 = 45 phút. 两点一刻 = hai giờ mười lăm.",
        example: s("飞机三点一刻起飞。", "Fēijī sān diǎn yí kè qǐfēi.", "Máy bay cất cánh lúc ba giờ mười lăm."),
      }),
      w("久", "jiǔ", "cửu", "lâu", {
        pos: "tính từ",
        note: "Đã gặp trong 好久. 等了很久 = đợi rất lâu.",
        example: s("你等了多久？", "Nǐ děng le duō jiǔ?", "Bạn đợi bao lâu rồi?"),
      }),
      w("司机", "sījī", "tư cơ", "tài xế", {
        pos: "danh từ",
        note: "司 = trông coi, 机 = máy: người lái máy.",
        example: s("司机在机场外面等我们。", "Sījī zài jīchǎng wàimian děng wǒmen.", "Tài xế đợi chúng tôi ngoài sân bay."),
      }),
      w("欢迎", "huānyíng", "hoan nghênh", "chào mừng", {
        pos: "động từ",
        note: "“Hoan nghênh” – giống hệt tiếng Việt. 欢迎你们来！ = chào mừng các bạn đến!",
        example: s("欢迎你们来草原！", "Huānyíng nǐmen lái cǎoyuán!", "Chào mừng các bạn đến thảo nguyên!"),
      }),
      w("宾馆", "bīnguǎn", "tân quán", "khách sạn", {
        pos: "danh từ",
        note: "宾 tân = khách (như “tân khách”), 馆 quán = nhà: “nhà cho khách”.",
        example: s("我们住的宾馆很干净。", "Wǒmen zhù de bīnguǎn hěn gānjìng.", "Khách sạn chúng tôi ở rất sạch."),
      }),
      w("别的", "biéde", "biệt đích", "khác, cái khác", {
        pos: "đại từ",
        note: "别的 + danh từ = … khác: 别的地方 = nơi khác.",
        example: s("你还想去别的地方吗？", "Nǐ hái xiǎng qù biéde dìfang ma?", "Bạn còn muốn đi nơi khác không?"),
      }),
      w("一样", "yíyàng", "nhất dạng", "giống nhau, như nhau", {
        pos: "tính từ",
        note: "Đã gặp trong 跟……一样. 不一样 = khác nhau.",
        example: s("这儿跟北京不一样。", "Zhèr gēn Běijīng bù yíyàng.", "Ở đây khác Bắc Kinh."),
      }),
      w("特别", "tèbié", "đặc biệt", "đặc biệt; cực kỳ", {
        pos: "tính từ / phó từ",
        note: "“Đặc biệt” – giống tiếng Việt. Đứng trước tính từ = rất, cực kỳ: 特别好.",
        example: s("这家宾馆很特别。", "Zhè jiā bīnguǎn hěn tèbié.", "Khách sạn này rất đặc biệt."),
      }),
      w("干净", "gānjìng", "can tịnh", "sạch sẽ", {
        pos: "tính từ",
        note: "净 tịnh = sạch (như “thanh tịnh”).",
        example: s("房间很干净。", "Fángjiān hěn gānjìng.", "Phòng rất sạch."),
      }),
      w("满意", "mǎnyì", "mãn ý", "hài lòng", {
        pos: "tính từ",
        note: "满 mãn = đầy (như “mãn nguyện”), 意 = ý.",
        example: s("你对这个房间满意吗？", "Nǐ duì zhège fángjiān mǎnyì ma?", "Bạn có hài lòng với phòng này không?"),
      }),
      w("除了", "chúle", "trừ liễu", "ngoài, trừ", {
        pos: "giới từ",
        note: "除了……以外，还 / 也…… = ngoài… ra còn…; 除了……以外，都…… = trừ… ra thì đều….",
        example: s("除了我以外，大家都去了。", "Chúle wǒ yǐwài, dàjiā dōu qù le.", "Trừ tôi ra, mọi người đều đi rồi."),
      }),
      w("以外", "yǐwài", "dĩ ngoại", "ngoài (ra)", {
        pos: "danh từ phương vị",
        note: "Hay đi với 除了: 除了……以外.",
        example: s("除了中文以外，她还会说别的话。", "Chúle Zhōngwén yǐwài, tā hái huì shuō biéde huà.", "Ngoài tiếng Trung, cô ấy còn biết nói tiếng khác."),
      }),
      w("骑", "qí", "kỵ", "cưỡi, đạp (xe)", {
        pos: "động từ",
        note: "“Kỵ” như “kỵ binh”. 骑马 = cưỡi ngựa, 骑自行车 = đạp xe.",
        example: s("你会骑马吗？", "Nǐ huì qí mǎ ma?", "Bạn biết cưỡi ngựa không?"),
      }),
      w("马", "mǎ", "mã", "ngựa", {
        pos: "danh từ",
        note: "Đã gặp trong 马上. 一匹马 / 一只马.",
        example: s("草原上有很多马。", "Cǎoyuán shang yǒu hěn duō mǎ.", "Trên thảo nguyên có rất nhiều ngựa."),
      }),
      w("牛", "niú", "ngưu", "bò", {
        pos: "danh từ",
        note: "牛奶 = sữa bò. Khẩu ngữ: 太牛了！ = đỉnh quá!",
        example: s("那儿有很多牛。", "Nàr yǒu hěn duō niú.", "Ở đó có nhiều bò."),
      }),
      w("羊", "yáng", "dương", "dê, cừu", {
        pos: "danh từ",
        note: "羊肉 = thịt cừu / dê.",
        example: s("我想去看看羊。", "Wǒ xiǎng qù kànkan yáng.", "Mình muốn đi xem cừu."),
      }),
      w("海", "hǎi", "hải", "biển", {
        pos: "danh từ",
        note: "“Hải” như “hải sản”, 上海 = “trên biển”.",
        example: s("你去过海边吗？", "Nǐ qùguo hǎi biān ma?", "Bạn đi biển bao giờ chưa?"),
      }),
      w("月亮", "yuèliang", "nguyệt lượng", "mặt trăng", {
        pos: "danh từ",
        note: "月 = trăng, 亮 = sáng.",
        example: s("今天晚上的月亮真大。", "Jīntiān wǎnshang de yuèliang zhēn dà.", "Trăng tối nay to thật."),
      }),
      w("相机", "xiàngjī", "tướng cơ", "máy ảnh", {
        pos: "danh từ",
        note: "Gọn của 照相机. 相 ở đây đọc xiàng.",
        example: s("你带相机了吗？", "Nǐ dài xiàngjī le ma?", "Bạn mang máy ảnh không?"),
      }),
      w("一定", "yídìng", "nhất định", "nhất định, chắc chắn", {
        pos: "phó từ",
        note: "“Nhất định” – giống tiếng Việt. 一定要来！ = nhất định phải đến!",
        example: s("明天你一定要来。", "Míngtiān nǐ yídìng yào lái.", "Mai bạn nhất định phải đến."),
      }),
      w("主意", "zhǔyi", "chủ ý", "ý kiến, ý hay", {
        pos: "danh từ",
        note: "好主意！ = ý hay đấy! Từ vượt chuẩn HSK 3.",
        example: s("这是个好主意！", "Zhè shì ge hǎo zhǔyi!", "Ý hay đấy!"),
      }),
    ],
    dialogues: [
      {
        title: "Máy bay trễ giờ",
        scene: "Nghỉ lễ, Lan, Nguyệt và Minh bay đi thảo nguyên. Ở sân bay…",
        lines: [
          l("Nguyệt", "飞机怎么还不起飞？我们已经等了很久了。", "Fēijī zěnme hái bù qǐfēi? Wǒmen yǐjīng děng le hěn jiǔ le.", "Sao máy bay vẫn chưa cất cánh? Mình đợi lâu lắm rồi."),
          l("Minh", "飞机晚点了，三点一刻才能起飞。", "Fēijī wǎndiǎn le, sān diǎn yí kè cái néng qǐfēi.", "Máy bay trễ giờ, ba giờ mười lăm mới cất cánh được."),
          l("Lan", "别着急，我们先去喝点儿东西吧。", "Bié zháojí, wǒmen xiān qù hē diǎnr dōngxi ba.", "Đừng sốt ruột, mình đi uống chút gì trước đã."),
          l("Nguyệt", "好主意！你们带相机了吗？", "Hǎo zhǔyi! Nǐmen dài xiàngjī le ma?", "Ý hay! Mọi người mang máy ảnh không?"),
          l("Minh", "带了。到了草原，我们一定要多看看。", "Dài le. Dào le cǎoyuán, wǒmen yídìng yào duō kànkan.", "Mang rồi. Đến thảo nguyên mình nhất định phải ngắm cho thoả."),
        ],
      },
      {
        title: "Khách sạn đặc biệt",
        scene: "Tài xế đón cả nhóm ở sân bay, đưa về khách sạn.",
        lines: [
          l("Tài xế", "欢迎你们来草原！路上累不累？", "Huānyíng nǐmen lái cǎoyuán! Lùshang lèi bu lèi?", "Chào mừng các bạn đến thảo nguyên! Đi đường có mệt không?"),
          l("Lan", "一点儿也不累！这儿的天跟北京的天一点儿也不一样。", "Yìdiǎnr yě bú lèi! Zhèr de tiān gēn Běijīng de tiān yìdiǎnr yě bù yíyàng.", "Chẳng mệt chút nào! Bầu trời ở đây khác hẳn Bắc Kinh."),
          l("Tài xế", "到了。这家宾馆跟别的宾馆都不一样，房间在草原上。", "Dào le. Zhè jiā bīnguǎn gēn biéde bīnguǎn dōu bù yíyàng, fángjiān zài cǎoyuán shang.", "Đến rồi. Khách sạn này không giống khách sạn nào khác, phòng nằm ngay trên đồng cỏ."),
          l("Nguyệt", "太特别了！房间也很干净。", "Tài tèbié le! Fángjiān yě hěn gānjìng.", "Đặc biệt quá! Phòng cũng sạch nữa."),
          l("Minh", "你们满意吗？", "Nǐmen mǎnyì ma?", "Hai em hài lòng không?"),
          l("Lan", "非常满意！", "Fēicháng mǎnyì!", "Rất hài lòng!"),
        ],
      },
      {
        title: "Cưỡi ngựa",
        scene: "Sáng hôm sau, ra đồng cỏ.",
        lines: [
          l("Nguyệt", "这儿除了马以外，还有很多牛和羊。", "Zhèr chúle mǎ yǐwài, hái yǒu hěn duō niú hé yáng.", "Ở đây ngoài ngựa ra còn nhiều bò với cừu."),
          l("Minh", "你会骑马吗？", "Nǐ huì qí mǎ ma?", "Em biết cưỡi ngựa không?"),
          l("Nguyệt", "我一次也没骑过。", "Wǒ yí cì yě méi qíguo.", "Em chưa cưỡi lần nào."),
          l("Minh", "没关系，你跟我一起骑，我先教你。", "Méi guānxi, nǐ gēn wǒ yìqǐ qí, wǒ xiān jiāo nǐ.", "Không sao, em cưỡi cùng anh, anh dạy em trước."),
          l("Lan", "你们看，草原像绿色的海一样，我一直想来这儿！", "Nǐmen kàn, cǎoyuán xiàng lǜsè de hǎi yíyàng, wǒ yìzhí xiǎng lái zhèr!", "Nhìn kìa, đồng cỏ như biển xanh vậy, chị muốn đến đây lâu lắm rồi!"),
          l("Minh", "晚上的月亮更好看，你们一定要看看。", "Wǎnshang de yuèliang gèng hǎokàn, nǐmen yídìng yào kànkan.", "Trăng buổi tối còn đẹp hơn, hai em nhất định phải xem."),
        ],
      },
    ],
    grammar: [
      {
        title: "一……也 / 都 + 不 / 没……: không… chút nào",
        pattern: "一 + Lượng từ (+ Danh từ) + 也 / 都 + 不 / 没 + Động từ · 一点儿也不 + Tính từ",
        explanation:
          "Dùng để phủ định hoàn toàn, nhấn mạnh “không hề”: 一个人也没有 (không có lấy một người), 我一次也没去过 (tôi chưa đi lần nào). Khi vị ngữ là tính từ thì dùng 一点儿也 / 都 + 不: 一点儿也不累 (chẳng mệt chút nào).",
        compareVi: "Giống “không… lấy một…”, “chẳng… chút nào” trong tiếng Việt.",
        examples: [
          s("我一点儿也不累。", "Wǒ yìdiǎnr yě bú lèi.", "Tôi chẳng mệt chút nào."),
          s("我一次也没骑过马。", "Wǒ yí cì yě méi qíguo mǎ.", "Tôi chưa cưỡi ngựa lần nào."),
          s("教室里一个人也没有。", "Jiàoshì li yí ge rén yě méiyǒu.", "Trong lớp không có lấy một người."),
        ],
      },
      {
        title: "Câu so sánh (9): A 跟 B (不)一样 (+ tính từ)",
        pattern: "A + 跟 + B + (不) 一样 (+ Tính từ)",
        explanation:
          "Ôn lại cách so sánh giống – khác, giờ nói thêm về mặt nào: 这个房间跟那个房间一样大 (hai phòng rộng như nhau). Phủ định đặt 不 trước 一样: 这家宾馆跟别的都不一样 (khách sạn này không giống những nơi khác).",
        compareVi: "Giống “A giống B / A khác B”, “A … bằng B”. Chú ý: 不 đứng trước 一样, không đứng trước 跟.",
        examples: [
          s("这家宾馆跟别的都不一样。", "Zhè jiā bīnguǎn gēn biéde dōu bù yíyàng.", "Khách sạn này không giống những nơi khác."),
          s("这个房间跟那个房间一样大。", "Zhège fángjiān gēn nàge fángjiān yíyàng dà.", "Phòng này rộng bằng phòng kia."),
          s("这儿的晚上跟北京一样冷。", "Zhèr de wǎnshang gēn Běijīng yíyàng lěng.", "Buổi tối ở đây lạnh như Bắc Kinh."),
        ],
      },
      {
        title: "除了……(以外)，……都 / 还 / 也……: ngoài… ra",
        pattern: "除了 A (以外)，B 都…… (trừ A) · 除了 A (以外)，还 / 也 B (thêm B)",
        explanation:
          "Có hai nghĩa. Đi với 都: loại A ra, những cái còn lại đều thế: 除了我以外，大家都去了 (trừ tôi ra ai cũng đi). Đi với 还 / 也: ngoài A còn có thêm B: 除了马以外，还有牛和羊 (ngoài ngựa còn có bò và cừu).",
        compareVi: "Giống “trừ… ra” (với 都) và “ngoài… ra còn” (với 还 / 也).",
        examples: [
          s("除了我以外，大家都去了。", "Chúle wǒ yǐwài, dàjiā dōu qù le.", "Trừ tôi ra, mọi người đều đi rồi."),
          s("这儿除了马以外，还有很多牛和羊。", "Zhèr chúle mǎ yǐwài, hái yǒu hěn duō niú hé yáng.", "Ở đây ngoài ngựa ra còn nhiều bò và cừu."),
          s("除了跑步，我也喜欢游泳。", "Chúle pǎobù, wǒ yě xǐhuan yóuyǒng.", "Ngoài chạy bộ, tôi cũng thích bơi."),
        ],
      },
    ],
    characters: [
      c("马", "mǎ", "mã", "ngựa", "Hình con ngựa đứng nghiêng: đầu, bờm, bốn chân gộp thành một nét."),
      c("骑", "qí", "kỵ", "cưỡi", "Ngồi trên ngựa (马) trông lạ lùng (奇) – cưỡi ngựa.", "马 (mã – ngựa) + 奇 (kỳ)"),
      c("羊", "yáng", "dương", "dê, cừu", "Hình đầu con dê có hai sừng ở trên."),
      c("牛", "niú", "ngưu", "bò", "Hình đầu con bò có một sừng chĩa lên."),
      c("海", "hǎi", "hải", "biển", "Nước (氵) ở khắp mọi (每) nơi – biển.", "氵 (thuỷ) + 每 (mỗi)"),
    ],
    arrange: [
      { vi: "Tôi chẳng mệt chút nào.", tokens: ["我", "一点儿", "也", "不", "累"], pinyin: "Wǒ yìdiǎnr yě bú lèi." },
      { vi: "Khách sạn này không giống những nơi khác.", tokens: ["这家宾馆", "跟", "别的", "都", "不一样"], pinyin: "Zhè jiā bīnguǎn gēn biéde dōu bù yíyàng." },
      { vi: "Trừ tôi ra, mọi người đều đi rồi.", tokens: ["除了", "我", "以外", "大家", "都去了"], pinyin: "Chúle wǒ yǐwài, dàjiā dōu qù le." },
    ],
    culture: {
      title: "Thảo nguyên Nội Mông",
      body:
        "Thảo nguyên nổi tiếng nhất Trung Quốc nằm ở Nội Mông Cổ, cách Bắc Kinh chừng một giờ bay. Mùa đẹp nhất là tháng 7–8, khi cỏ xanh mướt. Du khách hay ngủ trong lều tròn của người Mông Cổ, cưỡi ngựa, ăn thịt cừu nướng và ngắm bầu trời đầy sao. Ban đêm trên thảo nguyên khá lạnh, nhớ mang thêm áo khoác.",
    },
  },

  /* ============================== BÀI 5 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-5-chup-anh",
    number: 35,
    hsk3: { level: 3, lesson: 5 },
    title: "Chụp ảnh và leo núi",
    titleZh: "爬山拍照",
    titlePinyin: "Pá shān pāizhào",
    description: "Nói về sở thích chụp ảnh, leo núi, nghe nhạc: mức độ với 得很, “tấm nào cũng” với lượng từ lặp lại (张张, 天天), câu tồn hiện “từ đâu đi tới mấy người”, và “làm xong… là…” với ……了……就…….",
    goals: ["Rất…: 好看得很, 累得很", "Cái nào cũng: 张张都好看, 天天锻炼", "Xong… là…: 下了课就去爬山"],
    icon: "山",
    words: [
      w("照相", "zhàoxiàng", "chiếu tướng", "chụp ảnh", {
        pos: "động từ",
        note: "Từ ly hợp: 照了一张相. Giống 拍照.",
        example: s("你喜欢照相吗？", "Nǐ xǐhuan zhàoxiàng ma?", "Bạn thích chụp ảnh không?"),
      }),
      w("拍照", "pāizhào", "phách chiếu", "chụp ảnh", {
        pos: "động từ",
        note: "拍 = vỗ, bấm (máy). Giới trẻ hay nói 拍照 hơn 照相.",
        example: s("这儿可以拍照吗？", "Zhèr kěyǐ pāizhào ma?", "Ở đây được chụp ảnh không?"),
      }),
      w("照", "zhào", "chiếu", "chụp (ảnh); soi", {
        pos: "động từ",
        note: "照一张 = chụp một tấm. 照镜子 = soi gương.",
        example: s("你给我们照一张吧。", "Nǐ gěi wǒmen zhào yì zhāng ba.", "Bạn chụp cho bọn mình một tấm nhé."),
      }),
      w("兴趣", "xìngqù", "hứng thú", "hứng thú, sở thích", {
        pos: "danh từ",
        note: "“Hứng thú” – giống tiếng Việt. 有兴趣 = có hứng thú.",
        example: s("你有什么兴趣？", "Nǐ yǒu shénme xìngqù?", "Bạn có sở thích gì?"),
      }),
      w("感兴趣", "gǎn xìngqù", "cảm hứng thú", "thích, quan tâm", {
        pos: "cụm động từ",
        note: "对 + việc gì + 感兴趣 = có hứng thú với việc gì.",
        example: s("我对拍照很感兴趣。", "Wǒ duì pāizhào hěn gǎn xìngqù.", "Tôi rất thích chụp ảnh."),
      }),
      w("比较", "bǐjiào", "tỉ giảo", "khá, tương đối; so sánh", {
        pos: "phó từ / động từ",
        note: "Đứng trước tính từ = khá: 比较好. Làm động từ = so sánh.",
        example: s("今天比较冷。", "Jīntiān bǐjiào lěng.", "Hôm nay khá lạnh."),
      }),
      w("水平", "shuǐpíng", "thuỷ bình", "trình độ", {
        pos: "danh từ",
        note: "Nghĩa đen “mặt nước phẳng” → mức, trình độ. 中文水平 = trình độ tiếng Trung.",
        example: s("你的中文水平很高。", "Nǐ de Zhōngwén shuǐpíng hěn gāo.", "Trình độ tiếng Trung của bạn cao lắm."),
      }),
      w("难看", "nánkàn", "nan khán", "xấu, khó coi", {
        pos: "tính từ",
        note: "Trái nghĩa với 好看.",
        example: s("这张照片有点儿难看。", "Zhè zhāng zhàopiàn yǒudiǎnr nánkàn.", "Tấm ảnh này hơi xấu."),
      }),
      w("难过", "nánguò", "nan quá", "buồn", {
        pos: "tính từ",
        note: "Nghĩa đen “khó qua” → buồn, khó chịu trong lòng.",
        example: s("别难过了。", "Bié nánguò le.", "Đừng buồn nữa."),
      }),
      w("哈哈", "hāha", "ha ha", "ha ha (tiếng cười)", {
        pos: "thán từ",
        note: "Từ tượng thanh, vượt chuẩn HSK 3.",
        example: s("哈哈，你的照片真有意思！", "Hāha, nǐ de zhàopiàn zhēn yǒu yìsi!", "Ha ha, ảnh của bạn vui thật!"),
      }),
      w("爬", "pá", "ba", "leo, bò", {
        pos: "động từ",
        note: "爬山 = leo núi.",
        example: s("明天我们去爬山吧。", "Míngtiān wǒmen qù pá shān ba.", "Mai mình đi leo núi nhé."),
      }),
      w("山", "shān", "sơn", "núi", {
        pos: "danh từ",
        note: "“Sơn” như “sơn hà”. 山上 = trên núi.",
        example: s("山上比较冷。", "Shān shang bǐjiào lěng.", "Trên núi khá lạnh."),
      }),
      w("树", "shù", "thụ", "cây", {
        pos: "danh từ",
        note: "一棵树 = một cái cây.",
        example: s("山上有很多树。", "Shān shang yǒu hěn duō shù.", "Trên núi có rất nhiều cây."),
      }),
      w("太阳", "tàiyáng", "thái dương", "mặt trời", {
        pos: "danh từ",
        note: "“Thái dương” – mặt trời.",
        example: s("太阳出来了。", "Tàiyáng chūlai le.", "Mặt trời lên rồi."),
      }),
      w("锻炼", "duànliàn", "đoán luyện", "rèn luyện, tập thể dục", {
        pos: "động từ",
        note: "锻炼身体 = rèn luyện sức khoẻ.",
        example: s("他每天早上都锻炼。", "Tā měi tiān zǎoshang dōu duànliàn.", "Sáng nào anh ấy cũng tập thể dục."),
      }),
      w("总是", "zǒngshì", "tổng thị", "luôn luôn, lúc nào cũng", {
        pos: "phó từ",
        note: "Hay dùng khi phàn nàn: 你总是迟到 = lúc nào cậu cũng muộn.",
        example: s("她总是很忙。", "Tā zǒngshì hěn máng.", "Lúc nào cô ấy cũng bận."),
      }),
      w("终于", "zhōngyú", "chung ư", "cuối cùng (cũng)", {
        pos: "phó từ",
        note: "Dùng khi việc mong đợi đã xảy ra sau thời gian dài.",
        example: s("我们终于到了！", "Wǒmen zhōngyú dào le!", "Cuối cùng mình cũng tới rồi!"),
      }),
      w("结束", "jiéshù", "kết thúc", "kết thúc", {
        pos: "động từ",
        note: "“Kết thúc” – giống hệt tiếng Việt.",
        example: s("考试结束了。", "Kǎoshì jiéshù le.", "Kỳ thi kết thúc rồi."),
      }),
      w("音乐", "yīnyuè", "âm nhạc", "âm nhạc", {
        pos: "danh từ",
        note: "“Âm nhạc” – giống hệt tiếng Việt. 乐 ở đây đọc yuè.",
        example: s("你喜欢听什么音乐？", "Nǐ xǐhuan tīng shénme yīnyuè?", "Bạn thích nghe nhạc gì?"),
      }),
      w("大衣", "dàyī", "đại y", "áo khoác dài, áo măng tô", {
        pos: "danh từ",
        note: "Áo khoác dày mùa đông.",
        example: s("山上冷，你带件大衣吧。", "Shān shang lěng, nǐ dài jiàn dàyī ba.", "Trên núi lạnh, mang theo áo khoác nhé."),
      }),
      w("鞋", "xié", "hài", "giày", {
        pos: "danh từ",
        note: "一双鞋 = một đôi giày. 运动鞋 = giày thể thao.",
        example: s("爬山要穿运动鞋。", "Pá shān yào chuān yùndòngxié.", "Leo núi phải đi giày thể thao."),
      }),
      w("电", "diàn", "điện", "điện", {
        pos: "danh từ",
        note: "Đã gặp trong 电话, 电脑. 没电了 = hết pin.",
        example: s("我的手机没电了。", "Wǒ de shǒujī méi diàn le.", "Điện thoại mình hết pin rồi."),
      }),
      { ...w("干", "gàn", "cán", "làm", {
        pos: "động từ",
        note: "Khẩu ngữ, nghĩa như 做: 你在干什么？ = bạn đang làm gì đấy? Khác 干 gān trong 干净.",
        example: s("你在干什么呢？", "Nǐ zài gàn shénme ne?", "Bạn đang làm gì đấy?"),
      }), id: "w-干-gan" },
      w("邮件", "yóujiàn", "bưu kiện", "thư, email", {
        pos: "danh từ",
        note: "Bẫy: “bưu kiện” tiếng Việt là gói hàng, còn 邮件 thường là thư / email. 发邮件 = gửi email.",
        example: s("我给老师发了一个邮件。", "Wǒ gěi lǎoshī fā le yí ge yóujiàn.", "Tôi gửi cho cô giáo một email."),
      }),
      w("封", "fēng", "phong", "bức, lá (lượng từ cho thư)", {
        pos: "lượng từ",
        note: "一封信 = một lá thư, 一封邮件 = một email.",
        example: s("我写了一封邮件。", "Wǒ xiě le yì fēng yóujiàn.", "Tôi viết một email."),
      }),
      w("收到", "shōudào", "thu đáo", "nhận được", {
        pos: "động từ",
        note: "收 = thu, nhận; 到 = được (bổ ngữ kết quả).",
        example: s("你收到我的邮件了吗？", "Nǐ shōudào wǒ de yóujiàn le ma?", "Bạn nhận được email của mình chưa?"),
      }),
    ],
    dialogues: [
      {
        title: "Ảnh thảo nguyên",
        scene: "Về Bắc Kinh, Nguyệt và Minh xem ảnh chụp trong chuyến đi.",
        lines: [
          l("Minh", "你在干什么呢？", "Nǐ zài gàn shénme ne?", "Em đang làm gì đấy?"),
          l("Nguyệt", "我在看草原上照的照片。你看，这些照片张张都好看得很！", "Wǒ zài kàn cǎoyuán shang zhào de zhàopiàn. Nǐ kàn, zhèxiē zhàopiàn zhāngzhāng dōu hǎokàn de hěn!", "Em đang xem ảnh chụp ở thảo nguyên. Anh xem, tấm nào cũng đẹp lắm!"),
          l("Minh", "哈哈，这张有点儿难看，是我骑马的时候照的。", "Hāha, zhè zhāng yǒudiǎnr nánkàn, shì wǒ qí mǎ de shíhou zhào de.", "Ha ha, tấm này hơi xấu, chụp lúc anh đang cưỡi ngựa."),
          l("Nguyệt", "你拍照的水平真高！我对拍照也很感兴趣。", "Nǐ pāizhào de shuǐpíng zhēn gāo! Wǒ duì pāizhào yě hěn gǎn xìngqù.", "Anh chụp ảnh giỏi thật! Em cũng rất thích chụp ảnh."),
          l("Minh", "那星期六我们去爬山吧，山上的太阳特别好看。", "Nà xīngqīliù wǒmen qù pá shān ba, shān shang de tàiyáng tèbié hǎokàn.", "Vậy thứ Bảy mình đi leo núi đi, mặt trời trên núi đẹp lắm."),
        ],
      },
      {
        title: "Leo núi",
        scene: "Sáng thứ Bảy, Minh, Nguyệt và Lan leo núi ở ngoại ô Bắc Kinh.",
        lines: [
          l("Lan", "山上冷得很，你怎么没穿大衣？", "Shān shang lěng de hěn, nǐ zěnme méi chuān dàyī?", "Trên núi lạnh lắm, sao em không mặc áo khoác?"),
          l("Nguyệt", "我觉得一点儿也不冷。姐姐，你的鞋不太好，爬山要穿运动鞋。", "Wǒ juéde yìdiǎnr yě bù lěng. Jiějie, nǐ de xié bú tài hǎo, pá shān yào chuān yùndòngxié.", "Em thấy chẳng lạnh chút nào. Chị ơi, giày chị không ổn lắm, leo núi phải đi giày thể thao."),
          l("Minh", "你们看，前面走过来很多人，山上下来的人也不少。", "Nǐmen kàn, qiánmian zǒu guòlai hěn duō rén, shān shang xiàlai de rén yě bù shǎo.", "Nhìn kìa, phía trước có nhiều người đi tới, người trên núi xuống cũng không ít."),
          l("Lan", "我们爬了两个小时，终于到了！", "Wǒmen pá le liǎng ge xiǎoshí, zhōngyú dào le!", "Leo hai tiếng, cuối cùng cũng tới nơi!"),
          l("Nguyệt", "快给我照一张！……啊，手机没电了。", "Kuài gěi wǒ zhào yì zhāng! …… À, shǒujī méi diàn le.", "Chụp cho em một tấm nhanh lên! … Á, điện thoại hết pin rồi."),
          l("Minh", "别难过，用我的手机照吧。", "Bié nánguò, yòng wǒ de shǒujī zhào ba.", "Đừng buồn, chụp bằng điện thoại anh này."),
        ],
      },
      {
        title: "Email của cô Lý",
        scene: "Tối Chủ nhật, Lan nói chuyện với Minh.",
        lines: [
          l("Lan", "你收到李老师的邮件了吗？", "Nǐ shōudào Lǐ lǎoshī de yóujiàn le ma?", "Bạn nhận được email của cô Lý chưa?"),
          l("Minh", "收到了。她说考试下个星期结束，以后每个星期六都有音乐课。", "Shōudào le. Tā shuō kǎoshì xià ge xīngqī jiéshù, yǐhòu měi ge xīngqīliù dōu yǒu yīnyuè kè.", "Nhận rồi. Cô bảo tuần sau thi xong, sau đó thứ Bảy nào cũng có lớp âm nhạc."),
          l("Lan", "太好了！我总是想学中国音乐。", "Tài hǎo le! Wǒ zǒngshì xiǎng xué Zhōngguó yīnyuè.", "Tuyệt quá! Mình lúc nào cũng muốn học nhạc Trung Quốc."),
          l("Minh", "我比较喜欢锻炼。下了课我就去跑步，你们去吗？", "Wǒ bǐjiào xǐhuan duànliàn. Xià le kè wǒ jiù qù pǎobù, nǐmen qù ma?", "Mình thì thích tập thể dục hơn. Tan học là mình đi chạy bộ, các bạn đi không?"),
          l("Lan", "好！吃了饭我就给李老师写一封邮件。", "Hǎo! Chī le fàn wǒ jiù gěi Lǐ lǎoshī xiě yì fēng yóujiàn.", "Được! Ăn cơm xong mình viết email cho cô Lý luôn."),
        ],
      },
    ],
    grammar: [
      {
        title: "Bổ ngữ mức độ (2): 得很",
        pattern: "Tính từ / Động từ tâm lý + 得很",
        explanation:
          "得很 đặt sau tính từ để nói mức độ rất cao, hay dùng trong văn nói: 好看得很 (đẹp lắm), 冷得很 (lạnh lắm). Nghĩa giống 很 + tính từ nhưng nhấn mạnh hơn.",
        compareVi: "Giống “… lắm”, “… cực” đứng sau tính từ: đẹp lắm, lạnh lắm.",
        examples: [
          s("现在天气好得很。", "Xiànzài tiānqì hǎo de hěn.", "Bây giờ thời tiết đẹp lắm."),
          s("山上冷得很。", "Shān shang lěng de hěn.", "Trên núi lạnh lắm."),
          s("我觉得爬山累得很。", "Wǒ juéde pá shān lèi de hěn.", "Tôi thấy leo núi mệt lắm."),
        ],
      },
      {
        title: "Lặp lượng từ: tấm nào cũng, ngày nào cũng",
        pattern: "Lượng từ + Lượng từ + 都 + …",
        explanation:
          "Lặp lượng từ để nói MỖI cái trong nhóm đều như vậy, phía sau thường có 都: 张张都好看 = 每张都好看 (tấm nào cũng đẹp), 个个都很大 (quả nào cũng to), 天天 (ngày nào cũng).",
        compareVi: "Giống “… nào cũng”: tấm nào cũng đẹp, ngày nào cũng mưa.",
        examples: [
          s("这些照片张张都好看。", "Zhèxiē zhàopiàn zhāngzhāng dōu hǎokàn.", "Những tấm ảnh này tấm nào cũng đẹp."),
          s("这些苹果个个都很大。", "Zhèxiē píngguǒ gège dōu hěn dà.", "Mấy quả táo này quả nào cũng to."),
          s("我想出去拍照，可是天天下雨。", "Wǒ xiǎng chūqu pāizhào, kěshì tiāntiān xià yǔ.", "Tôi muốn ra ngoài chụp ảnh, nhưng ngày nào cũng mưa."),
        ],
      },
      {
        title: "Câu tồn hiện (3): ở đâu xuất hiện / mất đi ai, cái gì",
        pattern: "Nơi chốn + Động từ + Bổ ngữ xu hướng / kết quả (+ 了) + Số lượng + Người / Vật",
        explanation:
          "Để kể ở một nơi nào đó có người, vật xuất hiện hoặc biến mất, đặt nơi chốn lên đầu, người / vật xuống cuối: 前面走过来很多人 (phía trước có nhiều người đi tới), 树上飞走了一只鸟 (trên cây bay mất một con chim).",
        compareVi: "Tiếng Việt cũng có kiểu “Phía trước đi tới mấy người”. Người / vật mới xuất hiện đứng sau động từ, không đứng đầu câu.",
        examples: [
          s("前面走过来很多人。", "Qiánmian zǒu guòlai hěn duō rén.", "Phía trước có rất nhiều người đi tới."),
          s("后面开过来很多车。", "Hòumian kāi guòlai hěn duō chē.", "Phía sau có rất nhiều xe chạy tới."),
          s("树上飞走了一只鸟。", "Shù shang fēi zǒu le yì zhī niǎo.", "Trên cây bay mất một con chim."),
        ],
      },
      {
        title: "……了……就……: làm xong… là…",
        pattern: "Động từ 1 + 了 (+ Tân ngữ)，(Chủ ngữ) + 就 + Động từ 2",
        explanation:
          "Việc thứ hai xảy ra ngay khi việc thứ nhất xong: 下了课我就去跑步 (tan học là tôi đi chạy). Câu nói về tương lai hay thói quen cũng dùng được.",
        compareVi: "Giống “… xong là …”, “vừa … là …” trong tiếng Việt.",
        examples: [
          s("下了课我就去跑步。", "Xià le kè wǒ jiù qù pǎobù.", "Tan học là tôi đi chạy bộ."),
          s("吃了饭我就给你打电话。", "Chī le fàn wǒ jiù gěi nǐ dǎ diànhuà.", "Ăn cơm xong là tôi gọi cho bạn."),
          s("他到了北京就去看爷爷奶奶。", "Tā dào le Běijīng jiù qù kàn yéye nǎinai.", "Vừa đến Bắc Kinh là anh ấy đi thăm ông bà."),
        ],
      },
    ],
    characters: [
      c("山", "shān", "sơn", "núi", "Hình ba ngọn núi, ngọn giữa cao nhất."),
      c("爬", "pá", "ba", "leo, bò", "Bám móng vuốt (爪) mà leo lên; 巴 gợi âm.", "爪 (trảo – móng vuốt) + 巴 (ba)"),
      c("树", "shù", "thụ", "cây", "Cây (木) được trồng ngay ngắn bằng tay (对).", "木 (mộc) + 对"),
      c("鞋", "xié", "hài", "giày", "Giày làm bằng da (革) đi trên đất (圭).", "革 (cách – da) + 圭 (khuê)"),
      c("阳", "yáng", "dương", "mặt trời", "Mặt trời (日) chiếu sáng sườn đồi (阝).", "阝 (phụ – đồi) + 日 (nhật)"),
    ],
    arrange: [
      { vi: "Những tấm ảnh này tấm nào cũng đẹp.", tokens: ["这些照片", "张张", "都", "好看"], pinyin: "Zhèxiē zhàopiàn zhāngzhāng dōu hǎokàn." },
      { vi: "Tan học là tôi đi chạy bộ.", tokens: ["下了课", "我", "就", "去跑步"], pinyin: "Xià le kè wǒ jiù qù pǎobù." },
      { vi: "Tôi rất thích chụp ảnh.", tokens: ["我", "对", "拍照", "很", "感兴趣"], pinyin: "Wǒ duì pāizhào hěn gǎn xìngqù." },
    ],
    culture: {
      title: "Leo núi ở Bắc Kinh",
      body:
        "Quanh Bắc Kinh có nhiều núi thấp, cuối tuần người dân hay rủ nhau đi leo. Hương Sơn (香山) nổi tiếng vào tháng 10–11 khi lá đỏ rực cả sườn núi. Nhiều người leo sớm để ngắm mặt trời mọc, rồi chụp thật nhiều ảnh đăng lên mạng xã hội. Nhớ đi giày thể thao và mang áo khoác vì trên đỉnh gió lạnh.",
    },
  },

  /* ============================== BÀI 6 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-6-tau-cao-toc",
    number: 36,
    hsk3: { level: 3, lesson: 6 },
    title: "Đi tàu cao tốc",
    titleZh: "坐高铁去旅游",
    titlePinyin: "Zuò gāotiě qù lǚyóu",
    description: "Đi tàu cao tốc ở Trung Quốc: ra ga, soát vé, gọi đồ ăn trên tàu. “Đến lúc phải…” với 该……了, “nếu… thì…” với 如果……就……, “càng ngày càng” với 越来越.",
    goals: ["Đến lúc rồi: 该走了, 该起床了", "Nếu… thì…: 如果迟到了，就坐不上了", "Càng ngày càng: 越来越多, 越来越好"],
    icon: "铁",
    words: [
      w("高铁", "gāotiě", "cao thiết", "tàu cao tốc", {
        pos: "danh từ",
        note: "Gọn của 高速铁路 (đường sắt cao tốc).",
        example: s("我们坐高铁去吧。", "Wǒmen zuò gāotiě qù ba.", "Mình đi tàu cao tốc nhé."),
      }),
      w("放假", "fàngjià", "phóng giả", "được nghỉ (lễ, hè…)", {
        pos: "động từ",
        note: "Từ ly hợp: 放了三天假 = được nghỉ ba ngày.",
        example: s("你们什么时候放假？", "Nǐmen shénme shíhou fàngjià?", "Khi nào các bạn được nghỉ?"),
      }),
      w("打算", "dǎsuàn", "đả toán", "định, dự định", {
        pos: "động từ / danh từ",
        note: "打算 + làm gì = định làm gì.",
        example: s("放假你打算干什么？", "Fàngjià nǐ dǎsuàn gàn shénme?", "Nghỉ lễ bạn định làm gì?"),
      }),
      w("以前", "yǐqián", "dĩ tiền", "trước đây; trước khi", {
        pos: "danh từ",
        note: "以前 = trước đây; … 以前 = trước khi ….",
        example: s("以前我没坐过高铁。", "Yǐqián wǒ méi zuòguo gāotiě.", "Trước đây tôi chưa đi tàu cao tốc."),
      }),
      w("该", "gāi", "cai", "nên; đến lúc phải", {
        pos: "động từ năng nguyện",
        note: "该……了 = đến lúc phải… rồi: 该走了 (phải đi thôi).",
        example: s("十一点了，该睡觉了。", "Shíyī diǎn le, gāi shuìjiào le.", "Mười một giờ rồi, phải đi ngủ thôi."),
      }),
      w("如果", "rúguǒ", "như quả", "nếu", {
        pos: "liên từ",
        note: "如果……，就…… = nếu… thì….",
        example: s("如果明天下雨，我们就不去了。", "Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù le.", "Nếu mai mưa thì mình không đi nữa."),
      }),
      w("迟到", "chídào", "trì đáo", "đến muộn", {
        pos: "động từ",
        note: "迟 trì = chậm (như “trì hoãn”), 到 = đến.",
        example: s("别迟到了！", "Bié chídào le!", "Đừng đến muộn nhé!"),
      }),
      w("急", "jí", "cấp", "vội, gấp; sốt ruột", {
        pos: "tính từ",
        note: "Đã gặp trong 着急. 别急 = đừng vội.",
        example: s("别急，时间还早。", "Bié jí, shíjiān hái zǎo.", "Đừng vội, còn sớm mà."),
      }),
      w("沙发", "shāfā", "sa phát", "ghế sô pha", {
        pos: "danh từ",
        note: "Phiên âm từ “sofa”.",
        example: s("他在沙发上睡着了。", "Tā zài shāfā shang shuìzháo le.", "Anh ấy ngủ quên trên sô pha."),
      }),
      w("刷", "shuā", "loát", "quét, chải; lướt (điện thoại)", {
        pos: "động từ",
        note: "刷牙 = đánh răng, 刷卡 = quẹt thẻ, 刷手机 = lướt điện thoại.",
        example: s("别一直刷手机了。", "Bié yìzhí shuā shǒujī le.", "Đừng lướt điện thoại suốt thế."),
      }),
      w("充电宝", "chōngdiànbǎo", "sung điện bảo", "sạc dự phòng", {
        pos: "danh từ",
        note: "充电 = sạc điện, 宝 = báu vật. Từ vượt chuẩn HSK 3.",
        example: s("我带了充电宝。", "Wǒ dài le chōngdiànbǎo.", "Tôi mang sạc dự phòng rồi."),
      }),
      w("耳机", "ěrjī", "nhĩ cơ", "tai nghe", {
        pos: "danh từ",
        note: "耳 nhĩ = tai, 机 = máy.",
        example: s("你的耳机在我这儿。", "Nǐ de ěrjī zài wǒ zhèr.", "Tai nghe của bạn ở chỗ mình."),
      }),
      w("行", "xíng", "hành", "được, ổn", {
        pos: "động từ / tính từ",
        note: "行！ = được! 不行 = không được. Khác 行 háng trong 银行.",
        example: s("明天九点，行吗？", "Míngtiān jiǔ diǎn, xíng ma?", "Mai chín giờ, được không?"),
      }),
      w("路口", "lùkǒu", "lộ khẩu", "ngã tư, giao lộ", {
        pos: "danh từ",
        note: "路 = đường, 口 = cửa, miệng.",
        example: s("在前面路口往右走。", "Zài qiánmian lùkǒu wǎng yòu zǒu.", "Đến ngã tư phía trước rẽ phải."),
      }),
      w("红绿灯", "hónglǜdēng", "hồng lục đăng", "đèn giao thông", {
        pos: "danh từ",
        note: "Đèn đỏ (红) và đèn xanh (绿).",
        example: s("过了红绿灯就到了。", "Guò le hónglǜdēng jiù dào le.", "Qua đèn giao thông là tới."),
      }),
      w("小心", "xiǎoxīn", "tiểu tâm", "cẩn thận", {
        pos: "động từ / tính từ",
        note: "小心！ = cẩn thận!",
        example: s("过马路要小心。", "Guò mǎlù yào xiǎoxīn.", "Qua đường phải cẩn thận."),
      }),
      w("电梯", "diàntī", "điện thê", "thang máy, thang cuốn", {
        pos: "danh từ",
        note: "梯 thê = cái thang.",
        example: s("我们坐电梯上去吧。", "Wǒmen zuò diàntī shàngqu ba.", "Mình đi thang máy lên nhé."),
      }),
      w("检查", "jiǎnchá", "kiểm tra", "kiểm tra, khám", {
        pos: "động từ",
        note: "“Kiểm tra” – giống hệt tiếng Việt. 检查身体 = khám sức khoẻ.",
        example: s("请检查一下你的行李。", "Qǐng jiǎnchá yíxià nǐ de xíngli.", "Mời kiểm tra hành lý của bạn."),
      }),
      w("检票", "jiǎnpiào", "kiểm phiếu", "soát vé", {
        pos: "động từ",
        note: "检 = kiểm, 票 = vé.",
        example: s("十点开始检票。", "Shí diǎn kāishǐ jiǎnpiào.", "Mười giờ bắt đầu soát vé."),
      }),
      w("必须", "bìxū", "tất tu", "phải, bắt buộc", {
        pos: "phó từ",
        note: "Mạnh hơn 应该: việc nhất định phải làm.",
        example: s("坐高铁必须带护照。", "Zuò gāotiě bìxū dài hùzhào.", "Đi tàu cao tốc bắt buộc mang hộ chiếu."),
      }),
      w("安静", "ānjìng", "an tĩnh", "yên tĩnh", {
        pos: "tính từ",
        note: "“An tĩnh” – yên tĩnh.",
        example: s("车上很安静。", "Chē shang hěn ānjìng.", "Trên tàu rất yên tĩnh."),
      }),
      w("选择", "xuǎnzé", "tuyển trạch", "chọn, lựa chọn", {
        pos: "động từ / danh từ",
        note: "Trang trọng hơn 选.",
        example: s("你可以选择你喜欢的菜。", "Nǐ kěyǐ xuǎnzé nǐ xǐhuan de cài.", "Bạn có thể chọn món mình thích."),
      }),
      w("常用", "chángyòng", "thường dụng", "hay dùng, thông dụng", {
        pos: "tính từ",
        note: "常用词 = từ thông dụng.",
        example: s("这是一个常用的词。", "Zhè shì yí ge chángyòng de cí.", "Đây là một từ thông dụng."),
      }),
      w("分开", "fēnkāi", "phân khai", "tách ra, rời nhau", {
        pos: "động từ",
        note: "分 = chia, 开 = ra.",
        example: s("我们分开坐吧。", "Wǒmen fēnkāi zuò ba.", "Mình ngồi riêng ra nhé."),
      }),
      w("后来", "hòulái", "hậu lai", "sau đó, về sau", {
        pos: "danh từ",
        note: "Chỉ dùng kể chuyện đã qua. Nói về tương lai dùng 以后.",
        example: s("后来我们又见面了。", "Hòulái wǒmen yòu jiànmiàn le.", "Sau đó chúng tôi lại gặp nhau."),
      }),
      w("越", "yuè", "việt", "càng", {
        pos: "phó từ",
        note: "越来越 + tính từ = càng ngày càng….",
        example: s("天气越来越热了。", "Tiānqì yuè lái yuè rè le.", "Trời càng ngày càng nóng."),
      }),
    ],
    dialogues: [
      {
        title: "Phải đi thôi!",
        scene: "Được nghỉ ba ngày, Lan và Nguyệt định đi tàu cao tốc thăm nhà Tiểu Lý.",
        lines: [
          l("Lan", "八点了，该走了！如果迟到了，就坐不上高铁了。", "Bā diǎn le, gāi zǒu le! Rúguǒ chídào le, jiù zuò bu shàng gāotiě le.", "Tám giờ rồi, phải đi thôi! Nếu muộn là lỡ tàu đấy."),
          l("Nguyệt", "别急，别急。我在沙发上刷一会儿手机。", "Bié jí, bié jí. Wǒ zài shāfā shang shuā yíhuìr shǒujī.", "Từ từ, từ từ. Em lướt điện thoại trên sô pha một lát."),
          l("Lan", "充电宝和耳机你带了吗？", "Chōngdiànbǎo hé ěrjī nǐ dài le ma?", "Sạc dự phòng với tai nghe em mang chưa?"),
          l("Nguyệt", "都带了。放假以前我就打算坐一次中国的高铁。", "Dōu dài le. Fàngjià yǐqián wǒ jiù dǎsuàn zuò yí cì Zhōngguó de gāotiě.", "Mang cả rồi. Trước kỳ nghỉ em đã định đi tàu cao tốc Trung Quốc một lần."),
          l("Lan", "行了，快走吧！", "Xíng le, kuài zǒu ba!", "Được rồi, đi nhanh lên!"),
        ],
      },
      {
        title: "Đến ga Bắc Kinh Nam",
        scene: "Minh lái xe đưa hai chị em ra ga.",
        lines: [
          l("Minh", "前面路口有红绿灯，过了红绿灯就是北京南站。", "Qiánmian lùkǒu yǒu hónglǜdēng, guò le hónglǜdēng jiù shì Běijīng Nánzhàn.", "Ngã tư phía trước có đèn giao thông, qua đèn là tới ga Bắc Kinh Nam."),
          l("Nguyệt", "车站真大！我们先去哪儿？", "Chēzhàn zhēn dà! Wǒmen xiān qù nǎr?", "Nhà ga to thật! Mình đi đâu trước ạ?"),
          l("Minh", "先检查行李，再坐电梯上二层检票。坐高铁必须带护照。", "Xiān jiǎnchá xíngli, zài zuò diàntī shàng èr céng jiǎnpiào. Zuò gāotiě bìxū dài hùzhào.", "Kiểm tra hành lý trước, rồi đi thang máy lên tầng hai soát vé. Đi tàu cao tốc bắt buộc mang hộ chiếu."),
          l("Lan", "护照在这儿。谢谢你送我们！", "Hùzhào zài zhèr. Xièxie nǐ sòng wǒmen!", "Hộ chiếu đây rồi. Cảm ơn bạn đưa bọn mình đi!"),
          l("Minh", "不客气。人多，小心你们的东西！", "Bú kèqi. Rén duō, xiǎoxīn nǐmen de dōngxi!", "Không có gì. Đông người, cẩn thận đồ đạc nhé!"),
        ],
      },
      {
        title: "Trên tàu",
        scene: "Tàu chạy êm, hai chị em nói chuyện nhỏ nhẹ.",
        lines: [
          l("Nguyệt", "高铁上真安静！可是我们怎么分开坐了？", "Gāotiě shang zhēn ānjìng! Kěshì wǒmen zěnme fēnkāi zuò le?", "Trên tàu yên tĩnh thật! Nhưng sao mình lại phải ngồi tách nhau?"),
          l("Lan", "买票的时候人太多了，没有别的选择。", "Mǎi piào de shíhou rén tài duō le, méiyǒu biéde xuǎnzé.", "Lúc mua vé đông người quá, không còn lựa chọn nào khác."),
          l("Nguyệt", "姐姐，我饿了。", "Jiějie, wǒ è le.", "Chị ơi, em đói rồi."),
          l("Lan", "高铁上可以点外卖，到了下一站就送上来。你用手机选择吧。", "Gāotiě shang kěyǐ diǎn wàimài, dào le xià yí zhàn jiù sòng shànglai. Nǐ yòng shǒujī xuǎnzé ba.", "Trên tàu cao tốc gọi đồ ăn được, đến ga sau là người ta mang lên. Em chọn bằng điện thoại đi."),
          l("Nguyệt", "太方便了！坐高铁的人越来越多，我也越来越喜欢中国了。", "Tài fāngbiàn le! Zuò gāotiě de rén yuè lái yuè duō, wǒ yě yuè lái yuè xǐhuan Zhōngguó le.", "Tiện quá! Người đi tàu cao tốc càng ngày càng đông, em cũng càng ngày càng thích Trung Quốc."),
        ],
      },
    ],
    grammar: [
      {
        title: "该……了: đến lúc phải… rồi",
        pattern: "(Chủ ngữ) + 该 + Động từ (+ Tân ngữ) + 了",
        explanation:
          "Nói rằng đã đến lúc phải làm một việc, hay dùng trong văn nói: 该走了 (phải đi thôi), 该起床了 (đến giờ dậy rồi). Trước đó thường có câu nói về thời gian: 八点了，该走了.",
        compareVi: "Giống “phải… thôi”, “đến lúc… rồi” trong tiếng Việt.",
        examples: [
          s("八点了，该走了。", "Bā diǎn le, gāi zǒu le.", "Tám giờ rồi, phải đi thôi."),
          s("十一点了，你该睡觉了。", "Shíyī diǎn le, nǐ gāi shuìjiào le.", "Mười một giờ rồi, con phải đi ngủ thôi."),
          s("下一个该你了。", "Xià yí ge gāi nǐ le.", "Tiếp theo đến lượt bạn rồi."),
        ],
      },
      {
        title: "如果……，就……: nếu… thì…",
        pattern: "如果 + Giả thiết，(Chủ ngữ) + 就 + Kết quả",
        explanation:
          "Vế sau 如果 là một giả thiết, vế sau 就 là kết quả nếu giả thiết xảy ra. 就 đứng sau chủ ngữ của vế sau: 如果下雨，我们就不去了.",
        compareVi: "Giống “nếu… thì…”. Chú ý: 就 đứng SAU chủ ngữ (我们就), khác tiếng Việt “thì chúng ta…”.",
        examples: [
          s("如果迟到了，就坐不上高铁了。", "Rúguǒ chídào le, jiù zuò bu shàng gāotiě le.", "Nếu muộn thì lỡ tàu cao tốc."),
          s("如果明天下雨，我们就不去了。", "Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù le.", "Nếu mai mưa thì mình không đi nữa."),
          s("如果你有时间，就来我家玩儿吧。", "Rúguǒ nǐ yǒu shíjiān, jiù lái wǒ jiā wánr ba.", "Nếu bạn có thời gian thì đến nhà mình chơi nhé."),
        ],
      },
      {
        title: "越来越: càng ngày càng",
        pattern: "Chủ ngữ + 越来越 + Tính từ / Động từ tâm lý (+ 了)",
        explanation:
          "Nói mức độ tăng dần theo thời gian: 越来越多 (càng ngày càng nhiều), 越来越喜欢 (càng ngày càng thích). Không đặt 很, 非常 trước tính từ trong cấu trúc này.",
        compareVi: "Giống hệt “càng ngày càng” trong tiếng Việt. Không nói 越来越很好.",
        examples: [
          s("坐高铁的人越来越多。", "Zuò gāotiě de rén yuè lái yuè duō.", "Người đi tàu cao tốc càng ngày càng đông."),
          s("你的中文越来越好了。", "Nǐ de Zhōngwén yuè lái yuè hǎo le.", "Tiếng Trung của bạn càng ngày càng giỏi."),
          s("我越来越喜欢北京了。", "Wǒ yuè lái yuè xǐhuan Běijīng le.", "Tôi càng ngày càng thích Bắc Kinh."),
        ],
      },
    ],
    characters: [
      c("铁", "tiě", "thiết", "sắt", "Kim loại (钅) mất (失) độ sáng – sắt.", "钅 (kim – kim loại) + 失 (thất)"),
      c("急", "jí", "cấp", "vội, gấp", "Trong lòng (心) cuống quýt như bị đuổi theo.", "⺈ + 彐 + 心 (tâm – tim)"),
      c("该", "gāi", "cai", "nên, phải", "Lời nói (讠) cần nói ra – điều nên làm.", "讠 (ngôn – lời nói) + 亥 (hợi)"),
      c("如", "rú", "như", "như; nếu", "Người con gái (女) nói (口) như lời đã hứa.", "女 (nữ) + 口 (khẩu)"),
      c("越", "yuè", "việt", "vượt; càng", "Chạy (走) vượt qua – càng lúc càng xa.", "走 (tẩu – chạy) + 戉 (việt)"),
    ],
    arrange: [
      { vi: "Tám giờ rồi, phải đi thôi.", tokens: ["八点了，", "该", "走", "了"], pinyin: "Bā diǎn le, gāi zǒu le." },
      { vi: "Nếu mai mưa thì mình không đi nữa.", tokens: ["如果", "明天下雨，", "我们", "就", "不去了"], pinyin: "Rúguǒ míngtiān xià yǔ, wǒmen jiù bú qù le." },
      { vi: "Người đi tàu cao tốc càng ngày càng đông.", tokens: ["坐高铁的人", "越来越", "多"], pinyin: "Zuò gāotiě de rén yuè lái yuè duō." },
    ],
    culture: {
      title: "Tàu cao tốc Trung Quốc",
      body:
        "Trung Quốc có mạng đường sắt cao tốc dài nhất thế giới, tàu chạy tới 350 km/h: Bắc Kinh – Thượng Hải chỉ hơn 4 tiếng. Người nước ngoài mua vé bằng hộ chiếu, qua cửa soát vé bằng chính hộ chiếu đó. Nên đến ga sớm 30–40 phút vì phải kiểm tra hành lý như ở sân bay. Trên tàu có thể đặt đồ ăn qua ứng dụng, nhân viên mang đến tận chỗ ngồi.",
    },
  },
];
