"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";
import { mailtoLink, sendLead, type LeadResult } from "@/lib/lead";
import LeadError from "@/components/lead/LeadError";

const input = "w-full border border-gray-300 bg-white px-3 py-2.5 text-[14px] outline-none focus:border-brand";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | LeadResult>("idle");
  const [mailto, setMailto] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") ?? "");
    const phone = String(f.get("phone") ?? "");
    const message = String(f.get("message") ?? "");
    const body = [
      `Họ và tên: ${name}`,
      `Số điện thoại: ${phone}`,
      `Email: ${f.get("email") || "-"}`,
      "",
      message,
    ].join("\n");
    setMailto(mailtoLink(SITE.email, `Yêu cầu tư vấn - ${name}`, body));
    setStatus("sending");
    const result = await sendLead({ name, phone, need: `[Liên hệ] ${message}`, details: `[Form Liên hệ]\n${body}` });
    setStatus(result);
    if (result === "ok") form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1 block text-[13px] font-medium">Họ và tên *</label>
          <input id="c-name" name="name" required autoComplete="name" className={input} />
        </div>
        <div>
          <label htmlFor="c-phone" className="mb-1 block text-[13px] font-medium">Số điện thoại *</label>
          <input id="c-phone" name="phone" type="tel" required pattern="[0-9 +.]{9,15}" autoComplete="tel" className={input} />
        </div>
      </div>
      <div>
        <label htmlFor="c-email" className="mb-1 block text-[13px] font-medium">Email</label>
        <input id="c-email" name="email" type="email" autoComplete="email" className={input} />
      </div>
      <div>
        <label htmlFor="c-message" className="mb-1 block text-[13px] font-medium">Nội dung *</label>
        <textarea id="c-message" name="message" rows={5} required maxLength={4000} placeholder="Bạn đang quan tâm sản phẩm nào, kích thước không gian ra sao?" className={input} />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-brand px-8 py-3 font-bold uppercase text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
      >
        {status === "sending" ? "Đang gửi..." : "Gửi liên hệ"}
      </button>
      <p className="text-[12px] text-gray-500">Bấm gửi là anh/chị đồng ý để P-Home liên hệ lại theo thông tin đã nhập.</p>
      {status === "ok" && (
        <p role="status" className="text-[13px] text-brand">
          P-Home đã nhận thông tin và sẽ liên hệ lại. Cần gấp anh/chị gọi {SITE.phoneDisplay}.
        </p>
      )}
      {(status === "failed" || status === "invalid_phone") && <LeadError kind={status} mailto={mailto} />}
    </form>
  );
}
