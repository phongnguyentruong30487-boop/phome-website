// Bảng giá tham khảo P-Home, áp dụng từ 04/12/2026 (chưa gồm VAT). Nguồn: Bang_Gia_Tham_Khao_P-Home_2026-12-04.pdf.
// Đổi giá: sửa số ở đây rồi build lại. Chưa có giá gỗ nhựa PVC phủ Laminate nên chưa đưa vào.
export const PRICE_LIST_DATE = "04/12/2026";

export const KITCHEN_OPTIONS = [
  { id: "melamine", label: "MDF kháng ẩm phủ Melamine", upper: 2_200_000, lower: 2_300_000 },
  { id: "acrylic", label: "Thùng MDF Melamine, cánh Acrylic", upper: 3_500_000, lower: 3_500_000 },
] as const;

export const WARDROBE_OPTIONS = [
  { id: "thuong", label: "MDF kháng ẩm, phụ kiện thường", perM2: 2_000_000 },
  { id: "ival", label: "MDF kháng ẩm, phụ kiện IVAL", perM2: 2_350_000 },
  { id: "acrylic", label: "Cánh Acrylic HPL, bản lề Hafele, ray âm giảm chấn DTC", perM2: 3_500_000 },
] as const;
