/** Gửi thông tin khách từ các form trên web về /api/lead (Google Sheet). */

export type LeadResult = "ok" | "invalid_phone" | "failed";

export type LeadInput = {
  name: string;
  phone: string;
  /** Tóm tắt ngắn — máy chủ chỉ giữ 500 ký tự (cột "Nhu cầu") */
  need: string;
  /** Toàn bộ nội dung form — giữ tới 8.000 ký tự (cột "Nội dung chat") */
  details: string;
};

export async function sendLead({ name, phone, need, details }: LeadInput): Promise<LeadResult> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, phone, need, transcript: details, page: window.location.href }),
      signal: AbortSignal.timeout(20_000),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (res.ok && data.ok) return "ok";
    return data.error === "invalid_phone" ? "invalid_phone" : "failed";
  } catch {
    return "failed";
  }
}

export function mailtoLink(to: string, subject: string, body: string) {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
