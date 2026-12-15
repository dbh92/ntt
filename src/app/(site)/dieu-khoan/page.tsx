import type { Metadata } from "next";
import Link from "next/link";
import { FREE_HSK_LESSONS } from "@/content";
import { legal, pricing, site } from "@/config/site";
import { formatVnd } from "@/lib/dates";
import { ContactEmail, LegalPage, Operator, type LegalSection } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Điều khoản sử dụng",
  description: `Điều khoản khi dùng ${site.name}: tài khoản, gói Miễn phí và Premium, thanh toán, hoàn tiền và quyền sử dụng nội dung.`,
};

const Ul = ({ children }: { children: React.ReactNode }) => <ul className="list-disc space-y-1.5 pl-5 marker:text-ink-faint">{children}</ul>;

const sections: LegalSection[] = [
  {
    id: "chap-nhan",
    title: "Chấp nhận điều khoản",
    body: (
      <p>
        {site.name} là web học tiếng Trung sơ cấp do <Operator /> vận hành. Khi tạo tài khoản hoặc thanh toán, bạn đồng ý với các điều khoản dưới đây và với{" "}
        <Link href="/chinh-sach-bao-mat" className="font-semibold text-brand hover:underline">
          Chính sách bảo mật
        </Link>
        . Nếu không đồng ý, bạn vui lòng không dùng dịch vụ.
      </p>
    ),
  },
  {
    id: "tai-khoan",
    title: "Tài khoản",
    body: (
      <Ul>
        <li>Bạn cung cấp tên và email thật, đang dùng được, để nhận email đặt lại mật khẩu và xác nhận thanh toán.</li>
        <li>Bạn tự giữ bí mật mật khẩu. Nếu nghi ngờ tài khoản bị người khác dùng, hãy đổi mật khẩu ngay và báo cho chúng tôi.</li>
        <li>Mỗi tài khoản dành cho một người học. Không chia sẻ, cho mượn hay bán lại tài khoản Premium.</li>
        <li>Người dưới 16 tuổi cần có sự đồng ý của cha mẹ hoặc người giám hộ khi đăng ký và thanh toán.</li>
      </Ul>
    ),
  },
  {
    id: "goi-hoc",
    title: "Gói Miễn phí và Premium",
    body: (
      <Ul>
        <li>
          <b className="text-ink">Miễn phí:</b> toàn bộ khoá Pinyin, {FREE_HSK_LESSONS} bài HSK đầu tiên, bảng pinyin, luyện tai thanh điệu và các tính năng ôn tập với những bài này. Gói
          Miễn phí không giới hạn thời gian.
        </li>
        <li>
          <b className="text-ink">Premium:</b> mở toàn bộ bài học hiện có và các bài ra mắt sau này trong thời gian gói còn hiệu lực.
        </li>
        <li>
          Chúng tôi có thể sửa, bổ sung hoặc sắp xếp lại bài học để nâng chất lượng. Nếu bỏ bớt một phần nội dung Premium đã công bố, chúng tôi sẽ thông báo trước và có phương án bù
          hợp lý cho người đã mua.
        </li>
      </Ul>
    ),
  },
  {
    id: "thanh-toan",
    title: "Giá và thanh toán",
    body: (
      <Ul>
        <li>
          Giá hiện tại: {pricing.monthly.name} {formatVnd(pricing.monthly.price)} cho 1 tháng; {pricing.lifetime.name} {formatVnd(pricing.lifetime.price)} trả một lần. Giá hiển thị ở{" "}
          <Link href="/bang-gia" className="font-semibold text-brand hover:underline">
            Bảng giá
          </Link>{" "}
          tại thời điểm bạn đặt đơn là giá áp dụng cho đơn đó.
        </li>
        <li>
          Bạn thanh toán bằng chuyển khoản ngân hàng theo mã QR, và <b className="text-ink">ghi đúng mã đơn trong nội dung chuyển khoản</b>. Premium được kích hoạt sau khi chúng tôi nhận được
          tiền, chậm nhất trong {legal.activationHours} giờ. Bạn nhận email xác nhận khi kích hoạt xong.
        </li>
        <li>Chuyển sai số tiền hoặc quên ghi mã đơn: hãy gửi email kèm ảnh chụp giao dịch, chúng tôi đối chiếu và kích hoạt thủ công.</li>
        <li>
          <b className="text-ink">Gói tháng không tự gia hạn</b> và không tự trừ tiền. Hết hạn, tài khoản trở về gói Miễn phí; tiến độ học vẫn được giữ nguyên. Gia hạn trước khi hết hạn thì
          thời gian được cộng nối tiếp.
        </li>
        <li>
          <b className="text-ink">Gói trọn đời</b> có hiệu lực trong suốt thời gian {site.name} còn hoạt động. Nếu ngừng hẳn dịch vụ, chúng tôi báo trước ít nhất {legal.shutdownNoticeDays} ngày
          qua email.
        </li>
        <li>Giá có thể thay đổi trong tương lai, nhưng không ảnh hưởng tới gói bạn đã mua.</li>
      </Ul>
    ),
  },
  {
    id: "hoan-tien",
    title: "Hoàn tiền",
    body: (
      <>
        <p>
          Bạn được hoàn <b className="text-ink">100%</b> nếu gửi yêu cầu trong vòng <b className="text-ink">{legal.refundDays} ngày</b> kể từ khi Premium được kích hoạt và chưa học xong quá{" "}
          {legal.refundMaxPremiumLessons} bài Premium. Gửi yêu cầu tới <ContactEmail /> từ email đăng ký, kèm mã đơn.
        </p>
        <p>
          Tiền được hoàn về tài khoản đã chuyển trong vòng 7 ngày làm việc sau khi chúng tôi xác nhận. Sau khi hoàn tiền, tài khoản trở về gói Miễn phí. Ngoài các trường hợp trên,
          chúng tôi vẫn xem xét từng trường hợp đặc biệt (ví dụ trừ tiền hai lần do lỗi).
        </p>
      </>
    ),
  },
  {
    id: "noi-dung",
    title: "Quyền sử dụng nội dung",
    body: (
      <Ul>
        <li>Bài giảng, hội thoại, giải thích ngữ pháp, câu chuyện ghi nhớ và thiết kế của web thuộc quyền của {site.name}.</li>
        <li>Bạn được dùng để tự học. Không sao chép, đăng lại, bán hoặc dùng để dạy có thu phí khi chưa được chúng tôi đồng ý bằng văn bản.</li>
        <li>Dữ liệu nét chữ Hán dùng theo giấy phép của dự án Hanzi Writer (Arphic Public License). Các thành phần mã nguồn mở khác dùng theo giấy phép riêng của chúng.</li>
      </Ul>
    ),
  },
  {
    id: "hanh-vi",
    title: "Những việc không được làm",
    body: (
      <Ul>
        <li>Truy cập trái phép vào tài khoản người khác, vào trang quản trị hoặc máy chủ.</li>
        <li>Dùng công cụ tự động để tải hàng loạt nội dung, hoặc gây quá tải cho web.</li>
        <li>Tìm cách mở nội dung Premium mà không thanh toán.</li>
      </Ul>
    ),
  },
  {
    id: "trach-nhiem",
    title: "Giới hạn trách nhiệm",
    body: (
      <Ul>
        <li>
          Phát âm trên web hiện dùng giọng đọc của trình duyệt. Chất lượng giọng phụ thuộc thiết bị và có thể chưa chuẩn ở một vài âm. Chúng tôi đang chuẩn bị giọng đọc người thật.
        </li>
        <li>Chúng tôi cố gắng để nội dung chính xác và phù hợp chuẩn HSK, nhưng không cam kết kết quả thi cụ thể của từng người.</li>
        <li>Web có thể tạm gián đoạn để bảo trì hoặc vì sự cố ngoài ý muốn. Chúng tôi sẽ khắc phục sớm nhất có thể; với sự cố kéo dài, người dùng Premium tháng được cộng bù thời gian.</li>
      </Ul>
    ),
  },
  {
    id: "cham-dut",
    title: "Tạm khoá và chấm dứt",
    body: (
      <Ul>
        <li>Bạn có thể ngừng dùng và yêu cầu xoá tài khoản bất cứ lúc nào (xem Chính sách bảo mật).</li>
        <li>
          Chúng tôi có thể tạm khoá tài khoản vi phạm điều khoản, ví dụ chia sẻ tài khoản Premium cho nhiều người. Trừ trường hợp nghiêm trọng, chúng tôi sẽ báo qua email trước khi khoá.
        </li>
      </Ul>
    ),
  },
  {
    id: "thay-doi",
    title: "Thay đổi điều khoản",
    body: (
      <p>
        Khi cập nhật điều khoản, chúng tôi đổi ngày ở đầu trang và báo qua email với thay đổi quan trọng. Tiếp tục dùng web sau ngày áp dụng nghĩa là bạn đồng ý với bản mới. Thay đổi
        không áp dụng ngược cho các đơn đã thanh toán trước đó.
      </p>
    ),
  },
  {
    id: "lien-he",
    title: "Liên hệ và giải quyết tranh chấp",
    body: (
      <>
        <p>
          Mọi thắc mắc, khiếu nại xin gửi tới <ContactEmail />
          {legal.phone && <> hoặc gọi {legal.phone}</>}. Người vận hành: <Operator />
          {legal.address && <>, {legal.address}</>}.
        </p>
        <p>Hai bên ưu tiên thương lượng thiện chí. Nếu không thương lượng được, tranh chấp được giải quyết theo pháp luật Việt Nam.</p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Điều khoản sử dụng"
      other={{ href: "/chinh-sach-bao-mat", label: "Chính sách bảo mật" }}
      sections={sections}
      intro={<p>Những điều khoản dưới đây áp dụng khi bạn dùng {site.name}. Chúng tôi cố gắng viết ngắn gọn, rõ ràng, nhất là phần thanh toán và hoàn tiền.</p>}
    />
  );
}
