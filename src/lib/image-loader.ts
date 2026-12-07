// Loader ảnh cho web xuất tĩnh (output: "export").
// Ảnh trong /images/ được scripts/optimize-images.mjs nén sẵn thành WebP ở các chiều rộng
// trong image-widths.json, lưu tại /_img/<rộng>/images/... (chạy tự động trước mỗi lần build).
// Ảnh gốc trong public/images giữ nguyên, không bị sửa hay xoá.
const OPTIMIZABLE = /^\/images\/.+\.(jpe?g|png|webp)$/i;

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!OPTIMIZABLE.test(src)) return src;
  return `/_img/${width}${src}.webp`;
}
