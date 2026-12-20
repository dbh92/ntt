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
];
