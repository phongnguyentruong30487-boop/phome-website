import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { ZaloIcon } from "@/components/ui/BrandIcons";
import { formatPrice } from "@/lib/format";
import { SITE } from "@/lib/site";
import {
  BED_OPTIONS,
  CEILING_RATIO,
  KITCHEN_COMBO,
  KITCHEN_LOWER_OPTIONS,
  KITCHEN_UPPER_OPTIONS,
  NIGHTSTAND_OPTIONS,
  PRICE_LIST_DATE,
  TV_OPTIONS,
  WARDROBE_OPTIONS,
} from "@/lib/price-list";

// Bảng giá mẫu: đọc thẳng từ src/lib/price-list.ts (cùng nguồn với công cụ báo giá nhanh)
const DESCRIPTION =
  "Bảng giá tham khảo tủ bếp (theo mét dài, tủ trên và tủ dưới), tủ áo (theo m²), kệ tivi, giường, táp đầu giường của xưởng P-Home Quận 12. Chưa gồm VAT.";

export const metadata: Metadata = {
  title: "Bảng giá tham khảo tủ bếp, tủ áo",
  description: DESCRIPTION,
  alternates: { canonical: "/bang-gia/" },
  openGraph: { title: "Bảng giá tham khảo tủ bếp, tủ áo | Nội thất P-Home", description: DESCRIPTION, url: "/bang-gia/" },
};

function Table({ title, unit, rows, note }: { title: string; unit: string; rows: { label: string; price: number }[]; note?: string }) {
  return (
    <section className="pt-8">
      <h2 className="text-[18px] font-bold text-ink">{title}</h2>
      <div className="mt-3 overflow-hidden rounded border border-line">
        <table className="w-full text-left text-[14px]">
          <thead className="bg-brand text-white">
            <tr>
              <th className="px-3 py-2 font-bold">Vật liệu</th>
              <th className="w-[40%] px-3 py-2 text-right font-bold">Đơn giá ({unit})</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-line odd:bg-white even:bg-soft">
                <td className="px-3 py-2.5 text-ink">{r.label}</td>
                <td className="px-3 py-2.5 text-right font-bold text-brand">{formatPrice(r.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="mt-2 text-[13px] text-gray-600">{note}</p>}
    </section>
  );
}

export default function BangGiaPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Bảng giá tham khảo" }]} />
      <div className="container-site max-w-[820px] pb-16 pt-6">
        <h1 className="text-[24px] font-bold leading-tight text-ink md:text-[28px]">Bảng giá tham khảo tủ bếp, tủ áo P-Home</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-gray-700">
          Giá sản xuất tại xưởng P-Home ở Quận 12, áp dụng từ {PRICE_LIST_DATE}. Giá tham khảo, chưa gồm VAT. Thiết kế, thiết bị và
          phụ kiện được chốt khi khảo sát, sau đó P-Home gửi báo giá chính thức.
        </p>
        <p className="mt-2 text-[15px]">
          Muốn tính nhanh theo kích thước nhà mình? Dùng{" "}
          <Link href="/lam-tu-bep-quan-12/#bao-gia-nhanh" className="font-bold text-brand hover:underline">công cụ báo giá nhanh</Link>.
        </p>

        <Table
          title="Combo tủ bếp giá rẻ"
          unit="đ/mét dài"
          rows={[{ label: KITCHEN_COMBO.label, price: KITCHEN_COMBO.perM }]}
          note="Một đơn giá cho cả bộ tủ trên + tủ dưới, tính theo chiều dài bếp."
        />
        <Table
          title="Tủ bếp trên"
          unit="đ/mét dài"
          rows={KITCHEN_UPPER_OPTIONS.map((o) => ({ label: o.label, price: o.perM }))}
          note={`Phần đụng trần (phía trên tủ trên, sát trần): bằng 1/2 đơn giá tủ trên cùng vật liệu, ví dụ Melamine ${formatPrice(KITCHEN_UPPER_OPTIONS[0].perM * CEILING_RATIO)}/mét dài.`}
        />
        <Table
          title="Tủ bếp dưới"
          unit="đ/mét dài"
          rows={KITCHEN_LOWER_OPTIONS.map((o) => ({ label: o.label, price: o.perM }))}
          note="Tủ bếp đã gồm bản lề, ray; chưa gồm đá, kính."
        />
        <Table title="Tủ áo, tủ giày" unit="đ/m²" rows={WARDROBE_OPTIONS.map((o) => ({ label: o.label, price: o.perM2 }))} note="Tính theo diện tích mặt đứng (rộng × cao)." />
        <Table title="Kệ tivi" unit="đ/mét dài" rows={[...TV_OPTIONS]} />
        <Table title="Giường 1,6 - 1,8m MDF Melamine" unit="đ/cái" rows={[...BED_OPTIONS]} note="Chưa gồm nệm." />
        <Table title="Táp đầu giường" unit="đ/cái" rows={[...NIGHTSTAND_OPTIONS]} />

        <section className="mt-10 bg-brand px-6 py-6 text-white">
          <h2 className="text-[18px] font-bold">Nhận báo giá chính thức</h2>
          <p className="mt-1 text-white/90">Gửi kích thước hoặc mặt bằng qua Zalo, P-Home tư vấn vật liệu và báo giá. Thứ Hai - Thứ Bảy, 8:00 - 17:00.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={SITE.zalo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded bg-white px-5 py-3 font-bold text-brand hover:bg-white/90">
              <ZaloIcon className="h-5 w-5" /> Nhắn Zalo {SITE.phoneDisplay}
            </a>
            <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2 rounded bg-hot px-5 py-3 font-bold text-white hover:bg-[#c8161d]">
              <Phone className="h-5 w-5" /> Gọi ngay
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
