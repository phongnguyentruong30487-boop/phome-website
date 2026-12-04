import { SITE } from "@/lib/site";

/** Hiện khi form không gửi được: luôn cho khách một đường liên hệ khác. */
export default function LeadError({ kind, mailto }: { kind: "invalid_phone" | "failed"; mailto: string }) {
  return (
    <p role="alert" className="text-[13px] text-hot">
      {kind === "invalid_phone"
        ? "Số điện thoại chưa đúng (số di động 10 số, ví dụ 0934 787 123). Nếu dùng số khác, "
        : "Xin lỗi, hệ thống chưa gửi được. Anh/chị "}
      {kind === "invalid_phone" ? "anh/chị " : ""}
      vui lòng gọi <a href={`tel:${SITE.phone}`} className="font-bold underline">{SITE.phoneDisplay}</a>,{" "}
      <a href={SITE.zalo} target="_blank" rel="noopener noreferrer" className="font-bold underline">nhắn Zalo</a> hoặc{" "}
      <a href={mailto} className="font-bold underline">gửi bằng email</a>.
    </p>
  );
}
