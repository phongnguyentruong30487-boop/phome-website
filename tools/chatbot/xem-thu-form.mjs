// Xem thử form trên máy: `npm run build` rồi `node tools/chatbot/xem-thu-form.mjs`.
// /api/lead là GIẢ: không gửi đi đâu, chỉ in ra màn hình. Gõ tên "loi" để thử trường hợp gửi lỗi.
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("out");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname.startsWith("/api/")) {
    let raw = "";
    for await (const c of req) raw += c;
    if (url.pathname !== "/api/lead") return res.writeHead(503).end('{"error":"not_configured"}');
    const lead = JSON.parse(raw);
    console.log("LEAD", JSON.stringify(lead));
    const phone = String(lead.phone).replace(/[\s.\-()]/g, "").replace(/^\+?84/, "0");
    const [code, body] = !/^0[35789]\d{8}$/.test(phone) ? [400, { error: "invalid_phone" }] : lead.name === "loi" ? [502, { error: "sheet_error" }] : [200, { ok: true }];
    return res.writeHead(code, { "content-type": "application/json" }).end(JSON.stringify(body));
  }
  let file = path.join(root, decodeURIComponent(url.pathname));
  if (!file.startsWith(root)) return res.writeHead(403).end();
  try {
    if ((await stat(file)).isDirectory()) file = path.join(file, "index.html");
    const data = await readFile(file);
    res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" }).end(data);
  } catch {
    res.writeHead(404).end("404");
  }
}).listen(8788, "127.0.0.1", () => console.log("Mở http://127.0.0.1:8788/lien-he/"));
