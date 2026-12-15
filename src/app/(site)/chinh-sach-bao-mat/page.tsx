import type { Metadata } from "next";
import Link from "next/link";
import { legal, site } from "@/config/site";
import { ContactEmail, LegalPage, Operator, type LegalSection } from "@/components/marketing/legal-page";

export const metadata: Metadata = {
  title: "Chính sách bảo mật",
  description: `${site.name} thu thập những dữ liệu nào, dùng vào việc gì, chia sẻ với ai và bạn có những quyền gì với dữ liệu của mình.`,
};

const Ul = ({ children }: { children: React.ReactNode }) => <ul className="list-disc space-y-1.5 pl-5 marker:text-ink-faint">{children}</ul>;

const sections: LegalSection[] = [
  {
    id: "thu-thap",
    title: "Dữ liệu chúng tôi thu thập",
    body: (
      <>
        <p>Chúng tôi chỉ thu những gì cần để bạn học được và để giữ tài khoản an toàn:</p>
        <Ul>
          <li>
            <b className="text-ink">Thông tin tài khoản:</b> tên hiển thị, email và mật khẩu. Mật khẩu được mã hoá một chiều trước khi lưu, nên kể cả chúng tôi cũng không đọc được.
            Nếu bạn đăng nhập bằng Google, chúng tôi nhận tên, email và ảnh đại diện từ Google.
          </li>
          <li>
            <b className="text-ink">Dữ liệu học tập:</b> bài và phần đã học, điểm bài tập và bài kiểm tra, thẻ từ vựng và lịch ôn, điểm XP, chuỗi ngày học, mục tiêu mỗi ngày.
          </li>
          <li>
            <b className="text-ink">Đơn hàng:</b> gói đã chọn, số tiền, mã đơn, trạng thái và thời gian. Chúng tôi <b className="text-ink">không</b> nhận và không lưu số thẻ, mật khẩu ngân
            hàng hay mã OTP. Bạn chuyển khoản bằng ứng dụng ngân hàng của mình; trên sao kê, người vận hành sẽ thấy tên và số tài khoản người chuyển như mọi giao dịch chuyển khoản.
          </li>
          <li>
            <b className="text-ink">Dữ liệu kỹ thuật khi đăng nhập:</b> địa chỉ IP và loại trình duyệt của phiên đăng nhập, để phát hiện đăng nhập lạ và chống dò mật khẩu.
          </li>
          <li>
            <b className="text-ink">Cài đặt email:</b> bạn bật hay tắt email nhắc học, và ngày gần nhất chúng tôi gửi nhắc.
          </li>
        </Ul>
        <p>
          Chúng tôi <b className="text-ink">không</b> dùng cookie quảng cáo, không gắn công cụ theo dõi của bên thứ ba và không bán dữ liệu của bạn.
        </p>
      </>
    ),
  },
  {
    id: "muc-dich",
    title: "Chúng tôi dùng dữ liệu để làm gì",
    body: (
      <Ul>
        <li>Cho bạn đăng nhập và giữ tiến độ học trên mọi thiết bị.</li>
        <li>Xếp lịch ôn tập, chọn câu luyện tập theo những từ bạn hay quên.</li>
        <li>Kích hoạt và gia hạn gói Premium, đối chiếu chuyển khoản, xử lý hoàn tiền.</li>
        <li>Gửi email cần thiết: đặt lại mật khẩu, xác nhận Premium. Email nhắc học chỉ gửi khi bạn đang bật (mặc định bật, tắt được bất cứ lúc nào).</li>
        <li>Xem số liệu tổng hợp (ví dụ: bao nhiêu người học xong một bài) để cải thiện bài giảng. Số liệu này không dùng để quảng cáo.</li>
        <li>Hỗ trợ khi bạn liên hệ, ví dụ kiểm tra vì sao chưa mở được bài sau khi chuyển khoản.</li>
      </Ul>
    ),
  },
  {
    id: "luu-tren-may",
    title: "Cookie và dữ liệu lưu trên trình duyệt",
    body: (
      <Ul>
        <li>
          <b className="text-ink">Cookie đăng nhập:</b> bắt buộc để giữ bạn đăng nhập, hết hạn sau 30 ngày không dùng. Không có cookie này thì không đăng nhập được.
        </li>
        <li>
          <b className="text-ink">Bộ nhớ trình duyệt (localStorage):</b> bài Luyện tai thanh điệu lưu thống kê bạn hay nhầm thanh nào ngay trên máy bạn, không gửi lên máy chủ. Xoá dữ liệu
          trình duyệt là xoá luôn thống kê này.
        </li>
      </Ul>
    ),
  },
  {
    id: "chia-se",
    title: "Dữ liệu được chia sẻ với ai",
    body: (
      <>
        <p>Chúng tôi không bán hay cho thuê dữ liệu. Một số dịch vụ bên ngoài giúp web hoạt động và chỉ nhận phần dữ liệu cần cho việc của họ:</p>
        <Ul>
          <li>
            <b className="text-ink">Nhà cung cấp máy chủ và cơ sở dữ liệu:</b> nơi đặt web và lưu dữ liệu tài khoản, học tập, đơn hàng.
          </li>
          <li>
            <b className="text-ink">Dịch vụ gửi email:</b> nhận địa chỉ email và nội dung email (đặt lại mật khẩu, xác nhận Premium, nhắc học).
          </li>
          <li>
            <b className="text-ink">Google:</b> chỉ khi bạn chọn đăng nhập bằng Google.
          </li>
          <li>
            <b className="text-ink">VietQR (img.vietqr.io):</b> tạo ảnh mã QR chuyển khoản từ số tài khoản nhận tiền, số tiền và mã đơn. Không kèm tên hay email của bạn.
          </li>
          <li>
            <b className="text-ink">Nhận diện giọng nói của trình duyệt:</b> khi bạn bấm nút <i>Nói theo</i>, trình duyệt (Chrome, Edge…) có thể gửi đoạn ghi âm tới máy chủ của hãng
            trình duyệt (Google, Microsoft) để chuyển thành chữ. Chúng tôi không nhận và không lưu bản ghi âm này. Không bấm <i>Nói theo</i> thì không có ghi âm nào.
          </li>
        </Ul>
        <p>Ngoài ra, chúng tôi chỉ cung cấp dữ liệu khi cơ quan nhà nước có thẩm quyền yêu cầu theo đúng quy định pháp luật.</p>
      </>
    ),
  },
  {
    id: "luu-tru",
    title: "Lưu trữ và bảo vệ dữ liệu",
    body: (
      <Ul>
        <li>Dữ liệu được giữ trong suốt thời gian tài khoản còn hoạt động.</li>
        <li>
          Khi bạn yêu cầu xoá tài khoản, chúng tôi xoá thông tin tài khoản và dữ liệu học tập trong vòng {legal.deletionDays} ngày. Hồ sơ đơn hàng có thể được giữ lại trong thời hạn
          pháp luật về kế toán, thuế yêu cầu.
        </li>
        <li>Mật khẩu được mã hoá một chiều. Khi web chạy trên mạng, mọi kết nối đều được mã hoá (HTTPS).</li>
        <li>Chỉ người vận hành web mới vào được trang quản trị để xem đơn hàng và tiến độ học, phục vụ việc hỗ trợ.</li>
      </Ul>
    ),
  },
  {
    id: "quyen",
    title: "Quyền của bạn",
    body: (
      <>
        <Ul>
          <li>
            <b className="text-ink">Xem và sửa:</b> đổi tên, mật khẩu và mục tiêu học trong trang{" "}
            <Link href="/tai-khoan" className="font-semibold text-brand hover:underline">
              Tài khoản
            </Link>
            . Muốn nhận bản sao dữ liệu của mình, hãy gửi email cho chúng tôi.
          </li>
          <li>
            <b className="text-ink">Rút lại đồng ý nhận email nhắc học:</b> tắt trong trang Tài khoản, hoặc bấm link “Tắt email nhắc học” ở cuối email.
          </li>
          <li>
            <b className="text-ink">Xoá tài khoản:</b> gửi email từ địa chỉ bạn dùng để đăng ký tới <ContactEmail />. Lưu ý: xoá tài khoản là mất toàn bộ tiến độ học và gói Premium đang
            có.
          </li>
          <li>
            <b className="text-ink">Khiếu nại:</b> nếu thấy dữ liệu của mình bị dùng sai, hãy liên hệ chúng tôi trước. Bạn cũng có quyền gửi khiếu nại tới cơ quan nhà nước có thẩm quyền
            về bảo vệ dữ liệu cá nhân.
          </li>
        </Ul>
        <p>Chúng tôi trả lời các yêu cầu trong thời gian sớm nhất, chậm nhất trong vòng 30 ngày.</p>
      </>
    ),
  },
  {
    id: "tre-em",
    title: "Người dùng dưới 16 tuổi",
    body: <p>Nếu bạn dưới 16 tuổi, hãy đăng ký và thanh toán khi đã có sự đồng ý của cha mẹ hoặc người giám hộ. Cha mẹ có thể liên hệ chúng tôi để xem hoặc xoá dữ liệu của con.</p>,
  },
  {
    id: "thay-doi",
    title: "Thay đổi chính sách",
    body: (
      <p>
        Khi chính sách thay đổi, chúng tôi cập nhật ngày ở đầu trang. Với thay đổi quan trọng (ví dụ thêm loại dữ liệu thu thập hoặc thêm bên nhận dữ liệu), chúng tôi sẽ báo qua email hoặc
        thông báo trên web trước khi áp dụng.
      </p>
    ),
  },
  {
    id: "lien-he",
    title: "Liên hệ",
    body: (
      <p>
        Người chịu trách nhiệm về dữ liệu: <Operator />
        {legal.address && <>, địa chỉ {legal.address}</>}. Email: <ContactEmail />
        {legal.phone && <>. Điện thoại: {legal.phone}</>}.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Chính sách bảo mật"
      other={{ href: "/dieu-khoan", label: "Điều khoản sử dụng" }}
      sections={sections}
      intro={
        <p>
          Trang này giải thích {site.name} (gọi tắt là “chúng tôi”) thu thập dữ liệu gì khi bạn dùng web, dùng vào việc gì và bạn có những quyền gì. Chúng tôi viết ngắn gọn, dễ hiểu
          và tuân thủ pháp luật Việt Nam hiện hành về bảo vệ dữ liệu cá nhân. Khi tạo tài khoản, bạn đồng ý cho chúng tôi xử lý dữ liệu theo chính sách này.
        </p>
      }
    />
  );
}
