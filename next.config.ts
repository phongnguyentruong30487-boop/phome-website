import type { NextConfig } from "next";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import imageWidths from "./src/lib/image-widths.json";

// Ảnh WebP nén sẵn (public/_img) được tạo ở bước "prebuild"/"predev". Nếu ai đó chạy thẳng
// "next build" trên bản tải mới (chưa có public/_img) thì tạo luôn ở đây để web không thiếu ảnh.
// Chuyển hướng link cũ của các mục đã ẩn (src/data/hidden.json) → public/_redirects
execFileSync(process.execPath, ["scripts/build-redirects.mjs"], { stdio: "inherit" });

if (!existsSync("./public/_img")) {
  execFileSync(process.execPath, ["scripts/optimize-images.mjs"], { stdio: "inherit" });
}

const nextConfig: NextConfig = {
  // Xuất web tĩnh (HTML/CSS/JS) vào thư mục out/ để upload lên shared hosting, không cần Node.js
  output: "export",
  // /san-pham/abc → /san-pham/abc/index.html: Apache/LiteSpeed phục vụ trực tiếp, không cần rewrite
  trailingSlash: true,
  images: {
    // Hosting tĩnh không có server tối ưu ảnh của Next.js → ảnh được nén sẵn lúc build
    // (scripts/optimize-images.mjs, chạy ở "prebuild") và loader trỏ tới bản WebP đúng kích thước.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: imageWidths.deviceSizes,
    imageSizes: imageWidths.imageSizes,
  },
  experimental: {
    // Chọn số tiến trình build theo RAM còn trống thay vì theo số nhân CPU.
    // Máy phát triển chỉ có ~4GB RAM: 7 tiến trình song song làm build bị "out of memory".
    memoryBasedWorkersCount: true,
  },
};

export default nextConfig;
