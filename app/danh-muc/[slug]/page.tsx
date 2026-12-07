import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CollectionView from "@/components/product/CollectionView";
import ComboPhongNgu from "@/components/category/ComboPhongNgu";
import { categories, COMBO_PHONG_NGU, getCategory, productsIn } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const cat = getCategory((await params).slug);
  if (!cat) return {};
  if (cat.slug === COMBO_PHONG_NGU.slug) {
    const description = "Combo nội thất phòng ngủ làm theo kích thước: tủ áo, giường, bàn làm việc, kệ. Sản xuất tại xưởng P-Home Quận 12, ảnh công trình thật. Zalo 0934 787 123.";
    return {
      title: "Combo phòng ngủ làm theo kích thước",
      description,
      alternates: { canonical: `/danh-muc/${cat.slug}/` },
      openGraph: {
        title: "Combo phòng ngủ làm theo kích thước | Nội thất P-Home",
        description,
        url: `/danh-muc/${cat.slug}/`,
        images: ["/images/combo-phong-ngu/combo-phong-ngu-tu-ao-ban-lam-viec-p-home.jpg"],
      },
    };
  }
  return {
    title: cat.name,
    description: `${cat.name} P-Home – sản xuất tại xưởng, thiết kế theo yêu cầu, giao hàng & lắp đặt tận nơi tại TP. HCM.`,
    alternates: { canonical: `/danh-muc/${cat.slug}/` },
    openGraph: {
      title: `${cat.name} | Nội thất P-Home`,
      description: `${cat.name} tại P-Home. Xem mẫu và liên hệ để được tư vấn kích thước, vật liệu và giá.`,
      url: `/danh-muc/${cat.slug}/`,
      images: ["/images/banner/cong-ty.png"],
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();
  if (slug === COMBO_PHONG_NGU.slug) return <ComboPhongNgu />;
  return <CollectionView title={cat.name} slug={slug} items={productsIn(slug)} />;
}
