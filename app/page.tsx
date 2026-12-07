import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { PROMISES } from "@/lib/site";
import HeroSlider from "@/components/home/HeroSlider";
import ProductCard, { toCard } from "@/components/product/ProductCard";
import PostCard from "@/components/post/PostCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { categories, hotSale, posts, productsIn } from "@/lib/data";

export const metadata: Metadata = {
  title: "Nội thất P-Home | Thiết kế và thi công nội thất",
  description: "P-Home thiết kế, sản xuất và thi công nội thất, tủ bếp theo nhu cầu gia đình tại TP. HCM. Liên hệ để được tư vấn và báo giá.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Nội thất P-Home | Thiết kế và thi công nội thất",
    description: "P-Home thiết kế, sản xuất và thi công nội thất, tủ bếp theo nhu cầu gia đình tại TP. HCM. Liên hệ để được tư vấn và báo giá.",
    url: "/",
    images: ["/images/banner/cong-ty.png"],
  },
};

// Khối nổi bật đầu trang: nội thất căn hộ chung cư, ảnh công trình thật của P-Home
const FEATURED = [
  {
    href: "/lam-tu-bep-quan-12",
    src: "/images/lam-tu-bep-quan-12/tu-bep-chu-l-trang-go-p-home-1.jpg",
    alt: "Tủ bếp chữ L trên trắng dưới vân gỗ do P-Home thi công",
    title: "Tủ bếp căn hộ chung cư",
    desc: "MDF chống ẩm, gỗ nhựa cho khu chậu rửa. Giá tham khảo 15-25 triệu/bộ.",
  },
  {
    href: "/danh-muc/tu-ao",
    src: "/images/combo-phong-ngu/tu-ao-van-go-phong-ngu-p-home-1.jpg",
    alt: "Tủ áo vân gỗ kịch tường trong phòng ngủ, công trình P-Home",
    title: "Tủ áo theo kích thước",
    desc: "Làm theo kích thước phòng, chọn màu và vân gỗ đồng bộ.",
  },
  {
    href: "/danh-muc/combo-phong-ngu",
    src: "/images/combo-phong-ngu/combo-phong-ngu-tu-ao-ban-lam-viec-p-home.jpg",
    alt: "Combo phòng ngủ tủ áo kết hợp bàn làm việc, công trình P-Home",
    title: "Combo phòng ngủ",
    desc: "Tủ áo, giường, bàn làm việc, kệ làm trọn bộ cho cả phòng.",
  },
];

// Các danh mục hiển thị thành khối riêng ở trang chủ (theo thứ tự)
const HOME_CATEGORIES = ["tu-bep", "tu-ao", "giuong-ngu", "tu-giay", "ke-tivi"];

const BANNERS: Record<string, { src: string; href: string; alt: string }> = {
  "giuong-ngu": { src: "/images/banner/tu-bep.jpg", href: "/danh-muc/tu-bep", alt: "Hệ tủ bếp P-Home" },
};

const ICONS = { ship: Truck, warranty: ShieldCheck, return: RefreshCw, factory: BadgeCheck };

export default function HomePage() {
  const hotList = hotSale(8);
  const hotSlugs = new Set(hotList.map((p) => p.slug));
  const hot = hotList.map(toCard);

  return (
    <>
      {/* Slider */}
      <div className="container-site">
        <HeroSlider />
      </div>

      <section className="container-site mt-5 text-center">
        <h1 className="text-xl font-bold text-ink md:text-2xl">Nội thất P-Home – Thiết kế, sản xuất và thi công nội thất</h1>
        <p className="mt-1 text-sm text-gray-600">Giải pháp nội thất theo nhu cầu gia đình tại TP. HCM.</p>
      </section>

      {/* Cam kết */}
      <div className="container-site mt-6">
        <ul className="grid grid-cols-2 gap-3 border border-line p-3 md:grid-cols-4">
          {PROMISES.map(({ key, title, desc, href }) => {
            const Icon = ICONS[key];
            return (
              <li key={key}>
                <Link href={href} className="group flex items-center gap-3 p-1">
                  <Icon className="h-8 w-8 shrink-0 text-brand" strokeWidth={1.6} />
                  <div>
                    <div className="text-[13px] font-bold uppercase text-ink transition-colors group-hover:text-brand">{title}</div>
                    <div className="text-[12px] text-gray-500">{desc}</div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Nổi bật: tủ bếp, tủ áo căn hộ chung cư */}
      <div className="pb-4 pt-12">
        <section className="container-site">
          <Reveal>
            <SectionHeading title="Tủ bếp, tủ áo căn hộ chung cư" pill="Công trình thực tế P-Home" />
          </Reveal>
          <RevealGroup className="grid gap-4 md:grid-cols-3">
            {FEATURED.map((f) => (
              <RevealItem key={f.href}>
                <Link href={f.href} className="group block h-full bg-soft">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image src={f.src} alt={f.alt} fill sizes="(max-width: 768px) 100vw, 345px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-[17px] font-bold text-ink transition-colors group-hover:text-brand">{f.title}</h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-gray-600">{f.desc}</p>
                    <span className="mt-2 inline-block text-[14px] font-bold text-brand">Xem chi tiết →</span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </section>
      </div>

      {/* Sản phẩm hot sale */}
      <section className="container-site mt-12">
        <Reveal>
          <SectionHeading title="Sản phẩm hot sale" pill="Sản phẩm hot sale" />
        </Reveal>
        <RevealGroup className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-4">
          {hot.map((p, k) => (
            <RevealItem key={p.slug}>
              <ProductCard p={p} priority={k < 4} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Mỗi danh mục một khối */}
      {HOME_CATEGORIES.map((slug) => {
        const cat = categories.find((c) => c.slug === slug);
        // không lặp lại sản phẩm đã có ở khối hot sale
        const items = productsIn(slug).filter((p) => !hotSlugs.has(p.slug)).slice(0, 8).map(toCard);
        if (!cat || !items.length) return null;
        const banner = BANNERS[slug];
        return (
          <div key={slug}>
            <section className="container-site mt-12">
              <Reveal>
                <SectionHeading title={cat.name} pill="Xem tất cả" href={`/danh-muc/${slug}`} />
              </Reveal>
              <RevealGroup className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-4">
                {items.map((p, k) => (
                  <RevealItem key={p.slug} className={k >= 6 ? "hidden lg:block" : k >= 4 ? "max-md:hidden" : undefined}>
                    <ProductCard p={p} />
                  </RevealItem>
                ))}
              </RevealGroup>
            </section>
            {banner && (
              <Reveal className="container-site mt-12">
                <Link href={banner.href} className="relative block aspect-[1200/350] overflow-hidden">
                  <Image src={banner.src} alt={banner.alt} fill sizes="(max-width: 1065px) 100vw, 1035px" className="object-cover transition-transform duration-700 hover:scale-[1.02]" />
                </Link>
              </Reveal>
            )}
          </div>
        );
      })}

      {/* Tin tức */}
      <section className="container-site mb-14 mt-14">
        <Reveal>
          <SectionHeading title="Tin tức" pill="Tư vấn thiết kế" href="/tin-tuc" />
        </Reveal>
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.slice(0, 4).map((post) => (
            <RevealItem key={post.slug}>
              <PostCard post={post} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>
    </>
  );
}
