import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";



export const metadata: Metadata = {
  title: 'مطعم قطمه | أفضل كريب وبيتزا في بلبيس',
  description: 'استمتع بأشهى الكريبات والبيتزا في مطعم قطمه. جودة عالية، نكهات مميزة، وأسرع خدمة توصيل في بلبيس.',
  keywords: ["مطعم قطمه, كريب, بيتزا, بلبيس, توصيل طعام, مطاعم بلبيس"],
  openGraph: {
    "title": "مطعم قطمه - مذاق لا يقاوم",
    "description": "تجربة طعام استثنائية في بلبيس.",
    "type": "website",
    "siteName": "مطعم قطمه"
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
