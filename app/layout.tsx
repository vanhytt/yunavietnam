import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import ErrorSuppressor from "@/components/ErrorSuppressor";
import { LanguageProvider } from "@/lib/i18n/context";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin", "vietnamese"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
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
      className={`${inter.variable} ${plusJakartaSans.variable} ${playfairDisplay.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#FDF8F3] text-[#232E18]" suppressHydrationWarning>
        <ErrorSuppressor />
        <LanguageProvider>
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}

