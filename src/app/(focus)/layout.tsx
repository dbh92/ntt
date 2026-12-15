/** Khung "tập trung" cho màn học bài: không thanh bên, không menu – chỉ có bài học. */
export default function FocusLayout({ children }: { children: React.ReactNode }) {
  return <div className="paper-texture min-h-dvh">{children}</div>;
}
