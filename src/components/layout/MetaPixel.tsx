"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

/**
 * Meta (Facebook) Pixel cho toàn bộ website.
 * - Mã gốc của Meta tự gửi PageView khi tải trang lần đầu.
 * - Next.js chuyển trang không tải lại trang → theo dõi đường dẫn và gửi thêm PageView mỗi lần đổi trang.
 * - Đổi Pixel ID: sửa PIXEL_ID bên dưới.
 */
export const PIXEL_ID = "4112681392370377";

type Fbq = (...args: unknown[]) => void;

/** Gửi sự kiện lên Pixel; lỗi Pixel (bị chặn quảng cáo, chưa tải xong…) không ảnh hưởng chức năng web. */
export function trackPixel(event: string, params?: Record<string, unknown>) {
  try {
    const fbq = (window as unknown as { fbq?: Fbq }).fbq;
    if (fbq) fbq("track", event, params);
  } catch {
    // bỏ qua
  }
}

export default function MetaPixel() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    // Lần đầu: PageView đã do mã gốc gửi → chỉ ghi nhớ đường dẫn, tránh đếm trùng
    if (lastPath.current === null) {
      lastPath.current = pathname;
      return;
    }
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    trackPixel("PageView");
  }, [pathname]);

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${PIXEL_ID}');
fbq('track','PageView');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
