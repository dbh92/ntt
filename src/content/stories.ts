import { s } from "./helpers";
import type { Story, StoryGloss } from "./types";

/*
 * Truyện đọc ngắn: mỗi chặng HSK một truyện, đặt sau một bài trên lộ trình (`afterLesson`).
 * Truyện chỉ dùng từ của các bài đến `afterLesson`, cộng các từ trong `glossary` (tên riêng, từ mới).
 * `npm run content:check` báo lỗi nếu có chữ nằm ngoài phạm vi đó.
 */

const g = (hanzi: string, pinyin: string, hanViet: string, meaning: string): StoryGloss => ({ hanzi, pinyin, hanViet, meaning });

const LAN = g("阮兰", "Ruǎn Lán", "Nguyễn Lan", "Nguyễn Lan (tên người)");
const MINH = g("王明", "Wáng Míng", "Vương Minh", "Vương Minh (tên người)");

export const stories: Story[] = [
  /* ============================== TRUYỆN 1 ============================== */
  {
    slug: "truyen-1-ban-moi",
    number: 1,
    title: "Bạn mới",
    titleZh: "认识你很高兴",
    titlePinyin: "Rènshi nǐ hěn gāoxìng",
    summary: "Lan làm quen với một bạn học mới đến từ Trung Quốc.",
    icon: "友",
    afterLesson: "bai-3-quoc-tich",
    glossary: [LAN, MINH],
    paragraphs: [
      [s("我叫阮兰。", "Wǒ jiào Ruǎn Lán.", "Tôi tên là Nguyễn Lan."), s("我是越南人，是学生。", "Wǒ shì Yuènán rén, shì xuésheng.", "Tôi là người Việt Nam, là sinh viên.")],
      [
        s("“你好！你叫什么名字？”", "“Nǐ hǎo! Nǐ jiào shénme míngzi?”", "“Chào bạn! Bạn tên là gì?”"),
        s("“我叫阮兰。你叫什么名字？”", "“Wǒ jiào Ruǎn Lán. Nǐ jiào shénme míngzi?”", "“Mình tên là Nguyễn Lan. Bạn tên là gì?”"),
        s("“我叫王明。”", "“Wǒ jiào Wáng Míng.”", "“Mình tên là Vương Minh.”"),
        s("“你是哪国人？”", "“Nǐ shì nǎ guó rén?”", "“Bạn là người nước nào?”"),
        s("“我是中国人。你是中国人吗？”", "“Wǒ shì Zhōngguó rén. Nǐ shì Zhōngguó rén ma?”", "“Mình là người Trung Quốc. Bạn là người Trung Quốc à?”"),
        s("“不是，我是越南人。”", "“Bú shì, wǒ shì Yuènán rén.”", "“Không phải, mình là người Việt Nam.”"),
        s("“认识你很高兴！”", "“Rènshi nǐ hěn gāoxìng!”", "“Rất vui được làm quen với bạn!”"),
        s("“我也很高兴！”", "“Wǒ yě hěn gāoxìng!”", "“Mình cũng rất vui!”"),
      ],
      [
        s("王明是中国人，也是学生。", "Wáng Míng shì Zhōngguó rén, yě shì xuésheng.", "Vương Minh là người Trung Quốc, cũng là sinh viên."),
        s("我们是同学。", "Wǒmen shì tóngxué.", "Chúng tôi là bạn cùng lớp."),
      ],
    ],
    questions: [
      { q: "Vương Minh là ai?", options: ["Bạn cùng lớp của Lan", "Thầy giáo của Lan", "Anh trai của Lan", "Bác sĩ"], answer: 0 },
      { q: "Vương Minh là người nước nào?", options: ["Trung Quốc", "Việt Nam", "Hàn Quốc", "Nhật Bản"], answer: 0 },
      { q: "“认识你很高兴” nghĩa là gì?", options: ["Rất vui được làm quen với bạn", "Bạn tên là gì?", "Không có gì", "Hẹn gặp lại"], answer: 0 },
    ],
  },

  /* ============================== TRUYỆN 2 ============================== */
  {
    slug: "truyen-2-sinh-nhat-me",
    number: 2,
    title: "Sinh nhật mẹ",
    titleZh: "妈妈的生日",
    titlePinyin: "Māma de shēngrì",
    summary: "Cả nhà Lan chờ ngày sinh nhật mẹ.",
    icon: "家",
    afterLesson: "bai-10-di-cho",
    glossary: [LAN, g("生日", "shēngrì", "sinh nhật", "sinh nhật")],
    paragraphs: [
      [
        s("我叫阮兰。我家有五口人：爸爸、妈妈、姐姐、妹妹和我。", "Wǒ jiào Ruǎn Lán. Wǒ jiā yǒu wǔ kǒu rén: bàba, māma, jiějie, mèimei hé wǒ.", "Tôi tên là Nguyễn Lan. Nhà tôi có năm người: bố, mẹ, chị gái, em gái và tôi."),
        s("爸爸是医生，妈妈是老师。", "Bàba shì yīshēng, māma shì lǎoshī.", "Bố là bác sĩ, mẹ là giáo viên."),
        s("姐姐今年二十岁，她是学生，不在家。", "Jiějie jīnnián èrshí suì, tā shì xuésheng, bú zài jiā.", "Chị gái năm nay hai mươi tuổi, chị là sinh viên, không ở nhà."),
        s("妹妹七岁。", "Mèimei qī suì.", "Em gái bảy tuổi."),
      ],
      [
        s("明天是十月九号，星期六。", "Míngtiān shì shí yuè jiǔ hào, xīngqīliù.", "Ngày mai là ngày 9 tháng 10, thứ Bảy."),
        s("十月九号是妈妈的生日！", "Shí yuè jiǔ hào shì māma de shēngrì!", "Ngày 9 tháng 10 là sinh nhật mẹ!"),
        s("姐姐明天上午到家。", "Jiějie míngtiān shàngwǔ dào jiā.", "Sáng mai chị gái về đến nhà."),
        s("爸爸明天不工作。", "Bàba míngtiān bù gōngzuò.", "Ngày mai bố không đi làm."),
      ],
      [
        s("星期六晚上，我们五个人吃饭。", "Xīngqīliù wǎnshang, wǒmen wǔ ge rén chī fàn.", "Tối thứ Bảy, năm người chúng tôi cùng ăn cơm."),
        s("妈妈今年四十五岁。", "Māma jīnnián sìshíwǔ suì.", "Mẹ năm nay bốn mươi lăm tuổi."),
        s("她很高兴：“谢谢你们！”", "Tā hěn gāoxìng: “Xièxie nǐmen!”", "Mẹ rất vui: “Cảm ơn các con!”"),
      ],
    ],
    questions: [
      { q: "Nhà Lan có mấy người?", options: ["5 người", "4 người", "3 người", "6 người"], answer: 0 },
      { q: "Bố của Lan làm nghề gì?", options: ["Bác sĩ", "Giáo viên", "Sinh viên", "Không nói trong truyện"], answer: 0 },
      { q: "Sinh nhật mẹ là ngày nào?", options: ["Thứ Bảy, ngày 9 tháng 10", "Thứ Sáu, ngày 9 tháng 10", "Thứ Bảy, ngày 10 tháng 9", "Chủ nhật, ngày 6 tháng 10"], answer: 0 },
      { q: "Năm nay mẹ bao nhiêu tuổi?", options: ["45 tuổi", "54 tuổi", "40 tuổi", "35 tuổi"], answer: 0 },
    ],
  },

  /* ============================== TRUYỆN 3 ============================== */
  {
    slug: "truyen-3-ngay-mua",
    number: 3,
    title: "Ngày mưa",
    titleZh: "今天下雨",
    titlePinyin: "Jīntiān xià yǔ",
    summary: "Trời mưa lạnh, Vương Minh ra cửa hàng mua táo.",
    icon: "雨",
    afterLesson: "bai-13-goi-mon",
    glossary: [MINH],
    paragraphs: [
      [
        s("今天天气不太好，很冷，也下雨。", "Jīntiān tiānqì bú tài hǎo, hěn lěng, yě xià yǔ.", "Hôm nay thời tiết không đẹp lắm, rất lạnh, lại có mưa."),
        s("今天是星期六，王明在家。", "Jīntiān shì xīngqīliù, Wáng Míng zài jiā.", "Hôm nay là thứ Bảy, Vương Minh ở nhà."),
        s("他想吃苹果。家里没有苹果。", "Tā xiǎng chī píngguǒ. Jiā li méiyǒu píngguǒ.", "Cậu ấy muốn ăn táo. Trong nhà không có táo."),
      ],
      [
        s("他家前边有一个商店。", "Tā jiā qiánbian yǒu yí ge shāngdiàn.", "Phía trước nhà cậu ấy có một cửa hàng."),
        s("他去商店买苹果。", "Tā qù shāngdiàn mǎi píngguǒ.", "Cậu ấy đi đến cửa hàng mua táo."),
        s("“苹果多少钱？”", "“Píngguǒ duōshao qián?”", "“Táo bao nhiêu tiền ạ?”"),
        s("“这个苹果三块，那个苹果两块。”", "“Zhège píngguǒ sān kuài, nàge píngguǒ liǎng kuài.”", "“Loại táo này ba tệ, loại kia hai tệ.”"),
        s("“我想买五个便宜的。”", "“Wǒ xiǎng mǎi wǔ ge piányi de.”", "“Cháu muốn mua năm quả loại rẻ.”"),
        s("“好，五个苹果，十块钱。”", "“Hǎo, wǔ ge píngguǒ, shí kuài qián.”", "“Được, năm quả táo, mười tệ.”"),
      ],
      [
        s("商店里也有茶。", "Shāngdiàn li yě yǒu chá.", "Trong cửa hàng cũng có trà."),
        s("王明很喜欢喝热茶，他也买一点儿茶。", "Wáng Míng hěn xǐhuan hē rè chá, tā yě mǎi yìdiǎnr chá.", "Vương Minh rất thích uống trà nóng, cậu ấy mua thêm một ít trà."),
        s("他回家喝茶，吃苹果，很高兴。", "Tā huí jiā hē chá, chī píngguǒ, hěn gāoxìng.", "Cậu ấy về nhà uống trà, ăn táo, thấy rất vui."),
      ],
    ],
    questions: [
      { q: "Hôm nay thời tiết thế nào?", options: ["Lạnh và có mưa", "Nóng và nắng", "Lạnh nhưng không mưa", "Rất đẹp"], answer: 0 },
      { q: "Cửa hàng ở đâu?", options: ["Phía trước nhà Vương Minh", "Phía sau trường học", "Cạnh bệnh viện", "Trong ga tàu"], answer: 0 },
      { q: "Vương Minh mua mấy quả táo, hết bao nhiêu tiền?", options: ["5 quả, 10 tệ", "5 quả, 15 tệ", "3 quả, 10 tệ", "2 quả, 5 tệ"], answer: 0 },
      { q: "Ngoài táo, Vương Minh còn mua gì?", options: ["Một ít trà", "Quần áo", "Cơm", "Nước"], answer: 0 },
    ],
  },

  /* ============================== TRUYỆN 4 ============================== */
  {
    slug: "truyen-4-chiec-ao-do",
    number: 4,
    title: "Chiếc áo đỏ",
    titleZh: "一件红色的衣服",
    titlePinyin: "Yí jiàn hóngsè de yīfu",
    summary: "Lan cần một chiếc áo mới để đi hát với bạn, Vương Minh đi chọn cùng.",
    icon: "红",
    afterLesson: "hsk2-bai-5-den-nha-ban",
    glossary: [LAN, MINH, g("每天", "měi tiān", "mỗi thiên", "mỗi ngày")],
    paragraphs: [
      [
        s("阮兰在一个公司工作。", "Ruǎn Lán zài yí ge gōngsī gōngzuò.", "Nguyễn Lan làm việc ở một công ty."),
        s("她每天早上七点起床，八点上班。", "Tā měi tiān zǎoshang qī diǎn qǐchuáng, bā diǎn shàngbān.", "Mỗi ngày cô ấy dậy lúc bảy giờ sáng, tám giờ đi làm."),
        s("公司很远，她坐公交车上班。", "Gōngsī hěn yuǎn, tā zuò gōngjiāochē shàngbān.", "Công ty ở xa, cô ấy đi xe buýt đi làm."),
        s("她工作非常忙，晚上很累。", "Tā gōngzuò fēicháng máng, wǎnshang hěn lèi.", "Công việc của cô ấy rất bận, buổi tối rất mệt."),
      ],
      [
        s("星期六，王明和阮兰一起去商店。", "Xīngqīliù, Wáng Míng hé Ruǎn Lán yìqǐ qù shāngdiàn.", "Thứ Bảy, Vương Minh và Nguyễn Lan cùng đi cửa hàng."),
        s("明天晚上阮兰要和朋友去唱歌，她想买一件新衣服。", "Míngtiān wǎnshang Ruǎn Lán yào hé péngyou qù chàng gē, tā xiǎng mǎi yí jiàn xīn yīfu.", "Tối mai Lan sẽ đi hát với bạn, cô ấy muốn mua một chiếc áo mới."),
        s("商店里的衣服非常多。", "Shāngdiàn li de yīfu fēicháng duō.", "Quần áo trong cửa hàng rất nhiều."),
      ],
      [
        s("“这件白色的怎么样？我可以穿一下吗？”", "“Zhè jiàn báisè de zěnmeyàng? Wǒ kěyǐ chuān yíxià ma?”", "“Chiếc màu trắng này thế nào? Tôi mặc thử một chút được không?”"),
        s("王明觉得白色的不太好：“这件红色的更好看！”", "Wáng Míng juéde báisè de bú tài hǎo: “Zhè jiàn hóngsè de gèng hǎokàn!”", "Vương Minh thấy chiếc trắng không đẹp lắm: “Chiếc đỏ này đẹp hơn!”"),
        s("“这件红色的多少钱？”", "“Zhè jiàn hóngsè de duōshao qián?”", "“Chiếc đỏ này bao nhiêu tiền?”"),
        s("“四百五十块。”", "“Sìbǎi wǔshí kuài.”", "“Bốn trăm năm mươi tệ.”"),
        s("“太贵！有便宜一点儿的吗？”", "“Tài guì! Yǒu piányi yìdiǎnr de ma?”", "“Đắt quá! Có chiếc nào rẻ hơn một chút không?”"),
        s("“这件三百块，也是红色的。”", "“Zhè jiàn sānbǎi kuài, yě shì hóngsè de.”", "“Chiếc này ba trăm tệ, cũng màu đỏ.”"),
      ],
      [
        s("阮兰非常喜欢这件红色的衣服。", "Ruǎn Lán fēicháng xǐhuan zhè jiàn hóngsè de yīfu.", "Lan rất thích chiếc áo đỏ này."),
        s("她觉得这件很好看，就买了。", "Tā juéde zhè jiàn hěn hǎokàn, jiù mǎi le.", "Cô ấy thấy chiếc này đẹp, thế là mua luôn."),
      ],
    ],
    questions: [
      { q: "Lan đi làm bằng gì?", options: ["Xe buýt", "Taxi", "Đi bộ", "Máy bay"], answer: 0 },
      { q: "Vì sao Lan muốn mua áo mới?", options: ["Tối mai cô ấy đi hát với bạn", "Mai là sinh nhật cô ấy", "Cô ấy sắp làm ở công ty mới", "Trời rất lạnh"], answer: 0 },
      { q: "Vương Minh thấy chiếc áo nào đẹp hơn?", options: ["Áo đỏ", "Áo trắng", "Áo đen", "Không nói trong truyện"], answer: 0 },
      { q: "Chiếc áo Lan chọn giá bao nhiêu?", options: ["300 tệ", "450 tệ", "350 tệ", "540 tệ"], answer: 0 },
    ],
  },

  /* ============================== TRUYỆN 5 ============================== */
  {
    slug: "truyen-5-di-thuong-hai",
    number: 5,
    title: "Đi Thượng Hải",
    titleZh: "去上海",
    titlePinyin: "Qù Shànghǎi",
    summary: "Vương Minh lần đầu đi máy bay, và mang về một món quà.",
    icon: "飞",
    afterLesson: "hsk2-bai-10-sap-thi",
    glossary: [LAN, MINH, g("上海", "Shànghǎi", "Thượng Hải", "Thượng Hải (thành phố)")],
    paragraphs: [
      [
        s("去年十二月，王明第一次坐飞机去上海旅游。", "Qùnián shí'èr yuè, Wáng Míng dì yī cì zuò fēijī qù Shànghǎi lǚyóu.", "Tháng 12 năm ngoái, Vương Minh lần đầu tiên đi máy bay đến Thượng Hải du lịch."),
        s("飞机票不便宜，但是他很高兴。", "Fēijī piào bù piányi, dànshì tā hěn gāoxìng.", "Vé máy bay không rẻ, nhưng cậu ấy rất vui."),
        s("上海天气很好，不冷也不热。", "Shànghǎi tiānqì hěn hǎo, bù lěng yě bú rè.", "Thời tiết Thượng Hải rất đẹp, không lạnh cũng không nóng."),
        s("他在上海玩了一个星期。", "Tā zài Shànghǎi wán le yí ge xīngqī.", "Cậu ấy chơi ở Thượng Hải một tuần."),
      ],
      [
        s("一月五号是阮兰的生日，王明想给她买一个礼物。", "Yī yuè wǔ hào shì Ruǎn Lán de shēngrì, Wáng Míng xiǎng gěi tā mǎi yí ge lǐwù.", "Ngày 5 tháng 1 là sinh nhật Lan, Vương Minh muốn mua cho cô ấy một món quà."),
        s("他在商店找了很长时间。", "Tā zài shāngdiàn zhǎo le hěn cháng shíjiān.", "Cậu ấy tìm trong cửa hàng rất lâu."),
        s("他觉得这个白色的手表很好看。", "Tā juéde zhège báisè de shǒubiǎo hěn hǎokàn.", "Cậu ấy thấy chiếc đồng hồ màu trắng này rất đẹp."),
      ],
      [
        s("一月五号，王明送给阮兰这个手表。", "Yī yuè wǔ hào, Wáng Míng sòng gěi Ruǎn Lán zhège shǒubiǎo.", "Ngày 5 tháng 1, Vương Minh tặng Lan chiếc đồng hồ này."),
        s("“生日快乐！这是我在上海买的。”", "“Shēngrì kuàilè! Zhè shì wǒ zài Shànghǎi mǎi de.”", "“Chúc mừng sinh nhật! Đây là quà mình mua ở Thượng Hải.”"),
        s("阮兰笑了：“我非常喜欢，谢谢你！”", "Ruǎn Lán xiào le: “Wǒ fēicháng xǐhuan, xièxie nǐ!”", "Lan cười: “Mình rất thích, cảm ơn bạn!”"),
        s("她问：“上海怎么样？”", "Tā wèn: “Shànghǎi zěnmeyàng?”", "Cô ấy hỏi: “Thượng Hải thế nào?”"),
        s("“非常好！下次我想和你一起去。”", "“Fēicháng hǎo! Xià cì wǒ xiǎng hé nǐ yìqǐ qù.”", "“Rất tuyệt! Lần sau mình muốn đi cùng bạn.”"),
      ],
    ],
    questions: [
      { q: "Vương Minh đến Thượng Hải bằng gì?", options: ["Máy bay", "Tàu hoả", "Xe buýt", "Taxi"], answer: 0 },
      { q: "Thời tiết ở Thượng Hải thế nào?", options: ["Đẹp, không lạnh cũng không nóng", "Mưa nhiều", "Có tuyết", "Rất nóng"], answer: 0 },
      { q: "Vương Minh tặng Lan món quà gì?", options: ["Một chiếc đồng hồ trắng", "Một chiếc điện thoại", "Một chiếc áo đỏ", "Một con mèo"], answer: 0 },
      { q: "Đây là lần thứ mấy Vương Minh đi máy bay?", options: ["Lần đầu tiên", "Lần thứ hai", "Lần thứ ba", "Không nói trong truyện"], answer: 0 },
    ],
  },

  /* ============================== TRUYỆN 6 ============================== */
  {
    slug: "truyen-6-nha-moi",
    number: 6,
    title: "Nhà mới",
    titleZh: "新家",
    titlePinyin: "Xīn jiā",
    summary: "Lan chuyển nhà và mời đồng nghiệp đến ăn cơm.",
    icon: "门",
    afterLesson: "hsk2-bai-15-di-hoa-vien",
    glossary: [
      LAN,
      g("同事", "tóngshì", "đồng sự", "đồng nghiệp"),
      g("欢迎", "huānyíng", "hoan nghênh", "chào mừng"),
      g("西瓜", "xīguā", "tây qua", "dưa hấu"),
    ],
    paragraphs: [
      [
        s("阮兰有一个新家。", "Ruǎn Lán yǒu yí ge xīn jiā.", "Nguyễn Lan có một ngôi nhà mới."),
        s("新家离公司很近，走路十分钟就到了。", "Xīn jiā lí gōngsī hěn jìn, zǒu lù shí fēnzhōng jiù dào le.", "Nhà mới cách công ty rất gần, đi bộ mười phút là đến."),
        s("房间不多，但是非常漂亮。", "Fángjiān bù duō, dànshì fēicháng piàoliang.", "Nhà không nhiều phòng, nhưng rất đẹp."),
      ],
      [
        s("星期六，她请同事们来新家吃饭。", "Xīngqīliù, tā qǐng tóngshìmen lái xīn jiā chī fàn.", "Thứ Bảy, cô ấy mời các đồng nghiệp đến nhà mới ăn cơm."),
        s("“欢迎！欢迎！请进！”", "“Huānyíng! Huānyíng! Qǐng jìn!”", "“Chào mừng! Chào mừng! Mời vào!”"),
        s("阮兰给大家介绍她的新家。", "Ruǎn Lán gěi dàjiā jièshào tā de xīn jiā.", "Lan giới thiệu nhà mới với mọi người."),
        s("“这是我的房间，那是我的狗。”", "“Zhè shì wǒ de fángjiān, nà shì wǒ de gǒu.”", "“Đây là phòng của tôi, kia là con chó của tôi.”"),
        s("狗正在门旁边睡觉。", "Gǒu zhèngzài mén pángbiān shuìjiào.", "Con chó đang ngủ cạnh cửa."),
      ],
      [
        s("阮兰做了很多菜，还买了西瓜。", "Ruǎn Lán zuò le hěn duō cài, hái mǎi le xīguā.", "Lan nấu rất nhiều món, còn mua cả dưa hấu."),
        s("一个同事笑着说：“你做菜做得真好！这个鱼非常好吃！”", "Yí ge tóngshì xiào zhe shuō: “Nǐ zuò cài zuò de zhēn hǎo! Zhège yú fēicháng hǎochī!”", "Một đồng nghiệp cười nói: “Chị nấu ăn giỏi thật! Món cá này ngon lắm!”"),
        s("吃完了，大家一起看电影。", "Chī wán le, dàjiā yìqǐ kàn diànyǐng.", "Ăn xong, mọi người cùng xem phim."),
      ],
      [
        s("晚上十点，同事们回家了。", "Wǎnshang shí diǎn, tóngshìmen huí jiā le.", "Mười giờ tối, các đồng nghiệp về nhà."),
        s("阮兰非常累，但是很高兴。", "Ruǎn Lán fēicháng lèi, dànshì hěn gāoxìng.", "Lan rất mệt, nhưng rất vui."),
        s("她爱她的新家。", "Tā ài tā de xīn jiā.", "Cô ấy yêu ngôi nhà mới của mình."),
      ],
    ],
    questions: [
      { q: "Từ nhà mới đến công ty mất bao lâu?", options: ["Đi bộ 10 phút", "Đi xe buýt 10 phút", "Đi bộ 30 phút", "Một tiếng"], answer: 0 },
      { q: "Con chó đang làm gì khi mọi người đến?", options: ["Ngủ cạnh cửa", "Chạy trong phòng", "Xem ti vi", "Ăn cá"], answer: 0 },
      { q: "Đồng nghiệp khen món nào?", options: ["Món cá", "Thịt cừu", "Dưa hấu", "Cà phê"], answer: 0 },
      { q: "Ăn xong, mọi người làm gì?", options: ["Cùng xem phim", "Đi hát", "Về nhà ngay", "Chơi bóng rổ"], answer: 0 },
    ],
  },

  /* ============================== TRUYỆN 7 ============================== */
  {
    slug: "truyen-7-ky-nghi-cua-nguyet",
    number: 7,
    title: "Kỳ nghỉ của Nguyệt",
    titleZh: "我的中国假期",
    titlePinyin: "Wǒ de Zhōngguó jiàqī",
    summary: "Nguyệt kể lại một tháng ở Trung Quốc: sân bay, nhà mới, thảo nguyên, leo núi và tàu cao tốc.",
    icon: "旅",
    afterLesson: "hsk3-bai-6-tau-cao-toc",
    glossary: [LAN, MINH, g("阮月", "Ruǎn Yuè", "Nguyễn Nguyệt", "Nguyễn Nguyệt (tên người)")],
    paragraphs: [
      [
        s("我叫阮月，是阮兰的妹妹。", "Wǒ jiào Ruǎn Yuè, shì Ruǎn Lán de mèimei.", "Tôi tên là Nguyễn Nguyệt, là em gái của Nguyễn Lan."),
        s("这个假期，我跟姐姐一起来了北京。", "Zhège jiàqī, wǒ gēn jiějie yìqǐ lái le Běijīng.", "Kỳ nghỉ này, tôi cùng chị gái đến Bắc Kinh."),
        s("下了飞机，我发现护照不见了，着急得很。", "Xià le fēijī, wǒ fāxiàn hùzhào bújiàn le, zháojí de hěn.", "Vừa xuống máy bay, tôi phát hiện hộ chiếu không thấy đâu, cuống lắm."),
        s("后来，护照在箱子里找到了。", "Hòulái, hùzhào zài xiāngzi li zhǎodào le.", "Sau đó, hộ chiếu được tìm thấy trong va li."),
      ],
      [
        s("我们搬到了王明住的小区。", "Wǒmen bān dào le Wáng Míng zhù de xiǎoqū.", "Chúng tôi chuyển đến khu nhà nơi Vương Minh ở."),
        s("小区里有花园，环境挺好的。", "Xiǎoqū li yǒu huāyuán, huánjìng tǐng hǎo de.", "Trong khu có vườn hoa, môi trường khá tốt."),
        s("王明又热情又有意思，他总是帮助我们。", "Wáng Míng yòu rèqíng yòu yǒu yìsi, tā zǒngshì bāngzhù wǒmen.", "Vương Minh vừa nhiệt tình vừa vui tính, lúc nào cũng giúp đỡ chúng tôi."),
      ],
      [
        s("放假的时候，我们去了草原。", "Fàngjià de shíhou, wǒmen qù le cǎoyuán.", "Lúc được nghỉ, chúng tôi đi thảo nguyên."),
        s("草原跟北京一点儿也不一样，除了马以外，还有很多牛和羊。", "Cǎoyuán gēn Běijīng yìdiǎnr yě bù yíyàng, chúle mǎ yǐwài, hái yǒu hěn duō niú hé yáng.", "Thảo nguyên khác hẳn Bắc Kinh, ngoài ngựa ra còn rất nhiều bò và cừu."),
        s("我第一次骑马，开始有点儿着急，后来就不急了。", "Wǒ dì yī cì qí mǎ, kāishǐ yǒudiǎnr zháojí, hòulái jiù bù jí le.", "Lần đầu cưỡi ngựa, lúc đầu tôi hơi cuống, sau đó thì bình tĩnh lại."),
        s("回到北京，我们还去爬了山，照了很多照片，张张都好看。", "Huí dào Běijīng, wǒmen hái qù pá le shān, zhào le hěn duō zhàopiàn, zhāngzhāng dōu hǎokàn.", "Về đến Bắc Kinh, chúng tôi còn đi leo núi, chụp rất nhiều ảnh, tấm nào cũng đẹp."),
      ],
      [
        s("最后，我们坐高铁去看朋友。", "Zuìhòu, wǒmen zuò gāotiě qù kàn péngyou.", "Cuối cùng, chúng tôi đi tàu cao tốc thăm bạn."),
        s("高铁又快又安静，在车上还可以点外卖。", "Gāotiě yòu kuài yòu ānjìng, zài chē shang hái kěyǐ diǎn wàimài.", "Tàu cao tốc vừa nhanh vừa yên tĩnh, trên tàu còn gọi được đồ ăn."),
        s("我的中文越来越好，我也越来越喜欢中国了。", "Wǒ de Zhōngwén yuè lái yuè hǎo, wǒ yě yuè lái yuè xǐhuan Zhōngguó le.", "Tiếng Trung của tôi càng ngày càng tốt, tôi cũng càng ngày càng thích Trung Quốc."),
        s("如果明年还有时间，我一定再来！", "Rúguǒ míngnián hái yǒu shíjiān, wǒ yídìng zài lái!", "Nếu sang năm còn thời gian, tôi nhất định sẽ quay lại!"),
      ],
    ],
    questions: [
      { q: "Vừa xuống máy bay, Nguyệt gặp chuyện gì?", options: ["Không thấy hộ chiếu", "Mất điện thoại", "Máy bay trễ giờ", "Lạc chị gái"], answer: 0 },
      { q: "Khu nhà mới của hai chị em có gì?", options: ["Vườn hoa", "Bể bơi", "Ngân hàng", "Sân bóng"], answer: 0 },
      { q: "Lần đầu cưỡi ngựa, Nguyệt thấy thế nào?", options: ["Lúc đầu hơi cuống, sau bình tĩnh lại", "Không cuống chút nào", "Cuống đến cuối", "Không dám cưỡi"], answer: 0 },
      { q: "Nguyệt khen tàu cao tốc thế nào?", options: ["Vừa nhanh vừa yên tĩnh", "Rẻ và đông người", "Chậm nhưng sạch", "Ồn nhưng tiện"], answer: 0 },
    ],
  },

  /* ============================== TRUYỆN 8 ============================== */
  {
    slug: "truyen-8-o-lai-bac-kinh",
    number: 8,
    title: "Ở lại Bắc Kinh",
    titleZh: "我决定留在北京",
    titlePinyin: "Wǒ juédìng liú zài Běijīng",
    summary: "Lan kể về một năm nhiều chuyện: đám cưới cô Lý, Minh nằm viện, hội thao, thực tập và quyết định ở lại Bắc Kinh.",
    icon: "秋",
    afterLesson: "hsk3-bai-12-bon-mua",
    glossary: [MINH, g("小李", "Xiǎo Lǐ", "Tiểu Lý", "Tiểu Lý (tên người)"), g("留", "liú", "lưu", "ở lại")],
    paragraphs: [
      [
        s("在北京的这一年，有好多事。", "Zài Běijīng de zhè yì nián, yǒu hǎoduō shì.", "Một năm ở Bắc Kinh có rất nhiều chuyện."),
        s("春天，我们的老师结婚了。", "Chūntiān, wǒmen de lǎoshī jiéhūn le.", "Mùa xuân, cô giáo của chúng tôi kết hôn."),
        s("我和妹妹把一条黄色的裙子送给了她，她穿上好看极了。", "Wǒ hé mèimei bǎ yì tiáo huángsè de qúnzi sòng gěi le tā, tā chuān shang hǎokàn jí le.", "Tôi và em gái tặng cô một chiếc váy màu vàng, cô mặc vào đẹp cực."),
      ],
      [
        s("夏天，王明打羽毛球的时候腿突然很疼，在医院住了五天。", "Xiàtiān, Wáng Míng dǎ yǔmáoqiú de shíhou tuǐ tūrán hěn téng, zài yīyuàn zhù le wǔ tiān.", "Mùa hè, Vương Minh đang đánh cầu lông thì chân đột nhiên đau, phải nằm viện năm ngày."),
        s("出院以后，他每天下课后都去跑步，身体越来越健康。", "Chūyuàn yǐhòu, tā měi tiān xià kè hòu dōu qù pǎobù, shēntǐ yuè lái yuè jiànkāng.", "Ra viện xong, ngày nào tan học anh ấy cũng đi chạy, cơ thể càng ngày càng khoẻ."),
        s("在校园运动会上，小李打网球，越打越好。", "Zài xiàoyuán yùndònghuì shang, Xiǎo Lǐ dǎ wǎngqiú, yuè dǎ yuè hǎo.", "Ở hội thao của trường, Tiểu Lý đánh quần vợt, càng đánh càng hay."),
      ],
      [
        s("秋天，我在一家公司工作。", "Qiūtiān, wǒ zài yì jiā gōngsī gōngzuò.", "Mùa thu, tôi làm việc ở một công ty."),
        s("经理问我愿意不愿意去上海。", "Jīnglǐ wèn wǒ yuànyì bu yuànyì qù Shànghǎi.", "Giám đốc hỏi tôi có muốn đi Thượng Hải không."),
        s("对我来说，这是一个好机会，但是我不想离开我的朋友们。", "Duì wǒ lái shuō, zhè shì yí ge hǎo jīhuì, dànshì wǒ bù xiǎng líkāi wǒ de péngyoumen.", "Với tôi đây là một cơ hội tốt, nhưng tôi không muốn xa bạn bè."),
        s("我想了很久，最后决定留在北京。", "Wǒ xiǎng le hěn jiǔ, zuìhòu juédìng liú zài Běijīng.", "Tôi nghĩ rất lâu, cuối cùng quyết định ở lại Bắc Kinh."),
      ],
      [
        s("现在天气凉快了，叶子都变成了红色。", "Xiànzài tiānqì liángkuai le, yèzi dōu biànchéng le hóngsè.", "Bây giờ trời đã mát, lá cây đều chuyển màu đỏ."),
        s("这一年住下来，我越来越喜欢这个城市了。", "Zhè yì nián zhù xiàlai, wǒ yuè lái yuè xǐhuan zhège chéngshì le.", "Sống qua một năm nay, tôi càng ngày càng thích thành phố này."),
      ],
    ],
    questions: [
      { q: "Lan và em gái tặng cô giáo quà gì?", options: ["Một chiếc váy màu vàng", "Một chiếc điện thoại", "Một quả dưa hấu", "Một chiếc ô"], answer: 0 },
      { q: "Vì sao Minh phải nằm viện?", options: ["Đang đánh cầu lông thì đau chân", "Bị cảm, sốt cao", "Ngã xe đạp", "Đau tai sau khi bơi"], answer: 0 },
      { q: "Giám đốc hỏi Lan chuyện gì?", options: ["Có muốn đi Thượng Hải không", "Có muốn nghỉ phép không", "Có muốn đổi phòng họp không", "Có muốn học thêm toán không"], answer: 0 },
      { q: "Cuối cùng Lan quyết định thế nào?", options: ["Ở lại Bắc Kinh", "Đi Thượng Hải", "Về Việt Nam", "Chưa quyết định"], answer: 0 },
    ],
  },
  /* ============================== TRUYỆN 9 ============================== */
  {
    slug: "truyen-9-nam-moi",
    number: 9,
    title: "Năm mới của Minh",
    titleZh: "新的一年",
    titlePinyin: "Xīn de yì nián",
    summary: "Minh kể về mùa đông vừa qua: hàng xóm người Anh, tiết mục năm mới, chuyến đi Nam Kinh, gấu trúc, và cái Tết đầu tiên của Lan ở Trung Quốc.",
    icon: "春",
    afterLesson: "hsk3-bai-18-an-tet",
    glossary: [
      LAN,
      g("阮月", "Ruǎn Yuè", "Nguyễn Nguyệt", "Nguyễn Nguyệt (tên người)"),
      g("英国", "Yīngguó", "Anh quốc", "nước Anh"),
      g("南京", "Nánjīng", "Nam Kinh", "Nam Kinh (thành phố)"),
      g("春节", "Chūnjié", "Xuân tiết", "Tết Nguyên đán"),
      g("春晚", "Chūnwǎn", "Xuân vãn", "chương trình đón giao thừa trên truyền hình"),
      g("红包", "hóngbāo", "hồng bao", "bao lì xì"),
    ],
    paragraphs: [
      [
        s("今年冬天，我家旁边搬来了两个英国人。", "Jīnnián dōngtiān, wǒ jiā pángbiān bān lái le liǎng ge Yīngguó rén.", "Mùa đông năm nay, cạnh nhà tôi có hai người Anh chuyển đến."),
        s("他们很喜欢中国菜，阮兰常常请他们来家里吃饭。", "Tāmen hěn xǐhuan Zhōngguó cài, Ruǎn Lán chángcháng qǐng tāmen lái jiā li chī fàn.", "Họ rất thích món Trung Quốc, Nguyễn Lan hay mời họ đến nhà ăn cơm."),
      ],
      [
        s("新年晚会上，我要在校长面前讲一个故事。", "Xīnnián wǎnhuì shang, wǒ yào zài xiàozhǎng miànqián jiǎng yí ge gùshi.", "Ở buổi tiệc năm mới, tôi phải kể một câu chuyện trước mặt hiệu trưởng."),
        s("我紧张极了，阮兰笑着说：“你紧张什么啊？”", "Wǒ jǐnzhāng jí le, Ruǎn Lán xiàozhe shuō: “Nǐ jǐnzhāng shénme a?”", "Tôi căng thẳng vô cùng, Nguyễn Lan cười bảo: “Cậu căng thẳng cái gì chứ?”"),
        s("最后我讲得很好，大家都说有意思。", "Zuìhòu wǒ jiǎng de hěn hǎo, dàjiā dōu shuō yǒu yìsi.", "Cuối cùng tôi kể rất tốt, ai cũng bảo thú vị."),
      ],
      [
        s("放假以后，我带阮兰去了南京，那是我妈妈出生的地方。", "Fàngjià yǐhòu, wǒ dài Ruǎn Lán qù le Nánjīng, nà shì wǒ māma chūshēng de dìfang.", "Được nghỉ rồi, tôi dẫn Nguyễn Lan đi Nam Kinh, nơi mẹ tôi sinh ra."),
        s("回北京以后，我们又去动物园看了大熊猫。", "Huí Běijīng yǐhòu, wǒmen yòu qù dòngwùyuán kàn le dà xióngmāo.", "Về Bắc Kinh, chúng tôi lại đi sở thú xem gấu trúc."),
        s("它们一会儿吃东西，一会儿睡觉，可爱极了。", "Tāmen yíhuìr chī dōngxi, yíhuìr shuìjiào, kě'ài jí le.", "Chúng lúc thì ăn, lúc thì ngủ, đáng yêu cực kỳ."),
      ],
      [
        s("阮兰的妹妹阮月也想来中国留学，可她妈妈还没同意。", "Ruǎn Lán de mèimei Ruǎn Yuè yě xiǎng lái Zhōngguó liúxué, kě tā māma hái méi tóngyì.", "Em gái Nguyễn Lan là Nguyễn Nguyệt cũng muốn sang Trung Quốc du học, nhưng mẹ cô bé chưa đồng ý."),
        s("我认为她很聪明，只要坚持学下去，就一定能来。", "Wǒ rènwéi tā hěn cōngming, zhǐyào jiānchí xué xiàqu, jiù yídìng néng lái.", "Tôi cho rằng cô bé rất thông minh, chỉ cần kiên trì học tiếp là nhất định sẽ sang được."),
      ],
      [
        s("春节的时候，我们去叔叔阿姨家过节。", "Chūnjié de shíhou, wǒmen qù shūshu āyí jiā guòjié.", "Dịp Tết Nguyên đán, chúng tôi đến nhà chú thím ăn Tết."),
        s("大家一起包饺子、看春晚，叔叔还给了我们红包。", "Dàjiā yìqǐ bāo jiǎozi, kàn Chūnwǎn, shūshu hái gěi le wǒmen hóngbāo.", "Cả nhà cùng gói sủi cảo, xem Xuân vãn, chú còn lì xì cho chúng tôi."),
        s("这是阮兰在中国过的第一个春节，她说她不会忘记这一天。", "Zhè shì Ruǎn Lán zài Zhōngguó guò de dì yī ge Chūnjié, tā shuō tā bú huì wàngjì zhè yì tiān.", "Đây là cái Tết đầu tiên Nguyễn Lan đón ở Trung Quốc, cô ấy bảo sẽ không quên ngày này."),
      ],
      [
        s("从新年起，我的目标是每天跑步半个小时。", "Cóng xīnnián qǐ, wǒ de mùbiāo shì měi tiān pǎobù bàn ge xiǎoshí.", "Từ năm mới trở đi, mục tiêu của tôi là mỗi ngày chạy bộ nửa tiếng."),
        s("你呢？你新年的目标是什么？", "Nǐ ne? Nǐ xīnnián de mùbiāo shì shénme?", "Còn bạn? Mục tiêu năm mới của bạn là gì?"),
      ],
    ],
    questions: [
      { q: "Ai chuyển đến cạnh nhà Minh?", options: ["Hai người Anh", "Chú thím của Minh", "Cô giáo Lý", "Em gái của Lan"], answer: 0 },
      { q: "Ở tiệc năm mới, Minh phải làm gì?", options: ["Kể chuyện trước hiệu trưởng", "Hát một bài", "Nấu sủi cảo", "Đánh quần vợt"], answer: 0 },
      { q: "Nam Kinh là nơi thế nào với Minh?", options: ["Nơi mẹ Minh sinh ra", "Nơi Minh học đại học", "Nơi chú thím Minh sống", "Nơi Minh làm việc"], answer: 0 },
      { q: "Mục tiêu năm mới của Minh là gì?", options: ["Mỗi ngày chạy bộ nửa tiếng", "Đi du học Anh", "Đọc xong năm quyển sách", "Học nấu món Việt"], answer: 0 },
    ],
  },
];
