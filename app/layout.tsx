import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://themelokaji.com"),
  title: { default: "Melo Kaji | Entrepreneur, Technologist & Future Forger", template: "%s | Melo Kaji" },
  description: "Melo Kaji is an entrepreneur and technologist building businesses, digital products and ideas with clarity, systems and intention.",
  openGraph: {
    title: "Melo Kaji | Entrepreneur, Technologist & Future Forger",
    description: "Building businesses and ideas with clarity, systems and intention.",
    url: "https://themelokaji.com",
    siteName: "Melo Kaji",
    images: [
      {
        url: "/assets/aistudio/1aaa_2_c286830d.jpg",
        width: 1200,
        height: 1200,
        alt: "Melo Kaji",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Melo Kaji",
    description: "Entrepreneur. Technologist. Future Forger.",
    images: ["/assets/aistudio/1aaa_2_c286830d.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Melo Kaji",
    image: "https://themelokaji.com/assets/aistudio/1aaa_2_c286830d.jpg",
    url: "https://themelokaji.com",
    jobTitle: "Entrepreneur and Technologist",
    description: "Entrepreneur, technologist and future forger building businesses and ideas with clarity, systems and intention.",
    knowsAbout: ["Entrepreneurship", "Brand strategy", "Brand identity design", "Website design and development", "AI-assisted digital systems"],
  };
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
