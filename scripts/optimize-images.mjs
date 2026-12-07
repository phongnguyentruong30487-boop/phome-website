// Nén ảnh cho web: tạo bản WebP nhỏ gọn của mọi ảnh trong public/images
// ở các chiều rộng trong src/lib/image-widths.json, lưu vào public/_img/<rộng>/images/...
// - KHÔNG sửa, KHÔNG xoá ảnh gốc.
// - Ảnh đã nén rồi (và mới hơn ảnh gốc) thì bỏ qua → chạy lại rất nhanh.
// - Ảnh nhỏ hơn chiều rộng yêu cầu thì giữ nguyên kích thước (không phóng to).
// Chạy tự động trước "npm run build" (script "prebuild" trong package.json).
import { readFileSync, statSync } from "node:fs";
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "public", "images");
const OUT_DIR = path.join(ROOT, "public", "_img");
const cfg = JSON.parse(readFileSync(path.join(ROOT, "src", "lib", "image-widths.json"), "utf8"));
const WIDTHS = [...new Set([...cfg.imageSizes, ...cfg.deviceSizes])].sort((a, b) => a - b);
const QUALITY = 78;
const EXT = /\.(jpe?g|png|webp)$/i;

sharp.concurrency(1);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (EXT.test(e.name)) out.push(p);
  }
  return out;
}

const mtime = (p) => {
  try {
    return statSync(p).mtimeMs;
  } catch {
    return -1;
  }
};

const files = await walk(SRC_DIR);
let made = 0;
let skipped = 0;
const failed = [];

async function processFile(file) {
  const rel = path.relative(path.join(ROOT, "public"), file); // images/...
  const srcTime = mtime(file);
  for (const w of WIDTHS) {
    const out = path.join(OUT_DIR, String(w), rel + ".webp");
    if (mtime(out) >= srcTime) {
      skipped++;
      continue;
    }
    await mkdir(path.dirname(out), { recursive: true });
    await sharp(file, { failOn: "none" })
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 4 })
      .toFile(out);
    made++;
  }
}

// Chạy song song vừa phải (máy dev chỉ ~4GB RAM)
const queue = [...files];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const f = queue.shift();
      try {
        await processFile(f);
      } catch (err) {
        failed.push(`${path.relative(ROOT, f)}: ${err.message}`);
      }
    }
  }),
);

console.log(`[optimize-images] ${files.length} ảnh, tạo mới ${made} bản WebP, bỏ qua ${skipped} bản đã có.`);
if (failed.length) {
  // Ảnh hỏng → không có bản nén → web sẽ báo thiếu ảnh. Dừng build để sửa trước khi đưa lên web.
  console.error(`[optimize-images] LỖI ${failed.length} ảnh:\n` + failed.join("\n"));
  process.exit(1);
}
