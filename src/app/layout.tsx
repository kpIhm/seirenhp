import type { Metadata } from "next";
import { Gowun_Batang, Gowun_Dodum, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import { clinic, siteUrl } from "@/lib/clinic-data";

const gowunDodum = Gowun_Dodum({
  variable: "--font-gowun-dodum",
  subsets: ["latin"],
  weight: "400",
});

const gowunBatang = Gowun_Batang({
  variable: "--font-gowun-batang",
  subsets: ["latin"],
  weight: "700",
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "세이렌의원(세이렌 클리닉) 성형외과·피부과 | 서울대입구역",
    template: "%s | 세이렌의원",
  },
  description:
    "서울대입구역 4번출구 세이렌의원(세이렌 클리닉) 성형외과·피부과. 안면거상술·실리프팅, 눈·코·지방성형, 레이저, 보톡스·필러 진료. 상담 예약 02-876-3036.",
  applicationName: "세이렌의원",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "세이렌의원",
    title: "세이렌의원 성형외과·피부과 | 서울대입구역",
    description: "안면거상술·실리프팅 중심 진료. 서울 관악구 남부순환로 1812 윤건빌딩 5층.",
    images: [{ url: "/logo-full.png", width: 168, height: 178, alt: "세이렌의원 로고" }],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION
      ? { "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION }
      : undefined,
  },
};

const clinicJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: clinic.name,
  alternateName: [clinic.nameAlt, "세이렌 성형외과", "세이렌 피부과", "세이렌의원 피부과 성형외과", clinic.nameEn],
  url: siteUrl,
  logo: `${siteUrl}/logo-full.png`,
  image: `${siteUrl}/logo-full.png`,
  telephone: "+82-2-876-3036",
  medicalSpecialty: ["PlasticSurgery", "Dermatology"],
  address: {
    "@type": "PostalAddress",
    streetAddress: clinic.addressStreet,
    addressLocality: clinic.addressLocality,
    addressRegion: clinic.addressRegion,
    addressCountry: "KR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "19:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "15:00" },
  ],
  employee: {
    "@type": "Physician",
    name: "임기표",
    jobTitle: "대표원장",
    medicalSpecialty: "PlasticSurgery",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${gowunDodum.variable} ${gowunBatang.variable} ${notoSansKr.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col pb-16 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd).replace(/</g, "\\u003c") }}
        />
        <Header />
        <main className="flex-1 pt-24">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
