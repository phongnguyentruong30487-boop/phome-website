"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { KITCHEN_OPTIONS, PRICE_LIST_DATE, WARDROBE_OPTIONS } from "@/lib/price-list";
import { ZaloIcon } from "@/components/ui/BrandIcons";

const ZALO = "https://zalo.me/0934787123";
const PHONE = "0934787123";
const PHONE_DISPLAY = "0934 787 123";

/** Đổi chữ người dùng gõ ("2,5" hoặc "2.5") thành số, sai thì trả 0 */
const num = (s: string) => {
  const n = parseFloat(s.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
};
const round = (n: number) => Math.round(n / 10_000) * 10_000;

function Field({ label, unit, value, onChange }: { label: string; unit: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="text-[14px] font-medium text-ink">{label}</span>
      <div className="mt-1 flex items-center rounded border border-line bg-white focus-within:border-brand">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0"
          className="w-full min-w-0 bg-transparent px-3 py-2.5 text-[16px] outline-none"
        />
        <span className="shrink-0 px-3 text-[14px] text-gray-500">{unit}</span>
      </div>
    </label>
  );
}

function Options<T extends { id: string; label: string }>({ name, options, value, onChange, price }: { name: string; options: readonly T[]; value: string; onChange: (id: string) => void; price: (o: T) => string }) {
  return (
    <fieldset>
      <legend className="text-[14px] font-medium text-ink">Vật liệu</legend>
      <div className="mt-1 space-y-2">
        {options.map((o) => (
          <label key={o.id} className={`flex cursor-pointer items-start gap-2 rounded border px-3 py-2.5 text-[14px] ${value === o.id ? "border-brand bg-white" : "border-line bg-white/60"}`}>
            <input type="radio" name={name} checked={value === o.id} onChange={() => onChange(o.id)} className="mt-1 accent-[#23784f]" />
            <span>
              <span className="text-ink">{o.label}</span>
              <span className="block text-[13px] text-gray-500">{price(o)}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Công cụ báo giá nhanh theo bảng giá tham khảo: tủ bếp (mét dài) hoặc tủ áo (m²) */
export default function QuickQuote({ defaultTab = "tu-bep", only }: { defaultTab?: "tu-bep" | "tu-ao"; only?: "tu-bep" | "tu-ao" }) {
  const [tab, setTab] = useState<"tu-bep" | "tu-ao">(only ?? defaultTab);
  const [upper, setUpper] = useState("");
  const [lower, setLower] = useState("");
  const [kitchen, setKitchen] = useState<string>(KITCHEN_OPTIONS[0].id);
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [wardrobe, setWardrobe] = useState<string>(WARDROBE_OPTIONS[0].id);

  let total = 0;
  let detail = "";
  if (tab === "tu-bep") {
    const o = KITCHEN_OPTIONS.find((x) => x.id === kitchen)!;
    const u = num(upper), l = num(lower);
    total = round(u * o.upper + l * o.lower);
    if (total) detail = `Tủ trên ${u} m × ${formatPrice(o.upper)} + tủ dưới ${l} m × ${formatPrice(o.lower)}`;
  } else {
    const o = WARDROBE_OPTIONS.find((x) => x.id === wardrobe)!;
    const w = num(width), h = num(height);
    const area = Math.round(w * h * 100) / 100;
    total = round(area * o.perM2);
    if (total) detail = `${w} m × ${h} m = ${area} m² × ${formatPrice(o.perM2)}/m²`;
  }

  return (
    <section id="bao-gia-nhanh" className="border border-line bg-soft p-4 md:p-6">
      <h2 className="text-[20px] font-bold text-ink">Báo giá nhanh {only === "tu-ao" ? "tủ áo" : only === "tu-bep" ? "tủ bếp" : "tủ bếp, tủ áo"}</h2>
      <p className="mt-1 text-[14px] text-gray-600">Nhập kích thước, chọn vật liệu để xem giá tham khảo.</p>

      {!only && (
        <div className="mt-4 grid grid-cols-2 gap-2" role="tablist">
          {(["tu-bep", "tu-ao"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`rounded py-2.5 text-[15px] font-bold ${tab === t ? "bg-brand text-white" : "border border-line bg-white text-ink"}`}
            >
              {t === "tu-bep" ? "Tủ bếp" : "Tủ áo"}
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {tab === "tu-bep" ? (
          <>
            <div className="space-y-3">
              <Field label="Chiều dài tủ bếp trên" unit="mét" value={upper} onChange={setUpper} />
              <Field label="Chiều dài tủ bếp dưới" unit="mét" value={lower} onChange={setLower} />
              <p className="text-[13px] text-gray-500">Bếp chữ L: cộng chiều dài hai cạnh. Không làm tủ trên thì để trống.</p>
            </div>
            <Options name="vat-lieu-bep" options={KITCHEN_OPTIONS} value={kitchen} onChange={setKitchen} price={(o) => `Trên ${formatPrice(o.upper)}/m, dưới ${formatPrice(o.lower)}/m`} />
          </>
        ) : (
          <>
            <div className="space-y-3">
              <Field label="Chiều rộng tủ áo" unit="mét" value={width} onChange={setWidth} />
              <Field label="Chiều cao tủ áo" unit="mét" value={height} onChange={setHeight} />
              <p className="text-[13px] text-gray-500">Tính theo diện tích mặt đứng (rộng × cao).</p>
            </div>
            <Options name="vat-lieu-tu-ao" options={WARDROBE_OPTIONS} value={wardrobe} onChange={setWardrobe} price={(o) => `${formatPrice(o.perM2)}/m²`} />
          </>
        )}
      </div>

      <div className="mt-5 rounded bg-white p-4" aria-live="polite">
        <div className="text-[13px] uppercase tracking-wide text-gray-500">Giá tham khảo</div>
        <div className="text-[26px] font-bold text-brand">{total ? formatPrice(total) : "Nhập kích thước"}</div>
        {detail && <div className="text-[13px] text-gray-600">{detail}</div>}
        <p className="mt-2 text-[13px] leading-relaxed text-gray-600">
          Giá tham khảo theo bảng giá từ {PRICE_LIST_DATE}, chưa gồm VAT{tab === "tu-bep" ? ", chưa gồm đá, kính (đã gồm bản lề, ray)" : ""}. Báo giá chính thức sau khi khảo sát.
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <a href={ZALO} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded bg-[#0068ff] px-4 py-2.5 font-bold text-white hover:opacity-90">
            <ZaloIcon className="h-5 w-5" /> Gửi kích thước qua Zalo
          </a>
          <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded bg-brand px-4 py-2.5 font-bold text-white hover:bg-brand-dark">
            <Phone className="h-5 w-5" /> Gọi {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
