// Bảng giá tham khảo P-Home (chưa gồm VAT). Nguồn: Bang_Gia_Tham_Khao_P-Home_2026-12-04.pdf,
// bổ sung giá tủ bếp do phong gửi ngày 07/12/2026 (gỗ nhựa PVC, cánh Acrylic HPL).
// Đổi giá: sửa số ở đây rồi build lại.
export const PRICE_LIST_DATE = "04/12/2026";

/** Tủ bếp trên, đ/mét dài */
export const KITCHEN_UPPER_OPTIONS = [
  { id: "tren-melamine", label: "Thùng cánh MDF kháng ẩm phủ Melamine", perM: 2_200_000 },
  { id: "tren-melamine-acrylic", label: "Thùng MDF kháng ẩm Melamine, cánh Acrylic HPL", perM: 3_350_000 },
  { id: "tren-acrylic", label: "MDF kháng ẩm, cánh Acrylic HPL", perM: 3_500_000 },
] as const;

/** Tủ bếp dưới, đ/mét dài */
export const KITCHEN_LOWER_OPTIONS = [
  { id: "duoi-melamine", label: "Thùng cánh MDF kháng ẩm phủ Melamine", perM: 2_300_000 },
  { id: "duoi-melamine-sink-nhua", label: "Thùng MDF kháng ẩm Melamine, khoang chậu rửa gỗ nhựa, cánh MDF kháng ẩm phủ Acrylic", perM: 3_500_000 },
  { id: "duoi-nhua-laminate", label: "Thùng và cánh gỗ nhựa PVC phủ Laminate", perM: 4_500_000 },
  { id: "duoi-nhua-acrylic", label: "Thùng gỗ nhựa PVC phủ Laminate, cánh gỗ nhựa PVC phủ Acrylic", perM: 5_700_000 },
] as const;

/** Tủ áo, đ/m² */
export const WARDROBE_OPTIONS = [
  { id: "thuong", label: "MDF kháng ẩm, phụ kiện thường", perM2: 2_000_000 },
  { id: "ival", label: "MDF kháng ẩm, phụ kiện IVAL", perM2: 2_350_000 },
  { id: "acrylic", label: "Cánh Acrylic HPL, bản lề Hafele, ray âm giảm chấn DTC", perM2: 3_500_000 },
] as const;

/** Kệ tivi, đ/mét dài */
export const TV_OPTIONS = [
  { label: "Kệ tivi Melamine", price: 2_200_000 },
  { label: "Kệ tivi cánh Acrylic, ray bi giảm chấn", price: 2_800_000 },
] as const;

/** Giường 1,6-1,8m MDF Melamine, đ/cái (chưa gồm nệm) */
export const BED_OPTIONS = [
  { label: "Giường không hộc kéo", price: 4_500_000 },
  { label: "Giường 2 hộc kéo", price: 5_000_000 },
  { label: "Giường 2 hộc kéo, mặt hộc Acrylic", price: 5_500_000 },
] as const;

/** Táp đầu giường, đ/cái */
export const NIGHTSTAND_OPTIONS = [
  { label: "Táp đầu giường Melamine", price: 1_200_000 },
  { label: "Táp đầu giường mặt hộc Acrylic", price: 1_600_000 },
] as const;

/** Phần đụng trần (phía trên tủ bếp trên, sát trần): đơn giá = 1/2 đơn giá tủ trên cùng vật liệu (phong, 07/12/2026) */
export const CEILING_RATIO = 0.5;

/** Combo tủ bếp giá rẻ: trên + dưới MDF kháng ẩm Melamine, tủ trên cao mặc định 800mm, một đơn giá cho cả bộ theo mét dài */
export const KITCHEN_COMBO = {
  label: "Combo tủ bếp trên + dưới thùng cánh MDF kháng ẩm phủ Melamine (tủ trên cao mặc định 800mm)",
  perM: 4_200_000,
} as const;
