import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, MapPin, Phone } from "lucide-react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SectionHeading from "@/components/ui/SectionHeading";
import { ZaloIcon } from "@/components/ui/BrandIcons";
import { getPost, posts } from "@/lib/data";
import QuickQuote from "@/components/quote/QuickQuote";
import { SITE } from "@/lib/site";

// Trang dịch vụ theo khu vực (local SEO) cho từ khóa "làm tủ bếp quận 12".
// Chỉ ghi thông tin đã được P-Home xác nhận: giá tham khảo 15-25 triệu/bộ, bảo hành 12 tháng,
// miễn phí thiết kế khi chốt hợp đồng. Không ghi số năm kinh nghiệm, thời gian thi công hay giá khác.

const PATH = "/lam-tu-bep-quan-12/";
const URL_FULL = `https://noithatphome.net${PATH}`;
const TITLE = "Làm tủ bếp Quận 12 tại xưởng, giá 15-25 triệu/bộ";
const DESCRIPTION =
  "Xưởng P-Home ở Thạnh Xuân, Quận 12 nhận đo, sản xuất và lắp tủ bếp MDF, gỗ nhựa cho căn hộ và nhà phố. Giá tham khảo 15-25 triệu/bộ. Zalo 0934 787 123.";
const PHONE2 = "0383453003";
const PHONE2_DISPLAY = "038 345 3003";
const IMG = "/images/lam-tu-bep-quan-12";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    title: `${TITLE} | Nội thất P-Home`,
    description: DESCRIPTION,
    url: PATH,
    images: [`${IMG}/tu-bep-chu-l-trang-go-p-home-1.jpg`],
  },
};

const AREAS = ["Quận 12", "Gò Vấp", "Hóc Môn", "Tân Bình", "Bình Thạnh", "Thủ Đức", "Dĩ An", "Thuận An"];

const MATERIALS = [
  {
    name: "MDF chống ẩm phủ Melamine",
    text: "Nhiều màu và vân gỗ, giá dễ chịu. Hợp cho tủ bếp trên và những khu vực ít tiếp xúc nước.",
  },
  {
    name: "Gỗ nhựa (PVC) phủ Laminate",
    text: "Chịu nước tốt hơn gỗ công nghiệp thông thường. Hợp cho tủ bếp dưới, nhất là khu chậu rửa. Tủ dưới từ 4.500.000₫/mét dài.",
  },
  {
    name: "Combo: bếp dưới gỗ nhựa, bếp trên MDF",
    text: "Cách nhiều gia đình chọn: phần dưới hay dính nước dùng gỗ nhựa, phần trên dùng MDF chống ẩm để cân đối chi phí.",
  },
];

const STEPS = [
  { t: "Gửi thông tin", d: "Nhắn Zalo hoặc gọi, gửi ảnh và kích thước sơ bộ căn bếp (nếu có)." },
  { t: "Đo thực tế", d: "Hẹn lịch đo tại nhà để có kích thước chính xác, kiểm tra vị trí điện nước." },
  { t: "Thiết kế và báo giá", d: "Lên phương án bố trí, vật liệu, phụ kiện và báo giá chi tiết theo bản vẽ. Miễn phí thiết kế khi chốt hợp đồng." },
  { t: "Sản xuất tại xưởng", d: "Gia công tại xưởng P-Home ở Thạnh Xuân, Quận 12, theo bản vẽ đã chốt." },
  { t: "Lắp đặt và nghiệm thu", d: "Lắp tại nhà, cùng kiểm tra cánh, ray, bản lề trước khi bàn giao. Bảo hành 12 tháng." },
];

const REASONS = [
  "Xưởng sản xuất nằm ngay tại Thạnh Xuân, Quận 12: làm trực tiếp, không qua trung gian.",
  "Báo giá theo bản vẽ, ghi rõ vật liệu và phụ kiện để dễ so sánh.",
  "Bảo hành 12 tháng. Miễn phí thiết kế khi chốt hợp đồng.",
];

const GALLERY = [
  { src: `${IMG}/tu-bep-chu-l-trang-go-p-home-1.jpg`, alt: "Tủ bếp chữ L trên trắng dưới vân gỗ do P-Home thi công" },
  { src: `${IMG}/tu-bep-chu-l-trang-go-p-home-2.jpg`, alt: "Tủ bếp vân gỗ tối kết hợp tủ trên màu trắng, công trình P-Home" },
  { src: `${IMG}/lap-dat-tu-bep-van-go-p-home-1.jpg`, alt: "Tủ bếp chữ L vân gỗ đang lắp đặt, công trình P-Home" },
  { src: `${IMG}/lap-dat-tu-bep-van-go-p-home-2.jpg`, alt: "Thùng tủ bếp dưới vân gỗ trước khi lắp mặt đá, công trình P-Home" },
  { src: `${IMG}/xuong-p-home-thanh-xuan-quan-12.jpg`, alt: "Xưởng sản xuất tủ bếp P-Home tại Thạnh Xuân, Quận 12" },
];

const FAQ = [
  {
    q: "Làm tủ bếp ở Quận 12 giá bao nhiêu?",
    a: "Một bộ tủ bếp trên và dưới thường trong khoảng 15-25 triệu đồng, tùy kích thước, vật liệu và phụ kiện. Giá chính xác có sau khi đo thực tế và chốt bản vẽ.",
  },
  {
    q: "Khu chậu rửa nên dùng vật liệu gì?",
    a: "Khu chậu rửa hay bị nước bắn nên nhiều gia đình chọn gỗ nhựa (PVC) phủ Laminate cho tủ dưới, còn tủ trên dùng MDF chống ẩm phủ Melamine để cân đối chi phí.",
  },
  {
    q: "P-Home có nhận làm ngoài Quận 12 không?",
    a: "Có. Ngoài Quận 12, P-Home nhận các khu lân cận như Gò Vấp, Hóc Môn, Tân Bình, Bình Thạnh, Thủ Đức, Dĩ An, Thuận An, trong bán kính khoảng 20km quanh xưởng.",
  },
  {
    q: "Có được miễn phí thiết kế không?",
    a: "Có, P-Home miễn phí thiết kế khi anh/chị chốt hợp đồng làm tủ bếp.",
  },
  {
    q: "Tủ bếp được bảo hành bao lâu?",
    a: "Bảo hành 12 tháng theo chính sách bảo hành của P-Home.",
  },
];

// Bài viết liên quan: bài cố định + mọi bài về tủ bếp gỗ nhựa (bài mới đăng sẽ tự xuất hiện ở đây)
const FIXED_POSTS = [
  "bao-gia-tu-bep-mdf-theo-met-dai",
  "tu-bep-cho-can-ho-chung-cu-thiet-ke-thong-minh-tiet-kiem-dien-tich",
  "tu-bep-chu-l-hay-chu-i-kieu-nao-phu-hop-voi-can-bep-nha-ban",
  "9-sai-lam-khi-lam-tu-bep-lan-dau-khien-nhieu-gia-dinh-tien-mat-tat-mang",
  "go-nhua-composite-la-gi-co-nen-dung-cho-noi-that-gia-dinh",
];

function relatedPosts() {
  const goNhua = posts.filter((p) => /go-nhua|pvc/.test(p.slug) && /tu-bep/.test(p.slug));
  const fixed = FIXED_POSTS.map(getPost).filter((p) => !!p);
  const seen = new Set<string>();
  return [...goNhua, ...fixed].filter((p) => (seen.has(p.slug) ? false : (seen.add(p.slug), true))).slice(0, 6);
}

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

function Cta({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={SITE.zalo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded bg-[#0068ff] px-5 py-3 font-bold text-white hover:opacity-90">
        <ZaloIcon className="h-5 w-5" /> Nhắn Zalo {SITE.phoneDisplay}
      </a>
      <a href={`tel:${SITE.phone}`} className="inline-flex items-center gap-2 rounded bg-brand px-5 py-3 font-bold text-white hover:bg-brand-dark">
        <Phone className="h-5 w-5" /> Gọi {SITE.phoneDisplay}
      </a>
    </div>
  );
}

export default function LamTuBepQuan12Page() {
  const related = relatedPosts();

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Làm tủ bếp Quận 12",
    serviceType: "Thiết kế, sản xuất và lắp đặt tủ bếp",
    url: URL_FULL,
    description: DESCRIPTION,
    provider: { "@id": "https://noithatphome.net/#business" },
    areaServed: AREAS.map((name) => ({ "@type": "Place", name })),
    offers: {
      "@type": "Offer",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: 15000000,
        maxPrice: 25000000,
        priceCurrency: "VND",
      },
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Trang chủ", item: "https://noithatphome.net/" },
      { "@type": "ListItem", position: 2, name: "Làm tủ bếp Quận 12", item: URL_FULL },
    ],
  };

  return (
    <>
      <JsonLd data={serviceLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd} />
      <Breadcrumb items={[{ label: "Làm tủ bếp Quận 12" }]} />

      {/* Phần đầu: H1 + giá + nút liên hệ + ảnh thật */}
      <section className="container-site grid items-center gap-6 pt-6 md:grid-cols-[1fr_380px] md:gap-10">
        <div>
          <h1 className="text-[26px] font-bold leading-tight text-ink md:text-[32px]">Làm tủ bếp Quận 12 trực tiếp tại xưởng P-Home</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-gray-700">
            P-Home có xưởng sản xuất tại Thạnh Xuân, Quận 12. Chúng tôi nhận đo, thiết kế, sản xuất và lắp đặt tủ bếp MDF và gỗ nhựa cho
            căn hộ chung cư, nhà phố ở Quận 12 và các khu lân cận. Tủ bền, đẹp, giá hợp lý vì làm trực tiếp tại xưởng.
          </p>
          <div className="mt-5 border-l-4 border-brand bg-soft px-4 py-3">
            <div className="text-[13px] uppercase tracking-wide text-gray-600">Giá tham khảo</div>
            <div className="text-[22px] font-bold text-brand">15 - 25 triệu đồng / bộ</div>
            <div className="text-[13px] text-gray-600">Tùy kích thước, vật liệu và phụ kiện. Báo giá chính xác sau khi đo thực tế.</div>
            <div className="mt-1 text-[13px] text-gray-600">
              Đơn giá tham khảo: thùng cánh MDF kháng ẩm phủ Melamine từ 2.200.000₫/mét dài (tủ trên), 2.300.000₫/mét dài (tủ dưới), gỗ nhựa PVC phủ Laminate (tủ dưới) từ 4.500.000₫/mét dài. Chưa gồm VAT, đá, kính.
            </div>
          </div>
          <Cta className="mt-5" />
          <p className="mt-3 text-[13px] text-gray-600">
            Số phụ: <a href={`tel:${PHONE2}`} className="font-medium text-ink hover:text-brand">{PHONE2_DISPLAY}</a>
          </p>
        </div>
        <div className="relative aspect-[3/4] overflow-hidden bg-soft">
          <Image src={GALLERY[0].src} alt={GALLERY[0].alt} fill priority sizes="(max-width: 768px) 100vw, 380px" className="object-cover" />
          <span className="absolute bottom-0 left-0 bg-black/55 px-3 py-1 text-[12px] text-white">Công trình thực tế của P-Home</span>
        </div>
      </section>

      {/* Báo giá nhanh */}
      <section className="container-site pt-12">
        <QuickQuote defaultTab="tu-bep" />
      </section>

      {/* Khu vực phục vụ */}
      <section className="container-site pt-12">
        <SectionHeading title="Khu vực P-Home nhận làm tủ bếp" />
        <p className="text-[15px] leading-relaxed text-gray-700">
          Xưởng ở Quận 12 nên P-Home ưu tiên các công trình trong bán kính khoảng 20km để đi đo, giao hàng và lắp đặt thuận tiện:
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {AREAS.map((a) => (
            <li key={a} className="rounded-full border border-brand px-3 py-1 text-[14px] text-brand">{a}</li>
          ))}
        </ul>
      </section>

      {/* Vật liệu */}
      <section className="container-site pt-12">
        <SectionHeading title="Vật liệu tủ bếp P-Home hay làm" />
        <div className="grid gap-4 md:grid-cols-3">
          {MATERIALS.map((m) => (
            <div key={m.name} className="border border-line p-5">
              <h3 className="text-[16px] font-bold text-ink">{m.name}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-gray-700">{m.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[14px] text-gray-600">
          Xem thêm <Link href="/danh-muc/tu-bep/" className="text-brand hover:underline">các mẫu tủ bếp P-Home</Link> và bài{" "}
          <Link href="/tin-tuc/go-nhua-composite-la-gi-co-nen-dung-cho-noi-that-gia-dinh/" className="text-brand hover:underline">gỗ nhựa là gì, có nên dùng cho nội thất gia đình</Link>.
        </p>
      </section>

      {/* Ảnh thật */}
      <section className="container-site pt-12">
        <SectionHeading title="Ảnh công trình và xưởng P-Home" />
        <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
          {GALLERY.slice(1).map((g) => (
            <li key={g.src} className="relative aspect-[3/4] overflow-hidden bg-soft">
              <Image src={g.src} alt={g.alt} fill sizes="(max-width: 768px) 50vw, 260px" className="object-cover" />
            </li>
          ))}
        </ul>
      </section>

      {/* Quy trình */}
      <section className="container-site pt-12">
        <SectionHeading title="Quy trình làm tủ bếp" />
        <ol className="grid gap-4 md:grid-cols-5">
          {STEPS.map((s, i) => (
            <li key={s.t} className="bg-soft p-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand font-bold text-white">{i + 1}</div>
              <h3 className="mt-3 font-bold text-ink">{s.t}</h3>
              <p className="mt-1 text-[14px] leading-relaxed text-gray-700">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Vì sao chọn */}
      <section className="container-site pt-12">
        <SectionHeading title="Vì sao chọn xưởng P-Home ở Quận 12" />
        <ul className="grid gap-3 md:grid-cols-2">
          {REASONS.map((r) => (
            <li key={r} className="flex gap-3 text-[15px] leading-relaxed text-gray-700">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" /> {r}
            </li>
          ))}
        </ul>
      </section>

      {/* Hỏi đáp */}
      <section className="container-site pt-12">
        <SectionHeading title="Câu hỏi thường gặp" />
        <div className="divide-y divide-line border-y border-line">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="cursor-pointer list-none text-[16px] font-bold text-ink marker:hidden">
                <span className="mr-2 text-brand group-open:hidden">+</span>
                <span className="mr-2 hidden text-brand group-open:inline">−</span>
                {f.q}
              </summary>
              <p className="mt-2 pl-5 text-[15px] leading-relaxed text-gray-700">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Bài viết liên quan */}
      {related.length > 0 && (
        <section className="container-site pt-12">
          <SectionHeading title="Bài viết nên đọc trước khi làm tủ bếp" />
          <ul className="grid gap-2 md:grid-cols-2">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/tin-tuc/${p.slug}/`} className="text-[15px] text-brand hover:underline">{p.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Liên hệ cuối trang */}
      <section className="container-site pb-16 pt-12">
        <div className="flex flex-col gap-5 bg-brand px-6 py-8 text-white md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-[20px] font-bold">Nhận tư vấn và báo giá tủ bếp</h2>
            <p className="mt-2 flex gap-2 text-white/90">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" /> Xưởng: {SITE.address}
            </p>
            <p className="mt-1 text-white/90">
              Hotline/Zalo {SITE.phoneDisplay} · Số phụ {PHONE2_DISPLAY}
            </p>
            <p className="mt-1 text-white/90">Giờ làm việc: Thứ Hai - Thứ Bảy, 8:00 - 17:00</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href={SITE.zalo} target="_blank" rel="noopener noreferrer" className="rounded bg-white px-5 py-3 font-bold text-brand hover:bg-white/90">Nhắn Zalo</a>
            <a href={`tel:${SITE.phone}`} className="rounded bg-hot px-5 py-3 font-bold text-white hover:bg-[#c8161d]">Gọi ngay</a>
            <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="rounded border border-white px-5 py-3 font-bold text-white hover:bg-white/10">Chỉ đường</a>
          </div>
        </div>
      </section>
    </>
  );
}
