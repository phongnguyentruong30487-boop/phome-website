import productsJson from "@/data/products.json";
import categoriesJson from "@/data/categories.json";
import postsJson from "@/data/posts.json";
import policiesJson from "@/data/policies.json";
import siteJson from "@/data/site.json";
import hiddenJson from "@/data/hidden.json";

export type Spec = { label: string; value: string };
export type Product = {
  slug: string;
  name: string;
  sku: string;
  price: number;
  oldPrice: number;
  category: string;
  images: string[];
  specs: Spec[];
  description: string[];
  /** Chữ hiện thay cho giá khi price = 0, ví dụ "Báo giá sau đo vẽ" (mặc định "Liên hệ") */
  priceLabel?: string;
};
export type Category = { slug: string; name: string };
export type Post = {
  slug: string;
  title: string;
  date: string;
  cover: string | null;
  excerpt: string;
  body: string;
};
export type Policy = { slug: string; title: string; body: string };

// Mục không còn bán: ẩn khỏi toàn bộ web (xem src/data/hidden.json), dữ liệu gốc giữ nguyên
const hiddenCategories = new Set(hiddenJson.categories);
const hiddenPosts = new Set(hiddenJson.posts);
export const isHiddenProduct = (p: { slug: string; category: string }) =>
  hiddenCategories.has(p.category) || hiddenJson.productSlugContains.some((s) => p.slug.includes(s));

export const products = (productsJson as Product[]).filter((p) => !isHiddenProduct(p));
/** Danh mục chỉ có trên web (không có sản phẩm trong products.json): trang riêng giới thiệu ảnh công trình thật */
export const COMBO_PHONG_NGU: Category = { slug: "combo-phong-ngu", name: "Combo phòng ngủ" };
const visibleCategories = (categoriesJson as Category[]).filter((c) => !hiddenCategories.has(c.slug));
// Đặt "Combo phòng ngủ" ngay sau "Tủ áo"
const afterTuAo = visibleCategories.findIndex((c) => c.slug === "tu-ao") + 1;
export const categories = [...visibleCategories.slice(0, afterTuAo), COMBO_PHONG_NGU, ...visibleCategories.slice(afterTuAo)];
export const posts = (postsJson as Post[]).filter((p) => !hiddenPosts.has(p.slug));
export const policies = (policiesJson as Policy[]).filter((p) => !hiddenJson.policies.includes(p.slug));
export const aboutHtml = siteJson.aboutHtml;
export const mapSrc = siteJson.mapSrc;

/** Ghi chú giá tham khảo theo danh mục (Bảng giá tham khảo P-Home áp dụng từ 04/12/2026) */
export const PRICE_DISCLAIMER = "Giá tham khảo áp dụng từ 04/12/2026, chưa gồm VAT. Báo giá chính thức sau khi khảo sát.";
export const CATEGORY_PRICE_NOTE: Record<string, string> = {
  "tu-bep": "Tủ bếp thùng cánh MDF kháng ẩm phủ Melamine: tủ trên từ 2.200.000₫/mét dài, tủ dưới từ 2.300.000₫/mét dài. Tủ dưới gỗ nhựa PVC phủ Laminate từ 4.500.000₫/mét dài. Cánh Acrylic HPL từ 3.350.000₫/mét dài. Đã gồm bản lề, ray; chưa gồm đá, kính.",
  "tu-ao": "Tủ áo MDF kháng ẩm từ 2.000.000₫/m² (phụ kiện thường).",
  "ke-tivi": "Kệ tivi Melamine từ 2.200.000₫/mét dài.",
  "giuong-ngu": "Giường 1,6-1,8m MDF Melamine từ 4.500.000₫/cái (chưa gồm nệm). Táp đầu giường Melamine từ 1.200.000₫/cái.",
  "noi-that-can-ho": "Nội thất căn hộ: báo giá chi tiết sau khi đo vẽ.",
  "combo-phong-ngu": "Combo phòng ngủ: giá theo cấu hình, báo sau khi khảo sát.",
};

/** Ảnh banner riêng cho một số danh mục, còn lại dùng banner chung */
export type Banner = { src: string; width: number; height: number };
const DEFAULT_BANNER: Banner = { src: "/images/banner/cong-ty.png", width: 1200, height: 300 };
const CATEGORY_BANNER: Record<string, Banner> = {
  "ke-sat-trang-tri": { src: "/images/banner/ke-trang-tri.jpg", width: 1200, height: 350 },
  "tu-bep": { src: "/images/banner/tu-bep.jpg", width: 1200, height: 400 },
};
export const categoryBanner = (slug?: string): Banner => (slug && CATEGORY_BANNER[slug]) || DEFAULT_BANNER;

export { formatPrice } from "./format";

export const discountPercent = (p: Product) =>
  p.oldPrice > p.price && p.price > 0
    ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
    : 0;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const productsIn = (slug: string) => products.filter((p) => p.category === slug);
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const getPolicy = (slug: string) => policies.find((p) => p.slug === slug);

/** Ảnh đại diện bài viết: ảnh đầu tiên trong bài, nếu không có thì dùng banner */
export const postCover = (p: Post) => p.cover ?? DEFAULT_BANNER.src;

export const formatDate = (iso: string) => {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
};

/** Sản phẩm "hot sale": giảm giá nhiều nhất, tối đa 2 sản phẩm mỗi danh mục cho đa dạng */
export const hotSale = (n = 8) => {
  const perCat = new Map<string, number>();
  return products
    .filter((p) => p.oldPrice > p.price && p.price > 0)
    .sort((a, b) => discountPercent(b) - discountPercent(a))
    .filter((p) => {
      const c = perCat.get(p.category) ?? 0;
      perCat.set(p.category, c + 1);
      return c < 2;
    })
    .slice(0, n);
};
