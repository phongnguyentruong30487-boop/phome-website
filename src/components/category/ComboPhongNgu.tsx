import Image from "next/image";
import Link from "next/link";
import { Check, Phone } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SectionHeading from "@/components/ui/SectionHeading";
import { ZaloIcon } from "@/components/ui/BrandIcons";
import { SITE } from "@/lib/site";
import ProductCard, { toCard } from "@/components/product/ProductCard";
import { productsIn } from "@/lib/data";

// Danh mục "Combo phòng ngủ": chưa có sản phẩm/giá cố định nên chỉ giới thiệu ảnh công trình thật + liên hệ báo giá.
// Chỉ ghi thông tin đã xác nhận (bảo hành 12 tháng, miễn phí thiết kế khi chốt hợp đồng). Không ghi giá.
const IMG = "/images/combo-phong-ngu";
const PHOTOS = [
  { src: `${IMG}/combo-phong-ngu-tu-ao-ban-lam-viec-p-home.jpg`, alt: "Combo phòng ngủ tủ áo kết hợp bàn làm việc và kệ, công trình P-Home" },
  { src: `${IMG}/combo-phong-ngu-tu-ke-trang-tri-p-home.jpg`, alt: "Tủ kệ phòng ngủ vân gỗ kết hợp màu trắng, công trình P-Home" },
  { src: `${IMG}/combo-phong-ngu-giuong-tu-ao-p-home.jpg`, alt: "Combo giường và tủ áo cánh trắng trong phòng ngủ, công trình P-Home" },
  { src: `${IMG}/tu-ao-van-go-phong-ngu-p-home-1.jpg`, alt: "Tủ áo vân gỗ kịch tường trong phòng ngủ, công trình P-Home" },
  { src: `${IMG}/tu-ao-van-go-phong-ngu-p-home-2.jpg`, alt: "Bên trong tủ áo vân gỗ nhiều ngăn, công trình P-Home" },
];

const POINTS = [
  "Làm theo kích thước thực tế của phòng: tủ áo, giường, bàn làm việc, kệ.",
  "Chọn màu và vân gỗ đồng bộ cho cả phòng.",
  "Sản xuất tại xưởng P-Home ở Thạnh Xuân, Quận 12.",
  "Bảo hành 12 tháng. Miễn phí thiết kế khi chốt hợp đồng.",
];

export default function ComboPhongNgu() {
  const items = productsIn("combo-phong-ngu").map(toCard);
  return (
    <>
      <Breadcrumb items={[{ href: "/san-pham", label: "Sản phẩm" }, { label: "Combo phòng ngủ" }]} />
      <section className="container-site pt-6">
        <h1 className="text-[26px] font-bold leading-tight text-ink md:text-[30px]">Combo phòng ngủ làm theo kích thước</h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-gray-700">
          P-Home thiết kế và sản xuất trọn bộ nội thất phòng ngủ theo kích thước phòng của gia đình. Giá tùy kích thước, vật liệu và
          số món, anh/chị nhắn Zalo hoặc gọi để được tư vấn và báo giá.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={SITE.zalo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded bg-[#0068ff] px-5 py-3 font-bold text-white hover:opacity-90">
            <ZaloIcon className="h-5 w-5" /> Nhắn Zalo {SITE.phoneDisplay}
          </a>
          <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2 rounded bg-brand px-5 py-3 font-bold text-white hover:bg-brand-dark">
            <Phone className="h-5 w-5" /> Gọi {SITE.phoneDisplay}
          </a>
        </div>
      </section>

      {items.length > 0 && (
        <section className="container-site pt-10">
          <SectionHeading title="Mẫu combo phòng ngủ" />
          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </section>
      )}

      <section className="container-site pt-10">
        <SectionHeading title="Ảnh công trình thực tế" />
        <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-3">
          {PHOTOS.map((p, k) => (
            <li key={p.src} className={`relative aspect-[3/4] overflow-hidden bg-soft ${k === 0 ? "col-span-2 md:col-span-1" : ""}`}>
              <Image src={p.src} alt={p.alt} fill priority={k === 0} sizes="(max-width: 768px) 50vw, 345px" className="object-cover" />
            </li>
          ))}
        </ul>
      </section>

      <section className="container-site pt-10">
        <SectionHeading title="P-Home làm combo phòng ngủ thế nào" />
        <ul className="grid gap-3 md:grid-cols-2">
          {POINTS.map((t) => (
            <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-gray-700">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" /> {t}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[14px] text-gray-600">
          Xem thêm mẫu{" "}
          <Link href="/danh-muc/tu-ao/" className="text-brand hover:underline">tủ áo</Link> và{" "}
          <Link href="/danh-muc/giuong-ngu/" className="text-brand hover:underline">giường ngủ</Link>.
        </p>
      </section>

      <section className="container-site pb-16 pt-10">
        <div className="flex flex-col gap-4 bg-brand px-6 py-8 text-white md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-[20px] font-bold">Nhận tư vấn và báo giá combo phòng ngủ</h2>
            <p className="mt-1 text-white/90">Hotline/Zalo {SITE.phoneDisplay} · Thứ Hai - Thứ Bảy, 8:00 - 17:00</p>
          </div>
          <div className="flex shrink-0 gap-3">
            <a href={SITE.zalo} target="_blank" rel="noopener noreferrer" className="rounded bg-white px-5 py-3 font-bold text-brand hover:bg-white/90">Nhắn Zalo</a>
            <a href={`tel:${SITE.phone}`} className="rounded bg-hot px-5 py-3 font-bold text-white hover:bg-[#c8161d]">Gọi ngay</a>
          </div>
        </div>
      </section>
    </>
  );
}
