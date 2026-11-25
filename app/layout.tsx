import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "YUNA Việt Nam - Thu mua & Cung ứng hàng hóa từ Trung Quốc",
  description: "Nguồn tận gốc, giá tại xưởng. Yuna đồng hành từ tìm nguồn, đặt hàng, kiểm hàng đến vận chuyển, thông quan và giao hàng về kho tại Việt Nam.",
  keywords: "nhập hàng Trung Quốc, thu mua hàng Trung Quốc, cung ứng hàng Trung Quốc, OEM ODM, vận chuyển hàng Trung Quốc",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
