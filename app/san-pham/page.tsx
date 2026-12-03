import type { Metadata } from "next";
import CollectionView from "@/components/product/CollectionView";
import { products } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tất cả sản phẩm",
  description: "Toàn bộ sản phẩm nội thất P-Home: kệ sắt trang trí, tủ áo, tủ bếp, giường ngủ, tủ giày, bàn học, kệ tivi...",
  alternates: { canonical: "/san-pham/" },
  openGraph: { title: "Sản phẩm nội thất P-Home", description: "Xem các sản phẩm nội thất P-Home gồm tủ bếp, tủ áo, giường ngủ, kệ và bàn học.", url: "/san-pham/", images: ["/images/banner/cong-ty.png"] },
};

export default function AllProductsPage() {
  return <CollectionView title="Tất cả sản phẩm" items={products} />;
}
