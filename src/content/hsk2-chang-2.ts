import { c, l, s, w } from "./helpers";
import type { HskLesson } from "./types";

/*
 * HSK 2 theo chuẩn HSK 3.0 · Chặng 5 (bài 6–10 của giáo trình 《新HSK教程 2》, số 21–25 trên lộ trình).
 * Mỗi bài khớp bộ từ và điểm ngữ pháp của bài cùng số trong giáo trình (xem docs/hsk-3.0/tu-vung-hsk2.md).
 * Hội thoại, ví dụ, giải thích do khoá học tự viết. Câu chỉ dùng từ đã học đến bài đó (content:check kiểm tra).
 * Nhân vật xuyên suốt: Lan (阮兰), Minh (王明), cô Lý (李老师); Tiểu Lý (小李) là bạn của Minh.
 */

export const hsk2Chang2: HskLesson[] = [
  /* ============================== BÀI 6 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-6-sinh-nhat",
    number: 21,
    hsk3: { level: 2, lesson: 6 },
    title: "Sinh nhật của Lan",
    titleZh: "阮兰，生日快乐！",
    titlePinyin: "Ruǎn Lán, shēngrì kuàilè!",
    description: "Chuẩn bị tiệc sinh nhật, liệt kê với 什么的, tả sinh động bằng tính từ lặp (长长的, 高高兴兴), làm gì một cách thế nào với 地.",
    goals: ["Chúc mừng sinh nhật, tặng quà", "Lặp tính từ: 长长的, 高高兴兴", "Liệt kê với 什么的, dùng 地 trước động từ"],
    icon: "画",
    words: [
      w("生日", "shēngrì", "sinh nhật", "sinh nhật", {
        pos: "danh từ",
        note: "“Sinh nhật” – giống hệt tiếng Việt.",
        example: s("今天是我的生日。", "Jīntiān shì wǒ de shēngrì.", "Hôm nay là sinh nhật tôi."),
      }),
      w("快乐", "kuàilè", "khoái lạc", "vui vẻ", {
        pos: "tính từ",
        note: "Bẫy: “khoái lạc” tiếng Việt hơi khác nghĩa, còn 快乐 chỉ là “vui vẻ”. 生日快乐 = Chúc mừng sinh nhật.",
        example: s("生日快乐！", "Shēngrì kuàilè!", "Chúc mừng sinh nhật!"),
      }),
      { ...w("过", "guò", "quá", "qua; trải qua, đón (sinh nhật, Tết)", {
        pos: "động từ",
        note: "过生日 = tổ chức sinh nhật. Khác 过 đọc nhẹ guo (đã từng) ở bài 19.",
        example: s("我们一起过生日吧！", "Wǒmen yìqǐ guò shēngrì ba!", "Mình cùng tổ chức sinh nhật nhé!"),
      }), id: "w-过-qua" },
      w("蛋糕", "dàngāo", "đản cao", "bánh ngọt, bánh kem", {
        pos: "danh từ",
        note: "蛋 = trứng, 糕 = bánh: bánh làm từ trứng. 生日蛋糕 = bánh sinh nhật.",
        example: s("这个蛋糕真好吃！", "Zhège dàngāo zhēn hǎochī!", "Cái bánh này ngon thật!"),
      }),
      w("打开", "dǎkāi", "đả khai", "mở (ra)", {
        pos: "động từ",
        note: "打开 + đồ vật: mở quà, mở sách, mở máy tính.",
        example: s("你打开看看吧！", "Nǐ dǎkāi kànkan ba!", "Bạn mở ra xem thử đi!"),
      }),
      w("画", "huà", "hoạ", "vẽ; bức tranh", {
        pos: "động từ / danh từ",
        note: "“Hoạ” như “hội hoạ”. 画画儿 = vẽ tranh.",
        example: s("我会画猫。", "Wǒ huì huà māo.", "Tôi biết vẽ mèo."),
      }),
      w("画笔", "huàbǐ", "hoạ bút", "bút vẽ", {
        pos: "danh từ",
        note: "画 = vẽ, 笔 = bút.",
        example: s("这是我送你的画笔。", "Zhè shì wǒ sòng nǐ de huàbǐ.", "Đây là bút vẽ mình tặng bạn."),
      }),
      w("长", "cháng", "trường", "dài", {
        pos: "tính từ",
        note: "“Trường” như “trường giang” (sông dài). 长 còn đọc zhǎng (lớn lên) – học ở HSK 3.",
        example: s("这条裤子太长了。", "Zhè tiáo kùzi tài cháng le.", "Cái quần này dài quá."),
      }),
      w("鱼", "yú", "ngư", "cá", {
        pos: "danh từ",
        note: "“Ngư” như “ngư dân”. Ngày Tết phải có cá vì 鱼 đọc giống 余 (dư dả).",
        example: s("我喜欢吃鱼。", "Wǒ xǐhuan chī yú.", "Tôi thích ăn cá."),
      }),
      w("肉", "ròu", "nhục", "thịt", {
        pos: "danh từ",
        note: "“Nhục” như “nhục thể”. 鸡肉 thịt gà, 牛肉 thịt bò.",
        example: s("我不吃肉。", "Wǒ bù chī ròu.", "Tôi không ăn thịt."),
      }),
      w("舒服", "shūfu", "thư phục", "dễ chịu, thoải mái", {
        pos: "tính từ",
        note: "不舒服 = khó chịu, mệt trong người.",
        example: s("我有点儿不舒服。", "Wǒ yǒudiǎnr bù shūfu.", "Tôi thấy hơi mệt trong người."),
      }),
      w("床", "chuáng", "sàng", "giường", {
        pos: "danh từ",
        note: "Đã gặp trong 起床 (dậy khỏi giường).",
        example: s("我的床很舒服。", "Wǒ de chuáng hěn shūfu.", "Giường của tôi rất êm."),
      }),
      w("忘", "wàng", "vong", "quên", {
        pos: "động từ",
        note: "Hay dùng 忘了 = quên mất. 别忘了！ = Đừng quên nhé!",
        example: s("我忘了他的名字。", "Wǒ wàng le tā de míngzi.", "Tôi quên mất tên anh ấy."),
      }),
      w("地", "de", "địa", "(trợ từ, đứng trước động từ: một cách…)", {
        pos: "trợ từ",
        note: "Tính từ + 地 + Động từ: 高兴地说 = vui vẻ nói. Khi đọc là dì thì nghĩa là “đất”.",
        example: s("她高兴地说：“谢谢！”", "Tā gāoxìng de shuō: “Xièxie!”", "Cô ấy vui vẻ nói: “Cảm ơn!”"),
      }),
    ],
    dialogues: [
      {
        title: "Chuẩn bị bất ngờ",
        scene: "Minh và Tiểu Lý bàn chuyện sinh nhật Lan.",
        lines: [
          l("Minh", "明天是阮兰的生日，我们给她过生日吧！", "Míngtiān shì Ruǎn Lán de shēngrì, wǒmen gěi tā guò shēngrì ba!", "Mai là sinh nhật Lan, mình tổ chức sinh nhật cho bạn ấy đi!"),
          l("Tiểu Lý", "好啊！我们买什么？", "Hǎo a! Wǒmen mǎi shénme?", "Được đấy! Mình mua gì?"),
          l("Minh", "买蛋糕、水果什么的。", "Mǎi dàngāo, shuǐguǒ shénme de.", "Mua bánh kem, hoa quả các thứ."),
          l("Tiểu Lý", "阮兰喜欢什么？我们送她什么礼物？", "Ruǎn Lán xǐhuan shénme? Wǒmen sòng tā shénme lǐwù?", "Lan thích gì? Mình tặng bạn ấy quà gì?"),
          l("Minh", "她喜欢画画儿。我们送她画笔吧。", "Tā xǐhuan huà huàr. Wǒmen sòng tā huàbǐ ba.", "Bạn ấy thích vẽ tranh. Mình tặng bút vẽ nhé."),
          l("Tiểu Lý", "好！别忘了买生日蛋糕。", "Hǎo! Bié wàng le mǎi shēngrì dàngāo.", "Ừ! Đừng quên mua bánh sinh nhật."),
        ],
      },
      {
        title: "Chúc mừng sinh nhật!",
        scene: "Tối hôm sau, ở nhà Minh.",
        lines: [
          l("Minh", "阮兰，生日快乐！这是我们送你的礼物。", "Ruǎn Lán, shēngrì kuàilè! Zhè shì wǒmen sòng nǐ de lǐwù.", "Lan ơi, chúc mừng sinh nhật! Đây là quà bọn mình tặng bạn."),
          l("Lan", "谢谢你们！我太高兴了！", "Xièxie nǐmen! Wǒ tài gāoxìng le!", "Cảm ơn các bạn! Mình vui quá!"),
          l("Tiểu Lý", "你快打开看看！", "Nǐ kuài dǎkāi kànkan!", "Bạn mau mở ra xem đi!"),
          l("Lan", "是画笔！我非常喜欢！", "Shì huàbǐ! Wǒ fēicháng xǐhuan!", "Là bút vẽ! Mình thích lắm!"),
          l("Minh", "我们还做了很多菜，有鱼、有肉，还有长长的面条儿。", "Wǒmen hái zuò le hěn duō cài, yǒu yú, yǒu ròu, hái yǒu chángcháng de miàntiáor.", "Bọn mình còn nấu nhiều món, có cá, có thịt, còn có mì sợi dài dài nữa."),
          l("Lan", "为什么要吃长长的面条儿？", "Wèishénme yào chī chángcháng de miàntiáor?", "Sao lại phải ăn mì sợi dài?"),
          l("Minh", "在中国，过生日要吃面条儿。", "Zài Zhōngguó, guò shēngrì yào chī miàntiáor.", "Ở Trung Quốc, sinh nhật phải ăn mì."),
        ],
      },
      {
        title: "Ăn no quá",
        scene: "Cuối buổi tiệc.",
        lines: [
          l("Minh", "阮兰，你怎么了？", "Ruǎn Lán, nǐ zěnme le?", "Lan ơi, bạn sao thế?"),
          l("Lan", "我吃了很多蛋糕，有点儿不舒服。", "Wǒ chī le hěn duō dàngāo, yǒudiǎnr bù shūfu.", "Mình ăn nhiều bánh quá, thấy hơi khó chịu."),
          l("Minh", "你去床上休息休息吧。", "Nǐ qù chuáng shang xiūxi xiūxi ba.", "Bạn lên giường nghỉ một chút đi."),
          l("Lan", "没事儿。今天我很快乐，谢谢你们！", "Méi shìr. Jīntiān wǒ hěn kuàilè, xièxie nǐmen!", "Không sao đâu. Hôm nay mình vui lắm, cảm ơn các bạn!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Lặp tính từ: dài dài, vui vui vẻ vẻ",
        pattern: "AA (+的) · AABB (+的 / 地)",
        explanation:
          "Lặp tính từ để miêu tả sinh động, mức độ cao hơn: 长长的 (dài dài), 大大的, 高高兴兴 (vui vui vẻ vẻ). Tính từ đã lặp thì không thêm 很 / 非常, và thường đi với 的 (trước danh từ, cuối câu) hoặc 地 (trước động từ).",
        compareVi: "Tiếng Việt cũng lặp: “dài dài”, “vui vui vẻ vẻ”. Không nói 很长长的.",
        examples: [
          s("我们吃了长长的面条儿。", "Wǒmen chī le chángcháng de miàntiáor.", "Chúng tôi ăn mì sợi dài dài."),
          s("他的手大大的。", "Tā de shǒu dàdà de.", "Tay anh ấy to to."),
          s("大家高高兴兴地唱歌。", "Dàjiā gāogāoxìngxìng de chàng gē.", "Mọi người vui vẻ hát hò."),
        ],
      },
      {
        title: "什么的: … các thứ, vân vân",
        pattern: "A、B + 什么的",
        explanation: "Đặt 什么的 sau một danh sách để nói “còn những thứ tương tự nữa”. Văn nói, rất hay dùng.",
        compareVi: "Giống “… các thứ”, “… vân vân” trong tiếng Việt.",
        examples: [
          s("我们买了蛋糕、水果什么的。", "Wǒmen mǎi le dàngāo, shuǐguǒ shénme de.", "Bọn tôi mua bánh, hoa quả các thứ."),
          s("我喜欢唱歌、画画儿什么的。", "Wǒ xǐhuan chàng gē, huà huàr shénme de.", "Tôi thích hát, vẽ tranh các thứ."),
          s("超市里有牛奶、面包什么的。", "Chāoshì li yǒu niúnǎi, miànbāo shénme de.", "Siêu thị có sữa, bánh mì các thứ."),
        ],
      },
      {
        title: "Trợ từ kết cấu 地: làm gì một cách thế nào",
        pattern: "Tính từ / Cụm tính từ + 地 + Động từ",
        explanation:
          "地 nối phần miêu tả cách làm với động từ phía sau: 高兴地说 (vui vẻ nói), 很快地打开 (mở thật nhanh). Ba chữ đều đọc de: 的 đứng trước danh từ, 地 đứng trước động từ, 得 đứng sau động từ (bài 22).",
        compareVi: "Tiếng Việt đặt cách làm SAU động từ (nói vui vẻ); tiếng Trung đặt TRƯỚC: 高兴地说.",
        examples: [
          s("她高兴地说：“谢谢！”", "Tā gāoxìng de shuō: “Xièxie!”", "Cô ấy vui vẻ nói: “Cảm ơn!”"),
          s("她很快地打开了礼物。", "Tā hěn kuài de dǎkāi le lǐwù.", "Cô ấy mở quà thật nhanh."),
          s("孩子们高高兴兴地玩儿。", "Háizimen gāogāoxìngxìng de wánr.", "Bọn trẻ vui vẻ chơi đùa."),
        ],
      },
    ],
    characters: [
      c("画", "huà", "hoạ", "vẽ", "Thửa ruộng (田) trong khung (凵), nét ngang trên như cây bút – vẽ tranh.", "一 + 田 (điền) + 凵"),
      c("床", "chuáng", "sàng", "giường", "Dưới mái nhà (广) có tấm gỗ (木) để nằm – giường.", "广 (nghiễm – mái nhà) + 木 (mộc)"),
      c("忘", "wàng", "vong", "quên", "Trong tim (心) đã mất (亡) – quên.", "亡 (vong – mất) + 心 (tâm)"),
      c("肉", "ròu", "nhục", "thịt", "Miếng thịt có những thớ (人 人) bên trong."),
      c("鱼", "yú", "ngư", "cá", "Hình con cá: đầu ở trên, thân có vảy ở giữa, đuôi (一) ở dưới."),
    ],
    arrange: [
      { vi: "Mai là sinh nhật Lan.", tokens: ["明天", "是", "阮兰的", "生日"], pinyin: "Míngtiān shì Ruǎn Lán de shēngrì." },
      { vi: "Bọn tôi mua bánh, hoa quả các thứ.", tokens: ["我们", "买了", "蛋糕、水果", "什么的"], pinyin: "Wǒmen mǎi le dàngāo, shuǐguǒ shénme de." },
      { vi: "Cô ấy vui vẻ nói.", tokens: ["她", "高兴", "地", "说"], pinyin: "Tā gāoxìng de shuō." },
    ],
    culture: {
      title: "Mì trường thọ",
      body:
        "Ngày sinh nhật, người Trung Quốc ăn 长寿面 (mì trường thọ): sợi mì dài tượng trưng cho tuổi thọ dài, nên cố gắng ăn không cắn đứt sợi. Ngày nay bánh kem và bài “Happy Birthday” cũng rất phổ biến, nhưng ở nhiều gia đình, bát mì vẫn không thể thiếu.",
    },
  },

  /* ============================== BÀI 7 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-7-the-thao",
    number: 22,
    hsk3: { level: 2, lesson: 7 },
    title: "Sở thích thể thao",
    titleZh: "你篮球打得怎么样？",
    titlePinyin: "Nǐ lánqiú dǎ de zěnmeyàng?",
    description: "Nói về sở thích và các môn thể thao, nhận xét ai làm gì giỏi hay không với 得, nói “hễ… là…” với 一……就…….",
    goals: ["Hỏi và nói sở thích: 你的爱好是什么？", "Nhận xét: 他跑得很快, 他篮球打得很好", "Vừa… là…: 一下课就去打球"],
    icon: "球",
    words: [
      w("爱好", "àihào", "ái hảo", "sở thích", {
        pos: "danh từ",
        note: "爱 = yêu, 好 (đọc hào) = thích. 你的爱好是什么？ = Sở thích của bạn là gì?",
        example: s("我的爱好是画画儿。", "Wǒ de àihào shì huà huàr.", "Sở thích của tôi là vẽ tranh."),
      }),
      w("运动", "yùndòng", "vận động", "thể thao; vận động", {
        pos: "danh từ / động từ",
        note: "“Vận động” – giống tiếng Việt. 做运动 = tập thể thao.",
        example: s("我每天都运动。", "Wǒ měi tiān dōu yùndòng.", "Ngày nào tôi cũng tập thể thao."),
      }),
      w("跑", "pǎo", "bào", "chạy", {
        pos: "động từ",
        note: "Bộ 足 (chân) bên trái – việc của đôi chân.",
        example: s("他跑得很快。", "Tā pǎo de hěn kuài.", "Anh ấy chạy rất nhanh."),
      }),
      w("跑步", "pǎobù", "bào bộ", "chạy bộ", {
        pos: "động từ",
        note: "跑 = chạy, 步 = bước. Từ ly hợp: 跑一会儿步.",
        example: s("我早上去跑步。", "Wǒ zǎoshang qù pǎobù.", "Buổi sáng tôi đi chạy bộ."),
      }),
      w("游", "yóu", "du", "bơi", {
        pos: "động từ",
        note: "Đã gặp trong 旅游. Một mình 游 là “bơi”: 游得很快 = bơi rất nhanh.",
        example: s("她游得很快。", "Tā yóu de hěn kuài.", "Cô ấy bơi rất nhanh."),
      }),
      w("游泳", "yóuyǒng", "du vịnh", "bơi lội", {
        pos: "động từ",
        note: "Từ ly hợp: 游一会儿泳. 去游泳 = đi bơi.",
        example: s("你会游泳吗？", "Nǐ huì yóuyǒng ma?", "Bạn biết bơi không?"),
      }),
      w("打", "dǎ", "đả", "đánh; chơi (bóng bằng tay)", {
        pos: "động từ",
        note: "Đã gặp trong 打电话, 打车. Chơi bóng bằng tay dùng 打: 打篮球.",
        example: s("我们去打球吧！", "Wǒmen qù dǎ qiú ba!", "Mình đi chơi bóng đi!"),
      }),
      w("球", "qiú", "cầu", "quả bóng; môn bóng", {
        pos: "danh từ",
        note: "“Cầu” như “cầu thủ”, “địa cầu”.",
        example: s("你喜欢什么球？", "Nǐ xǐhuan shénme qiú?", "Bạn thích môn bóng nào?"),
      }),
      w("篮球", "lánqiú", "lam cầu", "bóng rổ", {
        pos: "danh từ",
        note: "篮 = cái giỏ, rổ: bóng ném vào rổ. 打篮球 = chơi bóng rổ.",
        example: s("他篮球打得很好。", "Tā lánqiú dǎ de hěn hǎo.", "Anh ấy chơi bóng rổ rất giỏi."),
      }),
      w("踢", "tī", "thích", "đá", {
        pos: "động từ",
        note: "Dùng chân nên có bộ 足. Bóng đá dùng 踢, không dùng 打.",
        example: s("我们去踢球吧。", "Wǒmen qù tī qiú ba.", "Mình đi đá bóng đi."),
      }),
      w("足球", "zúqiú", "túc cầu", "bóng đá", {
        pos: "danh từ",
        note: "足 túc = chân. 踢足球 = đá bóng.",
        example: s("你喜欢踢足球吗？", "Nǐ xǐhuan tī zúqiú ma?", "Bạn thích đá bóng không?"),
      }),
      w("得", "de", "đắc", "(trợ từ, nối động từ với lời nhận xét)", {
        pos: "trợ từ",
        note: "Động từ + 得 + nhận xét: 说得很好 = nói rất hay.",
        example: s("你说得很好。", "Nǐ shuō de hěn hǎo.", "Bạn nói rất hay."),
      }),
      w("从", "cóng", "tòng", "từ (nơi nào, lúc nào)", {
        pos: "giới từ",
        note: "从…到… = từ… đến…: 从八点到十点.",
        example: s("我从八岁开始学游泳。", "Wǒ cóng bā suì kāishǐ xué yóuyǒng.", "Tôi bắt đầu học bơi từ năm tám tuổi."),
      }),
      w("开始", "kāishǐ", "khai thuỷ", "bắt đầu", {
        pos: "động từ",
        note: "“Khai” như “khai giảng”, “thuỷ” như “khởi thuỷ”.",
        example: s("我们几点开始上课？", "Wǒmen jǐ diǎn kāishǐ shàngkè?", "Mấy giờ bọn mình bắt đầu học?"),
      }),
      w("往", "wǎng", "vãng", "về phía, hướng về", {
        pos: "giới từ",
        note: "往 + hướng + động từ: 往前走 = đi về phía trước.",
        example: s("你往前走，学校就在那儿。", "Nǐ wǎng qián zǒu, xuéxiào jiù zài nàr.", "Bạn đi thẳng về phía trước, trường ở ngay đó."),
      }),
    ],
    dialogues: [
      {
        title: "Sở thích của bạn là gì?",
        scene: "Giờ ra chơi, Lan hỏi chuyện Minh.",
        lines: [
          l("Lan", "王明，你的爱好是什么？", "Wáng Míng, nǐ de àihào shì shénme?", "Minh ơi, sở thích của bạn là gì?"),
          l("Minh", "我喜欢运动，跑步、游泳、打篮球什么的。", "Wǒ xǐhuan yùndòng, pǎobù, yóuyǒng, dǎ lánqiú shénme de.", "Mình thích thể thao: chạy bộ, bơi, chơi bóng rổ các thứ."),
          l("Lan", "你每天都运动吗？", "Nǐ měi tiān dōu yùndòng ma?", "Ngày nào bạn cũng tập à?"),
          l("Minh", "是啊。我每天早上六点开始跑步，从家里跑到学校。", "Shì a. Wǒ měi tiān zǎoshang liù diǎn kāishǐ pǎobù, cóng jiā li pǎo dào xuéxiào.", "Ừ. Sáng nào mình cũng bắt đầu chạy lúc sáu giờ, chạy từ nhà đến trường."),
          l("Lan", "你跑得快吗？", "Nǐ pǎo de kuài ma?", "Bạn chạy có nhanh không?"),
          l("Minh", "跑得不太快，但是我很喜欢。", "Pǎo de bú tài kuài, dànshì wǒ hěn xǐhuan.", "Không nhanh lắm, nhưng mình rất thích."),
        ],
      },
      {
        title: "Ở sân bóng",
        scene: "Chiều, hai bạn đi ngang sân bóng rổ của trường.",
        lines: [
          l("Lan", "你看，那个人篮球打得真好！", "Nǐ kàn, nàge rén lánqiú dǎ de zhēn hǎo!", "Bạn nhìn kìa, người kia chơi bóng rổ giỏi thật!"),
          l("Minh", "他是我同学小李。他篮球打得很好，足球也踢得不错。", "Tā shì wǒ tóngxué Xiǎo Lǐ. Tā lánqiú dǎ de hěn hǎo, zúqiú yě tī de búcuò.", "Đó là bạn cùng lớp mình, Tiểu Lý. Cậu ấy chơi bóng rổ rất giỏi, đá bóng cũng khá."),
          l("Lan", "你们常常一起打球吗？", "Nǐmen chángcháng yìqǐ dǎ qiú ma?", "Các bạn hay chơi bóng cùng nhau không?"),
          l("Minh", "是啊，我们一下课就来打球。", "Shì a, wǒmen yí xiàkè jiù lái dǎ qiú.", "Có, bọn mình hễ tan học là ra chơi bóng."),
        ],
      },
      {
        title: "Học bơi",
        scene: "Trời nóng, Minh rủ Lan đi bơi.",
        lines: [
          l("Minh", "阮兰，你会游泳吗？", "Ruǎn Lán, nǐ huì yóuyǒng ma?", "Lan ơi, bạn biết bơi không?"),
          l("Lan", "会一点儿，但是游得不好。", "Huì yìdiǎnr, dànshì yóu de bù hǎo.", "Biết một chút, nhưng bơi không giỏi."),
          l("Minh", "我从八岁开始学游泳。我教你吧！", "Wǒ cóng bā suì kāishǐ xué yóuyǒng. Wǒ jiāo nǐ ba!", "Mình học bơi từ năm tám tuổi. Để mình dạy bạn!"),
          l("Lan", "太好了！我一有时间就给你打电话。", "Tài hǎo le! Wǒ yì yǒu shíjiān jiù gěi nǐ dǎ diànhuà.", "Tuyệt quá! Mình hễ rảnh là gọi cho bạn."),
        ],
      },
    ],
    grammar: [
      {
        title: "一……就……: vừa… là…, hễ… là…",
        pattern: "(Chủ ngữ) + 一 + Việc A，(Chủ ngữ) + 就 + Việc B",
        explanation:
          "Việc B xảy ra ngay sau việc A, hoặc lần nào A xảy ra thì B cũng xảy ra. 一 và 就 đều đứng trước động từ (sau chủ ngữ, nếu có).",
        compareVi: "Giống “vừa… là…”, “hễ… là…” trong tiếng Việt.",
        examples: [
          s("我一下课就去打球。", "Wǒ yí xiàkè jiù qù dǎ qiú.", "Tôi vừa tan học là đi chơi bóng."),
          s("他一到家就睡觉了。", "Tā yí dào jiā jiù shuìjiào le.", "Anh ấy vừa về đến nhà là đi ngủ."),
          s("我一有时间就给你打电话。", "Wǒ yì yǒu shíjiān jiù gěi nǐ dǎ diànhuà.", "Hễ có thời gian là tôi gọi cho bạn."),
        ],
      },
      {
        title: "Bổ ngữ trạng thái (1): chạy rất nhanh, nói rất hay",
        pattern: "Động từ + 得 + (很 / 不) + Tính từ · Động từ + 得 + 怎么样？",
        explanation:
          "Muốn nhận xét một hành động diễn ra thế nào, đặt 得 sau động từ rồi đến lời nhận xét. Phủ định đặt 不 SAU 得: 跑得不快. Hỏi: 跑得怎么样？ / 跑得快吗？",
        compareVi: "Giống tiếng Việt: “chạy (rất) nhanh”. Chỉ cần nhớ chèn 得 vào giữa.",
        examples: [
          s("他跑得很快。", "Tā pǎo de hěn kuài.", "Anh ấy chạy rất nhanh."),
          s("你说得很好。", "Nǐ shuō de hěn hǎo.", "Bạn nói rất hay."),
          s("我游得不太好。", "Wǒ yóu de bú tài hǎo.", "Tôi bơi không giỏi lắm."),
        ],
      },
      {
        title: "Bổ ngữ trạng thái (2): có tân ngữ",
        pattern: "(Chủ ngữ) + (Động từ) + Tân ngữ + Động từ + 得 + Tính từ",
        explanation:
          "Khi động từ có tân ngữ, phải lặp lại động từ: 他打篮球打得很好. Văn nói hay bỏ động từ thứ nhất, đưa tân ngữ lên trước: 他篮球打得很好. Không nói 他打篮球得很好.",
        compareVi: "Tiếng Việt: “anh ấy chơi bóng rổ giỏi”. Tiếng Trung: 得 phải đứng ngay sau ĐỘNG TỪ, nên động từ được lặp lại.",
        examples: [
          s("他打篮球打得很好。", "Tā dǎ lánqiú dǎ de hěn hǎo.", "Anh ấy chơi bóng rổ rất giỏi."),
          s("他足球踢得不错。", "Tā zúqiú tī de búcuò.", "Anh ấy đá bóng khá giỏi."),
          s("她中文说得很好。", "Tā Zhōngwén shuō de hěn hǎo.", "Cô ấy nói tiếng Trung rất giỏi."),
        ],
      },
    ],
    characters: [
      c("跑", "pǎo", "bào", "chạy", "Dùng chân (足) mà đi thật nhanh – chạy.", "⻊ (túc – chân) + 包 (bao)"),
      c("球", "qiú", "cầu", "quả bóng", "Viên ngọc (𤣩) tròn – quả cầu; 求 gợi âm “cầu”.", "𤣩 (ngọc) + 求 (cầu)"),
      c("踢", "tī", "thích", "đá", "Việc của bàn chân (足) – đá.", "⻊ (túc – chân) + 易 (dịch)"),
      c("从", "cóng", "tòng", "từ; theo", "Hai người (人 人) đi nối nhau – người sau theo người trước.", "人 + 人"),
      c("游", "yóu", "du", "bơi; đi chơi", "Có nước (氵) – bơi lội; rồi rong ruổi đi xa – du lịch.", "氵 (thuỷ) + 斿"),
    ],
    arrange: [
      { vi: "Anh ấy chạy rất nhanh.", tokens: ["他", "跑", "得", "很快"], pinyin: "Tā pǎo de hěn kuài." },
      { vi: "Anh ấy chơi bóng rổ rất giỏi.", tokens: ["他", "篮球", "打", "得", "很好"], pinyin: "Tā lánqiú dǎ de hěn hǎo." },
      { vi: "Tôi vừa tan học là đi chơi bóng.", tokens: ["我", "一", "下课", "就", "去打球"], pinyin: "Wǒ yí xiàkè jiù qù dǎ qiú." },
    ],
    culture: {
      title: "Thể dục buổi sáng",
      body:
        "Sáng sớm ở công viên Trung Quốc rất nhộn nhịp: người già tập thái cực quyền, các cô nhảy “quảng trường vũ” theo nhạc, người trẻ chạy bộ. Bóng bàn (乒乓球) và cầu lông được chơi khắp nơi; bóng rổ cực kỳ được học sinh, sinh viên yêu thích.",
    },
  },

  /* ============================== BÀI 8 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-8-quan-an",
    number: 23,
    hsk3: { level: 2, lesson: 8 },
    title: "Ở quán ăn",
    titleZh: "这个饭馆比那个大",
    titlePinyin: "Zhège fànguǎn bǐ nàge dà",
    description: "So sánh hơn kém với 比, nói “tuy… nhưng…”, gọi món, chỉ bên trái – bên phải, nhớ lại chuyện cũ với 记得.",
    goals: ["So sánh: A 比 B + tính từ (+ 一点儿 / 多了)", "Tuy… nhưng…: 虽然……，但是……", "Gọi món, chỉ bên trái – bên phải"],
    icon: "比",
    words: [
      w("饭馆", "fànguǎn", "phạn quán", "quán ăn, nhà hàng", {
        pos: "danh từ",
        note: "饭 = cơm, 馆 = quán. Quán nhỏ thì gọi 饭馆, nhà hàng lớn hay gọi 饭店.",
        example: s("这个饭馆的菜很好吃。", "Zhège fànguǎn de cài hěn hǎochī.", "Món ở quán này rất ngon."),
      }),
      { ...w("点", "diǎn", "điểm", "gọi (món)", {
        pos: "động từ",
        note: "Khác 点 = giờ (HSK 1). 点菜 = gọi món.",
        example: s("服务员，我们点菜！", "Fúwùyuán, wǒmen diǎn cài!", "Em ơi, bọn chị gọi món!"),
      }), id: "w-点-goi-mon" },
      w("比", "bǐ", "tỉ", "so với, hơn", {
        pos: "giới từ",
        note: "“Tỉ” như “tỉ lệ”, “so tỉ”. A 比 B 大 = A to hơn B.",
        example: s("今天比昨天冷。", "Jīntiān bǐ zuótiān lěng.", "Hôm nay lạnh hơn hôm qua."),
      }),
      w("虽然", "suīrán", "tuy nhiên", "tuy, mặc dù", {
        pos: "liên từ",
        note: "Bẫy: “tuy nhiên” tiếng Việt = “nhưng”, còn 虽然 = “tuy”. Đi cặp với 但是.",
        example: s("虽然很累，但是我很高兴。", "Suīrán hěn lèi, dànshì wǒ hěn gāoxìng.", "Tuy mệt nhưng tôi rất vui."),
      }),
      w("但是", "dànshì", "đãn thị", "nhưng", {
        pos: "liên từ",
        note: "Như 但 (bài 17), nhưng đầy đủ hơn, hay đi với 虽然.",
        example: s("这件衣服很好看，但是太贵了。", "Zhè jiàn yīfu hěn hǎokàn, dànshì tài guì le.", "Cái áo này đẹp, nhưng đắt quá."),
      }),
      w("左", "zuǒ", "tả", "trái", {
        pos: "danh từ",
        note: "“Tả” như “tả hữu”. 往左走 = đi về bên trái.",
        example: s("往左走。", "Wǎng zuǒ zǒu.", "Đi về bên trái."),
      }),
      w("左边", "zuǒbian", "tả biên", "bên trái", {
        pos: "danh từ",
        note: "左 = trái, 边 = bên.",
        example: s("饭馆在商场左边。", "Fànguǎn zài shāngchǎng zuǒbian.", "Quán ăn ở bên trái trung tâm thương mại."),
      }),
      w("右", "yòu", "hữu", "phải", {
        pos: "danh từ",
        note: "“Hữu” như “cánh hữu”. 往右走 = đi về bên phải.",
        example: s("往右走。", "Wǎng yòu zǒu.", "Đi về bên phải."),
      }),
      w("右边", "yòubian", "hữu biên", "bên phải", {
        pos: "danh từ",
        note: "右 = phải, 边 = bên.",
        example: s("右边那个人是谁？", "Yòubian nàge rén shì shéi?", "Người bên phải là ai?"),
      }),
      w("丈夫", "zhàngfu", "trượng phu", "chồng", {
        pos: "danh từ",
        note: "“Trượng phu” – người đàn ông, người chồng.",
        example: s("这是我丈夫。", "Zhè shì wǒ zhàngfu.", "Đây là chồng tôi."),
      }),
      w("妻子", "qīzi", "thê tử", "vợ", {
        pos: "danh từ",
        note: "“Thê” như “phu thê” (vợ chồng).",
        example: s("他妻子是医生。", "Tā qīzi shì yīshēng.", "Vợ anh ấy là bác sĩ."),
      }),
      w("手表", "shǒubiǎo", "thủ biểu", "đồng hồ đeo tay", {
        pos: "danh từ",
        note: "手 = tay, 表 = đồng hồ.",
        example: s("这个手表很漂亮。", "Zhège shǒubiǎo hěn piàoliang.", "Chiếc đồng hồ này rất đẹp."),
      }),
      w("花", "huā", "hoa", "hoa; tiêu (tiền, thời gian)", {
        pos: "danh từ / động từ",
        note: "“Hoa” – giống tiếng Việt. Còn là động từ “tiêu”: 花钱 = tiêu tiền.",
        example: s("这是送你的花。", "Zhè shì sòng nǐ de huā.", "Hoa này tặng bạn."),
      }),
      w("记得", "jìde", "ký đắc", "nhớ, còn nhớ", {
        pos: "động từ",
        note: "“Ký” như “ký ức”. 你还记得吗？ = Bạn còn nhớ không?",
        example: s("你还记得我吗？", "Nǐ hái jìde wǒ ma?", "Bạn còn nhớ mình không?"),
      }),
      w("有意思", "yǒu yìsi", "hữu ý tư", "thú vị, hay", {
        pos: "tính từ",
        note: "Nghĩa đen “có ý nghĩa” → thú vị. 没意思 = chán.",
        example: s("这个电影很有意思。", "Zhège diànyǐng hěn yǒu yìsi.", "Bộ phim này rất hay."),
      }),
      w("爱情片", "àiqíngpiàn", "ái tình phiến", "phim tình cảm", {
        pos: "danh từ",
        note: "爱情 = tình yêu, 片 = phim.",
        example: s("你喜欢看爱情片吗？", "Nǐ xǐhuan kàn àiqíngpiàn ma?", "Bạn thích xem phim tình cảm không?"),
      }),
    ],
    dialogues: [
      {
        title: "Chọn quán",
        scene: "Tối thứ Sáu, Lan và Minh đi ăn.",
        lines: [
          l("Minh", "这个饭馆比那个饭馆大。我们去这个吧。", "Zhège fànguǎn bǐ nàge fànguǎn dà. Wǒmen qù zhège ba.", "Quán này to hơn quán kia. Mình vào quán này đi."),
          l("Lan", "虽然这个饭馆很大，但是那个饭馆的菜比这个好吃多了。", "Suīrán zhège fànguǎn hěn dà, dànshì nàge fànguǎn de cài bǐ zhège hǎochī duō le.", "Tuy quán này to, nhưng món ở quán kia ngon hơn nhiều."),
          l("Minh", "好，听你的。", "Hǎo, tīng nǐ de.", "Được, nghe bạn."),
          l("Minh", "服务员，我们点菜！", "Fúwùyuán, wǒmen diǎn cài!", "Em ơi, bọn anh gọi món!"),
          l("Lan", "我们要一个鱼，一个肉，还要米饭。", "Wǒmen yào yí ge yú, yí ge ròu, hái yào mǐfàn.", "Cho bọn chị một món cá, một món thịt, thêm cơm nữa."),
        ],
      },
      {
        title: "Gặp cô Lý",
        scene: "Đang ăn, Lan nhìn thấy người quen.",
        lines: [
          l("Lan", "你看，左边那个人是李老师吧？", "Nǐ kàn, zuǒbian nàge rén shì Lǐ lǎoshī ba?", "Bạn nhìn kìa, người bên trái kia là cô Lý phải không?"),
          l("Minh", "是李老师！她右边的男人是谁？", "Shì Lǐ lǎoshī! Tā yòubian de nánrén shì shéi?", "Đúng cô Lý! Người đàn ông bên phải cô là ai thế?"),
          l("Cô Lý", "阮兰、王明，你们也在这儿吃饭啊！这是我丈夫。", "Ruǎn Lán, Wáng Míng, nǐmen yě zài zhèr chī fàn a! Zhè shì wǒ zhàngfu.", "Lan, Minh, các em cũng ăn ở đây à! Đây là chồng cô."),
          l("Minh", "您好！", "Nín hǎo!", "Chúng cháu chào chú ạ!"),
          l("Chồng cô Lý", "你们好！我妻子常常说你们的中文说得很好。", "Nǐmen hǎo! Wǒ qīzi chángcháng shuō nǐmen de Zhōngwén shuō de hěn hǎo.", "Chào các cháu! Vợ chú hay khen các cháu nói tiếng Trung rất giỏi."),
        ],
      },
      {
        title: "Còn nhớ không?",
        scene: "Ăn xong, hai bạn định đi xem phim.",
        lines: [
          l("Minh", "今天晚上的电影是爱情片，你想看吗？", "Jīntiān wǎnshang de diànyǐng shì àiqíngpiàn, nǐ xiǎng kàn ma?", "Phim tối nay là phim tình cảm, bạn muốn xem không?"),
          l("Lan", "虽然我不太喜欢爱情片，但是听说这个很有意思。", "Suīrán wǒ bú tài xǐhuan àiqíngpiàn, dànshì tīngshuō zhège hěn yǒu yìsi.", "Tuy mình không thích phim tình cảm lắm, nhưng nghe nói phim này rất hay."),
          l("Minh", "你还记得吗？去年我们第一次一起看电影。", "Nǐ hái jìde ma? Qùnián wǒmen dì yī cì yìqǐ kàn diànyǐng.", "Bạn còn nhớ không? Năm ngoái lần đầu tiên bọn mình đi xem phim cùng nhau."),
          l("Lan", "记得！那天你忘了看手表，来晚了二十分钟。", "Jìde! Nà tiān nǐ wàng le kàn shǒubiǎo, lái wǎn le èrshí fēnzhōng.", "Nhớ chứ! Hôm đó bạn quên xem đồng hồ, đến muộn hai mươi phút."),
          l("Minh", "你都记得啊！今天我比你早到。", "Nǐ dōu jìde a! Jīntiān wǒ bǐ nǐ zǎo dào.", "Bạn nhớ hết luôn à! Hôm nay mình đến sớm hơn bạn đấy."),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu so sánh (1): A 比 B + tính từ",
        pattern: "A + 比 + B + Tính từ · A + 不比 + B + Tính từ",
        explanation:
          "比 dùng để so sánh hơn: 这个饭馆比那个饭馆大. Trước tính từ KHÔNG thêm 很 / 非常 / 太: không nói 比那个很大.",
        compareVi: "Trật tự khác tiếng Việt: “A to hơn B” → A 比 B 大 (A so với B – to).",
        examples: [
          s("这个饭馆比那个饭馆大。", "Zhège fànguǎn bǐ nàge fànguǎn dà.", "Quán này to hơn quán kia."),
          s("今天比昨天冷。", "Jīntiān bǐ zuótiān lěng.", "Hôm nay lạnh hơn hôm qua."),
          s("他比我忙。", "Tā bǐ wǒ máng.", "Anh ấy bận hơn tôi."),
        ],
      },
      {
        title: "Câu so sánh (2): hơn một chút, hơn nhiều, hơn bao nhiêu",
        pattern: "A + 比 + B + Tính từ + 一点儿 / 多了 / Số lượng",
        explanation:
          "Muốn nói hơn bao nhiêu, đặt phần chênh lệch SAU tính từ: 冷一点儿 (lạnh hơn một chút), 贵多了 (đắt hơn nhiều), 大两岁 (lớn hơn hai tuổi).",
        compareVi: "Giống tiếng Việt: “lớn hơn hai tuổi” → 大两岁. Chỉ khác là có 比 đứng trước B.",
        examples: [
          s("今天比昨天冷一点儿。", "Jīntiān bǐ zuótiān lěng yìdiǎnr.", "Hôm nay lạnh hơn hôm qua một chút."),
          s("这件比那件贵多了。", "Zhè jiàn bǐ nà jiàn guì duō le.", "Cái này đắt hơn cái kia nhiều."),
          s("他比我大两岁。", "Tā bǐ wǒ dà liǎng suì.", "Anh ấy lớn hơn tôi hai tuổi."),
        ],
      },
      {
        title: "虽然……，但是……: tuy… nhưng…",
        pattern: "虽然 + Ý 1，但是 + Ý 2 (trái với Ý 1)",
        explanation: "Câu nhượng bộ – chuyển ý. 虽然 đứng đầu vế trước (trước hoặc sau chủ ngữ), 但是 đứng đầu vế sau. Có thể bỏ 虽然, nhưng thường giữ 但是.",
        compareVi: "Y như “tuy… nhưng…”. Khác tiếng Anh (although… không đi với but), tiếng Trung dùng cả hai.",
        examples: [
          s("虽然这个饭馆很小，但是菜很好吃。", "Suīrán zhège fànguǎn hěn xiǎo, dànshì cài hěn hǎochī.", "Tuy quán này nhỏ nhưng món rất ngon."),
          s("虽然下雨了，但是我们还是去了。", "Suīrán xià yǔ le, dànshì wǒmen háishi qù le.", "Tuy trời mưa nhưng chúng tôi vẫn đi."),
          s("我虽然很累，但是很快乐。", "Wǒ suīrán hěn lèi, dànshì hěn kuàilè.", "Tôi tuy mệt nhưng rất vui."),
        ],
      },
    ],
    characters: [
      c("比", "bǐ", "tỉ", "so sánh", "Hai người (匕 匕) đứng cạnh nhau để so ai cao hơn.", "匕 + 匕"),
      c("左", "zuǒ", "tả", "trái", "Bàn tay cầm cây thước thợ (工) – tay trái giữ thước.", "𠂇 (bàn tay) + 工 (công)"),
      c("右", "yòu", "hữu", "phải", "Bàn tay đưa thức ăn lên miệng (口) – tay phải.", "𠂇 (bàn tay) + 口 (khẩu)"),
      c("花", "huā", "hoa", "hoa", "Cỏ cây (艹) biến hoá (化) – nở thành hoa.", "艹 (thảo – cỏ) + 化 (hoá)"),
      c("记", "jì", "ký", "ghi, nhớ", "Lời nói (讠) ghi vào chính mình (己) – nhớ.", "讠 (ngôn) + 己 (kỷ – mình)"),
    ],
    arrange: [
      { vi: "Quán này to hơn quán kia.", tokens: ["这个饭馆", "比", "那个饭馆", "大"], pinyin: "Zhège fànguǎn bǐ nàge fànguǎn dà." },
      { vi: "Anh ấy lớn hơn tôi hai tuổi.", tokens: ["他", "比", "我", "大", "两岁"], pinyin: "Tā bǐ wǒ dà liǎng suì." },
      { vi: "Tuy mệt nhưng tôi rất vui.", tokens: ["虽然", "很累", "但是", "我", "很高兴"], pinyin: "Suīrán hěn lèi, dànshì wǒ hěn gāoxìng." },
    ],
    culture: {
      title: "Gọi món kiểu Trung Quốc",
      body:
        "Đi ăn theo nhóm, người Trung Quốc gọi nhiều món đặt giữa bàn để ăn chung, mỗi người một bát cơm riêng. Thường số món bằng số người cộng thêm một. Người mời sẽ hỏi khách có kiêng gì không (你有什么不吃的吗？) rồi mới gọi.",
    },
  },

  /* ============================== BÀI 9 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-9-tra-sua",
    number: 24,
    hsk3: { level: 2, lesson: 9 },
    title: "Đi mua trà sữa",
    titleZh: "奶茶店离这儿远吗？",
    titlePinyin: "Nǎichá diàn lí zhèr yuǎn ma?",
    description: "Hỏi khoảng cách với 离, so sánh “không bằng” với 没有…那么…, nói làm gì trong bao lâu (等了二十分钟).",
    goals: ["Hỏi đường xa gần: A 离 B 远吗？", "So sánh kém: A 没有 B 那么 + tính từ", "Nói thời lượng: 等了二十分钟, 学了一年中文"],
    icon: "高",
    words: [
      w("离", "lí", "ly", "cách (xa, gần)", {
        pos: "giới từ",
        note: "“Ly” như “cự ly”. A 离 B 很近 = A cách B rất gần.",
        example: s("我家离学校很近。", "Wǒ jiā lí xuéxiào hěn jìn.", "Nhà tôi cách trường rất gần."),
      }),
      w("近", "jìn", "cận", "gần", {
        pos: "tính từ",
        note: "“Cận” như “cận cảnh”, “lân cận”. Ngược với 远.",
        example: s("超市很近。", "Chāoshì hěn jìn.", "Siêu thị rất gần."),
      }),
      w("门口", "ménkǒu", "môn khẩu", "cửa, cổng (lối ra vào)", {
        pos: "danh từ",
        note: "门 = cửa, 口 = miệng: chỗ ra vào. 学校门口 = cổng trường.",
        example: s("我在学校门口等你。", "Wǒ zài xuéxiào ménkǒu děng nǐ.", "Mình đợi bạn ở cổng trường."),
      }),
      w("旁边", "pángbiān", "bàng biên", "bên cạnh", {
        pos: "danh từ",
        note: "“Bàng” như “bàng quan” (đứng bên cạnh nhìn).",
        example: s("饭馆旁边有一个超市。", "Fànguǎn pángbiān yǒu yí ge chāoshì.", "Cạnh quán ăn có một siêu thị."),
      }),
      w("走路", "zǒulù", "tẩu lộ", "đi bộ", {
        pos: "động từ",
        note: "走 = đi, 路 = đường. 走路去 = đi bộ đến.",
        example: s("走路五分钟就到。", "Zǒulù wǔ fēnzhōng jiù dào.", "Đi bộ năm phút là tới."),
      }),
      w("咖啡", "kāfēi", "ca phi", "cà phê", {
        pos: "danh từ",
        note: "Phiên âm từ “coffee”, đọc gần giống “cà phê”.",
        example: s("我喝咖啡。", "Wǒ hē kāfēi.", "Tôi uống cà phê."),
      }),
      w("那么", "nàme", "na ma", "như thế, … thế (kia)", {
        pos: "đại từ",
        note: "那么 + tính từ: 那么高 = cao thế. Hay dùng trong 没有…那么….",
        example: s("你为什么那么忙？", "Nǐ wèishénme nàme máng?", "Sao bạn bận thế?"),
      }),
      w("这样", "zhèyàng", "giá dạng", "như thế này, như vậy", {
        pos: "đại từ",
        note: "这样吧 = thế này nhé (đưa ra đề nghị).",
        example: s("这样吧，我们明天去。", "Zhèyàng ba, wǒmen míngtiān qù.", "Thế này nhé, mai mình đi."),
      }),
      w("高", "gāo", "cao", "cao", {
        pos: "tính từ",
        note: "“Cao” – giống hệt tiếng Việt. Đã gặp trong 高兴.",
        example: s("他很高。", "Tā hěn gāo.", "Anh ấy rất cao."),
      }),
      w("个子", "gèzi", "cá tử", "vóc người, chiều cao", {
        pos: "danh từ",
        note: "个子高 = người cao, 个子小 = người nhỏ con.",
        example: s("他个子很高。", "Tā gèzi hěn gāo.", "Anh ấy dáng người cao."),
      }),
      w("男孩儿", "nánháir", "nam hài nhi", "cậu bé, con trai", {
        pos: "danh từ",
        note: "男 = nam, 孩儿 = đứa trẻ. Bé gái là 女孩儿.",
        example: s("那个男孩儿是我弟弟。", "Nàge nánháir shì wǒ dìdi.", "Cậu bé kia là em trai tôi."),
      }),
      w("坏", "huài", "hoại", "hỏng; xấu", {
        pos: "tính từ",
        note: "“Hoại” như “phá hoại”. 手机坏了 = điện thoại hỏng rồi.",
        example: s("我的手机坏了。", "Wǒ de shǒujī huài le.", "Điện thoại tôi hỏng rồi."),
      }),
      w("周", "zhōu", "chu", "tuần", {
        pos: "danh từ",
        note: "Như 星期. 一周 = một tuần, 周末 = cuối tuần.",
        example: s("我学了一周中文。", "Wǒ xué le yì zhōu Zhōngwén.", "Tôi đã học tiếng Trung một tuần."),
      }),
    ],
    dialogues: [
      {
        title: "Quán trà sữa ở đâu?",
        scene: "Chiều nóng, Lan thèm trà sữa.",
        lines: [
          l("Lan", "我想喝奶茶。奶茶店离这儿远吗？", "Wǒ xiǎng hē nǎichá. Nǎichá diàn lí zhèr yuǎn ma?", "Mình muốn uống trà sữa. Quán trà sữa có xa đây không?"),
          l("Minh", "不远，就在学校门口旁边。走路五分钟就到。", "Bù yuǎn, jiù zài xuéxiào ménkǒu pángbiān. Zǒulù wǔ fēnzhōng jiù dào.", "Không xa, ngay cạnh cổng trường. Đi bộ năm phút là tới."),
          l("Lan", "那我们走路去吧。你也喝奶茶吗？", "Nà wǒmen zǒulù qù ba. Nǐ yě hē nǎichá ma?", "Vậy mình đi bộ nhé. Bạn cũng uống trà sữa à?"),
          l("Minh", "我不喝奶茶，我喝咖啡。", "Wǒ bù hē nǎichá, wǒ hē kāfēi.", "Mình không uống trà sữa, mình uống cà phê."),
        ],
      },
      {
        title: "Xếp hàng",
        scene: "Ở quán trà sữa, người xếp hàng rất đông.",
        lines: [
          l("Minh", "人这么多！我们等了二十分钟了。", "Rén zhème duō! Wǒmen děng le èrshí fēnzhōng le.", "Đông thế! Bọn mình đợi hai mươi phút rồi."),
          l("Lan", "这家的奶茶很好喝，所以人多。", "Zhè jiā de nǎichá hěn hǎohē, suǒyǐ rén duō.", "Trà sữa quán này ngon, nên đông người."),
          l("Minh", "你看，前面那个男孩儿个子真高！", "Nǐ kàn, qiánmiàn nàge nánháir gèzi zhēn gāo!", "Bạn nhìn kìa, cậu bé phía trước cao thật!"),
          l("Lan", "他比你高吧？", "Tā bǐ nǐ gāo ba?", "Chắc cậu ấy cao hơn bạn nhỉ?"),
          l("Minh", "是啊，我没有他那么高。", "Shì a, wǒ méiyǒu tā nàme gāo.", "Ừ, mình không cao bằng cậu ấy."),
        ],
      },
      {
        title: "Đồng hồ hỏng",
        scene: "Uống xong, Minh hỏi giờ.",
        lines: [
          l("Minh", "现在几点了？我的手表坏了。", "Xiànzài jǐ diǎn le? Wǒ de shǒubiǎo huài le.", "Bây giờ mấy giờ rồi? Đồng hồ của mình hỏng rồi."),
          l("Lan", "四点半了。你的手表坏了多长时间了？", "Sì diǎn bàn le. Nǐ de shǒubiǎo huài le duō cháng shíjiān le?", "Bốn rưỡi rồi. Đồng hồ bạn hỏng bao lâu rồi?"),
          l("Minh", "坏了一周了。", "Huài le yì zhōu le.", "Hỏng một tuần rồi."),
          l("Lan", "这样吧，明天我们去商场看看新手表。", "Zhèyàng ba, míngtiān wǒmen qù shāngchǎng kànkan xīn shǒubiǎo.", "Thế này nhé, mai mình đi trung tâm thương mại xem đồng hồ mới."),
          l("Minh", "好啊！", "Hǎo a!", "Được đấy!"),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu so sánh (3): A không … bằng B",
        pattern: "A + 没有 + B + (这么 / 那么) + Tính từ",
        explanation:
          "Muốn nói A kém B, dùng 没有: 我没有他高 (tôi không cao bằng anh ấy). Thêm 这么 / 那么 trước tính từ để nhấn mạnh: 没有他那么高.",
        compareVi: "Giống “A không … bằng B”. Đừng dùng 不比 cho nghĩa này: 不比 chỉ là “không hơn”.",
        examples: [
          s("我没有他那么高。", "Wǒ méiyǒu tā nàme gāo.", "Tôi không cao bằng anh ấy."),
          s("今天没有昨天那么冷。", "Jīntiān méiyǒu zuótiān nàme lěng.", "Hôm nay không lạnh bằng hôm qua."),
          s("坐公交车没有打车那么快。", "Zuò gōngjiāochē méiyǒu dǎchē nàme kuài.", "Đi xe buýt không nhanh bằng đi taxi."),
        ],
      },
      {
        title: "离: cách bao xa",
        pattern: "A + 离 + B + (很 / 不) 远 / 近",
        explanation: "离 nói khoảng cách giữa hai nơi (hoặc hai thời điểm). Hỏi: A 离 B 远吗？ / A 离 B 远不远？",
        compareVi: "Giống “A cách B …”. Nhớ đặt 离 B trước tính từ 远 / 近.",
        examples: [
          s("我家离学校很近。", "Wǒ jiā lí xuéxiào hěn jìn.", "Nhà tôi cách trường rất gần."),
          s("奶茶店离这儿不远。", "Nǎichá diàn lí zhèr bù yuǎn.", "Quán trà sữa cách đây không xa."),
          s("机场离这儿远吗？", "Jīchǎng lí zhèr yuǎn ma?", "Sân bay cách đây có xa không?"),
        ],
      },
      {
        title: "Bổ ngữ thời lượng (1): làm gì trong bao lâu",
        pattern: "Động từ + (了) + Thời lượng · Động từ + 了 + Thời lượng + (的) + Tân ngữ",
        explanation:
          "Thời lượng (二十分钟, 一个小时, 一年) đứng SAU động từ. Có tân ngữ thì đặt thời lượng giữa động từ và tân ngữ: 学了一年中文. Thêm 了 ở cuối câu nghĩa là việc đó vẫn đang tiếp tục: 等了二十分钟了 (đã đợi hai mươi phút, vẫn đang đợi).",
        compareVi: "Giống tiếng Việt: “đợi hai mươi phút”. Chỉ khác vị trí tân ngữ: “học tiếng Trung một năm” → 学了一年中文.",
        examples: [
          s("我们等了二十分钟。", "Wǒmen děng le èrshí fēnzhōng.", "Chúng tôi đợi hai mươi phút."),
          s("他睡了八个小时。", "Tā shuì le bā ge xiǎoshí.", "Anh ấy ngủ tám tiếng."),
          s("我学了一年中文。", "Wǒ xué le yì nián Zhōngwén.", "Tôi học tiếng Trung một năm."),
        ],
      },
    ],
    characters: [
      c("高", "gāo", "cao", "cao", "Hình ngôi lầu nhiều tầng, mái nhọn vươn lên – cao."),
      c("坏", "huài", "hoại", "hỏng", "Đất (土) không (不) còn dùng được – hỏng.", "土 (thổ – đất) + 不 (bất)"),
      c("近", "jìn", "cận", "gần", "Chỉ bước (辶) một đoạn ngắn bằng tầm cái rìu (斤) – gần.", "辶 (sước) + 斤 (cân – cái rìu)"),
      c("路", "lù", "lộ", "đường", "Mỗi (各) bàn chân (足) đi qua tạo nên con đường.", "⻊ (túc – chân) + 各 (các)"),
    ],
    arrange: [
      { vi: "Nhà tôi cách trường rất gần.", tokens: ["我家", "离", "学校", "很近"], pinyin: "Wǒ jiā lí xuéxiào hěn jìn." },
      { vi: "Tôi không cao bằng anh ấy.", tokens: ["我", "没有", "他", "那么", "高"], pinyin: "Wǒ méiyǒu tā nàme gāo." },
      { vi: "Tôi học tiếng Trung một năm.", tokens: ["我", "学了", "一年", "中文"], pinyin: "Wǒ xué le yì nián Zhōngwén." },
    ],
    culture: {
      title: "Trà sữa và cà phê",
      body:
        "Trà sữa là đồ uống được giới trẻ Trung Quốc yêu thích nhất, các chuỗi cửa hàng mọc khắp phố và hay có hàng dài xếp hàng. Khi gọi, người bán sẽ hỏi độ ngọt (甜度) và lượng đá (冰). Cà phê cũng ngày càng phổ biến, nhất là ở các thành phố lớn.",
    },
  },

  /* ============================== BÀI 10 ============================== */
  {
    kind: "hsk",
    slug: "hsk2-bai-10-sap-thi",
    number: 25,
    hsk3: { level: 2, lesson: 10 },
    title: "Sắp thi rồi",
    titleZh: "快要考试了",
    titlePinyin: "Kuàiyào kǎoshì le",
    description: "Ôn thi cùng bạn: nói “sắp… rồi” với 快要 / 就要……了, hỏi lựa chọn với 还是, tả người và việc bằng câu vị ngữ chủ – vị (他个子很高).",
    goals: ["Nói sắp xảy ra: 快要考试了, 明天就要开学了", "Hỏi lựa chọn: 你喝茶还是喝咖啡？", "Câu vị ngữ chủ – vị: 我工作很忙"],
    icon: "考",
    words: [
      w("考试", "kǎoshì", "khảo thí", "thi; kỳ thi", {
        pos: "danh từ / động từ",
        note: "“Khảo thí” – khảo hạch, thi cử.",
        example: s("下星期一考试。", "Xià xīngqīyī kǎoshì.", "Thứ Hai tuần sau thi."),
      }),
      w("考", "kǎo", "khảo", "thi, kiểm tra", {
        pos: "động từ",
        note: "考得很好 = thi tốt. 考大学 = thi đại học.",
        example: s("你考得怎么样？", "Nǐ kǎo de zěnmeyàng?", "Bạn thi thế nào?"),
      }),
      w("快要", "kuàiyào", "khoái yếu", "sắp", {
        pos: "phó từ",
        note: "快要…了 = sắp… rồi. Không đặt thời gian cụ thể trước 快要.",
        example: s("快要下雨了。", "Kuàiyào xià yǔ le.", "Sắp mưa rồi."),
      }),
      w("开学", "kāixué", "khai học", "khai giảng, vào năm học", {
        pos: "động từ",
        note: "开 = mở, 学 = học: bắt đầu năm học / học kỳ.",
        example: s("九月一号开学。", "Jiǔyuè yī hào kāixué.", "Mùng một tháng chín khai giảng."),
      }),
      w("词", "cí", "từ", "từ (ngữ)", {
        pos: "danh từ",
        note: "“Từ” như “từ vựng”. 这个词 = từ này.",
        example: s("这个词是什么意思？", "Zhège cí shì shénme yìsi?", "Từ này nghĩa là gì?"),
      }),
      w("题", "tí", "đề", "câu (bài tập), đề", {
        pos: "danh từ",
        note: "“Đề” như “đề thi”. 这个题 = câu này.",
        example: s("这个题你会吗？", "Zhège tí nǐ huì ma?", "Câu này bạn làm được không?"),
      }),
      w("错", "cuò", "thác", "sai", {
        pos: "tính từ",
        note: "Đã gặp trong 不错. 写错了 = viết sai rồi.",
        example: s("这个字你写错了。", "Zhège zì nǐ xiě cuò le.", "Chữ này bạn viết sai rồi."),
      }),
      w("本子", "běnzi", "bản tử", "vở, sổ", {
        pos: "danh từ",
        note: "Đã gặp 本 (lượng từ cho sách). 本子 = quyển vở.",
        example: s("请打开本子。", "Qǐng dǎkāi běnzi.", "Mời mở vở ra."),
      }),
      w("笔", "bǐ", "bút", "bút", {
        pos: "danh từ",
        note: "“Bút” – giống tiếng Việt. 一支笔 = một cây bút.",
        example: s("你有笔吗？", "Nǐ yǒu bǐ ma?", "Bạn có bút không?"),
      }),
      w("帮", "bāng", "bang", "giúp", {
        pos: "động từ",
        note: "帮 + người + làm gì: 我帮你 = để tôi giúp bạn. Khác 帮忙 (không có tân ngữ).",
        example: s("我帮你学习。", "Wǒ bāng nǐ xuéxí.", "Mình giúp bạn học."),
      }),
      w("后面", "hòumiàn", "hậu diện", "phía sau", {
        pos: "danh từ",
        note: "后 = sau, 面 = phía. Trái nghĩa với 前面.",
        example: s("后面的题我不会。", "Hòumiàn de tí wǒ bú huì.", "Các câu phía sau tôi không làm được."),
      }),
      w("门", "mén", "môn", "cửa", {
        pos: "danh từ",
        note: "“Môn” như “cổng môn”, “chuyên môn”.",
        example: s("请打开门。", "Qǐng dǎkāi mén.", "Mời mở cửa ra."),
      }),
      w("笑", "xiào", "tiếu", "cười", {
        pos: "động từ",
        note: "“Tiếu” như “tiếu lâm” (truyện cười).",
        example: s("大家都笑了。", "Dàjiā dōu xiào le.", "Mọi người đều cười."),
      }),
    ],
    dialogues: [
      {
        title: "Sắp thi rồi",
        scene: "Thư viện trường, Lan ngồi một mình với đống sách.",
        lines: [
          l("Minh", "快要考试了，你准备得怎么样？", "Kuàiyào kǎoshì le, nǐ zhǔnbèi de zěnmeyàng?", "Sắp thi rồi, bạn chuẩn bị thế nào?"),
          l("Lan", "不太好。很多词我都忘了。", "Bú tài hǎo. Hěn duō cí wǒ dōu wàng le.", "Không ổn lắm. Nhiều từ mình quên hết rồi."),
          l("Minh", "没关系，我帮你。", "Méi guānxi, wǒ bāng nǐ.", "Không sao, mình giúp bạn."),
          l("Lan", "太好了！我们今天学习还是明天学习？", "Tài hǎo le! Wǒmen jīntiān xuéxí háishi míngtiān xuéxí?", "Tuyệt quá! Mình học hôm nay hay ngày mai?"),
          l("Minh", "今天吧！下星期一就要考试了。", "Jīntiān ba! Xià xīngqīyī jiù yào kǎoshì le.", "Hôm nay đi! Thứ Hai tuần sau là thi rồi."),
        ],
      },
      {
        title: "Trong lớp ôn tập",
        scene: "Cô Lý cho cả lớp làm bài.",
        lines: [
          l("Cô Lý", "同学们，请打开本子，写一下这些词。", "Tóngxuémen, qǐng dǎkāi běnzi, xiě yíxià zhèxiē cí.", "Các em mở vở ra, viết thử những từ này."),
          l("Lan", "老师，这个题我写错了吗？", "Lǎoshī, zhège tí wǒ xiě cuò le ma?", "Thưa cô, câu này em viết sai ạ?"),
          l("Cô Lý", "你看，前面这个字写错了，后面的都对了。", "Nǐ kàn, qiánmiàn zhège zì xiě cuò le, hòumiàn de dōu duì le.", "Em xem, chữ phía trước này viết sai rồi, phía sau đều đúng cả."),
          l("Minh", "老师，我忘了拿笔！", "Lǎoshī, wǒ wàng le ná bǐ!", "Thưa cô, em quên mang bút rồi!"),
          l("Cô Lý", "王明，你每次都忘了拿笔！", "Wáng Míng, nǐ měi cì dōu wàng le ná bǐ!", "Minh à, lần nào em cũng quên mang bút!"),
        ],
      },
      {
        title: "Thi xong",
        scene: "Ngày thi kết thúc, hai bạn gặp nhau ở cổng trường.",
        lines: [
          l("Minh", "你考得怎么样？", "Nǐ kǎo de zěnmeyàng?", "Bạn thi thế nào?"),
          l("Lan", "考得不错！老师说的词，我都记得。", "Kǎo de búcuò! Lǎoshī shuō de cí, wǒ dōu jìde.", "Khá tốt! Những từ cô dặn, mình nhớ hết."),
          l("Minh", "太好了！考完试，你回越南还是在北京？", "Tài hǎo le! Kǎo wán shì, nǐ huí Yuènán háishi zài Běijīng?", "Tuyệt! Thi xong bạn về Việt Nam hay ở lại Bắc Kinh?"),
          l("Lan", "我回越南。九月一号开学，我八月三十号回来。", "Wǒ huí Yuènán. Jiǔyuè yī hào kāixué, wǒ bāyuè sānshí hào huílai.", "Mình về Việt Nam. Mùng một tháng chín khai giảng, ba mươi tháng tám mình quay lại."),
          l("Minh", "你看，门口有人在笑。是小李！他来找我打球了。", "Nǐ kàn, ménkǒu yǒu rén zài xiào. Shì Xiǎo Lǐ! Tā lái zhǎo wǒ dǎ qiú le.", "Bạn nhìn kìa, ở cổng có người đang cười. Là Tiểu Lý! Cậu ấy đến rủ mình đi chơi bóng."),
        ],
      },
    ],
    grammar: [
      {
        title: "Câu vị ngữ chủ – vị: anh ấy (thì) dáng người cao",
        pattern: "Chủ ngữ lớn + (Chủ ngữ nhỏ + Vị ngữ)",
        explanation:
          "Vị ngữ của câu lại là một cụm chủ – vị nhỏ, nói về một bộ phận hay một mặt của chủ ngữ lớn: 他个子很高 (anh ấy – dáng người cao), 我工作很忙 (tôi – công việc bận).",
        compareVi: "Tiếng Việt cũng nói y vậy: “Anh ấy người cao”, “Tôi công việc bận lắm”, “Quán này món ngon”.",
        examples: [
          s("他个子很高。", "Tā gèzi hěn gāo.", "Anh ấy dáng người cao."),
          s("我工作很忙。", "Wǒ gōngzuò hěn máng.", "Tôi công việc rất bận."),
          s("这个饭馆菜很好吃。", "Zhège fànguǎn cài hěn hǎochī.", "Quán này món rất ngon."),
        ],
      },
      {
        title: "Câu hỏi lựa chọn với 还是: A hay B?",
        pattern: "(Chủ ngữ) + A + 还是 + B？",
        explanation:
          "Đưa ra hai khả năng để người nghe chọn: 你喝茶还是喝咖啡？ Câu hỏi với 还是 KHÔNG thêm 吗 ở cuối.",
        compareVi: "Giống “A hay B?”. Khác 还是……吧 (bài 17): ở đó 还是 là “thôi thì”, không phải câu hỏi.",
        examples: [
          s("你喝茶还是喝咖啡？", "Nǐ hē chá háishi hē kāfēi?", "Bạn uống trà hay cà phê?"),
          s("你今天去还是明天去？", "Nǐ jīntiān qù háishi míngtiān qù?", "Bạn đi hôm nay hay ngày mai?"),
          s("你是中国人还是越南人？", "Nǐ shì Zhōngguó rén háishi Yuènán rén?", "Bạn là người Trung Quốc hay người Việt Nam?"),
        ],
      },
      {
        title: "要 / 快 / 快要 / 就要……了: sắp… rồi",
        pattern: "(要 / 快 / 快要 / 就要) + Động từ / Danh từ + 了",
        explanation:
          "Cả bốn đều nói việc sắp xảy ra, luôn có 了 ở cuối câu. 快 và 快要 nhấn mạnh rất gần, KHÔNG đi với thời gian cụ thể. Có thời gian cụ thể thì dùng 就要: 下星期一就要考试了.",
        compareVi: "Giống “sắp… rồi”. Không nói 明天快要考试了, phải nói 明天就要考试了.",
        examples: [
          s("快要考试了。", "Kuàiyào kǎoshì le.", "Sắp thi rồi."),
          s("下星期一就要开学了。", "Xià xīngqīyī jiù yào kāixué le.", "Thứ Hai tuần sau là khai giảng rồi."),
          s("快下雨了，我们回家吧。", "Kuài xià yǔ le, wǒmen huí jiā ba.", "Sắp mưa rồi, mình về nhà thôi."),
        ],
      },
    ],
    characters: [
      c("考", "kǎo", "khảo", "thi, khảo", "Người già (耂) chống gậy, khảo hạch con cháu.", "耂 (lão – người già) + 丂"),
      c("笔", "bǐ", "bút", "bút", "Bút lông làm bằng cán tre (⺮) và lông (毛).", "⺮ (trúc) + 毛 (mao – lông)"),
      c("词", "cí", "từ", "từ ngữ", "Lời nói (讠) được sắp đặt (司) – thành từ ngữ.", "讠 (ngôn) + 司 (ti)"),
      c("错", "cuò", "thác", "sai", "Kim loại (钅) để lâu (昔 – xưa) thì gỉ, lệch – sai.", "钅 (kim) + 昔 (tích)"),
      c("门", "mén", "môn", "cửa", "Hình hai cánh cửa, viết giản thể từ chữ 門."),
    ],
    arrange: [
      { vi: "Sắp thi rồi.", tokens: ["快要", "考试", "了"], pinyin: "Kuàiyào kǎoshì le." },
      { vi: "Bạn uống trà hay cà phê?", tokens: ["你", "喝茶", "还是", "喝咖啡"], pinyin: "Nǐ hē chá háishi hē kāfēi?" },
      { vi: "Anh ấy dáng người cao.", tokens: ["他", "个子", "很高"], pinyin: "Tā gèzi hěn gāo." },
    ],
    culture: {
      title: "Mùa thi ở Trung Quốc",
      body:
        "Kỳ thi đại học (高考) diễn ra vào đầu tháng 6 và là sự kiện lớn của cả nước: đường quanh điểm thi cấm còi, cảnh sát hộ tống thí sinh đến muộn. Năm học mới bắt đầu vào đầu tháng 9; học kỳ hai bắt đầu sau Tết Âm lịch.",
    },
  },
];
