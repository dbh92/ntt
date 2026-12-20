import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

/*
 * HSK 3 theo chuẩn HSK 3.0 · Chặng 9 (bài 13–18 của giáo trình 《新HSK教程 3》, số 43–48 trên lộ trình).
 * Mỗi bài khớp bộ từ và điểm ngữ pháp của bài cùng số trong giáo trình (xem docs/hsk-3.0/tu-vung-hsk3.md).
 * Hội thoại, ví dụ, giải thích do khoá học tự viết. Câu chỉ dùng từ đã học đến bài đó (content:check kiểm tra).
 * Nhân vật: Lan (阮兰), em gái Nguyệt (阮月), Minh (王明), Tiểu Lý (小李), cô Lý (李老师).
 */

export const hsk3Chang3: HskLesson[] = [
  /* ============================== BÀI 13 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-13-hang-xom",
    number: 43,
    hsk3: { level: 3, lesson: 13 },
    title: "Hàng xóm mới",
    titleZh: "新邻居",
    titlePinyin: "Xīn línjū",
    description: "Làm quen hàng xóm nước ngoài, mời khách về nhà ăn cơm: giả thiết với ……的话，就……, câu chữ 把 với bổ ngữ xu hướng / trạng thái (把东西拿进来, 把声音开得太大), vừa… vừa… với 一边……一边…….",
    goals: ["Nếu… thì…: 有时间的话，就来我家做客", "把 + bổ ngữ: 把菜拿过来, 把字写得太小", "Vừa… vừa…: 一边吃，一边聊天儿"],
    icon: "邻",
    words: [
      w("邻居", "línjū", "lân cư", "hàng xóm", {
        pos: "danh từ",
        note: "邻 lân = láng giềng (như “lân cận”), 居 = ở.",
        example: s("我的新邻居很热情。", "Wǒ de xīn línjū hěn rèqíng.", "Hàng xóm mới của tôi rất nhiệt tình."),
      }),
      w("夫妻", "fūqī", "phu thê", "vợ chồng", {
        pos: "danh từ",
        note: "“Phu thê” – vợ chồng.",
        example: s("他们夫妻都是老师。", "Tāmen fūqī dōu shì lǎoshī.", "Hai vợ chồng họ đều là giáo viên."),
      }),
      w("来自", "láizì", "lai tự", "đến từ", {
        pos: "động từ",
        note: "来自 + nơi chốn, hơi trang trọng: 我来自越南.",
        example: s("他们来自英国。", "Tāmen láizì Yīngguó.", "Họ đến từ nước Anh."),
      }),
      w("画家", "huàjiā", "hoạ gia", "hoạ sĩ", {
        pos: "danh từ",
        note: "画 = vẽ, 家 = nhà (chuyên gia): 画家, 作家.",
        example: s("她丈夫是一个画家。", "Tā zhàngfu shì yí ge huàjiā.", "Chồng cô ấy là hoạ sĩ."),
      }),
      w("文化", "wénhuà", "văn hoá", "văn hoá", {
        pos: "danh từ",
        note: "“Văn hoá” – giống hệt tiếng Việt.",
        example: s("我对中国文化很感兴趣。", "Wǒ duì Zhōngguó wénhuà hěn gǎn xìngqù.", "Tôi rất thích văn hoá Trung Quốc."),
      }),
      w("不同", "bùtóng", "bất đồng", "khác nhau", {
        pos: "tính từ",
        note: "Bẫy: 不同 là KHÁC NHAU, không phải “bất đồng” (ý kiến trái nhau).",
        example: s("南方和北方的文化有些不同。", "Nánfāng hé běifāng de wénhuà yǒuxiē bùtóng.", "Văn hoá miền Nam và miền Bắc có chút khác nhau."),
      }),
      w("东方", "dōngfāng", "đông phương", "phương Đông", {
        pos: "danh từ",
        note: "“Đông phương” – phương Đông; cũng là hướng đông.",
        example: s("他很喜欢东方文化。", "Tā hěn xǐhuan dōngfāng wénhuà.", "Anh ấy rất thích văn hoá phương Đông."),
      }),
      w("北方", "běifāng", "bắc phương", "miền Bắc, phương Bắc", {
        pos: "danh từ",
        note: "北方人 = người miền Bắc.",
        example: s("北方人喜欢吃面。", "Běifāng rén xǐhuan chī miàn.", "Người miền Bắc thích ăn mì."),
      }),
      w("南方", "nánfāng", "nam phương", "miền Nam, phương Nam", {
        pos: "danh từ",
        note: "南方人 = người miền Nam.",
        example: s("南方人喜欢吃米饭。", "Nánfāng rén xǐhuan chī mǐfàn.", "Người miền Nam thích ăn cơm."),
      }),
      w("地图", "dìtú", "địa đồ", "bản đồ", {
        pos: "danh từ",
        note: "“Địa đồ” – bản đồ.",
        example: s("你看看手机上的地图。", "Nǐ kànkan shǒujī shang de dìtú.", "Bạn xem bản đồ trên điện thoại đi."),
      }),
      w("的话", "dehuà", "đích thoại", "nếu… thì", {
        pos: "trợ từ",
        note: "Đặt cuối vế giả thiết: ……的话，就…….",
        example: s("你有时间的话，就来我家吧。", "Nǐ yǒu shíjiān dehuà, jiù lái wǒ jiā ba.", "Nếu bạn có thời gian thì đến nhà mình nhé."),
      }),
      w("做客", "zuòkè", "tố khách", "làm khách, đến chơi nhà", {
        pos: "động từ",
        note: "来我家做客 = đến nhà tôi chơi.",
        example: s("欢迎你们来我家做客！", "Huānyíng nǐmen lái wǒ jiā zuòkè!", "Mời các bạn đến nhà mình chơi!"),
      }),
      w("请客", "qǐngkè", "thỉnh khách", "mời (ăn), đãi khách", {
        pos: "động từ",
        note: "今天我请客 = hôm nay tôi mời / tôi trả tiền.",
        example: s("今天我请客！", "Jīntiān wǒ qǐngkè!", "Hôm nay mình mời!"),
      }),
      w("客人", "kèrén", "khách nhân", "khách", {
        pos: "danh từ",
        note: "Khách đến nhà hay khách hàng.",
        example: s("今天家里有客人。", "Jīntiān jiā li yǒu kèrén.", "Hôm nay nhà có khách."),
      }),
      w("晚会", "wǎnhuì", "vãn hội", "buổi tiệc tối, dạ hội", {
        pos: "danh từ",
        note: "新年晚会 = tiệc mừng năm mới.",
        example: s("今天晚上有一个晚会。", "Jīntiān wǎnshang yǒu yí ge wǎnhuì.", "Tối nay có một buổi tiệc."),
      }),
      w("酒", "jiǔ", "tửu", "rượu", {
        pos: "danh từ",
        note: "Đã gặp trong 啤酒. 喝酒 = uống rượu.",
        example: s("我不会喝酒。", "Wǒ bú huì hē jiǔ.", "Tôi không biết uống rượu."),
      }),
      w("盘子", "pánzi", "bàn tử", "cái đĩa", {
        pos: "danh từ",
        note: "一盘菜 = một đĩa thức ăn.",
        example: s("请把盘子拿过来。", "Qǐng bǎ pánzi ná guòlai.", "Đưa giúp cái đĩa lại đây."),
      }),
      w("做法", "zuòfǎ", "tố pháp", "cách làm", {
        pos: "danh từ",
        note: "这个菜的做法 = cách nấu món này. Từ vượt chuẩn HSK 3.",
        example: s("这个菜的做法很简单。", "Zhège cài de zuòfǎ hěn jiǎndān.", "Cách làm món này rất đơn giản."),
      }),
      w("加", "jiā", "gia", "thêm, cộng", {
        pos: "động từ",
        note: "“Gia” như “gia tăng”. 加一点儿 = thêm một chút.",
        example: s("你可以加一点儿水。", "Nǐ kěyǐ jiā yìdiǎnr shuǐ.", "Bạn có thể thêm chút nước."),
      }),
      w("放", "fàng", "phóng", "đặt, để, cho vào", {
        pos: "động từ",
        note: "放在桌子上 = đặt lên bàn. 放糖 = cho đường.",
        example: s("把盘子放在桌子上吧。", "Bǎ pánzi fàng zài zhuōzi shang ba.", "Đặt đĩa lên bàn đi."),
      }),
      w("放心", "fàngxīn", "phóng tâm", "yên tâm", {
        pos: "động từ",
        note: "Ngược với 担心. 你放心吧 = bạn cứ yên tâm.",
        example: s("你放心吧，我会做的。", "Nǐ fàngxīn ba, wǒ huì zuò de.", "Bạn cứ yên tâm, mình biết làm mà."),
      }),
      w("一边", "yìbiān", "nhất biên", "vừa… (vừa…)", {
        pos: "phó từ",
        note: "一边……，一边…… = vừa… vừa…, hai việc cùng lúc.",
        example: s("我们一边吃一边聊吧。", "Wǒmen yìbiān chī yìbiān liáo ba.", "Mình vừa ăn vừa nói chuyện nhé."),
      }),
      w("聊天儿", "liáotiānr", "liêu thiên nhi", "tán gẫu, nói chuyện", {
        pos: "động từ",
        note: "Từ ly hợp: 聊了一会儿天儿.",
        example: s("我们在聊天儿。", "Wǒmen zài liáotiānr.", "Chúng tôi đang tán gẫu."),
      }),
      w("感到", "gǎndào", "cảm đáo", "cảm thấy", {
        pos: "động từ",
        note: "Như 觉得 nhưng dùng cho cảm xúc: 感到高兴.",
        example: s("认识你我感到很高兴。", "Rènshi nǐ wǒ gǎndào hěn gāoxìng.", "Quen bạn tôi thấy rất vui."),
      }),
      w("直到", "zhídào", "trực đáo", "mãi đến, cho đến", {
        pos: "động từ / giới từ",
        note: "直到……才…… = mãi đến… mới….",
        example: s("我们一直聊到十二点。", "Wǒmen yìzhí liáo dào shí'èr diǎn.", "Chúng tôi nói chuyện mãi đến mười hai giờ."),
      }),
    ],
    dialogues: [
      {
        title: "Gặp hàng xóm",
        scene: "Lan gặp đôi vợ chồng mới chuyển đến ở thang máy.",
        lines: [
          l("Lan", "你们好！你们是新来的邻居吧？", "Nǐmen hǎo! Nǐmen shì xīn lái de línjū ba?", "Chào anh chị! Anh chị là hàng xóm mới phải không?"),
          l("Người vợ", "是啊。我们夫妻来自英国，我丈夫是画家。", "Shì a. Wǒmen fūqī láizì Yīngguó, wǒ zhàngfu shì huàjiā.", "Đúng rồi. Vợ chồng tôi đến từ Anh, chồng tôi là hoạ sĩ."),
          l("Lan", "我是越南人，在这儿学习。你们觉得北京怎么样？", "Wǒ shì Yuènán rén, zài zhèr xuéxí. Nǐmen juéde Běijīng zěnmeyàng?", "Em là người Việt Nam, học ở đây. Anh chị thấy Bắc Kinh thế nào?"),
          l("Người vợ", "很有意思，可是我们还不太习惯，出门常常要看地图。", "Hěn yǒu yìsi, kěshì wǒmen hái bú tài xíguàn, chūmén chángcháng yào kàn dìtú.", "Thú vị lắm, nhưng anh chị chưa quen lắm, ra ngoài hay phải xem bản đồ."),
          l("Lan", "我住六层。你们有时间的话，就来我家做客吧！", "Wǒ zhù liù céng. Nǐmen yǒu shíjiān dehuà, jiù lái wǒ jiā zuòkè ba!", "Em ở tầng sáu. Nếu anh chị có thời gian thì đến nhà em chơi nhé!"),
        ],
      },
      {
        title: "Mời khách",
        scene: "Thứ Bảy, Lan và Nguyệt mời hàng xóm sang ăn cơm.",
        lines: [
          l("Nguyệt", "姐姐，客人快到了。我先把这些盘子拿出去。", "Jiějie, kèrén kuài dào le. Wǒ xiān bǎ zhèxiē pánzi ná chūqu.", "Chị ơi, khách sắp đến rồi. Em mang mấy cái đĩa này ra trước."),
          l("Lan", "好。你把音乐开得太大了，小一点儿吧。", "Hǎo. Nǐ bǎ yīnyuè kāi de tài dà le, xiǎo yìdiǎnr ba.", "Ừ. Em mở nhạc to quá, nhỏ lại chút đi."),
          l("Người chồng", "你们好！这是我们给你们的礼物，还有英国的酒。", "Nǐmen hǎo! Zhè shì wǒmen gěi nǐmen de lǐwù, hái yǒu Yīngguó de jiǔ.", "Chào hai em! Đây là quà của anh chị, còn có rượu của Anh nữa."),
          l("Lan", "你们太客气了！快请进，今天我请客。", "Nǐmen tài kèqi le! Kuài qǐng jìn, jīntiān wǒ qǐngkè.", "Anh chị khách sáo quá! Mời vào, hôm nay em mời."),
        ],
      },
      {
        title: "Vừa ăn vừa chuyện",
        scene: "Bên mâm cơm, mọi người nói chuyện về văn hoá.",
        lines: [
          l("Người vợ", "这个菜真好吃！做法难吗？", "Zhège cài zhēn hǎochī! Zuòfǎ nán ma?", "Món này ngon thật! Cách làm có khó không?"),
          l("Lan", "很简单，先放鱼，再加一点儿水。你放心，我可以教你。", "Hěn jiǎndān, xiān fàng yú, zài jiā yìdiǎnr shuǐ. Nǐ fàngxīn, wǒ kěyǐ jiāo nǐ.", "Đơn giản lắm, cho cá vào trước, rồi thêm chút nước. Chị yên tâm, em dạy chị."),
          l("Người chồng", "我觉得东方文化很有意思。中国南方和北方也很不同。", "Wǒ juéde dōngfāng wénhuà hěn yǒu yìsi. Zhōngguó nánfāng hé běifāng yě hěn bùtóng.", "Anh thấy văn hoá phương Đông rất thú vị. Miền Nam và miền Bắc Trung Quốc cũng rất khác nhau."),
          l("Nguyệt", "咱们一边吃，一边聊天儿吧！", "Zánmen yìbiān chī, yìbiān liáotiānr ba!", "Mình vừa ăn vừa nói chuyện đi!"),
          l("Lan", "认识你们，我感到很高兴。", "Rènshi nǐmen, wǒ gǎndào hěn gāoxìng.", "Quen được anh chị, em thấy rất vui."),
        ],
      },
    ],
    grammar: [
      {
        title: "……的话，就……: nếu… thì…",
        pattern: "(如果) + Giả thiết + 的话，(Chủ ngữ) + 就 + Kết quả",
        explanation:
          "的话 đặt cuối vế giả thiết, hay dùng trong văn nói; có thể dùng một mình hoặc cùng 如果: 如果你有时间的话. Vế sau thường có 就.",
        compareVi: "Giống “nếu… thì…”, “… thì…”. 的话 giống chữ “thì” đặt sau vế giả thiết.",
        examples: [
          s("你们有时间的话，就来我家做客。", "Nǐmen yǒu shíjiān dehuà, jiù lái wǒ jiā zuòkè.", "Nếu các bạn có thời gian thì đến nhà mình chơi."),
          s("你觉得满意的话，咱们就买。", "Nǐ juéde mǎnyì dehuà, zánmen jiù mǎi.", "Bạn thấy hài lòng thì mình mua."),
          s("明天天气好的话，我就去爬山。", "Míngtiān tiānqì hǎo dehuà, wǒ jiù qù pá shān.", "Mai trời đẹp thì tôi đi leo núi."),
        ],
      },
      {
        title: "Câu chữ 把 (4): với bổ ngữ xu hướng / trạng thái",
        pattern: "Chủ ngữ + 把 + Vật + Động từ + Bổ ngữ xu hướng / 得 + Trạng thái",
        explanation:
          "Câu chữ 把 nói hành động làm vật thay đổi chỗ (把盘子拿出去 – mang đĩa ra ngoài) hoặc thay đổi trạng thái (把音乐开得太大了 – mở nhạc to quá).",
        compareVi: "Giống “mang … ra”, “mở … to quá” trong tiếng Việt, nhưng vật đứng sau 把, trước động từ.",
        examples: [
          s("我先把这些盘子拿出去。", "Wǒ xiān bǎ zhèxiē pánzi ná chūqu.", "Tôi mang mấy cái đĩa này ra trước."),
          s("你把音乐开得太大了。", "Nǐ bǎ yīnyuè kāi de tài dà le.", "Bạn mở nhạc to quá."),
          s("你把字写得太小了，我看不清楚。", "Nǐ bǎ zì xiě de tài xiǎo le, wǒ kàn bu qīngchu.", "Bạn viết chữ nhỏ quá, tôi nhìn không rõ."),
        ],
      },
      {
        title: "一边……，一边……: vừa… vừa…",
        pattern: "(Chủ ngữ) + 一边 + Động từ 1，一边 + Động từ 2",
        explanation:
          "Hai hành động diễn ra cùng lúc: 一边吃，一边聊天儿 (vừa ăn vừa nói chuyện). Văn nói có thể rút gọn thành 边……边……: 边走边说.",
        compareVi: "Giống hệt “vừa… vừa…” khi nói hai việc cùng lúc. (又……又…… thì dùng cho hai đặc điểm.)",
        examples: [
          s("咱们一边吃蛋糕，一边聊天儿吧。", "Zánmen yìbiān chī dàngāo, yìbiān liáotiānr ba.", "Mình vừa ăn bánh vừa nói chuyện nhé."),
          s("我喜欢一边跑步，一边听音乐。", "Wǒ xǐhuan yìbiān pǎobù, yìbiān tīng yīnyuè.", "Tôi thích vừa chạy bộ vừa nghe nhạc."),
          s("你不应该边开车边打电话。", "Nǐ bù yīnggāi biān kāi chē biān dǎ diànhuà.", "Bạn không nên vừa lái xe vừa gọi điện."),
        ],
      },
    ],
    characters: [
      c("邻", "lín", "lân", "láng giềng", "Những người ở cùng một làng (阝) – hàng xóm.", "令 (lệnh) + 阝 (ấp – làng)"),
      c("居", "jū", "cư", "ở", "Người ngồi (尸) yên một chỗ lâu (古) – cư ngụ.", "尸 (thi) + 古 (cổ)"),
      c("夫", "fū", "phu", "chồng; đàn ông", "Người lớn (大) cài trâm trên đầu (一) – người đàn ông trưởng thành."),
      c("妻", "qī", "thê", "vợ", "Người phụ nữ (女) tay cầm việc nhà – người vợ.", "女 (nữ) ở dưới"),
      c("盘", "pán", "bàn", "đĩa, mâm", "Đồ đựng (皿) để bày thức ăn; 舟 gợi hình.", "舟 (chu) + 皿 (mãnh – đồ đựng)"),
    ],
    arrange: [
      { vi: "Nếu các bạn có thời gian thì đến nhà mình chơi.", tokens: ["你们", "有时间的话，", "就", "来我家", "做客"], pinyin: "Nǐmen yǒu shíjiān dehuà, jiù lái wǒ jiā zuòkè." },
      { vi: "Bạn mở nhạc to quá.", tokens: ["你", "把音乐", "开得", "太大了"], pinyin: "Nǐ bǎ yīnyuè kāi de tài dà le." },
      { vi: "Mình vừa ăn vừa nói chuyện nhé.", tokens: ["咱们", "一边", "吃，", "一边", "聊天儿吧"], pinyin: "Zánmen yìbiān chī, yìbiān liáotiānr ba." },
    ],
    culture: {
      title: "Làm khách nhà người Trung Quốc",
      body:
        "Được mời đến nhà người Trung Quốc, khách thường mang quà: hoa quả, rượu, trà hay bánh. Chủ nhà hay gắp thức ăn cho khách và mời liên tục 多吃点儿！ Ăn hết sạch đĩa có thể khiến chủ nhà nghĩ món chưa đủ, nên để lại một chút là lịch sự. Trên bàn rượu, người ta hay nâng ly nói 干杯！ (cạn ly).",
    },
  },

  /* ============================== BÀI 14 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-14-tiec-nam-moi",
    number: 44,
    hsk3: { level: 3, lesson: 14 },
    title: "Tiết mục mừng năm mới",
    titleZh: "新年晚会的节目",
    titlePinyin: "Xīnnián wǎnhuì de jiémù",
    description: "Chuẩn bị tiết mục cho tiệc năm mới của trường: câu bị động với 被 (书被借走了), làm trước làm sau với 先……再 / 然后……, gạt đi lo lắng của người khác với “× 什么啊” (紧张什么啊).",
    goals: ["Bị động: 这本书被别人借走了", "Trước… rồi…: 先去图书馆，然后去练习", "Gạt đi: 紧张什么啊！远什么啊！"],
    icon: "节",
    words: [
      w("节目", "jiémù", "tiết mục", "tiết mục, chương trình", {
        pos: "danh từ",
        note: "“Tiết mục” – giống tiếng Việt. 电视节目 = chương trình ti vi.",
        example: s("你们班表演什么节目？", "Nǐmen bān biǎoyǎn shénme jiémù?", "Lớp bạn diễn tiết mục gì?"),
      }),
      w("表演", "biǎoyǎn", "biểu diễn", "biểu diễn", {
        pos: "động từ / danh từ",
        note: "“Biểu diễn” – giống hệt tiếng Việt.",
        example: s("她的表演非常好。", "Tā de biǎoyǎn fēicháng hǎo.", "Màn biểu diễn của cô ấy rất hay."),
      }),
      w("班级", "bānjí", "ban cấp", "lớp (học)", {
        pos: "danh từ",
        note: "Trang trọng hơn 班.",
        example: s("每个班级都有一个节目。", "Měi ge bānjí dōu yǒu yí ge jiémù.", "Lớp nào cũng có một tiết mục."),
      }),
      w("校长", "xiàozhǎng", "hiệu trưởng", "hiệu trưởng", {
        pos: "danh từ",
        note: "“Hiệu trưởng” – 长 đọc zhǎng.",
        example: s("校长也来看我们的表演。", "Xiàozhǎng yě lái kàn wǒmen de biǎoyǎn.", "Hiệu trưởng cũng đến xem chúng tôi diễn."),
      }),
      w("留学生", "liúxuéshēng", "lưu học sinh", "du học sinh", {
        pos: "danh từ",
        note: "“Lưu học sinh” – học sinh du học.",
        example: s("我们班有很多留学生。", "Wǒmen bān yǒu hěn duō liúxuéshēng.", "Lớp tôi có nhiều du học sinh."),
      }),
      w("女生", "nǚshēng", "nữ sinh", "nữ sinh, bạn nữ", {
        pos: "danh từ",
        note: "Ngược lại: 男生.",
        example: s("我们班女生比男生多。", "Wǒmen bān nǚshēng bǐ nánshēng duō.", "Lớp tôi nữ nhiều hơn nam."),
      }),
      w("跳", "tiào", "khiêu", "nhảy", {
        pos: "động từ",
        note: "Đã gặp trong 跳舞. 跳高 = nhảy cao.",
        example: s("你们跳什么舞？", "Nǐmen tiào shénme wǔ?", "Các bạn nhảy điệu gì?"),
      }),
      w("故事", "gùshi", "cố sự", "câu chuyện", {
        pos: "danh từ",
        note: "讲故事 = kể chuyện.",
        example: s("我给你讲一个故事。", "Wǒ gěi nǐ jiǎng yí ge gùshi.", "Mình kể bạn nghe một câu chuyện."),
      }),
      w("名人", "míngrén", "danh nhân", "người nổi tiếng", {
        pos: "danh từ",
        note: "“Danh nhân” – người có tiếng.",
        example: s("这是一个名人的故事。", "Zhè shì yí ge míngrén de gùshi.", "Đây là câu chuyện về một người nổi tiếng."),
      }),
      w("图书馆", "túshūguǎn", "đồ thư quán", "thư viện", {
        pos: "danh từ",
        note: "图书 = sách, 馆 = toà nhà.",
        example: s("我去图书馆借书。", "Wǒ qù túshūguǎn jiè shū.", "Tôi đến thư viện mượn sách."),
      }),
      w("被", "bèi", "bị", "bị, được (câu bị động)", {
        pos: "giới từ",
        note: "Chủ ngữ + 被 + người làm + động từ + …: 书被别人借走了.",
        example: s("我的书被弟弟拿走了。", "Wǒ de shū bèi dìdi ná zǒu le.", "Sách của tôi bị em trai lấy mất rồi."),
      }),
      w("词典", "cídiǎn", "từ điển", "từ điển", {
        pos: "danh từ",
        note: "“Từ điển” – giống hệt tiếng Việt.",
        example: s("你可以查一下词典。", "Nǐ kěyǐ chá yíxià cídiǎn.", "Bạn có thể tra từ điển."),
      }),
      w("电子书", "diànzǐshū", "điện tử thư", "sách điện tử", {
        pos: "danh từ",
        note: "电子 = điện tử.",
        example: s("我常在手机上看电子书。", "Wǒ cháng zài shǒujī shang kàn diànzǐshū.", "Tôi hay đọc sách điện tử trên điện thoại."),
      }),
      w("报纸", "bàozhǐ", "báo chỉ", "báo (giấy)", {
        pos: "danh từ",
        note: "看报纸 = đọc báo.",
        example: s("爷爷每天早上看报纸。", "Yéye měi tiān zǎoshang kàn bàozhǐ.", "Sáng nào ông cũng đọc báo."),
      }),
      w("网站", "wǎngzhàn", "võng trạm", "trang web", {
        pos: "danh từ",
        note: "网 = mạng, 站 = trạm.",
        example: s("这个网站上有很多电子书。", "Zhège wǎngzhàn shang yǒu hěn duō diànzǐshū.", "Trang web này có nhiều sách điện tử."),
      }),
      w("视频", "shìpín", "thị tần", "video", {
        pos: "danh từ",
        note: "看视频 = xem video. Từ vượt chuẩn HSK 3.",
        example: s("我在网上看了一个视频。", "Wǒ zài wǎng shang kàn le yí ge shìpín.", "Tôi xem một video trên mạng."),
      }),
      w("节", "jié", "tiết", "tiết (học); ngày lễ", {
        pos: "lượng từ / danh từ",
        note: "一节课 = một tiết học. 春节 = Tết.",
        example: s("今天下午有两节课。", "Jīntiān xiàwǔ yǒu liǎng jié kè.", "Chiều nay có hai tiết học."),
      }),
      w("然后", "ránhòu", "nhiên hậu", "sau đó, rồi", {
        pos: "liên từ",
        note: "先……，然后…… = trước…, sau đó….",
        example: s("我先吃饭，然后去图书馆。", "Wǒ xiān chī fàn, ránhòu qù túshūguǎn.", "Tôi ăn cơm trước, sau đó đến thư viện."),
      }),
      w("最后", "zuìhòu", "tối hậu", "cuối cùng", {
        pos: "danh từ",
        note: "最后一个 = cái cuối cùng.",
        example: s("我们的节目是最后一个。", "Wǒmen de jiémù shì zuìhòu yí ge.", "Tiết mục của chúng tôi là cuối cùng."),
      }),
      w("最好", "zuìhǎo", "tối hảo", "tốt nhất là, nên", {
        pos: "phó từ",
        note: "你最好…… = tốt nhất bạn nên….",
        example: s("你最好早点儿来。", "Nǐ zuìhǎo zǎo diǎnr lái.", "Tốt nhất bạn nên đến sớm một chút."),
      }),
      w("一块儿", "yíkuàir", "nhất khối nhi", "cùng nhau", {
        pos: "phó từ",
        note: "Khẩu ngữ, như 一起.",
        example: s("我们一块儿去吧。", "Wǒmen yíkuàir qù ba.", "Mình cùng đi nhé."),
      }),
      w("面前", "miànqián", "diện tiền", "trước mặt", {
        pos: "danh từ",
        note: "在大家面前 = trước mặt mọi người.",
        example: s("我怕在大家面前说话。", "Wǒ pà zài dàjiā miànqián shuōhuà.", "Tôi sợ nói trước mặt mọi người."),
      }),
      w("相信", "xiāngxìn", "tương tín", "tin, tin tưởng", {
        pos: "động từ",
        note: "相信我！ = tin mình đi!",
        example: s("我相信你一定能做好。", "Wǒ xiāngxìn nǐ yídìng néng zuò hǎo.", "Mình tin bạn nhất định làm tốt."),
      }),
      w("忘记", "wàngjì", "vong ký", "quên", {
        pos: "động từ",
        note: "Như 忘, trang trọng hơn một chút.",
        example: s("我忘记带词典了。", "Wǒ wàngjì dài cídiǎn le.", "Tôi quên mang từ điển rồi."),
      }),
      w("怎么办", "zěnme bàn", "chẩm ma biện", "làm sao bây giờ", {
        pos: "cụm từ",
        note: "Hỏi cách xử lý: 怎么办？ = làm sao đây?",
        example: s("书被借走了，怎么办？", "Shū bèi jiè zǒu le, zěnme bàn?", "Sách bị mượn mất rồi, làm sao bây giờ?"),
      }),
    ],
    dialogues: [
      {
        title: "Chọn tiết mục",
        scene: "Lớp Lan chuẩn bị tiết mục cho tiệc mừng năm mới của trường.",
        lines: [
          l("Cô Lý", "新年晚会每个班级都要表演一个节目。我们班表演什么？", "Xīnnián wǎnhuì měi ge bānjí dōu yào biǎoyǎn yí ge jiémù. Wǒmen bān biǎoyǎn shénme?", "Tiệc năm mới, lớp nào cũng phải diễn một tiết mục. Lớp mình diễn gì nhỉ?"),
          l("Lan", "我们班留学生多，女生可以跳舞，男生唱歌。", "Wǒmen bān liúxuéshēng duō, nǚshēng kěyǐ tiàowǔ, nánshēng chàng gē.", "Lớp mình nhiều du học sinh, các bạn nữ có thể nhảy, các bạn nam hát."),
          l("Minh", "我想讲一个名人的故事。", "Wǒ xiǎng jiǎng yí ge míngrén de gùshi.", "Mình muốn kể chuyện về một người nổi tiếng."),
          l("Cô Lý", "好主意！你最好先去图书馆找找书，然后写一个短一点儿的故事。", "Hǎo zhǔyi! Nǐ zuìhǎo xiān qù túshūguǎn zhǎozhao shū, ránhòu xiě yí ge duǎn yìdiǎnr de gùshi.", "Ý hay đấy! Tốt nhất em đến thư viện tìm sách trước, rồi viết một câu chuyện ngắn ngắn."),
        ],
      },
      {
        title: "Ở thư viện",
        scene: "Minh và Lan đến thư viện.",
        lines: [
          l("Minh", "这本书被别人借走了！怎么办？", "Zhè běn shū bèi biérén jiè zǒu le! Zěnme bàn?", "Cuốn sách này bị người khác mượn mất rồi! Làm sao bây giờ?"),
          l("Lan", "别着急。图书馆的网站上有电子书，你可以先看电子书。", "Bié zháojí. Túshūguǎn de wǎngzhàn shang yǒu diànzǐshū, nǐ kěyǐ xiān kàn diànzǐshū.", "Đừng cuống. Trang web thư viện có sách điện tử, bạn đọc sách điện tử trước đã."),
          l("Minh", "我还忘记带词典了，有些词我看不懂。", "Wǒ hái wàngjì dài cídiǎn le, yǒuxiē cí wǒ kàn bu dǒng.", "Mình còn quên mang từ điển, có mấy từ mình đọc không hiểu."),
          l("Lan", "我手机上有词典。我们一块儿看，看完了再去看视频。", "Wǒ shǒujī shang yǒu cídiǎn. Wǒmen yíkuàir kàn, kàn wán le zài qù kàn shìpín.", "Điện thoại mình có từ điển. Mình cùng đọc, đọc xong rồi xem video."),
        ],
      },
      {
        title: "Trước giờ diễn",
        scene: "Tối tiệc năm mới, tiết mục của Minh là cuối cùng.",
        lines: [
          l("Minh", "我们的节目是最后一个。一想到要在校长和那么多同学面前讲故事，我就很紧张。", "Wǒmen de jiémù shì zuìhòu yí ge. Yì xiǎng dào yào zài xiàozhǎng hé nàme duō tóngxué miànqián jiǎng gùshi, wǒ jiù hěn jǐnzhāng.", "Tiết mục của mình là cuối cùng. Cứ nghĩ phải kể chuyện trước mặt hiệu trưởng và bao nhiêu bạn là mình lại run."),
          l("Lan", "紧张什么啊！你练习了一个星期了，我相信你。", "Jǐnzhāng shénme a! Nǐ liànxí le yí ge xīngqī le, wǒ xiāngxìn nǐ.", "Run gì chứ! Bạn tập cả tuần rồi, mình tin bạn."),
          l("Minh", "可是我最近胖了，穿这件衣服不好看。", "Kěshì wǒ zuìjìn pàng le, chuān zhè jiàn yīfu bù hǎokàn.", "Nhưng dạo này mình béo lên, mặc áo này không đẹp."),
          l("Lan", "胖什么啊！快去吧，大家都在等你呢。", "Pàng shénme a! Kuài qù ba, dàjiā dōu zài děng nǐ ne.", "Béo gì mà béo! Đi nhanh lên, mọi người đang đợi bạn kìa."),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu bị động (1): 被",
        pattern: "Chủ ngữ (người / vật chịu tác động) + 被 + (Người làm) + Động từ + Thành phần khác",
        explanation:
          "Câu chữ 被 nhấn mạnh chủ ngữ CHỊU tác động của hành động, thường mang sắc thái không mong muốn: 这本书被别人借走了 (cuốn sách bị người khác mượn mất rồi). Người làm sau 被 có thể lược đi. Phó từ, động từ năng nguyện đứng trước 被. Sau động từ phải có thành phần khác (了, bổ ngữ…).",
        compareVi: "Giống “bị…” trong tiếng Việt: sách bị mượn mất. Chú ý tiếng Trung không dùng 被 cho việc tốt như tiếng Việt dùng “được”.",
        examples: [
          s("这本书被别人借走了。", "Zhè běn shū bèi biérén jiè zǒu le.", "Cuốn sách này bị người khác mượn mất rồi."),
          s("水果可能被弟弟吃了。", "Shuǐguǒ kěnéng bèi dìdi chī le.", "Hoa quả có lẽ bị em trai ăn mất rồi."),
          s("我的名字常常被叫错。", "Wǒ de míngzi chángcháng bèi jiào cuò.", "Tên tôi hay bị gọi nhầm."),
        ],
      },
      {
        title: "先……，再 / 然后……: trước…, rồi…",
        pattern: "先 + Việc 1，再 / 然后 + Việc 2 (，最后 + Việc 3)",
        explanation:
          "Nói thứ tự trước sau của các việc: 先去图书馆，然后去游泳 (đến thư viện trước, sau đó đi bơi). 再 và 然后 dùng được cả hai, có thể đi cùng nhau: 然后再…….",
        compareVi: "Giống “trước…, rồi…, sau đó…” trong tiếng Việt.",
        examples: [
          s("我要先去图书馆借书，然后去游泳。", "Wǒ yào xiān qù túshūguǎn jiè shū, ránhòu qù yóuyǒng.", "Tôi phải đến thư viện mượn sách trước, sau đó đi bơi."),
          s("你先去买票，再来这里找我。", "Nǐ xiān qù mǎi piào, zài lái zhèli zhǎo wǒ.", "Bạn đi mua vé trước, rồi đến đây tìm tôi."),
          s("你们先休息一会儿，然后再出来吃饭。", "Nǐmen xiān xiūxi yíhuìr, ránhòu zài chūlai chī fàn.", "Các bạn nghỉ một lát trước, rồi ra ăn cơm."),
        ],
      },
      {
        title: "× 什么 (啊): gạt đi, an ủi",
        pattern: "Tính từ / Động từ + 什么 (啊)",
        explanation:
          "Lặp lại từ người kia vừa nói + 什么啊 để gạt đi nỗi lo hay phản bác nhẹ nhàng: 紧张什么啊！ (run gì chứ!), 远什么啊！ (xa gì mà xa!). Câu này không hỏi, mà mang giọng an ủi hoặc cãi lại.",
        compareVi: "Giống “… gì mà …!”, “… gì chứ!” trong tiếng Việt: béo gì mà béo!",
        examples: [
          s("紧张什么啊！我相信你。", "Jǐnzhāng shénme a! Wǒ xiāngxìn nǐ.", "Run gì chứ! Mình tin bạn."),
          s("远什么啊！走十分钟就到了。", "Yuǎn shénme a! Zǒu shí fēnzhōng jiù dào le.", "Xa gì mà xa! Đi bộ mười phút là tới."),
          s("贵什么啊！这家饭馆的菜挺便宜的。", "Guì shénme a! Zhè jiā fànguǎn de cài tǐng piányi de.", "Đắt gì mà đắt! Món ở quán này khá rẻ."),
        ],
      },
    ],
    characters: [
      c("被", "bèi", "bị", "bị; chăn", "Tấm chăn (衤) phủ lên da (皮) – bị phủ lên, chịu tác động.", "衤 (y – áo) + 皮 (bì – da)"),
      c("演", "yǎn", "diễn", "diễn", "Nước (氵) chảy dài – diễn ra, biểu diễn.", "氵 (thuỷ) + 寅 (dần)"),
      c("馆", "guǎn", "quán", "nhà, quán", "Nơi ăn (饣) ở của khách (官).", "饣 (thực) + 官 (quan)"),
      c("跳", "tiào", "khiêu", "nhảy", "Chân (⻊) bật lên như điềm báo (兆).", "⻊ (túc – chân) + 兆 (triệu)"),
      c("信", "xìn", "tín", "tin; thư", "Người (亻) giữ lời nói (言) – đáng tin.", "亻 (nhân) + 言 (ngôn – lời)"),
    ],
    arrange: [
      { vi: "Cuốn sách này bị người khác mượn mất rồi.", tokens: ["这本书", "被", "别人", "借走了"], pinyin: "Zhè běn shū bèi biérén jiè zǒu le." },
      { vi: "Tôi ăn cơm trước, sau đó đến thư viện.", tokens: ["我", "先", "吃饭，", "然后", "去图书馆"], pinyin: "Wǒ xiān chī fàn, ránhòu qù túshūguǎn." },
      { vi: "Run gì chứ! Mình tin bạn.", tokens: ["紧张", "什么啊！", "我", "相信你"], pinyin: "Jǐnzhāng shénme a! Wǒ xiāngxìn nǐ." },
    ],
    culture: {
      title: "Tiệc năm mới ở trường",
      body:
        "Cuối tháng 12, nhiều trường học và công ty ở Trung Quốc tổ chức 新年晚会 để đón năm mới dương lịch: mỗi lớp góp một tiết mục hát, múa, kể chuyện hay 相声 (tấu nói). Đêm Giao thừa Tết âm lịch, cả nước xem chương trình 春晚 trên truyền hình – một trong những chương trình có nhiều người xem nhất thế giới.",
    },
  },

  /* ============================== BÀI 15 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-15-nam-kinh",
    number: 45,
    hsk3: { level: 3, lesson: 15 },
    title: "Về quê mẹ ở Nam Kinh",
    titleZh: "我妈妈是南京人",
    titlePinyin: "Wǒ māma shì Nánjīng rén",
    description: "Về thăm quê, đi dạo thành phố: “dựa theo” với 根据, lặp cụm số lượng (一天一天地, 一点儿一点儿), nêu quan điểm với 在……看来, “chẳng mấy chốc” với 不一会儿.",
    goals: ["Dựa theo: 根据地图，我们往前走", "Từng chút một: 一天一天地好起来", "Theo… thấy: 在我看来, 不一会儿就到了"],
    icon: "河",
    words: [
      w("外地", "wàidì", "ngoại địa", "nơi khác, tỉnh khác", {
        pos: "danh từ",
        note: "外地人 = người nơi khác đến.",
        example: s("他是外地人，不是北京人。", "Tā shì wàidì rén, bú shì Běijīng rén.", "Anh ấy là người nơi khác, không phải người Bắc Kinh."),
      }),
      w("游客", "yóukè", "du khách", "du khách", {
        pos: "danh từ",
        note: "“Du khách” – giống hệt tiếng Việt.",
        example: s("这里的游客很多。", "Zhèli de yóukè hěn duō.", "Ở đây rất nhiều du khách."),
      }),
      w("景点", "jǐngdiǎn", "cảnh điểm", "điểm tham quan", {
        pos: "danh từ",
        note: "景 = cảnh, 点 = điểm. Từ vượt chuẩn HSK 3.",
        example: s("南京有很多有名的景点。", "Nánjīng yǒu hěn duō yǒumíng de jǐngdiǎn.", "Nam Kinh có nhiều điểm tham quan nổi tiếng."),
      }),
      w("有名", "yǒumíng", "hữu danh", "nổi tiếng", {
        pos: "tính từ",
        note: "“Có danh” – nổi tiếng.",
        example: s("这家饭馆很有名。", "Zhè jiā fànguǎn hěn yǒumíng.", "Quán này rất nổi tiếng."),
      }),
      w("了解", "liǎojiě", "liễu giải", "hiểu, tìm hiểu", {
        pos: "động từ",
        note: "Hiểu sâu về người, việc: 了解中国文化.",
        example: s("我想多了解南京的历史。", "Wǒ xiǎng duō liǎojiě Nánjīng de lìshǐ.", "Tôi muốn tìm hiểu thêm lịch sử Nam Kinh."),
      }),
      w("根据", "gēnjù", "căn cứ", "căn cứ, dựa theo", {
        pos: "giới từ / danh từ",
        note: "“Căn cứ” – dựa vào. 根据地图 = theo bản đồ.",
        example: s("根据地图，景点就在附近。", "Gēnjù dìtú, jǐngdiǎn jiù zài fùjìn.", "Theo bản đồ, điểm tham quan ở ngay gần đây."),
      }),
      w("附近", "fùjìn", "phụ cận", "gần đây, lân cận", {
        pos: "danh từ",
        note: "“Phụ cận” – vùng xung quanh.",
        example: s("附近有地铁站吗？", "Fùjìn yǒu dìtiě zhàn ma?", "Gần đây có ga tàu điện không?"),
      }),
      w("马路", "mǎlù", "mã lộ", "đường cái", {
        pos: "danh từ",
        note: "过马路 = qua đường.",
        example: s("过马路要小心。", "Guò mǎlù yào xiǎoxīn.", "Qua đường phải cẩn thận."),
      }),
      w("段", "duàn", "đoạn", "đoạn, quãng", {
        pos: "lượng từ",
        note: "一段路 = một đoạn đường, 一段时间 = một khoảng thời gian.",
        example: s("我们再走一段路就到了。", "Wǒmen zài zǒu yí duàn lù jiù dào le.", "Mình đi thêm một đoạn nữa là tới."),
      }),
      w("经过", "jīngguò", "kinh quá", "đi qua; trải qua", {
        pos: "động từ",
        note: "经过一个公园 = đi ngang một công viên.",
        example: s("我们经过了一条河。", "Wǒmen jīngguò le yì tiáo hé.", "Chúng tôi đi qua một con sông."),
      }),
      w("河", "hé", "hà", "sông", {
        pos: "danh từ",
        note: "“Hà” như “sơn hà”. 黄河 = sông Hoàng Hà.",
        example: s("河边有很多老人。", "Hé biān yǒu hěn duō lǎorén.", "Bên sông có nhiều người già."),
      }),
      w("西北", "xīběi", "tây bắc", "tây bắc", {
        pos: "danh từ",
        note: "Tiếng Trung nói 西北, tiếng Việt nói “tây bắc” – cùng thứ tự.",
        example: s("中国西北的冬天特别冷。", "Zhōngguó xīběi de dōngtiān tèbié lěng.", "Mùa đông vùng tây bắc Trung Quốc lạnh lắm."),
      }),
      w("蓝", "lán", "lam", "xanh lam, xanh da trời", {
        pos: "tính từ",
        note: "“Lam” – xanh da trời. 蓝色 = màu xanh lam.",
        example: s("今天的天特别蓝。", "Jīntiān de tiān tèbié lán.", "Hôm nay trời xanh đặc biệt."),
      }),
      w("草地", "cǎodì", "thảo địa", "bãi cỏ", {
        pos: "danh từ",
        note: "草 = cỏ, 地 = đất.",
        example: s("孩子们在草地上玩儿。", "Háizimen zài cǎodì shang wánr.", "Bọn trẻ chơi trên bãi cỏ."),
      }),
      w("老人", "lǎorén", "lão nhân", "người già", {
        pos: "danh từ",
        note: "“Lão nhân” – người già.",
        example: s("公园里有很多老人在锻炼。", "Gōngyuán li yǒu hěn duō lǎorén zài duànliàn.", "Trong công viên có nhiều người già đang tập thể dục."),
      }),
      w("养", "yǎng", "dưỡng", "nuôi", {
        pos: "động từ",
        note: "“Dưỡng” như “nuôi dưỡng”. 养狗 = nuôi chó.",
        example: s("我奶奶养了一只猫。", "Wǒ nǎinai yǎng le yì zhī māo.", "Bà tôi nuôi một con mèo."),
      }),
      w("游戏", "yóuxì", "du hí", "trò chơi", {
        pos: "danh từ",
        note: "玩游戏 = chơi trò chơi, chơi game.",
        example: s("弟弟喜欢玩游戏。", "Dìdi xǐhuan wán yóuxì.", "Em trai thích chơi game."),
      }),
      w("放学", "fàngxué", "phóng học", "tan học (trẻ con)", {
        pos: "động từ",
        note: "Dùng cho học sinh phổ thông. Sinh viên hay nói 下课.",
        example: s("放学以后，孩子们在草地上玩儿。", "Fàngxué yǐhòu, háizimen zài cǎodì shang wánr.", "Tan học, bọn trẻ chơi trên bãi cỏ."),
      }),
      w("平时", "píngshí", "bình thời", "ngày thường, bình thường", {
        pos: "danh từ",
        note: "平时 = ngày thường (khác với dịp nghỉ, dịp đặc biệt).",
        example: s("我平时很忙，星期六才有时间。", "Wǒ píngshí hěn máng, xīngqīliù cái yǒu shíjiān.", "Ngày thường tôi bận, thứ Bảy mới rảnh."),
      }),
      w("遇见", "yùjiàn", "ngộ kiến", "gặp (tình cờ)", {
        pos: "động từ",
        note: "Như 遇到, thường dùng với người.",
        example: s("我在路上遇见了老同学。", "Wǒ zài lù shang yùjiàn le lǎo tóngxué.", "Tôi gặp bạn học cũ trên đường."),
      }),
      w("聊", "liáo", "liêu", "tán gẫu, trò chuyện", {
        pos: "động từ",
        note: "Đã gặp trong 聊天儿. 聊一聊 = trò chuyện một lát.",
        example: s("我们聊了一个下午。", "Wǒmen liáo le yí ge xiàwǔ.", "Chúng tôi trò chuyện cả buổi chiều."),
      }),
      w("关系", "guānxi", "quan hệ", "quan hệ, mối quan hệ", {
        pos: "danh từ",
        note: "“Quan hệ” – giống tiếng Việt. 没关系 = không sao.",
        example: s("我们的关系很好。", "Wǒmen de guānxi hěn hǎo.", "Quan hệ của chúng tôi rất tốt."),
      }),
      w("可是", "kěshì", "khả thị", "nhưng", {
        pos: "liên từ",
        note: "Như 但是, hay dùng trong văn nói.",
        example: s("我很想去，可是没有时间。", "Wǒ hěn xiǎng qù, kěshì méiyǒu shíjiān.", "Tôi rất muốn đi, nhưng không có thời gian."),
      }),
      w("以上", "yǐshàng", "dĩ thượng", "trở lên; trên đây", {
        pos: "danh từ",
        note: "一千年以上 = trên một nghìn năm.",
        example: s("这条街有一千年以上的历史。", "Zhè tiáo jiē yǒu yìqiān nián yǐshàng de lìshǐ.", "Con phố này có lịch sử trên một nghìn năm."),
      }),
    ],
    dialogues: [
      {
        title: "Đến Nam Kinh",
        scene: "Kỳ nghỉ đông, Minh rủ Lan đi tàu cao tốc về Nam Kinh, quê mẹ Minh.",
        lines: [
          l("Lan", "你是北京人，怎么对南京这么了解？", "Nǐ shì Běijīng rén, zěnme duì Nánjīng zhème liǎojiě?", "Bạn là người Bắc Kinh, sao lại rành Nam Kinh thế?"),
          l("Minh", "我妈妈是南京人，放假的时候我常来这儿。", "Wǒ māma shì Nánjīng rén, fàngjià de shíhou wǒ cháng lái zhèr.", "Mẹ mình là người Nam Kinh, được nghỉ là mình hay về đây."),
          l("Lan", "南京有什么有名的景点？", "Nánjīng yǒu shénme yǒumíng de jǐngdiǎn?", "Nam Kinh có điểm tham quan nào nổi tiếng?"),
          l("Minh", "很多！在我看来，河边最好看。你平时那么忙，这次好好玩儿吧。", "Hěn duō! Zài wǒ kànlái, hé biān zuì hǎokàn. Nǐ píngshí nàme máng, zhè cì hǎohāo wánr ba.", "Nhiều lắm! Theo mình thì bờ sông đẹp nhất. Ngày thường bạn bận thế, lần này chơi cho đã nhé."),
        ],
      },
      {
        title: "Đi dạo bên sông",
        scene: "Hai người đi bộ theo bản đồ.",
        lines: [
          l("Lan", "根据地图，我们再走一段路，经过一条马路就到了。", "Gēnjù dìtú, wǒmen zài zǒu yí duàn lù, jīngguò yì tiáo mǎlù jiù dào le.", "Theo bản đồ, mình đi thêm một đoạn, qua một con đường là tới."),
          l("Minh", "你看，河边有好多游客，很多都是外地人。", "Nǐ kàn, hé biān yǒu hǎoduō yóukè, hěn duō dōu shì wàidì rén.", "Nhìn kìa, bên sông nhiều du khách lắm, phần lớn là người nơi khác."),
          l("Lan", "草地上的老人在干什么？", "Cǎodì shang de lǎorén zài gàn shénme?", "Mấy cụ trên bãi cỏ đang làm gì vậy?"),
          l("Minh", "他们在玩游戏。有些老人还养鸟，每天早上带着鸟来公园。", "Tāmen zài wán yóuxì. Yǒuxiē lǎorén hái yǎng niǎo, měi tiān zǎoshang dài zhe niǎo lái gōngyuán.", "Các cụ đang chơi trò chơi. Có cụ còn nuôi chim, sáng nào cũng mang chim ra công viên."),
          l("Lan", "今天的天真蓝！我们一边走一边拍照吧。", "Jīntiān de tiān zhēn lán! Wǒmen yìbiān zǒu yìbiān pāizhào ba.", "Trời hôm nay xanh thật! Mình vừa đi vừa chụp ảnh nhé."),
        ],
      },
      {
        title: "Gặp bạn cũ",
        scene: "Trên đường về, Minh gặp một người quen.",
        lines: [
          l("Minh", "你看，我在这儿遇见了小学同学！", "Nǐ kàn, wǒ zài zhèr yùjiàn le xiǎoxué tóngxué!", "Nhìn kìa, mình gặp bạn tiểu học ở đây này!"),
          l("Bạn cũ", "王明！好久不见！你们来南京玩儿吗？", "Wáng Míng! Hǎojiǔ bú jiàn! Nǐmen lái Nánjīng wánr ma?", "Vương Minh! Lâu lắm không gặp! Các cậu đến Nam Kinh chơi à?"),
          l("Minh", "对。这是我的同学阮兰。她的中文一天一天地好起来了。", "Duì. Zhè shì wǒ de tóngxué Ruǎn Lán. Tā de Zhōngwén yì tiān yì tiān de hǎo qǐlai le.", "Ừ. Đây là bạn học của mình, Nguyễn Lan. Tiếng Trung của bạn ấy ngày một khá lên."),
          l("Lan", "你们聊吧，我去那边看看。", "Nǐmen liáo ba, wǒ qù nà biān kànkan.", "Hai bạn nói chuyện đi, mình qua bên kia xem chút."),
          l("Minh", "不用，我们一块儿去吧。……你看，不一会儿天就黑了。", "Búyòng, wǒmen yíkuàir qù ba. …… Nǐ kàn, bù yíhuìr tiān jiù hēi le.", "Không cần đâu, mình cùng đi. … Nhìn kìa, chẳng mấy chốc trời đã tối rồi."),
        ],
      },
    ],
    grammar: [
      {
        title: "Giới từ 根据: căn cứ, dựa theo",
        pattern: "根据 + Danh từ / Cụm danh từ，+ Hành động",
        explanation:
          "根据 nêu cơ sở để làm việc gì: 根据地图 (theo bản đồ), 根据要求 (theo yêu cầu), 根据大家的需要 (dựa theo nhu cầu của mọi người).",
        compareVi: "Giống “căn cứ vào…”, “dựa theo…”, “theo…” trong tiếng Việt.",
        examples: [
          s("根据地图，景点就在附近。", "Gēnjù dìtú, jǐngdiǎn jiù zài fùjìn.", "Theo bản đồ, điểm tham quan ở ngay gần đây."),
          s("根据要求，我们必须参加明天的会议。", "Gēnjù yāoqiú, wǒmen bìxū cānjiā míngtiān de huìyì.", "Theo yêu cầu, chúng tôi bắt buộc dự cuộc họp ngày mai."),
          s("老师根据每个学生的兴趣，选择不同的书。", "Lǎoshī gēnjù měi ge xuésheng de xìngqù, xuǎnzé bùtóng de shū.", "Thầy dựa theo sở thích của từng học sinh để chọn sách khác nhau."),
        ],
      },
      {
        title: "Lặp cụm số lượng: từng… một",
        pattern: "Số + Lượng từ + Số + Lượng từ + (地) + Động từ",
        explanation:
          "Lặp cả cụm số + lượng từ để tả cách làm từng bước, từng đơn vị: 一点儿一点儿地讲 (giảng từng chút một), 一天一天地提高 (tiến bộ từng ngày), 两个两个地走进去 (từng đôi một đi vào).",
        compareVi: "Giống “từng… một”, “ngày một…” trong tiếng Việt.",
        examples: [
          s("我得一点儿一点儿给您讲。", "Wǒ děi yìdiǎnr yìdiǎnr gěi nín jiǎng.", "Tôi phải giảng cho ông từng chút một."),
          s("她的中文一天一天地好起来了。", "Tā de Zhōngwén yì tiān yì tiān de hǎo qǐlai le.", "Tiếng Trung của cô ấy ngày một khá lên."),
          s("他们两个两个地走进去了。", "Tāmen liǎng ge liǎng ge de zǒu jìnqu le.", "Họ đi vào từng đôi một."),
        ],
      },
      {
        title: "在……看来: theo … thì",
        pattern: "在 + Người + 看来，+ Quan điểm",
        explanation:
          "Nêu quan điểm của một người hay một nhóm: 在我看来 (theo tôi thấy), 在同事们看来 (trong mắt đồng nghiệp). Gần nghĩa với 对……来说 nhưng thiên về đánh giá, nhận xét.",
        compareVi: "Giống “theo tôi thấy…”, “trong mắt…” trong tiếng Việt.",
        examples: [
          s("在我看来，每天读书是一个很好的习惯。", "Zài wǒ kànlái, měi tiān dú shū shì yí ge hěn hǎo de xíguàn.", "Theo tôi, đọc sách mỗi ngày là một thói quen rất tốt."),
          s("在同事们看来，她工作非常认真。", "Zài tóngshìmen kànlái, tā gōngzuò fēicháng rènzhēn.", "Trong mắt đồng nghiệp, cô ấy làm việc rất nghiêm túc."),
          s("在很多中国人看来，黄河是中国文化的家。", "Zài hěn duō Zhōngguó rén kànlái, Huánghé shì Zhōngguó wénhuà de jiā.", "Với nhiều người Trung Quốc, sông Hoàng Hà là nơi văn hoá Trung Hoa ra đời."),
        ],
      },
      {
        title: "不一会儿: chẳng mấy chốc",
        pattern: "不一会儿 (，) + Chủ ngữ + 就 + Động từ",
        explanation:
          "不一会儿 chỉ một khoảng thời gian rất ngắn, hay dùng trong văn nói, phía sau thường có 就: 不一会儿就到了 (chẳng mấy chốc đã đến nơi).",
        compareVi: "Giống “chẳng mấy chốc”, “một loáng sau”, “lát sau” trong tiếng Việt.",
        examples: [
          s("不一会儿，天就黑了。", "Bù yíhuìr, tiān jiù hēi le.", "Chẳng mấy chốc trời đã tối."),
          s("难过的事情不一会儿就忘了。", "Nánguò de shìqing bù yíhuìr jiù wàng le.", "Chuyện buồn chẳng mấy chốc là quên."),
          s("两个小时看起来长，可是不一会儿就过去了。", "Liǎng ge xiǎoshí kàn qǐlai cháng, kěshì bù yíhuìr jiù guòqu le.", "Hai tiếng trông thì dài, nhưng chẳng mấy chốc đã trôi qua."),
        ],
      },
    ],
    characters: [
      c("河", "hé", "hà", "sông", "Nước (氵) chảy được (可) thành dòng – con sông.", "氵 (thuỷ) + 可 (khả)"),
      c("蓝", "lán", "lam", "xanh lam", "Loại cỏ (艹) dùng để nhuộm màu xanh.", "艹 (thảo – cỏ) + 监"),
      c("养", "yǎng", "dưỡng", "nuôi", "Nuôi con dê (⺷) cho lớn – nuôi dưỡng.", "⺷ (dương – dê) + 介"),
      c("游", "yóu", "du", "bơi; đi chơi", "Nước (氵) – bơi lội, rong chơi.", "氵 (thuỷ) + 斿"),
      c("附", "fù", "phụ", "gần, kèm theo", "Bám vào đồi (阝) – ở sát bên.", "阝 (phụ – đồi) + 付 (phó)"),
    ],
    arrange: [
      { vi: "Theo bản đồ, điểm tham quan ở ngay gần đây.", tokens: ["根据", "地图，", "景点", "就在附近"], pinyin: "Gēnjù dìtú, jǐngdiǎn jiù zài fùjìn." },
      { vi: "Tiếng Trung của cô ấy ngày một khá lên.", tokens: ["她的中文", "一天一天地", "好起来了"], pinyin: "Tā de Zhōngwén yì tiān yì tiān de hǎo qǐlai le." },
      { vi: "Chẳng mấy chốc trời đã tối.", tokens: ["不一会儿，", "天", "就", "黑了"], pinyin: "Bù yíhuìr, tiān jiù hēi le." },
    ],
    culture: {
      title: "Nam Kinh và sông Hoàng Hà",
      body:
        "南京 (Nam Kinh) là cố đô của nhiều triều đại, nằm bên sông Trường Giang ở miền Nam, nổi tiếng với tường thành cổ và khu phố bên sông Tần Hoài. 黄河 (Hoàng Hà) là con sông dài thứ hai Trung Quốc, chảy từ vùng tây bắc ra biển; lưu vực của nó là cái nôi của văn minh Trung Hoa nên người Trung Quốc gọi Hoàng Hà là “sông mẹ”.",
    },
  },

  /* ============================== BÀI 16 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-16-gau-truc",
    number: 46,
    hsk3: { level: 3, lesson: 16 },
    title: "Đi xem gấu trúc",
    titleZh: "去动物园看大熊猫",
    titlePinyin: "Qù dòngwùyuán kàn dàxióngmāo",
    description: "Cuối tuần đi vườn thú: lúc thế này lúc thế kia với 一会儿……一会儿……, “về…” với 关于, “nói chung” với 一般来说, so sánh hơn kém về số lượng, thời gian (比我早到十分钟).",
    goals: ["Lúc… lúc…: 一会儿睡觉，一会儿吃竹子", "Về…: 关于大熊猫的书", "Hơn kém: 我比你早到了十分钟"],
    icon: "熊",
    words: [
      w("周末", "zhōumò", "chu mạt", "cuối tuần", {
        pos: "danh từ",
        note: "周 = tuần, 末 = cuối.",
        example: s("周末你有什么打算？", "Zhōumò nǐ yǒu shénme dǎsuàn?", "Cuối tuần bạn có dự định gì?"),
      }),
      w("动物", "dòngwù", "động vật", "động vật, con vật", {
        pos: "danh từ",
        note: "“Động vật” – giống hệt tiếng Việt.",
        example: s("你喜欢什么动物？", "Nǐ xǐhuan shénme dòngwù?", "Bạn thích con vật nào?"),
      }),
      w("动物园", "dòngwùyuán", "động vật viên", "vườn thú, sở thú", {
        pos: "danh từ",
        note: "园 = vườn.",
        example: s("周末我们去动物园吧。", "Zhōumò wǒmen qù dòngwùyuán ba.", "Cuối tuần mình đi vườn thú nhé."),
      }),
      w("大熊猫", "dàxióngmāo", "đại hùng miêu", "gấu trúc (lớn)", {
        pos: "danh từ",
        note: "Nghĩa đen “con gấu mèo lớn”. Gọi tắt: 熊猫.",
        example: s("大熊猫很可爱。", "Dàxióngmāo hěn kě'ài.", "Gấu trúc rất đáng yêu."),
      }),
      w("国宝", "guóbǎo", "quốc bảo", "báu vật quốc gia", {
        pos: "danh từ",
        note: "Người Trung Quốc gọi gấu trúc là 国宝. Từ vượt chuẩn HSK 3.",
        example: s("大熊猫是中国的国宝。", "Dàxióngmāo shì Zhōngguó de guóbǎo.", "Gấu trúc là báu vật quốc gia của Trung Quốc."),
      }),
      w("竹子", "zhúzi", "trúc tử", "cây tre, trúc", {
        pos: "danh từ",
        note: "Bộ ⺮ (trúc) có trong 筷子, 笔. Từ vượt chuẩn HSK 3.",
        example: s("熊猫最喜欢吃竹子。", "Xióngmāo zuì xǐhuan chī zhúzi.", "Gấu trúc thích ăn tre nhất."),
      }),
      w("野生", "yěshēng", "dã sinh", "hoang dã", {
        pos: "tính từ",
        note: "野 dã = hoang (như “dã thú”). Từ vượt chuẩn HSK 3.",
        example: s("野生的大熊猫不多。", "Yěshēng de dàxióngmāo bù duō.", "Gấu trúc hoang dã không nhiều."),
      }),
      w("全", "quán", "toàn", "toàn, cả", {
        pos: "tính từ / phó từ",
        note: "“Toàn” như “toàn thế giới”: 全世界.",
        example: s("全世界的人都喜爱大熊猫。", "Quán shìjiè de rén dōu xǐ'ài dàxióngmāo.", "Người trên toàn thế giới đều yêu gấu trúc."),
      }),
      w("喜爱", "xǐ'ài", "hỉ ái", "yêu thích", {
        pos: "động từ",
        note: "Trang trọng hơn 喜欢.",
        example: s("这本书很受孩子们喜爱。", "Zhè běn shū hěn shòu háizimen xǐ'ài.", "Cuốn sách này được trẻ em rất yêu thích."),
      }),
      w("可爱", "kě'ài", "khả ái", "đáng yêu, dễ thương", {
        pos: "tính từ",
        note: "“Khả ái” – đáng yêu.",
        example: s("这只小猫真可爱！", "Zhè zhī xiǎo māo zhēn kě'ài!", "Con mèo con này đáng yêu thật!"),
      }),
      w("脸", "liǎn", "kiểm", "mặt", {
        pos: "danh từ",
        note: "洗脸 = rửa mặt.",
        example: s("熊猫的脸是白色的。", "Xióngmāo de liǎn shì báisè de.", "Mặt gấu trúc màu trắng."),
      }),
      w("嘴", "zuǐ", "chuỷ", "miệng", {
        pos: "danh từ",
        note: "“Chuỷ” như “mỏ, mõm”.",
        example: s("它的嘴很小。", "Tā de zuǐ hěn xiǎo.", "Miệng nó rất nhỏ."),
      }),
      { ...w("张", "zhāng", "trương", "mở, há (miệng)", {
        pos: "động từ",
        note: "张嘴 = há miệng. Khác 张 lượng từ (一张纸).",
        example: s("请张嘴，我看看。", "Qǐng zhāng zuǐ, wǒ kànkan.", "Há miệng ra, để tôi xem."),
      }), id: "w-张-mo" },
      w("脚", "jiǎo", "cước", "bàn chân", {
        pos: "danh từ",
        note: "腿 là cả chân, 脚 là bàn chân.",
        example: s("我的脚很疼。", "Wǒ de jiǎo hěn téng.", "Bàn chân tôi rất đau."),
      }),
      w("脏", "zāng", "tạng", "bẩn", {
        pos: "tính từ",
        note: "Trái nghĩa với 干净.",
        example: s("你的鞋太脏了。", "Nǐ de xié tài zāng le.", "Giày của bạn bẩn quá."),
      }),
      w("饱", "bǎo", "bão", "no", {
        pos: "tính từ",
        note: "吃饱了 = ăn no rồi. Trái nghĩa với 饿.",
        example: s("我吃饱了。", "Wǒ chī bǎo le.", "Tôi ăn no rồi."),
      }),
      w("半天", "bàntiān", "bán thiên", "nửa ngày; lâu lắm", {
        pos: "danh từ",
        note: "Khẩu ngữ hay dùng nghĩa “lâu lắm”: 等了半天 = đợi mãi.",
        example: s("我们等了半天，它才出来。", "Wǒmen děng le bàntiān, tā cái chūlai.", "Chúng tôi đợi mãi nó mới ra."),
      }),
      w("大人", "dàren", "đại nhân", "người lớn", {
        pos: "danh từ",
        note: "Bẫy: không phải “đại nhân” (quan). 大人 = người lớn, đối với trẻ con.",
        example: s("大人的票比孩子的贵。", "Dàren de piào bǐ háizi de guì.", "Vé người lớn đắt hơn vé trẻ con."),
      }),
      w("照顾", "zhàogù", "chiếu cố", "chăm sóc", {
        pos: "động từ",
        note: "Bẫy: nghĩa chính là CHĂM SÓC, không phải “chiếu cố” (nể nang).",
        example: s("谁照顾这些熊猫？", "Shéi zhàogù zhèxiē xióngmāo?", "Ai chăm sóc những con gấu trúc này?"),
      }),
      w("身边", "shēnbiān", "thân biên", "bên cạnh, bên mình", {
        pos: "danh từ",
        note: "在我身边 = ở bên cạnh tôi.",
        example: s("小熊猫总是在妈妈身边。", "Xiǎo xióngmāo zǒngshì zài māma shēnbiān.", "Gấu trúc con lúc nào cũng ở bên mẹ."),
      }),
      w("认得", "rènde", "nhận đắc", "nhận ra, biết (mặt)", {
        pos: "động từ",
        note: "Như 认识, khẩu ngữ.",
        example: s("你还认得我吗？", "Nǐ hái rènde wǒ ma?", "Bạn còn nhận ra tôi không?"),
      }),
      w("其实", "qíshí", "kỳ thực", "thật ra", {
        pos: "phó từ",
        note: "“Kỳ thực” – thật ra.",
        example: s("其实我也不知道。", "Qíshí wǒ yě bù zhīdào.", "Thật ra tôi cũng không biết."),
      }),
      w("奇怪", "qíguài", "kỳ quái", "lạ, kỳ lạ", {
        pos: "tính từ",
        note: "“Kỳ quái” – kỳ lạ, nhưng nhẹ hơn tiếng Việt.",
        example: s("真奇怪，它怎么不吃了？", "Zhēn qíguài, tā zěnme bù chī le?", "Lạ thật, sao nó không ăn nữa?"),
      }),
      w("关于", "guānyú", "quan vu", "về (chủ đề)", {
        pos: "giới từ",
        note: "关于 + chủ đề: 关于熊猫的书 = sách về gấu trúc.",
        example: s("我想看关于熊猫的书。", "Wǒ xiǎng kàn guānyú xióngmāo de shū.", "Tôi muốn đọc sách về gấu trúc."),
      }),
    ],
    dialogues: [
      {
        title: "Ở chuồng gấu trúc",
        scene: "Cuối tuần, Lan, Nguyệt và Minh đi vườn thú Bắc Kinh.",
        lines: [
          l("Nguyệt", "周末动物园的人真多！大人、孩子都来看大熊猫。", "Zhōumò dòngwùyuán de rén zhēn duō! Dàren, háizi dōu lái kàn dàxióngmāo.", "Cuối tuần vườn thú đông thật! Người lớn, trẻ con đều đến xem gấu trúc."),
          l("Minh", "大熊猫是中国的国宝，全世界的人都喜爱它。", "Dàxióngmāo shì Zhōngguó de guóbǎo, quán shìjiè de rén dōu xǐ'ài tā.", "Gấu trúc là báu vật quốc gia của Trung Quốc, người cả thế giới đều yêu nó."),
          l("Nguyệt", "你看，它一会儿吃竹子，一会儿在草地上睡觉，太可爱了！", "Nǐ kàn, tā yíhuìr chī zhúzi, yíhuìr zài cǎodì shang shuìjiào, tài kě'ài le!", "Nhìn kìa, nó lúc thì ăn tre, lúc thì ngủ trên bãi cỏ, dễ thương quá!"),
          l("Lan", "它的脸是白的，脚是黑的。它张嘴吃东西的样子真有意思。", "Tā de liǎn shì bái de, jiǎo shì hēi de. Tā zhāng zuǐ chī dōngxi de yàngzi zhēn yǒu yìsi.", "Mặt nó màu trắng, chân màu đen. Lúc nó há miệng ăn trông buồn cười thật."),
        ],
      },
      {
        title: "Gấu trúc ngủ bao lâu?",
        scene: "Một nhân viên vườn thú đứng gần đó.",
        lines: [
          l("Nguyệt", "真奇怪，它吃饱了就睡，睡了半天还不起来。", "Zhēn qíguài, tā chī bǎo le jiù shuì, shuì le bàntiān hái bù qǐlai.", "Lạ thật, nó ăn no là ngủ, ngủ mãi chưa dậy."),
          l("Nhân viên", "一般来说，熊猫每天要睡十几个小时。其实它们很喜欢睡觉。", "Yìbān lái shuō, xióngmāo měi tiān yào shuì shí jǐ ge xiǎoshí. Qíshí tāmen hěn xǐhuan shuìjiào.", "Nói chung, gấu trúc mỗi ngày ngủ mười mấy tiếng. Thật ra chúng rất thích ngủ."),
          l("Lan", "您每天照顾它们吗？它们认得您吗？", "Nín měi tiān zhàogù tāmen ma? Tāmen rènde nín ma?", "Ngày nào anh cũng chăm sóc chúng ạ? Chúng có nhận ra anh không?"),
          l("Nhân viên", "认得！我一来，小熊猫就到我身边来。它们很爱玩，常常把自己玩得很脏。", "Rènde! Wǒ yì lái, xiǎo xióngmāo jiù dào wǒ shēnbiān lái. Tāmen hěn ài wán, chángcháng bǎ zìjǐ wán de hěn zāng.", "Có chứ! Tôi vừa tới là gấu con chạy đến bên tôi. Chúng mê chơi lắm, hay chơi đến bẩn hết người."),
        ],
      },
      {
        title: "Về nhà",
        scene: "Trên đường về.",
        lines: [
          l("Lan", "我比你们早到了二十分钟，买了一本关于大熊猫的书。", "Wǒ bǐ nǐmen zǎo dào le èrshí fēnzhōng, mǎi le yì běn guānyú dàxióngmāo de shū.", "Chị đến sớm hơn mọi người hai mươi phút, mua được một quyển sách về gấu trúc."),
          l("Minh", "书上说，野生的大熊猫不多。有的熊猫还去了别的国家。", "Shū shang shuō, yěshēng de dàxióngmāo bù duō. Yǒude xióngmāo hái qù le biéde guójiā.", "Sách nói gấu trúc hoang dã không nhiều. Có những con còn được sang nước khác."),
          l("Nguyệt", "关于大熊猫，我还有好多问题！我下次还要来。", "Guānyú dàxióngmāo, wǒ hái yǒu hǎoduō wèntí! Wǒ xià cì hái yào lái.", "Về gấu trúc, em còn nhiều câu hỏi lắm! Lần sau em lại đến."),
        ],
      },
    ],
    grammar: [
      {
        title: "一会儿……，一会儿……: lúc thì…, lúc thì…",
        pattern: "Chủ ngữ + 一会儿 + A，一会儿 + B",
        explanation:
          "Nói các hành động khác nhau xen kẽ trong thời gian ngắn, hoặc hai trạng thái trái ngược thay nhau: 一会儿吃竹子，一会儿睡觉 (lúc ăn tre, lúc ngủ), 一会儿冷，一会儿热 (lúc lạnh, lúc nóng).",
        compareVi: "Giống “lúc thì…, lúc thì…”, “khi… khi…” trong tiếng Việt.",
        examples: [
          s("它一会儿吃竹子，一会儿睡觉。", "Tā yíhuìr chī zhúzi, yíhuìr shuìjiào.", "Nó lúc thì ăn tre, lúc thì ngủ."),
          s("他一会儿进来，一会儿出去，忙得很。", "Tā yíhuìr jìnlai, yíhuìr chūqu, máng de hěn.", "Anh ấy lúc vào lúc ra, bận lắm."),
          s("最近天气一会儿冷，一会儿热。", "Zuìjìn tiānqì yíhuìr lěng, yíhuìr rè.", "Dạo này trời lúc lạnh lúc nóng."),
        ],
      },
      {
        title: "Giới từ 关于: về",
        pattern: "关于 + Chủ đề，… · 关于 + Chủ đề + 的 + Danh từ",
        explanation:
          "关于 nêu chủ đề được nói đến. Đứng đầu câu: 关于这个问题，… (về vấn đề này,…); hoặc làm định ngữ: 关于大熊猫的书 (sách về gấu trúc).",
        compareVi: "Giống “về…”, “liên quan đến…” trong tiếng Việt.",
        examples: [
          s("关于这个问题，我得慢慢给你讲。", "Guānyú zhège wèntí, wǒ děi mànmàn gěi nǐ jiǎng.", "Về vấn đề này, tôi phải giảng cho bạn từ từ."),
          s("关于比赛的时间，我明天告诉大家。", "Guānyú bǐsài de shíjiān, wǒ míngtiān gàosu dàjiā.", "Về thời gian thi đấu, mai tôi sẽ báo mọi người."),
          s("我买了一本关于大熊猫的书。", "Wǒ mǎi le yì běn guānyú dàxióngmāo de shū.", "Tôi mua một quyển sách về gấu trúc."),
        ],
      },
      {
        title: "一般来说: nói chung, thông thường",
        pattern: "一般来说，+ Nhận xét chung",
        explanation:
          "Đứng đầu câu, nêu một điều đúng trong phần lớn trường hợp: 一般来说，熊猫每天要睡十几个小时 (nói chung gấu trúc mỗi ngày ngủ mười mấy tiếng).",
        compareVi: "Giống “nói chung”, “thông thường thì” trong tiếng Việt.",
        examples: [
          s("一般来说，熊猫每天要睡十几个小时。", "Yìbān lái shuō, xióngmāo měi tiān yào shuì shí jǐ ge xiǎoshí.", "Nói chung, gấu trúc mỗi ngày ngủ mười mấy tiếng."),
          s("一般来说，这种树每年开一次花。", "Yìbān lái shuō, zhè zhǒng shù měi nián kāi yí cì huā.", "Thông thường, loại cây này mỗi năm nở hoa một lần."),
          s("一般来说，学外语需要多练习。", "Yìbān lái shuō, xué wàiyǔ xūyào duō liànxí.", "Nói chung, học ngoại ngữ cần luyện tập nhiều."),
        ],
      },
      {
        title: "Câu so sánh (11): hơn kém về số lượng, thời gian",
        pattern: "A + 比 + B + 多 / 少 / 早 / 晚 + Động từ + Số lượng",
        explanation:
          "Khi vị ngữ là động từ thường, đặt 多, 少, 早, 晚 trước động từ, số lượng chênh lệch đứng sau: 我比你早到了二十分钟 (tôi đến sớm hơn bạn hai mươi phút), 哥哥比弟弟多吃了三个饺子 (anh ăn nhiều hơn em ba cái sủi cảo).",
        compareVi: "Tiếng Việt nói “đến sớm hơn hai mươi phút”; tiếng Trung đưa 早 lên trước động từ: 早到了二十分钟.",
        examples: [
          s("我比你们早到了二十分钟。", "Wǒ bǐ nǐmen zǎo dào le èrshí fēnzhōng.", "Tôi đến sớm hơn các bạn hai mươi phút."),
          s("冬天比夏天早关门一个小时。", "Dōngtiān bǐ xiàtiān zǎo guān mén yí ge xiǎoshí.", "Mùa đông đóng cửa sớm hơn mùa hè một tiếng."),
          s("我比他晚到了十分钟。", "Wǒ bǐ tā wǎn dào le shí fēnzhōng.", "Tôi đến muộn hơn anh ấy mười phút."),
        ],
      },
    ],
    characters: [
      c("熊", "xióng", "hùng", "gấu", "Con vật khoẻ (能) đứng trên bốn chân (灬) – con gấu.", "能 (năng) + 灬"),
      c("猫", "māo", "miêu", "mèo", "Con vật (犭) hay rình trong ruộng mạ (苗).", "犭 (khuyển – con vật) + 苗 (miêu – mạ)"),
      c("脸", "liǎn", "kiểm", "mặt", "Phần thịt (月) mọi người đều (佥) nhìn thấy – khuôn mặt.", "月 (nhục – thịt) + 佥"),
      c("嘴", "zuǐ", "chuỷ", "miệng", "Cái miệng (口) như mỏ chim.", "口 (khẩu) + 觜"),
      c("脚", "jiǎo", "cước", "bàn chân", "Phần thịt (月) để đi lại – bàn chân.", "月 (nhục) + 却 (khước)"),
    ],
    arrange: [
      { vi: "Nó lúc thì ăn tre, lúc thì ngủ.", tokens: ["它", "一会儿", "吃竹子，", "一会儿", "睡觉"], pinyin: "Tā yíhuìr chī zhúzi, yíhuìr shuìjiào." },
      { vi: "Tôi mua một quyển sách về gấu trúc.", tokens: ["我", "买了", "一本", "关于大熊猫的", "书"], pinyin: "Wǒ mǎi le yì běn guānyú dàxióngmāo de shū." },
      { vi: "Tôi đến sớm hơn các bạn hai mươi phút.", tokens: ["我", "比你们", "早到了", "二十分钟"], pinyin: "Wǒ bǐ nǐmen zǎo dào le èrshí fēnzhōng." },
    ],
    culture: {
      title: "Gấu trúc – ngoại giao gấu trúc",
      body:
        "Gấu trúc sống hoang dã chủ yếu ở vùng núi Tứ Xuyên, ăn tre gần như cả ngày và ngủ rất nhiều. Từ nhiều năm nay, Trung Quốc gửi gấu trúc sang các vườn thú nước ngoài theo hình thức hợp tác nghiên cứu – người ta gọi vui là “ngoại giao gấu trúc”. Gấu con sinh ra ở nước ngoài thường được đưa về Trung Quốc khi lớn.",
    },
  },

  /* ============================== BÀI 17 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-17-du-hoc",
    number: 47,
    hsk3: { level: 3, lesson: 17 },
    title: "Ước mơ du học",
    titleZh: "我想来中国留学",
    titlePinyin: "Wǒ xiǎng lái Zhōngguó liúxué",
    description: "Nguyệt muốn sang Trung Quốc du học: hướng tới ai, học hỏi ai với 向, hỏi vặn với 不是……吗？, “… mà còn hơn thế” với ……，更……, “chỉ có… mới…” với 只有……才…….",
    goals: ["Hướng về, học hỏi: 向认真的人学习", "Hỏi vặn: 你不是喜欢中文吗？", "Chỉ có… mới…: 只有多练，才能说好"],
    icon: "向",
    words: [
      w("留学", "liúxué", "lưu học", "du học", {
        pos: "động từ",
        note: "Đã gặp trong 留学生. 去中国留学 = sang Trung Quốc du học.",
        example: s("我想去中国留学。", "Wǒ xiǎng qù Zhōngguó liúxué.", "Tôi muốn sang Trung Quốc du học."),
      }),
      w("国家", "guójiā", "quốc gia", "đất nước, quốc gia", {
        pos: "danh từ",
        note: "“Quốc gia” – giống hệt tiếng Việt.",
        example: s("你去过几个国家？", "Nǐ qùguo jǐ ge guójiā?", "Bạn đã đến mấy nước?"),
      }),
      w("认为", "rènwéi", "nhận vi", "cho rằng", {
        pos: "động từ",
        note: "Trang trọng hơn 觉得, dùng khi nêu quan điểm.",
        example: s("我认为这是一个好机会。", "Wǒ rènwéi zhè shì yí ge hǎo jīhuì.", "Tôi cho rằng đây là một cơ hội tốt."),
      }),
      w("同意", "tóngyì", "đồng ý", "đồng ý", {
        pos: "động từ",
        note: "“Đồng ý” – giống hệt tiếng Việt.",
        example: s("妈妈同意了。", "Māma tóngyì le.", "Mẹ đồng ý rồi."),
      }),
      w("生气", "shēngqì", "sinh khí", "giận, tức", {
        pos: "động từ / tính từ",
        note: "Bẫy: không phải “sinh khí” (sức sống). 别生气 = đừng giận.",
        example: s("你别生气了。", "Nǐ bié shēngqì le.", "Bạn đừng giận nữa."),
      }),
      w("害怕", "hàipà", "hại phạ", "sợ hãi", {
        pos: "động từ",
        note: "Như 怕, nhấn mạnh hơn.",
        example: s("我害怕一个人出国。", "Wǒ hàipà yí ge rén chū guó.", "Tôi sợ ra nước ngoài một mình."),
      }),
      w("前天", "qiántiān", "tiền thiên", "hôm kia", {
        pos: "danh từ",
        note: "前天 → 昨天 → 今天 → 明天 → 后天.",
        example: s("我前天给妈妈打了电话。", "Wǒ qiántiān gěi māma dǎ le diànhuà.", "Hôm kia tôi gọi điện cho mẹ."),
      }),
      w("关机", "guānjī", "quan cơ", "tắt máy", {
        pos: "động từ",
        note: "Ngược với 开机.",
        example: s("他的手机关机了。", "Tā de shǒujī guānjī le.", "Điện thoại anh ấy tắt máy rồi."),
      }),
      w("可", "kě", "khả", "nhưng", {
        pos: "liên từ",
        note: "Như 可是, 但是, ngắn gọn, khẩu ngữ.",
        example: s("我想去，可没有时间。", "Wǒ xiǎng qù, kě méiyǒu shíjiān.", "Tôi muốn đi, nhưng không có thời gian."),
      }),
      w("向", "xiàng", "hướng", "về phía; hướng tới, với (ai)", {
        pos: "giới từ",
        note: "向前走 = đi về phía trước; 向他学习 = học hỏi anh ấy.",
        example: s("我要多向你学习。", "Wǒ yào duō xiàng nǐ xuéxí.", "Tôi phải học hỏi bạn nhiều."),
      }),
      w("聪明", "cōngming", "thông minh", "thông minh", {
        pos: "tính từ",
        note: "“Thông minh” – giống hệt tiếng Việt.",
        example: s("她是一个聪明的孩子。", "Tā shì yí ge cōngming de háizi.", "Cô bé là một đứa trẻ thông minh."),
      }),
      w("真正", "zhēnzhèng", "chân chính", "thật sự", {
        pos: "tính từ / phó từ",
        note: "Từ vượt chuẩn HSK 3.",
        example: s("你真正喜欢什么？", "Nǐ zhēnzhèng xǐhuan shénme?", "Bạn thật sự thích gì?"),
      }),
      w("只有", "zhǐyǒu", "chỉ hữu", "chỉ có", {
        pos: "liên từ",
        note: "只有……才…… = chỉ có… mới….",
        example: s("只有多练，才能说好。", "Zhǐyǒu duō liàn, cái néng shuō hǎo.", "Chỉ có luyện nhiều mới nói giỏi được."),
      }),
      w("容易", "róngyì", "dung dị", "dễ", {
        pos: "tính từ",
        note: "Trái nghĩa với 难.",
        example: s("学中文不容易。", "Xué Zhōngwén bù róngyì.", "Học tiếng Trung không dễ."),
      }),
      w("难题", "nántí", "nan đề", "bài khó, vấn đề khó", {
        pos: "danh từ",
        note: "“Nan đề” – bài toán khó.",
        example: s("我遇到了一个难题。", "Wǒ yùdào le yí ge nántí.", "Tôi gặp một bài khó."),
      }),
      w("查", "chá", "tra", "tra, kiểm tra", {
        pos: "động từ",
        note: "查词典 = tra từ điển.",
        example: s("这个词我得查一下词典。", "Zhège cí wǒ děi chá yíxià cídiǎn.", "Từ này tôi phải tra từ điển."),
      }),
      w("常见", "chángjiàn", "thường kiến", "thường gặp, phổ biến", {
        pos: "tính từ",
        note: "常 = thường, 见 = thấy.",
        example: s("这是一个常见的问题。", "Zhè shì yí ge chángjiàn de wèntí.", "Đây là một vấn đề thường gặp."),
      }),
      w("比如", "bǐrú", "tỉ như", "ví dụ như", {
        pos: "động từ",
        note: "“Tỉ như” – ví dụ.",
        example: s("我喜欢运动，比如游泳、跑步。", "Wǒ xǐhuan yùndòng, bǐrú yóuyǒng, pǎobù.", "Tôi thích thể thao, ví dụ như bơi, chạy bộ."),
      }),
      w("有用", "yǒuyòng", "hữu dụng", "có ích", {
        pos: "tính từ",
        note: "“Hữu dụng” – có ích.",
        example: s("这本词典很有用。", "Zhè běn cídiǎn hěn yǒuyòng.", "Quyển từ điển này rất có ích."),
      }),
      w("有关", "yǒuguān", "hữu quan", "có liên quan", {
        pos: "động từ",
        note: "跟……有关 = liên quan đến….",
        example: s("我想找跟留学有关的书。", "Wǒ xiǎng zhǎo gēn liúxué yǒuguān de shū.", "Tôi muốn tìm sách liên quan đến du học."),
      }),
      w("回答", "huídá", "hồi đáp", "trả lời", {
        pos: "động từ / danh từ",
        note: "“Hồi đáp” – trả lời. 回答问题 = trả lời câu hỏi.",
        example: s("请回答我的问题。", "Qǐng huídá wǒ de wèntí.", "Mời trả lời câu hỏi của tôi."),
      }),
      w("继续", "jìxù", "kế tục", "tiếp tục", {
        pos: "động từ",
        note: "“Kế tục” – tiếp tục. Từ vượt chuẩn HSK 3.",
        example: s("我们继续学习吧。", "Wǒmen jìxù xuéxí ba.", "Mình học tiếp nhé."),
      }),
      w("屋子", "wūzi", "ốc tử", "căn phòng", {
        pos: "danh từ",
        note: "Như 房间, khẩu ngữ miền Bắc.",
        example: s("屋子里很安静。", "Wūzi li hěn ānjìng.", "Trong phòng rất yên tĩnh."),
      }),
      w("楼梯", "lóutī", "lâu thê", "cầu thang", {
        pos: "danh từ",
        note: "楼 = tầng, 梯 = thang (đã gặp trong 电梯).",
        example: s("电梯坏了，我们走楼梯吧。", "Diàntī huài le, wǒmen zǒu lóutī ba.", "Thang máy hỏng, mình đi cầu thang bộ nhé."),
      }),
      w("方向", "fāngxiàng", "phương hướng", "phương hướng, hướng", {
        pos: "danh từ",
        note: "“Phương hướng” – giống tiếng Việt.",
        example: s("我们走错方向了。", "Wǒmen zǒu cuò fāngxiàng le.", "Chúng ta đi nhầm hướng rồi."),
      }),
      w("到处", "dàochù", "đáo xứ", "khắp nơi", {
        pos: "phó từ",
        note: "到处都是人 = đâu đâu cũng là người.",
        example: s("我到处找你！", "Wǒ dàochù zhǎo nǐ!", "Mình tìm bạn khắp nơi!"),
      }),
    ],
    dialogues: [
      {
        title: "Mẹ chưa đồng ý",
        scene: "Nguyệt sắp về Việt Nam học nốt cấp ba. Em tâm sự với chị.",
        lines: [
          l("Nguyệt", "姐姐，我认为来中国留学是一个好机会。可妈妈不同意。", "Jiějie, wǒ rènwéi lái Zhōngguó liúxué shì yí ge hǎo jīhuì. Kě māma bù tóngyì.", "Chị ơi, em cho rằng sang Trung Quốc du học là một cơ hội tốt. Nhưng mẹ không đồng ý."),
          l("Lan", "妈妈生气了吗？", "Māma shēngqì le ma?", "Mẹ có giận không?"),
          l("Nguyệt", "前天我给她打电话，她不想说，后来就关机了。", "Qiántiān wǒ gěi tā dǎ diànhuà, tā bù xiǎng shuō, hòulái jiù guānjī le.", "Hôm kia em gọi cho mẹ, mẹ không muốn nói, sau đó tắt máy luôn."),
          l("Lan", "妈妈不是生气，是害怕。你不是一个人出过国吗？她还是担心你。", "Māma bú shì shēngqì, shì hàipà. Nǐ bú shì yí ge rén chūguo guó ma? Tā háishi dānxīn nǐ.", "Mẹ không giận đâu, mẹ sợ thôi. Em chẳng phải đã từng ra nước ngoài một mình rồi sao? Mẹ vẫn lo cho em."),
          l("Nguyệt", "你帮我跟妈妈说说吧！", "Nǐ bāng wǒ gēn māma shuōshuo ba!", "Chị nói giúp em với mẹ nhé!"),
        ],
      },
      {
        title: "Bài khó",
        scene: "Tối, Nguyệt ngồi trong phòng làm bài, Minh ghé qua.",
        lines: [
          l("Nguyệt", "这个问题太难了，我查了词典还是不会。", "Zhège wèntí tài nán le, wǒ chá le cídiǎn háishi bú huì.", "Bài này khó quá, em tra từ điển rồi mà vẫn không làm được."),
          l("Minh", "我看看……其实不难，这是一个常见的问题。你很聪明，可以的。", "Wǒ kànkan…… Qíshí bù nán, zhè shì yí ge chángjiàn de wèntí. Nǐ hěn cōngming, kěyǐ de.", "Để anh xem… Thật ra không khó đâu, đây là dạng hay gặp. Em thông minh mà, làm được."),
          l("Nguyệt", "你和姐姐学习都很认真，我要多向你们学习。", "Nǐ hé jiějie xuéxí dōu hěn rènzhēn, wǒ yào duō xiàng nǐmen xuéxí.", "Anh với chị học đều chăm, em phải học hỏi anh chị nhiều."),
          l("Minh", "学中文不容易。只有每天多听多说，才能真正学好。", "Xué Zhōngwén bù róngyì. Zhǐyǒu měi tiān duō tīng duō shuō, cái néng zhēnzhèng xué hǎo.", "Học tiếng Trung không dễ. Chỉ có ngày nào cũng nghe nhiều nói nhiều thì mới thật sự học giỏi được."),
          l("Nguyệt", "我明白了。学会了中文，我更想了解中国。", "Wǒ míngbai le. Xuéhuì le Zhōngwén, wǒ gèng xiǎng liǎojiě Zhōngguó.", "Em hiểu rồi. Học được tiếng Trung rồi, em càng muốn hiểu Trung Quốc hơn."),
        ],
      },
      {
        title: "Đi xem trường",
        scene: "Nguyệt cùng chị đi xem một trường đại học để sau này du học.",
        lines: [
          l("Nguyệt", "我们走错方向了吧？我到处都找不到留学生办公室。", "Wǒmen zǒu cuò fāngxiàng le ba? Wǒ dàochù dōu zhǎo bu dào liúxuéshēng bàngōngshì.", "Mình đi nhầm hướng rồi phải không? Em tìm khắp nơi không thấy văn phòng du học sinh."),
          l("Lan", "别急，向前走，再走楼梯上三层就到了。", "Bié jí, xiàng qián zǒu, zài zǒu lóutī shàng sān céng jiù dào le.", "Đừng vội, đi thẳng về phía trước, rồi đi cầu thang lên tầng ba là tới."),
          l("Nguyệt", "老师回答了我很多跟留学有关的问题，比如住在哪儿、学什么……太有用了！", "Lǎoshī huídá le wǒ hěn duō gēn liúxué yǒuguān de wèntí, bǐrú zhù zài nǎr, xué shénme…… Tài yǒuyòng le!", "Thầy cô trả lời em rất nhiều câu hỏi liên quan đến du học, như ở đâu, học gì… Có ích quá!"),
          l("Lan", "那我们继续看看别的学校吧。", "Nà wǒmen jìxù kànkan biéde xuéxiào ba.", "Vậy mình đi xem tiếp trường khác nhé."),
        ],
      },
    ],
    grammar: [
      {
        title: "Giới từ 向: về phía, với (ai)",
        pattern: "向 + Phương hướng / Người + Động từ",
        explanation:
          "向 chỉ hướng của hành động (向前走 – đi về phía trước) hoặc đối tượng mà hành động hướng tới (向他学习 – học hỏi anh ấy, 向她跑过去 – chạy về phía cô ấy).",
        compareVi: "Giống “về phía…”, “với…”, “từ…” trong tiếng Việt: học hỏi từ ai, chạy về phía ai.",
        examples: [
          s("别再向前走了。", "Bié zài xiàng qián zǒu le.", "Đừng đi về phía trước nữa."),
          s("以后我要多向认真的人学习。", "Yǐhòu wǒ yào duō xiàng rènzhēn de rén xuéxí.", "Sau này tôi phải học hỏi những người chăm chỉ nhiều hơn."),
          s("孩子一看见妈妈，就向她跑过去了。", "Háizi yí kànjiàn māma, jiù xiàng tā pǎo guòqu le.", "Đứa bé vừa thấy mẹ là chạy về phía mẹ."),
        ],
      },
      {
        title: "Câu hỏi tu từ 不是……吗？: chẳng phải… sao?",
        pattern: "Chủ ngữ + 不是 + … + 吗？",
        explanation:
          "Câu hỏi không cần trả lời, dùng hình thức phủ định để khẳng định: 你不是喜欢中文吗？ = bạn THÍCH tiếng Trung mà. Hay dùng để tỏ ý không hiểu, không hài lòng, hoặc nhắc nhở.",
        compareVi: "Giống “chẳng phải… sao?”, “… mà?” trong tiếng Việt.",
        examples: [
          s("你不是喜欢玩电脑吗？可以看看跟电脑有关的书。", "Nǐ bú shì xǐhuan wán diànnǎo ma? Kěyǐ kànkan gēn diànnǎo yǒuguān de shū.", "Chẳng phải bạn thích máy tính sao? Có thể đọc sách liên quan đến máy tính."),
          s("你不是说今天不来吗？", "Nǐ bú shì shuō jīntiān bù lái ma?", "Chẳng phải bạn bảo hôm nay không đến sao?"),
          s("他不是你的同学吗？你怎么不认识？", "Tā bú shì nǐ de tóngxué ma? Nǐ zěnme bú rènshi?", "Anh ấy chẳng phải bạn học của bạn sao? Sao bạn lại không quen?"),
        ],
      },
      {
        title: "……，更……: …, càng… hơn",
        pattern: "Vế 1，(Chủ ngữ) + 更 + Vế 2",
        explanation:
          "Vế sau nói một ý ở mức độ cao hơn vế trước: 我学会了中文，更了解了中国文化 (tôi học được tiếng Trung, lại càng hiểu văn hoá Trung Quốc hơn). Vế trước phủ định thì vế sau cũng phủ định: 还没想好学什么，更没想好去哪儿.",
        compareVi: "Giống “…, càng… hơn”, “…, huống chi…” trong tiếng Việt.",
        examples: [
          s("我还没想好学什么，更没想好去哪个国家。", "Wǒ hái méi xiǎng hǎo xué shénme, gèng méi xiǎng hǎo qù nǎge guójiā.", "Tôi còn chưa nghĩ xong học gì, càng chưa nghĩ xong đi nước nào."),
          s("想提高中文水平要多听多看，更要多说多练。", "Xiǎng tígāo Zhōngwén shuǐpíng yào duō tīng duō kàn, gèng yào duō shuō duō liàn.", "Muốn nâng cao tiếng Trung phải nghe nhiều đọc nhiều, càng phải nói nhiều luyện nhiều."),
          s("来中国学习，我学会了中文，更了解了中国文化。", "Lái Zhōngguó xuéxí, wǒ xuéhuì le Zhōngwén, gèng liǎojiě le Zhōngguó wénhuà.", "Sang Trung Quốc học, tôi học được tiếng Trung, lại càng hiểu văn hoá Trung Quốc hơn."),
        ],
      },
      {
        title: "只有……，才……: chỉ có… mới…",
        pattern: "只有 + Điều kiện duy nhất，(Chủ ngữ) + 才 + Kết quả",
        explanation:
          "Vế 只有 nêu điều kiện DUY NHẤT; thiếu nó thì không có kết quả ở vế 才: 只有多练，才能说好 (chỉ có luyện nhiều mới nói giỏi được).",
        compareVi: "Giống hệt “chỉ có… mới…” trong tiếng Việt.",
        examples: [
          s("只有想清楚自己真正喜欢什么，才能做出最好的选择。", "Zhǐyǒu xiǎng qīngchu zìjǐ zhēnzhèng xǐhuan shénme, cái néng zuò chū zuì hǎo de xuǎnzé.", "Chỉ có nghĩ kỹ mình thật sự thích gì mới chọn được lựa chọn tốt nhất."),
          s("只有每天锻炼身体，才会越来越健康。", "Zhǐyǒu měi tiān duànliàn shēntǐ, cái huì yuè lái yuè jiànkāng.", "Chỉ có tập thể dục mỗi ngày mới ngày càng khoẻ."),
          s("只有多听、多说、多看，你的中文水平才能提高。", "Zhǐyǒu duō tīng, duō shuō, duō kàn, nǐ de Zhōngwén shuǐpíng cái néng tígāo.", "Chỉ có nghe nhiều, nói nhiều, đọc nhiều thì tiếng Trung của bạn mới tiến bộ."),
        ],
      },
    ],
    characters: [
      c("向", "xiàng", "hướng", "hướng về", "Cửa sổ (口) trên mái nhà (冂) quay về một hướng."),
      c("留", "liú", "lưu", "ở lại", "Dừng chân ở ruộng (田) – lưu lại."),
      c("聪", "cōng", "thông", "thông minh", "Tai (耳) nghe tinh, lòng (心) sáng – thông minh.", "耳 (nhĩ – tai) + 总"),
      c("查", "chá", "tra", "tra xét", "Nhìn kỹ dưới gốc cây (木) đến từng ngày (旦).", "木 (mộc) + 旦 (đán)"),
      c("容", "róng", "dung", "chứa; dễ", "Mái nhà (宀) rộng như thung lũng (谷) – chứa được nhiều.", "宀 (miên – mái nhà) + 谷 (cốc – thung lũng)"),
    ],
    arrange: [
      { vi: "Tôi phải học hỏi bạn nhiều.", tokens: ["我", "要", "多", "向你", "学习"], pinyin: "Wǒ yào duō xiàng nǐ xuéxí." },
      { vi: "Chẳng phải bạn bảo hôm nay không đến sao?", tokens: ["你", "不是", "说", "今天不来", "吗"], pinyin: "Nǐ bú shì shuō jīntiān bù lái ma?" },
      { vi: "Chỉ có luyện nhiều mới nói giỏi được.", tokens: ["只有", "多练，", "才", "能", "说好"], pinyin: "Zhǐyǒu duō liàn, cái néng shuō hǎo." },
    ],
    culture: {
      title: "Du học Trung Quốc",
      body:
        "Trung Quốc là một trong những điểm du học được sinh viên Việt Nam chọn nhiều nhất: gần nhà, chi phí vừa phải và có nhiều học bổng (như học bổng Chính phủ Trung Quốc). Thường cần chứng chỉ HSK: học tiếng thì không bắt buộc, học đại học thường cần HSK 4 trở lên, thạc sĩ cần HSK 5. Các trường lớn đều có 留学生办公室 lo thủ tục cho sinh viên quốc tế.",
    },
  },

  /* ============================== BÀI 18 ============================== */
  {
    kind: "hsk",
    slug: "hsk3-bai-18-an-tet",
    number: 48,
    hsk3: { level: 3, lesson: 18 },
    title: "Ăn Tết ở nhà chú thím",
    titleZh: "在中国过春节",
    titlePinyin: "Zài Zhōngguó guò Chūnjié",
    description: "Lan đón Tết Nguyên đán cùng gia đình Minh: nói số ước lượng (七八天), phân biệt 刚才 và 刚刚, “chỉ cần… là…” với 只要……就……, “từ… trở đi” với 从……起.",
    goals: ["Số ước lượng: 二三十个人, 七八个小时", "Phân biệt 刚才 và 刚刚", "Chỉ cần… là…: 只要你喜欢，就多吃一点儿", "Từ… trở đi: 从明天起"],
    icon: "节",
    words: [
      w("节日", "jiérì", "tiết nhật", "ngày lễ, ngày tết", {
        pos: "danh từ",
        note: "节 = dịp lễ (đã gặp trong 春节), 日 = ngày.",
        example: s("春节是中国最重要的节日。", "Chūnjié shì Zhōngguó zuì zhòngyào de jiérì.", "Tết Nguyên đán là ngày lễ quan trọng nhất của Trung Quốc."),
      }),
      w("过节", "guòjié", "quá tiết", "ăn tết, đón lễ", {
        pos: "động từ",
        note: "过 = trải qua (như 过生日, 过年).",
        example: s("过节的时候，家里人都要在一起。", "Guòjié de shíhou, jiā li rén dōu yào zài yìqǐ.", "Ngày lễ tết, người trong nhà đều phải ở bên nhau."),
      }),
      w("叔叔", "shūshu", "thúc thúc", "chú", {
        pos: "danh từ",
        note: "Em trai của bố; cũng dùng gọi người đàn ông lớn tuổi hơn bố mẹ mình một chút.",
        example: s("叔叔，您好！", "Shūshu, nín hǎo!", "Cháu chào chú ạ!"),
      }),
      w("阿姨", "āyí", "a di", "cô, dì, thím", {
        pos: "danh từ",
        note: "Gọi người phụ nữ cùng thế hệ với bố mẹ; cũng dùng gọi cô giúp việc.",
        example: s("阿姨做的饺子特别好吃。", "Āyí zuò de jiǎozi tèbié hǎochī.", "Sủi cảo cô làm ngon đặc biệt."),
      }),
      w("见面", "jiànmiàn", "kiến diện", "gặp mặt", {
        pos: "động từ (ly hợp)",
        note: "Không mang tân ngữ: 跟他见面 (gặp anh ấy), không nói *见面他.",
        example: s("我们第一次见面是在机场。", "Wǒmen dì yī cì jiànmiàn shì zài jīchǎng.", "Lần đầu chúng tôi gặp nhau là ở sân bay."),
      }),
      w("出发", "chūfā", "xuất phát", "xuất phát, khởi hành", {
        pos: "động từ",
        note: "“Xuất phát” – giống hệt tiếng Việt.",
        example: s("我们明天早上八点出发。", "Wǒmen míngtiān zǎoshang bā diǎn chūfā.", "Sáng mai tám giờ chúng ta xuất phát."),
      }),
      w("矿泉水", "kuàngquánshuǐ", "khoáng tuyền thuỷ", "nước khoáng", {
        pos: "danh từ",
        note: "矿 = khoáng, 泉 = suối, 水 = nước.",
        example: s("天热，多喝点儿矿泉水吧。", "Tiān rè, duō hē diǎnr kuàngquánshuǐ ba.", "Trời nóng, uống nhiều nước khoáng chút đi."),
      }),
      w("大概", "dàgài", "đại khái", "khoảng, chắc là", {
        pos: "phó từ",
        note: "Đoán số lượng hoặc khả năng: 大概两个小时 (khoảng hai tiếng), 他大概不来了 (chắc anh ấy không đến nữa).",
        example: s("坐车大概要两个小时。", "Zuò chē dàgài yào liǎng ge xiǎoshí.", "Đi xe mất khoảng hai tiếng."),
      }),
      w("只要", "zhǐyào", "chỉ yếu", "chỉ cần", {
        pos: "liên từ",
        note: "只要……就…… = chỉ cần… là…. So với 只有……才…… (chỉ có… mới…).",
        example: s("只要你来，我就很高兴。", "Zhǐyào nǐ lái, wǒ jiù hěn gāoxìng.", "Chỉ cần bạn đến là tôi vui rồi."),
      }),
      w("刚", "gāng", "cương", "vừa, vừa mới", {
        pos: "phó từ",
        note: "Đứng trước động từ: 我刚到 = tôi vừa đến.",
        example: s("我刚到家，你就打电话来了。", "Wǒ gāng dào jiā, nǐ jiù dǎ diànhuà lái le.", "Tôi vừa về đến nhà thì bạn gọi điện đến."),
      }),
      w("刚刚", "gānggāng", "cương cương", "vừa mới", {
        pos: "phó từ",
        note: "Như 刚, đứng sau chủ ngữ, trước động từ. Xem phần ngữ pháp để phân biệt với 刚才.",
        example: s("我刚刚学会做中国菜。", "Wǒ gānggāng xuéhuì zuò Zhōngguó cài.", "Tôi vừa mới học được cách nấu món Trung Quốc."),
      }),
      w("收", "shōu", "thu", "nhận, thu", {
        pos: "động từ",
        note: "收礼物 = nhận quà; 收到 (đã gặp) = nhận được.",
        example: s("这个礼物我不能收。", "Zhège lǐwù wǒ bù néng shōu.", "Món quà này tôi không thể nhận."),
      }),
      w("起", "qǐ", "khởi", "(sau động từ) đến, ra", {
        pos: "động từ",
        note: "Đứng sau động từ: 说起 = nhắc đến, 想起 = nhớ ra. 从……起 = từ… trở đi.",
        example: s("我常听他说起你。", "Wǒ cháng tīng tā shuōqǐ nǐ.", "Tôi hay nghe anh ấy nhắc đến bạn."),
      }),
      w("总", "zǒng", "tổng", "luôn, lúc nào cũng", {
        pos: "phó từ",
        note: "Như 总是.",
        example: s("他总说自己很忙。", "Tā zǒng shuō zìjǐ hěn máng.", "Anh ấy lúc nào cũng bảo mình bận."),
      }),
      w("联欢", "liánhuān", "liên hoan", "liên hoan", {
        pos: "động từ",
        note: "“Liên hoan” – giống tiếng Việt. 春节联欢晚会 (春晚) = chương trình đón giao thừa trên truyền hình. Từ vượt chuẩn HSK 3.",
        example: s("学校新年要开联欢会。", "Xuéxiào xīnnián yào kāi liánhuānhuì.", "Năm mới trường sẽ tổ chức buổi liên hoan."),
      }),
      w("出生", "chūshēng", "xuất sinh", "sinh ra", {
        pos: "động từ",
        note: "在越南出生 = sinh ra ở Việt Nam.",
        example: s("我是在越南出生的。", "Wǒ shì zài Yuènán chūshēng de.", "Tôi sinh ra ở Việt Nam."),
      }),
      w("发生", "fāshēng", "phát sinh", "xảy ra", {
        pos: "động từ",
        note: "Bẫy: nghĩa thường gặp là “xảy ra”, không chỉ “phát sinh”.",
        example: s("昨天发生了什么事？", "Zuótiān fāshēng le shénme shì?", "Hôm qua đã xảy ra chuyện gì?"),
      }),
      w("发展", "fāzhǎn", "phát triển", "phát triển", {
        pos: "động từ / danh từ",
        note: "“Phát triển” – giống hệt tiếng Việt.",
        example: s("这个城市发展得很快。", "Zhège chéngshì fāzhǎn de hěn kuài.", "Thành phố này phát triển rất nhanh."),
      }),
      w("不久", "bùjiǔ", "bất cửu", "không lâu", {
        pos: "danh từ",
        note: "不久以前 = cách đây không lâu; 不久以后 = ít lâu sau.",
        example: s("我来北京不久就认识了他。", "Wǒ lái Běijīng bùjiǔ jiù rènshi le tā.", "Tôi đến Bắc Kinh không lâu thì quen anh ấy."),
      }),
      w("懂得", "dǒngde", "đổng đắc", "hiểu, biết (đạo lý)", {
        pos: "động từ",
        note: "Hiểu ra một điều sâu hơn 懂: 懂得了很多 = hiểu ra nhiều điều.",
        example: s("来中国以后，我懂得了很多。", "Lái Zhōngguó yǐhòu, wǒ dǒngde le hěn duō.", "Sang Trung Quốc rồi, tôi hiểu ra nhiều điều."),
      }),
      w("坚持", "jiānchí", "kiên trì", "kiên trì, duy trì", {
        pos: "động từ",
        note: "坚持跑步 = kiên trì chạy bộ; 坚持下去 = cố gắng tiếp tục.",
        example: s("你要坚持下去！", "Nǐ yào jiānchí xiàqu!", "Bạn phải kiên trì tiếp!"),
      }),
      w("完成", "wánchéng", "hoàn thành", "hoàn thành", {
        pos: "động từ",
        note: "“Hoàn thành” – giống hệt tiếng Việt.",
        example: s("今天的作业我已经完成了。", "Jīntiān de zuòyè wǒ yǐjīng wánchéng le.", "Bài tập hôm nay tôi làm xong rồi."),
      }),
      w("学期", "xuéqī", "học kỳ", "học kỳ", {
        pos: "danh từ",
        note: "下学期 = học kỳ sau.",
        example: s("这个学期我们学了很多。", "Zhège xuéqī wǒmen xué le hěn duō.", "Học kỳ này chúng ta học được nhiều."),
      }),
      w("目标", "mùbiāo", "mục tiêu", "mục tiêu", {
        pos: "danh từ",
        note: "“Mục tiêu” – giống hệt tiếng Việt. Từ vượt chuẩn HSK 3.",
        example: s("你新年的目标是什么？", "Nǐ xīnnián de mùbiāo shì shénme?", "Mục tiêu năm mới của bạn là gì?"),
      }),
      w("毕业", "bìyè", "tất nghiệp", "tốt nghiệp", {
        pos: "động từ (ly hợp)",
        note: "大学毕业 = tốt nghiệp đại học. Từ vượt chuẩn HSK 3.",
        example: s("毕业以后你想做什么？", "Bìyè yǐhòu nǐ xiǎng zuò shénme?", "Tốt nghiệp xong bạn muốn làm gì?"),
      }),
      w("怎样", "zěnyàng", "chẩm dạng", "như thế nào", {
        pos: "đại từ",
        note: "Như 怎么样, hơi trang trọng hơn.",
        example: s("怎样才能学好中文？", "Zěnyàng cái néng xué hǎo Zhōngwén?", "Làm thế nào mới học giỏi tiếng Trung?"),
      }),
    ],
    dialogues: [
      {
        title: "Chuẩn bị đi ăn Tết",
        scene: "Mấy hôm trước Tết, Minh rủ Lan về nhà chú thím.",
        lines: [
          l("Minh", "我叔叔阿姨请我们去他们家过春节，你想去吗？", "Wǒ shūshu āyí qǐng wǒmen qù tāmen jiā guò Chūnjié, nǐ xiǎng qù ma?", "Chú thím mình mời bọn mình đến nhà ăn Tết, bạn muốn đi không?"),
          l("Lan", "当然想！我刚来中国的时候就想在这儿过一次春节。", "Dāngrán xiǎng! Wǒ gāng lái Zhōngguó de shíhou jiù xiǎng zài zhèr guò yí cì Chūnjié.", "Tất nhiên rồi! Hồi mới sang Trung Quốc mình đã muốn ăn Tết ở đây một lần."),
          l("Minh", "那我们明天早上八点出发，坐车大概两个小时。", "Nà wǒmen míngtiān zǎoshang bā diǎn chūfā, zuò chē dàgài liǎng ge xiǎoshí.", "Vậy sáng mai tám giờ mình xuất phát, đi xe khoảng hai tiếng."),
          l("Lan", "要带什么吗？我刚刚买了一些水果和矿泉水。", "Yào dài shénme ma? Wǒ gānggāng mǎi le yìxiē shuǐguǒ hé kuàngquánshuǐ.", "Có cần mang gì không? Mình vừa mua ít hoa quả với nước khoáng."),
          l("Minh", "不用带什么，只要你去，叔叔阿姨就很高兴。", "Búyòng dài shénme, zhǐyào nǐ qù, shūshu āyí jiù hěn gāoxìng.", "Không cần mang gì đâu, chỉ cần bạn đến là chú thím vui rồi."),
        ],
      },
      {
        title: "Gặp chú thím",
        scene: "Nhà chú thím của Minh ở ngoại ô, cả nhà đã chờ sẵn.",
        lines: [
          l("Thím", "欢迎欢迎！快进来，外面很冷吧？", "Huānyíng huānyíng! Kuài jìnlai, wàimiàn hěn lěng ba?", "Chào mừng chào mừng! Vào nhanh đi, ngoài trời lạnh lắm nhỉ?"),
          l("Chú", "我常听小明说起你。你是从越南来的吧？", "Wǒ cháng tīng Xiǎo Míng shuōqǐ nǐ. Nǐ shì cóng Yuènán lái de ba?", "Chú hay nghe thằng Minh nhắc đến cháu. Cháu từ Việt Nam sang phải không?"),
          l("Lan", "是的，叔叔。我在越南出生，去年来北京学习。", "Shì de, shūshu. Wǒ zài Yuènán chūshēng, qùnián lái Běijīng xuéxí.", "Vâng ạ. Cháu sinh ra ở Việt Nam, năm ngoái sang Bắc Kinh học."),
          l("Thím", "你们越南也过春节吗？", "Nǐmen Yuènán yě guò Chūnjié ma?", "Bên Việt Nam cũng ăn Tết à?"),
          l("Lan", "也过，这也是我们最重要的节日。过节的时候，家里人总要在一起吃饭。", "Yě guò, zhè yě shì wǒmen zuì zhòngyào de jiérì. Guòjié de shíhou, jiā li rén zǒng yào zài yìqǐ chī fàn.", "Cũng ăn ạ, đó cũng là ngày lễ quan trọng nhất của bọn cháu. Ngày Tết, người trong nhà lúc nào cũng phải quây quần ăn cơm."),
          l("Chú", "跟我们一样！来，大家一起包饺子吧。", "Gēn wǒmen yíyàng! Lái, dàjiā yìqǐ bāo jiǎozi ba.", "Giống bọn chú! Nào, cả nhà cùng gói sủi cảo nhé."),
        ],
      },
      {
        title: "Đêm giao thừa",
        scene: "Tối giao thừa, cả nhà ngồi trước tivi.",
        lines: [
          l("Thím", "八点了，春节联欢晚会开始了！", "Bā diǎn le, Chūnjié liánhuān wǎnhuì kāishǐ le!", "Tám giờ rồi, chương trình đón giao thừa bắt đầu rồi!"),
          l("Minh", "从我出生起，我们家每年都一起看春晚。", "Cóng wǒ chūshēng qǐ, wǒmen jiā měi nián dōu yìqǐ kàn Chūnwǎn.", "Từ hồi em sinh ra, năm nào nhà em cũng cùng xem Xuân vãn."),
          l("Chú", "来，这是给你们的红包。", "Lái, zhè shì gěi nǐmen de hóngbāo.", "Nào, đây là bao lì xì cho các cháu."),
          l("Lan", "这……我能收吗？", "Zhè…… wǒ néng shōu ma?", "Cái này… cháu nhận được ạ?"),
          l("Thím", "收下吧！过年给红包是我们这儿的习惯。", "Shōuxia ba! Guònián gěi hóngbāo shì wǒmen zhèr de xíguàn.", "Nhận đi cháu! Tết lì xì là phong tục ở đây mà."),
          l("Lan", "谢谢叔叔阿姨！新年快乐！", "Xièxie shūshu āyí! Xīnnián kuàilè!", "Cháu cảm ơn chú thím! Chúc mừng năm mới ạ!"),
        ],
      },
      {
        title: "Mục tiêu năm mới",
        scene: "Mùng một, Lan và Minh đi dạo quanh làng.",
        lines: [
          l("Minh", "时间过得真快，你来中国已经一年多了。", "Shíjiān guò de zhēn kuài, nǐ lái Zhōngguó yǐjīng yì nián duō le.", "Thời gian trôi nhanh thật, bạn sang Trung Quốc đã hơn một năm rồi."),
          l("Lan", "是啊，过去的一年发生了很多事。不久以前我还听不懂老师说话，现在能跟你叔叔阿姨聊天儿了。", "Shì a, guòqù de yì nián fāshēng le hěn duō shì. Bùjiǔ yǐqián wǒ hái tīng bu dǒng lǎoshī shuōhuà, xiànzài néng gēn nǐ shūshu āyí liáotiānr le.", "Ừ, năm qua xảy ra bao nhiêu chuyện. Cách đây không lâu mình còn nghe không hiểu thầy cô nói, giờ đã nói chuyện được với chú thím bạn rồi."),
          l("Minh", "下学期你有什么目标？", "Xià xuéqī nǐ yǒu shénme mùbiāo?", "Học kỳ sau bạn có mục tiêu gì?"),
          l("Lan", "我想每天看一个小时中文书，坚持一个学期。毕业以后，我大概会留在北京工作。", "Wǒ xiǎng měi tiān kàn yí ge xiǎoshí Zhōngwén shū, jiānchí yí ge xuéqī. Bìyè yǐhòu, wǒ dàgài huì liú zài Běijīng gōngzuò.", "Mình muốn mỗi ngày đọc sách tiếng Trung một tiếng, kiên trì suốt học kỳ. Tốt nghiệp rồi, chắc mình sẽ ở lại Bắc Kinh làm việc."),
          l("Minh", "你说，怎样才能学好中文？", "Nǐ shuō, zěnyàng cái néng xué hǎo Zhōngwén?", "Theo bạn, làm thế nào mới học giỏi tiếng Trung?"),
          l("Lan", "这一年我懂得了一件事：只要每天坚持，就一定能完成自己的目标。", "Zhè yì nián wǒ dǒngde le yí jiàn shì: zhǐyào měi tiān jiānchí, jiù yídìng néng wánchéng zìjǐ de mùbiāo.", "Năm nay mình hiểu ra một điều: chỉ cần ngày nào cũng kiên trì thì nhất định sẽ hoàn thành được mục tiêu của mình."),
        ],
      },
    ],
    grammar: [
      {
        title: "Số ước lượng: 七八个, 二三十个",
        pattern: "Hai số liền nhau + Lượng từ + Danh từ",
        explanation:
          "Đặt hai số liền nhau để nói con số không chính xác: 七八个小时 (bảy tám tiếng), 二三十个人 (hai ba chục người). Không ghép 9 với 10 (*九十个 lại là “chín mươi cái”).",
        compareVi: "Giống hệt “bảy tám tiếng”, “dăm ba người” trong tiếng Việt.",
        examples: [
          s("过年的时候，我们家来了二三十个人。", "Guònián de shíhou, wǒmen jiā lái le èr sānshí ge rén.", "Dịp Tết, nhà chúng tôi có hai ba chục người đến chơi."),
          s("我每天大概睡七八个小时。", "Wǒ měi tiān dàgài shuì qī bā ge xiǎoshí.", "Mỗi ngày tôi ngủ khoảng bảy tám tiếng."),
          s("这个学期我看了四五本中文书。", "Zhège xuéqī wǒ kàn le sì wǔ běn Zhōngwén shū.", "Học kỳ này tôi đọc bốn năm quyển sách tiếng Trung."),
        ],
      },
      {
        title: "刚才 và 刚刚",
        pattern: "刚才 + (Chủ ngữ) … / Chủ ngữ + 刚刚 (刚) + Động từ",
        explanation:
          "刚才 là danh từ chỉ thời gian: “lúc nãy”, mới vài phút trước; đứng được đầu câu hoặc sau chủ ngữ, có thể làm định ngữ (刚才的电话). 刚刚 (刚) là phó từ: “vừa mới”, theo cảm nhận người nói, có khi là vài ngày hay vài tháng; chỉ đứng sau chủ ngữ, trước động từ, và có thể đi với khoảng thời gian (他刚刚来三天).",
        compareVi: "刚才 ≈ “lúc nãy”; 刚刚 ≈ “vừa mới”.",
        examples: [
          s("刚才是谁给你打电话？", "Gāngcái shì shéi gěi nǐ dǎ diànhuà?", "Lúc nãy ai gọi điện cho bạn thế?"),
          s("他刚才还在这儿，现在不知道去哪儿了。", "Tā gāngcái hái zài zhèr, xiànzài bù zhīdào qù nǎr le.", "Lúc nãy anh ấy còn ở đây, giờ không biết đi đâu rồi."),
          s("我刚刚学会做饺子。", "Wǒ gānggāng xuéhuì zuò jiǎozi.", "Tôi vừa mới học được cách làm sủi cảo."),
        ],
      },
      {
        title: "只要……，就……: chỉ cần… là…",
        pattern: "只要 + Điều kiện，(Chủ ngữ) + 就 + Kết quả",
        explanation:
          "只要 nêu một điều kiện ĐỦ (có nó là có kết quả, nhưng không phải cách duy nhất). Ngược với 只有……才…… nêu điều kiện DUY NHẤT.",
        compareVi: "Giống hệt “chỉ cần… là…” trong tiếng Việt.",
        examples: [
          s("只要你喜欢，就多吃一点儿。", "Zhǐyào nǐ xǐhuan, jiù duō chī yìdiǎnr.", "Chỉ cần cháu thích thì ăn thêm chút nữa."),
          s("只要明天不下雨，我们就出发。", "Zhǐyào míngtiān bú xià yǔ, wǒmen jiù chūfā.", "Chỉ cần mai không mưa là chúng ta xuất phát."),
          s("只要每天坚持跑步，身体就会越来越好。", "Zhǐyào měi tiān jiānchí pǎobù, shēntǐ jiù huì yuè lái yuè hǎo.", "Chỉ cần ngày nào cũng kiên trì chạy bộ là sức khoẻ sẽ ngày càng tốt."),
        ],
      },
      {
        title: "从……起: từ… trở đi",
        pattern: "从 + Thời điểm + 起，…",
        explanation:
          "Như 从……开始, thường chỉ thời gian, hay đứng đầu câu: 从明天起 = từ mai trở đi. Thường đi với 就 hoặc 都 ở vế sau.",
        compareVi: "Giống “từ… trở đi”, “kể từ…” trong tiếng Việt.",
        examples: [
          s("从明天起，我每天早上跑步。", "Cóng míngtiān qǐ, wǒ měi tiān zǎoshang pǎobù.", "Từ mai trở đi, sáng nào tôi cũng chạy bộ."),
          s("从出生起，他就一直在北京生活。", "Cóng chūshēng qǐ, tā jiù yìzhí zài Běijīng shēnghuó.", "Từ lúc sinh ra, anh ấy vẫn luôn sống ở Bắc Kinh."),
          s("从来中国的第一天起，我就喜欢上了这里。", "Cóng lái Zhōngguó de dì yī tiān qǐ, wǒ jiù xǐhuan shàng le zhèlǐ.", "Kể từ ngày đầu đến Trung Quốc, tôi đã thích nơi này."),
        ],
      },
    ],
    characters: [
      c("刚", "gāng", "cương", "vừa mới", "Con dao (刂) vừa mới mài sắc bên núi (冈).", "冈 (cương – sườn núi) + 刂 (đao – dao)"),
      c("收", "shōu", "thu", "nhận, thu", "Tay cầm roi (攵) gom mọi thứ về – thu lại.", "丩 + 攵 (phộc – đánh nhẹ)"),
      c("总", "zǒng", "tổng", "luôn luôn; tổng", "Lòng (心) lúc nào cũng nghĩ tới một điều.", "丷 + 口 + 心 (tâm)"),
      c("坚", "jiān", "kiên", "vững chắc", "Đất (土) được nện chặt – vững như kiên trì.", "〢 + 又 + 土 (thổ – đất)"),
      c("展", "zhǎn", "triển", "mở rộng", "Mở rộng tấm áo (衣) dưới mái nhà (尸) – triển khai."),
    ],
    arrange: [
      { vi: "Chỉ cần bạn đến là tôi vui rồi.", tokens: ["只要", "你来，", "我", "就", "很高兴"], pinyin: "Zhǐyào nǐ lái, wǒ jiù hěn gāoxìng." },
      { vi: "Từ mai trở đi, sáng nào tôi cũng chạy bộ.", tokens: ["从明天", "起，", "我", "每天早上", "跑步"], pinyin: "Cóng míngtiān qǐ, wǒ měi tiān zǎoshang pǎobù." },
      { vi: "Tôi vừa mới học được cách làm sủi cảo.", tokens: ["我", "刚刚", "学会", "做", "饺子"], pinyin: "Wǒ gānggāng xuéhuì zuò jiǎozi." },
    ],
    culture: {
      title: "Xuân vãn (春晚)",
      body:
        "Từ năm 1983, tối giao thừa nào Đài truyền hình Trung ương Trung Quốc cũng phát 春节联欢晚会, gọi tắt 春晚: bốn tiếng ca múa, kịch ngắn (小品), tấu nói (相声) và đếm ngược đến nửa đêm. Hàng trăm triệu gia đình vừa xem vừa gói sủi cảo, nhắn chúc Tết và giật lì xì (抢红包) trên điện thoại. Giống người Việt xem Táo Quân, ngày hôm sau ai cũng bàn về tiết mục hay dở.",
    },
  },
];
