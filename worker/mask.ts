/**
 * Che số điện thoại trước khi gửi nội dung chat cho dịch vụ AI bên ngoài.
 * Số của công ty được giữ nguyên để bot vẫn đọc được hotline đã nói.
 * Chỉ che số điện thoại — tên, địa chỉ, email khách gõ vào chat KHÔNG được che.
 */
const SEP = "[\\s.\\-()]*";
// di động: 0 hoặc +84, đầu 3/5/7/8/9, thêm 8 số · cố định: đầu 02, thêm 9 số
const PHONE = new RegExp(
  `(?<!\\d[.,]?)(?:\\+?84|0)${SEP}(?:[35789](?:${SEP}\\d){8}|2(?:${SEP}\\d){9})(?!\\d)`,
  "g",
);

export const PHONE_PLACEHOLDER = "[số điện thoại đã ẩn]";

const toLocal = (s: string) => s.replace(/\D/g, "").replace(/^84/, "0");

export function maskPhones(text: string, keep: string[] = []) {
  const allowed = new Set(keep.map(toLocal));
  return text.replace(PHONE, (m) => (allowed.has(toLocal(m)) ? m : PHONE_PLACEHOLDER));
}
