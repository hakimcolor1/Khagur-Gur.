import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Tiro_Bangla } from "next/font/google";
import { site } from "@/lib/data";
import "./globals.css";

// Hind Siliguri for normal text, Tiro Bangla for headings.
// They are exposed as CSS variables and wired to Tailwind's font-sans / font-display in globals.css.
const hind = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const tiro = Tiro_Bangla({
  variable: "--font-tiro",
  subsets: ["bengali", "latin"],
  weight: "400",
  display: "swap",
});

// Title, description and the preview image used when the link is shared on Facebook / WhatsApp.
export const metadata: Metadata = {
  metadataBase: new URL(site.url), // turns /images/collage.jpg into a full link for share previews
  title: `${site.name} — খাঁটি খেজুর গুড় | পাটালি, ঝোলা ও নলেন গুড়`,
  description:
    "গাছ থেকে সরাসরি — চিনি ও কেমিক্যাল মুক্ত ১০০% খাঁটি খেজুর পাটালি, ঝোলা ও নলেন গুড়। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।",
  keywords: ["খেজুর গুড়", "পাটালি গুড়", "ঝোলা গুড়", "নলেন গুড়", "date palm jaggery", "khejur gur"],
  openGraph: {
    title: `${site.name} — খাঁটি খেজুর গুড়`,
    description: "শীতের ভোরে গাছ থেকে নামানো রসে তৈরি খাঁটি খেজুর গুড়। ক্যাশ অন ডেলিভারি।",
    images: ["/images/collage.jpg"],
    locale: "bn_BD",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a0c04", // colour of the browser bar on Android
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn" className={`${hind.variable} ${tiro.variable} antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
