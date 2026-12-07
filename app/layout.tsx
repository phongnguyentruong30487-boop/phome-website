import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/ui/Reveal";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContacts from "@/components/layout/FloatingContacts";
import ConsultChat from "@/components/layout/ConsultChat";
import MetaPixel from "@/components/layout/MetaPixel";
import { SITE } from "@/lib/site";

const roboto = Roboto({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://noithatphome.net"),
  title: {
    default: "Nội thất P-Home – Uy tín, tận tâm",
    template: "%s | Nội thất P-Home",
  },
  description:
    `Thiết kế, sản xuất và thi công nội thất, tủ bếp theo yêu cầu tại TP. HCM. Liên hệ P-Home để được tư vấn và báo giá: ${SITE.phoneDisplay}.`,
  icons: { icon: "/images/favicon.png" },
  openGraph: {
    type: "website",
    siteName: "Nội thất P-Home",
    title: "Nội thất P-Home | Thiết kế và thi công nội thất",
    description: `Thiết kế, sản xuất và thi công nội thất, tủ bếp theo yêu cầu tại TP. HCM. Hotline ${SITE.phoneDisplay}.`,
    images: ["/images/banner/cong-ty.png"],
  },
  twitter: { card: "summary_large_image" },
};

// Doanh nghiệp địa phương (LocalBusiness) để Google gắn web với hồ sơ Google Maps "P-home".
// HomeAndConstructionBusiness là một loại LocalBusiness (đồng thời là Organization).
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": "https://noithatphome.net/#business",
  name: "Nội thất P-Home",
  legalName: SITE.company,
  url: "https://noithatphome.net/",
  logo: "https://noithatphome.net/images/logo.png",
  image: "https://noithatphome.net/images/lam-tu-bep-quan-12/xuong-p-home-thanh-xuan-quan-12.jpg",
  telephone: "+84934787123",
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "301/10 Đường Thạnh Xuân 14, Khu phố 6, Phường Thới An",
    addressLocality: "Quận 12",
    addressRegion: "TP. Hồ Chí Minh",
    addressCountry: "VN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 10.8770265, longitude: 106.6666309 },
  hasMap: SITE.maps,
  // Giờ làm việc đã được P-Home xác nhận: Thứ Hai đến Thứ Bảy, 8:00-17:00
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  areaServed: ["Quận 12", "Gò Vấp", "Hóc Môn", "Tân Bình", "Bình Thạnh", "Thủ Đức", "Dĩ An", "Thuận An"].map((name) => ({
    "@type": "Place",
    name,
  })),
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+84934787123", contactType: "customer service", areaServed: "VN", availableLanguage: "vi" },
    { "@type": "ContactPoint", telephone: "+84383453003", contactType: "customer service", areaServed: "VN", availableLanguage: "vi" },
  ],
  sameAs: [SITE.facebook],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={roboto.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingContacts />
          <ConsultChat />
        </MotionProvider>
        <MetaPixel />
      </body>
    </html>
  );
}
