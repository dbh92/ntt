import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

/** HSK 2 · Chặng 6 – Hoà nhập (Bài 21–24) */
export const hsk2Part3: HskLesson[] = [
  /* ============================== BÀI 21 ============================== */
  {
    kind: "hsk",
    slug: "bai-21-nha-hang",
    number: 21,
    title: "Ở nhà hàng",
    titleZh: "服务员，我们要点菜！",
    titlePinyin: "Fúwùyuán, wǒmen yào diǎn cài!",
    description: "Gọi người phục vụ, gọi món, gọi thêm, khen món ăn và hỏi giá.",
    goals: ["Gọi món và gọi thêm với 还要", "Nói lịch sự với 请", "Khen món ăn: 真好吃！"],
    icon: "鱼",
    words: [
      w("服务员", "fúwùyuán", "phục vụ viên", "nhân viên phục vụ", { pos: "danh từ", note: "Gọi người phục vụ trong quán: 服务员！ (giống “em ơi!”)." }),
      w("菜单", "càidān", "thái đơn", "thực đơn", { pos: "danh từ", note: "菜 = món ăn, 单 = tờ, danh sách." }),
      w("鱼", "yú", "ngư", "cá", { pos: "danh từ", note: "“Ngư” như “ngư dân”. Ngày Tết phải có cá vì 鱼 đọc giống 余 (dư dả)." }),
      w("羊肉", "yángròu", "dương nhục", "thịt cừu", { pos: "danh từ", note: "羊 = con cừu, dê; 肉 = thịt." }),
      w("西瓜", "xīguā", "tây qua", "dưa hấu", { pos: "danh từ", note: "“Dưa phương Tây”." }),
      w("咖啡", "kāfēi", "ca phi", "cà phê", { pos: "danh từ", note: "Phiên âm từ “coffee”, đọc gần giống “cà phê”." }),
      w("好吃", "hǎochī", "hảo cật", "ngon (đồ ăn)", { pos: "tính từ", note: "“Ăn tốt” → ngon. Đồ uống ngon thì nói 好喝 hǎohē." }),
      w("请", "qǐng", "thỉnh", "mời; xin (lịch sự)", { pos: "động từ", note: "“Thỉnh” như “thỉnh cầu”. 请坐 = Mời ngồi." }),
      w("再", "zài", "tái", "lại, thêm (lần nữa)", { pos: "phó từ", note: "“Tái” như “tái bản”. 再见 = hẹn gặp lại." }),
      w("还", "hái", "hoàn", "còn; vẫn", { pos: "phó từ", note: "还要 = còn muốn (gọi) thêm." }),
      w("快", "kuài", "khoái", "nhanh", { pos: "tính từ", note: "“Khoái” như “khoái mã” (ngựa nhanh)." }),
      w("慢", "màn", "mạn", "chậm", { pos: "tính từ", note: "“Mạn” như “mạn tính” (bệnh kéo dài). 请慢用 = Chúc quý khách ngon miệng." }),
    ],
    dialogues: [
      {
        title: "Gọi món",
        lines: [
          l("Lan", "服务员，我们要点菜。", "Fúwùyuán, wǒmen yào diǎn cài.", "Em ơi, chúng tôi muốn gọi món."),
          l("Phục vụ", "好的，请坐。这是菜单。", "Hǎo de, qǐng zuò. Zhè shì càidān.", "Vâng, mời ngồi. Đây là thực đơn."),
          l("Lan", "我们要一个鱼，一个羊肉。", "Wǒmen yào yí ge yú, yí ge yángròu.", "Cho chúng tôi một món cá, một món thịt cừu."),
          l("Phục vụ", "还要别的吗？", "Hái yào bié de ma?", "Anh chị còn gọi gì nữa không?"),
          l("Minh", "再要两杯咖啡。", "Zài yào liǎng bēi kāfēi.", "Cho thêm hai cốc cà phê."),
          l("Phục vụ", "好，请等一下。", "Hǎo, qǐng děng yíxià.", "Vâng, xin chờ một chút."),
        ],
      },
      {
        title: "Ngon quá!",
        lines: [
          l("Minh", "这个鱼真好吃！", "Zhège yú zhēn hǎochī!", "Món cá này ngon thật!"),
          l("Lan", "羊肉也很好吃。", "Yángròu yě hěn hǎochī.", "Thịt cừu cũng rất ngon."),
          l("Minh", "服务员，我们还要西瓜。", "Fúwùyuán, wǒmen hái yào xīguā.", "Em ơi, cho thêm dưa hấu nhé."),
          l("Phục vụ", "好的，请慢用。", "Hǎo de, qǐng màn yòng.", "Vâng, chúc anh chị ngon miệng."),
          l("Lan", "服务员，多少钱？", "Fúwùyuán, duōshao qián?", "Em ơi, hết bao nhiêu tiền?"),
          l("Phục vụ", "一百八十块。", "Yìbǎi bāshí kuài.", "Một trăm tám mươi tệ."),
        ],
      },
    ],
    grammar: [
      {
        title: "请 + động từ: mời, xin",
        pattern: "请 + (Người +) Động từ",
        explanation: "Đặt 请 ở đầu câu để mời hoặc đề nghị một cách lịch sự.",
        compareVi: "Giống “mời”, “xin” trong tiếng Việt: 请坐 = mời ngồi.",
        examples: [s("请坐。", "Qǐng zuò.", "Mời ngồi."), s("请等一下。", "Qǐng děng yíxià.", "Xin chờ một chút.")],
      },
      {
        title: "还 + động từ: còn … nữa",
        pattern: "还 + 要 / 想 + …",
        explanation: "还 cho biết còn thêm, ngoài những thứ đã nói.",
        compareVi: "还要 ≈ “còn muốn… nữa”, “gọi thêm”.",
        examples: [s("我还要一杯茶。", "Wǒ hái yào yì bēi chá.", "Tôi gọi thêm một cốc trà."), s("你还想吃什么？", "Nǐ hái xiǎng chī shénme?", "Bạn còn muốn ăn gì nữa?")],
      },
      {
        title: "再 + động từ: thêm lần nữa, để sau",
        pattern: "再 + Động từ",
        explanation: "再 nói về việc lặp lại hoặc để lại sau. Chỉ dùng cho việc CHƯA xảy ra.",
        compareVi: "Giống “thêm (lần nữa)”, “để… rồi tính”: 明天再说 = để mai rồi nói.",
        examples: [s("我再喝一杯。", "Wǒ zài hē yì bēi.", "Tôi uống thêm một cốc."), s("明天再说。", "Míngtiān zài shuō.", "Để mai rồi nói.")],
      },
    ],
    characters: [
      c("鱼", "yú", "ngư", "cá", "Hình con cá: đầu ở trên, thân có vảy ở giữa, đuôi (一) ở dưới."),
      c("肉", "ròu", "nhục", "thịt", "Miếng thịt có những thớ (人 人) bên trong."),
      c("瓜", "guā", "qua", "quả dưa", "Hình quả dưa treo lủng lẳng trên giàn."),
      c("请", "qǐng", "thỉnh", "mời", "Lời nói (讠) trong trẻo (青) – lời mời lịch sự.", "讠 (ngôn – lời nói) + 青 (thanh)"),
      c("慢", "màn", "mạn", "chậm", "Lòng (忄) thong thả, không vội – chậm.", "忄 (tâm) + 曼 (mạn)"),
    ],
    arrange: [
      { vi: "Mời bạn uống trà.", tokens: ["请", "你", "喝", "茶"], pinyin: "Qǐng nǐ hē chá." },
      { vi: "Tôi gọi thêm một cốc cà phê.", tokens: ["我", "还", "要", "一杯", "咖啡"], pinyin: "Wǒ hái yào yì bēi kāfēi." },
      { vi: "Món cá này ngon thật!", tokens: ["这个", "鱼", "真", "好吃"], pinyin: "Zhège yú zhēn hǎochī!" },
      { vi: "Tôi uống thêm một cốc nữa.", tokens: ["我", "再", "喝", "一杯"], pinyin: "Wǒ zài hē yì bēi." },
    ],
    culture: {
      title: "Ăn chung, giành trả tiền",
      body:
        "Người Trung Quốc gọi món để giữa bàn ăn chung, thường gọi số món bằng số người cộng thêm một. Cuối bữa hay có cảnh giành nhau trả tiền 抢着买单 qiǎngzhe mǎidān: người mời, người lớn tuổi hoặc chủ nhà thường trả. Chia tiền đều (AA制) phổ biến hơn trong giới trẻ.",
    },
  },

  /* ============================== BÀI 22 ============================== */
  {
    kind: "hsk",
    slug: "bai-22-truong-lop-thi-cu",
    number: 22,
    title: "Trường lớp & thi cử",
    titleZh: "你听懂了吗？",
    titlePinyin: "Nǐ tīngdǒng le ma?",
    description: "Nói chuyện trong lớp học, hỏi nghĩa của từ, kể về bài thi làm đúng hay sai.",
    goals: ["Dùng bổ ngữ kết quả: 听懂, 写错, 看完", "Hỏi “có thể… không?” với 能", "Hỏi nghĩa: 这是什么意思？"],
    icon: "课",
    words: [
      w("教室", "jiàoshì", "giáo thất", "phòng học", { pos: "danh từ", note: "室 thất = phòng (như “cung thất”)." }),
      w("课", "kè", "khoá", "bài học; tiết học", { pos: "danh từ", note: "“Khoá” như “khoá học”. 上课 = vào lớp, 下课 = tan học." }),
      w("考试", "kǎoshì", "khảo thí", "thi; kỳ thi", { pos: "danh từ / động từ", note: "“Khảo thí” – khảo hạch, thi cử." }),
      w("开始", "kāishǐ", "khai thuỷ", "bắt đầu", { pos: "động từ", note: "“Khai” như “khai giảng”, “thuỷ” như “khởi thuỷ”." }),
      w("题", "tí", "đề", "câu (bài tập), đề", { pos: "danh từ", note: "“Đề” như “đề thi”." }),
      w("看", "kàn", "khán", "xem, nhìn, đọc", { pos: "động từ", note: "“Khán” như “khán giả”. 看书 = đọc sách." }),
      w("听", "tīng", "thính", "nghe", { pos: "động từ", note: "“Thính” như “thính giác”." }),
      w("懂", "dǒng", "đổng", "hiểu", { pos: "động từ", note: "听懂 = nghe hiểu, 看懂 = đọc hiểu." }),
      w("意思", "yìsi", "ý tư", "ý nghĩa, ý", { pos: "danh từ", note: "这是什么意思？ = Cái này nghĩa là gì?" }),
      w("对", "duì", "đối", "đúng", { pos: "tính từ", note: "Trả lời “đúng rồi!” = 对！" }),
      w("错", "cuò", "thác", "sai", { pos: "tính từ", note: "“Thác” như trong “thác ngộ” (lầm lẫn)." }),
      w("完", "wán", "hoàn", "xong, hết", { pos: "động từ", note: "“Hoàn” như “hoàn thành”. 吃完 = ăn xong." }),
      w("能", "néng", "năng", "có thể", { pos: "động từ năng nguyện", note: "“Năng” như “năng lực”." }),
      w("铅笔", "qiānbǐ", "duyên bút", "bút chì", { pos: "danh từ", note: "铅 duyên = chì, 笔 bút.", example: s("我没有铅笔。", "Wǒ méiyǒu qiānbǐ.", "Tôi không có bút chì.") }),
    ],
    dialogues: [
      {
        title: "Trong lớp",
        lines: [
          l("Cô Vương", "现在开始上课。你们听懂了吗？", "Xiànzài kāishǐ shàngkè. Nǐmen tīngdǒng le ma?", "Bây giờ chúng ta vào học. Các em nghe hiểu chưa?"),
          l("Lan", "听懂了。", "Tīngdǒng le.", "Em hiểu rồi ạ."),
          l("Minh", "老师，我没听懂。您能说慢一点儿吗？", "Lǎoshī, wǒ méi tīngdǒng. Nín néng shuō màn yìdiǎnr ma?", "Thưa cô, em chưa hiểu. Cô nói chậm một chút được không ạ?"),
          l("Cô Vương", "可以。这个字是什么意思？", "Kěyǐ. Zhège zì shì shénme yìsi?", "Được. Chữ này nghĩa là gì?"),
          l("Minh", "是书的意思。", "Shì shū de yìsi.", "Nghĩa là quyển sách ạ."),
          l("Cô Vương", "对！", "Duì!", "Đúng rồi!"),
        ],
      },
      {
        title: "Thi xong rồi",
        lines: [
          l("Lan", "明天考试，你准备好了吗？", "Míngtiān kǎoshì, nǐ zhǔnbèi hǎo le ma?", "Mai thi rồi, bạn chuẩn bị xong chưa?"),
          l("Minh", "还没有，我还没看完书。", "Hái méiyǒu, wǒ hái méi kànwán shū.", "Chưa, mình còn chưa đọc xong sách."),
          l("Lan", "考试怎么样？", "Kǎoshì zěnmeyàng?", "Bài thi thế nào?"),
          l("Minh", "我写错了两个字，第三题我不会。", "Wǒ xiěcuò le liǎng ge zì, dìsān tí wǒ bú huì.", "Mình viết sai hai chữ, câu thứ ba mình không làm được."),
          l("Lan", "没关系，下次你能考好。", "Méi guānxi, xià cì nǐ néng kǎohǎo.", "Không sao, lần sau bạn sẽ thi tốt."),
        ],
      },
    ],
    grammar: [
      {
        title: "Bổ ngữ kết quả: 懂 / 完 / 对 / 错",
        pattern: "Động từ + 懂 / 完 / 对 / 错",
        explanation: "Sau động từ chính, thêm một từ nói KẾT QUẢ của hành động. Phủ định dùng 没: 我没听懂.",
        compareVi: "Giống tiếng Việt và cùng thứ tự: “nghe hiểu”, “viết sai”, “đọc xong”.",
        examples: [
          s("我听懂了。", "Wǒ tīngdǒng le.", "Tôi nghe hiểu rồi."),
          s("你写错了。", "Nǐ xiěcuò le.", "Bạn viết sai rồi."),
          s("我看完书了。", "Wǒ kànwán shū le.", "Tôi đọc xong sách rồi."),
        ],
      },
      {
        title: "能 + động từ: có thể",
        pattern: "Chủ ngữ + 能 / 不能 + Động từ",
        explanation: "能 nói về khả năng hoặc điều kiện cho phép. Khác 会 (biết làm nhờ học, Bài 12).",
        compareVi: "能 ≈ “có thể”, “được”: 明天我不能去 = Mai tôi không đi được.",
        examples: [
          s("你能说慢一点儿吗？", "Nǐ néng shuō màn yìdiǎnr ma?", "Bạn nói chậm một chút được không?"),
          s("明天我不能去。", "Míngtiān wǒ bù néng qù.", "Mai tôi không đi được."),
        ],
      },
      {
        title: "开始 + động từ: bắt đầu làm gì",
        pattern: "Chủ ngữ + 开始 + Động từ",
        explanation: "开始 đứng trước động từ chỉ việc được bắt đầu.",
        compareVi: "Cùng thứ tự với tiếng Việt: “bắt đầu học”.",
        examples: [
          s("现在开始上课。", "Xiànzài kāishǐ shàngkè.", "Bây giờ bắt đầu vào học."),
          s("我去年开始学习汉语。", "Wǒ qùnián kāishǐ xuéxí Hànyǔ.", "Năm ngoái tôi bắt đầu học tiếng Trung."),
        ],
      },
    ],
    characters: [
      c("课", "kè", "khoá", "bài học", "Lời giảng (讠) đơm thành quả (果) – bài học.", "讠 (ngôn) + 果 (quả)"),
      c("考", "kǎo", "khảo", "thi, khảo", "Người già (耂) chống gậy, khảo hạch con cháu.", "耂 (lão – người già) + 丂"),
      c("试", "shì", "thí", "thử, thi", "Dùng lời (讠) theo khuôn phép (式) để thử – thi.", "讠 (ngôn) + 式 (thức)"),
      c("懂", "dǒng", "đổng", "hiểu", "Lòng (忄) thông suốt – hiểu.", "忄 (tâm) + 董 (đổng)"),
      c("错", "cuò", "thác", "sai", "Kim loại (钅) để lâu (昔 – xưa) thì gỉ, lệch – sai.", "钅 (kim) + 昔 (tích)"),
    ],
    arrange: [
      { vi: "Bạn nghe hiểu chưa?", tokens: ["你", "听懂", "了", "吗"], pinyin: "Nǐ tīngdǒng le ma?" },
      { vi: "Tôi viết sai hai chữ.", tokens: ["我", "写错", "了", "两个", "字"], pinyin: "Wǒ xiěcuò le liǎng ge zì." },
      { vi: "Bây giờ bắt đầu vào học.", tokens: ["现在", "开始", "上课"], pinyin: "Xiànzài kāishǐ shàngkè." },
      { vi: "Cô nói chậm một chút được không ạ?", tokens: ["您", "能", "说", "慢", "一点儿", "吗"], pinyin: "Nín néng shuō màn yìdiǎnr ma?" },
    ],
    culture: {
      title: "高考 – kỳ thi quan trọng nhất đời",
      body:
        "Kỳ thi đại học 高考 gāokǎo diễn ra vào ngày 7–8/6 mỗi năm, với hơn 13 triệu thí sinh. Quanh điểm thi, xe cộ không được bấm còi, công trình phải tạm dừng, phụ huynh mặc sườn xám đỏ để cầu may (旗开得胜 – “mở cờ là thắng”). Không khí rất giống kỳ thi tốt nghiệp ở Việt Nam.",
    },
  },

  /* ============================== BÀI 23 ============================== */
  {
    kind: "hsk",
    slug: "bai-23-nha-moi",
    number: 23,
    title: "Nhà mới",
    titleZh: "欢迎来我家！",
    titlePinyin: "Huānyíng lái wǒ jiā!",
    description: "Mời bạn vào nhà, giới thiệu các phòng, tả trạng thái đồ vật và rủ ra ngoài chơi.",
    goals: ["Mời vào, giới thiệu: 请进, 介绍一下", "Tả trạng thái với 着: 门开着", "Hướng đi với 来 / 去: 进来, 出去"],
    icon: "门",
    words: [
      w("房间", "fángjiān", "phòng gian", "phòng, căn phòng", { pos: "danh từ" }),
      w("门", "mén", "môn", "cửa", { pos: "danh từ", note: "“Môn” như “cổng môn”, “chuyên môn”." }),
      w("开", "kāi", "khai", "mở; lái (xe)", { pos: "động từ", note: "“Khai” như “khai trương”. 开车 = lái xe." }),
      w("进", "jìn", "tiến", "vào", { pos: "động từ", note: "“Tiến” như “tiến vào”. 请进 = Mời vào." }),
      w("出", "chū", "xuất", "ra", { pos: "động từ", note: "“Xuất” như “xuất phát”, “xuất khẩu”." }),
      w("来", "lái", "lai", "đến (phía người nói)", { pos: "động từ", note: "“Lai” như “tương lai”, “vãng lai”." }),
      w("大家", "dàjiā", "đại gia", "mọi người", { pos: "đại từ", note: "Bẫy: “đại gia” tiếng Việt là người giàu, còn 大家 nghĩa là “mọi người”. 大家好 = Chào mọi người." }),
      w("介绍", "jièshào", "giới thiệu", "giới thiệu", { pos: "động từ", note: "“Giới thiệu” – giống hệt tiếng Việt." }),
      w("漂亮", "piàoliang", "phiêu lượng", "đẹp", { pos: "tính từ", note: "Dùng cho người, quần áo, nhà cửa… 真漂亮！ = Đẹp quá!" }),
      w("它", "tā", "tha", "nó (con vật, đồ vật)", { pos: "đại từ", note: "Cùng âm tā với 他 (anh ấy), 她 (cô ấy)." }),
      w("狗", "gǒu", "cẩu", "chó", { pos: "danh từ" }),
      w("着", "zhe", "trước", "(trạng thái đang duy trì)", { pos: "trợ từ", example: s("门开着。", "Mén kāizhe.", "Cửa đang mở.") }),
      w("电视", "diànshì", "điện thị", "tivi", { pos: "danh từ", note: "看电视 = xem tivi." }),
    ],
    dialogues: [
      {
        title: "Chào mừng đến nhà mới",
        lines: [
          l("Lan", "欢迎！请进！", "Huānyíng! Qǐng jìn!", "Chào mừng! Mời vào!"),
          l("Minh", "你的新家真漂亮！", "Nǐ de xīn jiā zhēn piàoliang!", "Nhà mới của bạn đẹp thật!"),
          l("Lan", "谢谢。我给大家介绍一下，这是我的房间。", "Xièxie. Wǒ gěi dàjiā jièshào yíxià, zhè shì wǒ de fángjiān.", "Cảm ơn. Mình giới thiệu với mọi người nhé, đây là phòng của mình."),
          l("Minh", "门开着，外面是什么？", "Mén kāizhe, wàimiàn shì shénme?", "Cửa đang mở, bên ngoài là gì vậy?"),
          l("Lan", "是我家的狗。它叫小白。", "Shì wǒ jiā de gǒu. Tā jiào Xiǎobái.", "Là chó nhà mình. Nó tên là Tiểu Bạch."),
        ],
      },
      {
        title: "Ra ngoài chơi",
        lines: [
          l("Mẹ Lan", "你们进来坐吧。", "Nǐmen jìnlái zuò ba.", "Các cháu vào đây ngồi đi."),
          l("Minh", "您好！", "Nín hǎo!", "Cháu chào bác ạ!"),
          l("Mẹ Lan", "大家想看电视吗？", "Dàjiā xiǎng kàn diànshì ma?", "Mọi người có muốn xem tivi không?"),
          l("Lan", "不看了，我们出去玩。", "Bú kàn le, wǒmen chūqù wán.", "Thôi ạ, bọn con ra ngoài chơi."),
          l("Mẹ Lan", "好，早点儿回来。", "Hǎo, zǎo diǎnr huílái.", "Ừ, về sớm nhé."),
        ],
      },
    ],
    grammar: [
      {
        title: "Động từ + 着: trạng thái đang duy trì",
        pattern: "Động từ + 着",
        explanation: "着 tả một trạng thái kéo dài (cửa vẫn mở, đang mặc áo đỏ). Khác 正在 nói về hành động đang diễn ra.",
        compareVi: "Gần với “đang… (để nguyên đó)”: 门开着 = cửa đang mở.",
        examples: [s("门开着。", "Mén kāizhe.", "Cửa đang mở."), s("他穿着红衣服。", "Tā chuānzhe hóng yīfu.", "Anh ấy đang mặc áo đỏ.")],
      },
      {
        title: "Hướng đi: động từ + 来 / 去",
        pattern: "Động từ + 来 / 去",
        explanation: "来 = hướng về phía người nói, 去 = rời xa người nói. 进来 = vào (đây), 出去 = ra (ngoài kia).",
        compareVi: "Giống “vào đây” và “ra kia” trong tiếng Việt.",
        examples: [s("请进来！", "Qǐng jìnlái!", "Mời vào đây!"), s("我们出去玩。", "Wǒmen chūqù wán.", "Chúng ta ra ngoài chơi.")],
      },
      {
        title: "Giới thiệu: 给 + người + 介绍一下",
        pattern: "我 + 给 + Người + 介绍一下",
        explanation: "Câu mở đầu quen thuộc khi giới thiệu ai đó hoặc thứ gì đó. 一下 làm câu nhẹ nhàng, lịch sự.",
        compareVi: "= “Để tôi giới thiệu với bạn một chút”. Chú ý 给 + người đứng trước động từ.",
        examples: [
          s("我给你介绍一下，这是我妈妈。", "Wǒ gěi nǐ jièshào yíxià, zhè shì wǒ māma.", "Để mình giới thiệu, đây là mẹ mình."),
          s("这是我的房间。", "Zhè shì wǒ de fángjiān.", "Đây là phòng của tôi."),
        ],
      },
    ],
    characters: [
      c("门", "mén", "môn", "cửa", "Hình hai cánh cửa, viết giản thể từ chữ 門."),
      c("开", "kāi", "khai", "mở", "Hai tay (廾) đẩy then cửa (一) – mở.", "一 + 廾 (củng – hai tay)"),
      c("进", "jìn", "tiến", "vào", "Bước (辶) vào bên trong – tiến vào.", "辶 (sước) + 井 (tỉnh)"),
      c("出", "chū", "xuất", "ra", "Mầm cây vươn ra khỏi miệng hố – ra ngoài."),
      c("狗", "gǒu", "cẩu", "chó", "Con vật (犭); 句 gợi âm “gǒu”.", "犭 (khuyển) + 句 (câu)"),
    ],
    arrange: [
      { vi: "Mời mọi người vào.", tokens: ["请", "大家", "进来"], pinyin: "Qǐng dàjiā jìnlái." },
      { vi: "Cửa đang mở.", tokens: ["门", "开", "着"], pinyin: "Mén kāizhe." },
      { vi: "Nhà mới của bạn đẹp thật!", tokens: ["你的", "新家", "真", "漂亮"], pinyin: "Nǐ de xīn jiā zhēn piàoliang!" },
      { vi: "Mình giới thiệu với bạn một chút.", tokens: ["我", "给你", "介绍", "一下"], pinyin: "Wǒ gěi nǐ jièshào yíxià." },
    ],
    culture: {
      title: "Đến nhà người Trung Quốc",
      body:
        "Khi được mời đến nhà, nên mang theo hoa quả hoặc quà nhỏ. Nhiều nhà có thói quen thay dép đi trong nhà. Chủ nhà sẽ liên tục mời ăn, mời uống: từ chối một hai lần là phép lịch sự, sau đó nhận cũng không sao. Tên thú cưng hay gặp: 小白 (Tiểu Bạch), 旺财 (Vượng Tài).",
    },
  },

  /* ============================== BÀI 24 ============================== */
  {
    kind: "hsk",
    slug: "bai-24-dong-nghiep",
    number: 24,
    title: "Đồng nghiệp mới",
    titleZh: "他汉语说得很好",
    titlePinyin: "Tā Hànyǔ shuō de hěn hǎo",
    description: "Tả người, khen ai đó làm việc giỏi, đoán “có lẽ”, hẹn giờ sau khi tan làm.",
    goals: ["Khen kỹ năng: 说得很好, 跑得很快", "Đoán với 可能", "Nói “ngay, đã” với 就"],
    icon: "电",
    words: [
      w("同事", "tóngshì", "đồng sự", "đồng nghiệp", { pos: "danh từ", note: "“Đồng sự” – người cùng làm việc." }),
      w("男人", "nánrén", "nam nhân", "đàn ông", { pos: "danh từ" }),
      w("女人", "nǚrén", "nữ nhân", "phụ nữ", { pos: "danh từ" }),
      w("高", "gāo", "cao", "cao", { pos: "tính từ", note: "“Cao” – giống hệt tiếng Việt." }),
      w("得", "de", "đắc", "(nối động từ với lời nhận xét)", { pos: "trợ từ", example: s("你说得很好。", "Nǐ shuō de hěn hǎo.", "Bạn nói rất hay.") }),
      w("就", "jiù", "tựu", "ngay, là… (sớm, nhanh)", { pos: "phó từ", note: "十分钟就到 = mười phút là tới." }),
      w("可能", "kěnéng", "khả năng", "có lẽ, có thể", { pos: "phó từ", note: "Bẫy: “khả năng” tiếng Việt thường là danh từ (năng lực), còn 可能 hay dùng như “có lẽ”." }),
      w("报纸", "bàozhǐ", "báo chỉ", "báo (giấy)", { pos: "danh từ", note: "报 = báo, 纸 chỉ = giấy." }),
      w("爱", "ài", "ái", "yêu; rất thích", { pos: "động từ", note: "“Ái” như “ái mộ”. 我爱你 = Anh yêu em." }),
      w("电脑", "diànnǎo", "điện não", "máy tính", { pos: "danh từ", note: "“Bộ não điện”." }),
      w("电影", "diànyǐng", "điện ảnh", "phim", { pos: "danh từ", note: "“Điện ảnh” – giống tiếng Việt. 看电影 = xem phim." }),
      w("分钟", "fēnzhōng", "phân chung", "phút (thời lượng)", { pos: "danh từ", note: "十分钟 = mười phút (bao lâu). Khác 十分 trong 八点十分 (lúc 8 giờ 10)." }),
    ],
    dialogues: [
      {
        title: "Đồng nghiệp mới",
        lines: [
          l("Lan", "那个高高的男人是谁？", "Nàge gāogāo de nánrén shì shéi?", "Người đàn ông cao cao kia là ai thế?"),
          l("Minh", "他是我们公司新来的同事，叫王明。", "Tā shì wǒmen gōngsī xīn lái de tóngshì, jiào Wáng Míng.", "Anh ấy là đồng nghiệp mới của công ty mình, tên là Vương Minh."),
          l("Lan", "他是中国人吗？", "Tā shì Zhōngguó rén ma?", "Anh ấy là người Trung Quốc à?"),
          l("Minh", "不是，他是越南人。他汉语说得很好。", "Bú shì, tā shì Yuènán rén. Tā Hànyǔ shuō de hěn hǎo.", "Không, anh ấy là người Việt. Anh ấy nói tiếng Trung rất giỏi."),
          l("Lan", "他可能在中国学习过。", "Tā kěnéng zài Zhōngguó xuéxí guo.", "Chắc anh ấy từng học ở Trung Quốc."),
        ],
      },
      {
        title: "Tan làm",
        lines: [
          l("Minh", "下班了！你晚上做什么？", "Xiàbān le! Nǐ wǎnshang zuò shénme?", "Tan làm rồi! Tối nay chị làm gì?"),
          l("Chị Lý", "我爱看电影，晚上去看电影。", "Wǒ ài kàn diànyǐng, wǎnshang qù kàn diànyǐng.", "Chị mê xem phim, tối nay đi xem phim."),
          l("Minh", "电影几点开始？", "Diànyǐng jǐ diǎn kāishǐ?", "Phim mấy giờ chiếu?"),
          l("Chị Lý", "七点。我现在就走。", "Qī diǎn. Wǒ xiànzài jiù zǒu.", "Bảy giờ. Chị đi ngay bây giờ đây."),
          l("Minh", "坐出租车去吧，十分钟就到。", "Zuò chūzūchē qù ba, shí fēnzhōng jiù dào.", "Chị đi taxi đi, mười phút là tới."),
        ],
      },
    ],
    grammar: [
      {
        title: "Nhận xét hành động: động từ + 得 + …",
        pattern: "(Tân ngữ +) Động từ + 得 + (很) + Tính từ",
        explanation: "Dùng để nhận xét một việc được làm thế nào. Nếu có tân ngữ, đưa tân ngữ lên trước động từ: 他汉语说得很好 (không nói 他说汉语得很好).",
        compareVi: "Giống “nói rất hay”, “chạy rất nhanh”, nhưng tiếng Trung bắt buộc phải có 得 ở giữa.",
        examples: [
          s("他说得很快。", "Tā shuō de hěn kuài.", "Anh ấy nói rất nhanh."),
          s("她汉语说得很好。", "Tā Hànyǔ shuō de hěn hǎo.", "Cô ấy nói tiếng Trung rất giỏi."),
          s("你跑得真快！", "Nǐ pǎo de zhēn kuài!", "Bạn chạy nhanh thật!"),
        ],
      },
      {
        title: "就: ngay, sớm hơn mong đợi",
        pattern: "Thời gian + 就 + Động từ",
        explanation: "就 nhấn mạnh việc xảy ra sớm, nhanh hoặc ngay lập tức.",
        compareVi: "≈ “là… ngay”: 十分钟就到 = mười phút là tới; 我现在就走 = tôi đi ngay bây giờ.",
        examples: [s("十分钟就到。", "Shí fēnzhōng jiù dào.", "Mười phút là tới."), s("我现在就走。", "Wǒ xiànzài jiù zǒu.", "Tôi đi ngay bây giờ.")],
      },
      {
        title: "可能: có lẽ",
        pattern: "Chủ ngữ + 可能 + Động từ / Tính từ",
        explanation: "Dùng để đoán, nói điều chưa chắc chắn.",
        compareVi: "可能 ≈ “có lẽ”, “chắc là”.",
        examples: [s("他可能生病了。", "Tā kěnéng shēngbìng le.", "Có lẽ anh ấy bị ốm rồi."), s("明天可能下雨。", "Míngtiān kěnéng xià yǔ.", "Mai có lẽ trời mưa.")],
      },
    ],
    characters: [
      c("电", "diàn", "điện", "điện", "Tia chớp phóng xuống từ đám mây – điện."),
      c("脑", "nǎo", "não", "não", "Bộ phận của cơ thể (月 – thịt) nằm trong đầu – não.", "月 (nhục – cơ thể) + 㐫"),
      c("影", "yǐng", "ảnh", "bóng, hình ảnh", "Cảnh vật (景) và những vệt sáng (彡) – hình bóng.", "景 (cảnh) + 彡 (sam)"),
      c("爱", "ài", "ái", "yêu", "Bàn tay (爫) che chở (冖) người bạn (友) – yêu thương.", "爫 (trảo) + 冖 + 友 (hữu)"),
      c("男", "nán", "nam", "đàn ông", "Người dùng sức (力) cày ruộng (田) – đàn ông.", "田 (điền) + 力 (lực)"),
    ],
    arrange: [
      { vi: "Anh ấy nói tiếng Trung rất giỏi.", tokens: ["他", "汉语", "说得", "很好"], pinyin: "Tā Hànyǔ shuō de hěn hǎo." },
      { vi: "Mười phút là tới.", tokens: ["十", "分钟", "就", "到"], pinyin: "Shí fēnzhōng jiù dào." },
      { vi: "Ngày mai có lẽ trời mưa.", tokens: ["明天", "可能", "下雨"], pinyin: "Míngtiān kěnéng xià yǔ." },
      { vi: "Tôi rất thích xem phim.", tokens: ["我", "爱", "看", "电影"], pinyin: "Wǒ ài kàn diànyǐng." },
    ],
    culture: {
      title: "Cách gọi đồng nghiệp",
      body:
        "Ở công sở Trung Quốc, người ta hay gọi nhau bằng họ: 小 + họ cho người trẻ (小王 – “cậu Vương”), 老 + họ cho người lớn tuổi, thân quen (老李 – “anh Lý”). Với cấp trên thì gọi họ + chức vụ: 王经理 (giám đốc Vương). Cả phòng thường đi ăn trưa cùng nhau, và tăng ca 加班 jiābān khá phổ biến.",
    },
  },
];
