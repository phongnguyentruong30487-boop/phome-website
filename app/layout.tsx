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

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.company,
  url: "https://noithatphome.net/",
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address,
    addressCountry: "VN",
  },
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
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
