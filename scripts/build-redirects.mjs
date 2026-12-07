// Tạo public/_redirects cho Cloudflare: link cũ của các mục đã ẩn (src/data/hidden.json)
// chuyển về trang phù hợp thay vì báo lỗi 404. Chạy tự động mỗi lần build (gọi từ next.config.ts).
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const read = (f) => JSON.parse(readFileSync(path.join(ROOT, "src", "data", f), "utf8"));
const hidden = read("hidden.json");
const products = read("products.json");

const cats = new Set(hidden.categories);
const lines = [];
const add = (from, to) => {
  lines.push(`${from} ${to} 301`, `${from.replace(/\/$/, "")} ${to} 301`);
};
for (const c of hidden.categories) add(`/danh-muc/${c}/`, "/san-pham/");
for (const p of products) {
  if (cats.has(p.category) || hidden.productSlugContains.some((s) => p.slug.includes(s))) add(`/san-pham/${p.slug}/`, "/san-pham/");
}
for (const s of hidden.posts) {
  // Bài trùng chủ đề: chuyển về bài được giữ lại (postRedirects), còn lại về trang Tin tức
  const keep = hidden.postRedirects?.[s];
  add(`/tin-tuc/${s}/`, keep ? `/tin-tuc/${keep}/` : "/tin-tuc/");
}
for (const s of hidden.policies ?? []) add(`/chinh-sach/${s}/`, "/chinh-sach/chinh-sach-bao-hanh-bao-tri/");

writeFileSync(
  path.join(ROOT, "public", "_redirects"),
  "# Tạo tự động bởi scripts/build-redirects.mjs từ src/data/hidden.json - không sửa tay\n" + [...new Set(lines)].join("\n") + "\n",
);
console.log(`[build-redirects] ${lines.length / 2} link cũ được chuyển hướng.`);
