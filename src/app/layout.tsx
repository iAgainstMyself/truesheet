import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const sans = localFont({
  src: [
    { path: "../../public/fonts/SourceSans3-Regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/SourceSans3-Semibold.ttf", weight: "600", style: "normal" },
    { path: "../../public/fonts/SourceSans3-Bold.ttf", weight: "700", style: "normal" },
    { path: "../../public/fonts/SourceSans3-It.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-sans",
  display: "swap",
});

const serif = localFont({
  src: [
    { path: "../../public/fonts/LibreBaskerville-Regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/LibreBaskerville-Bold.ttf", weight: "700", style: "normal" },
    { path: "../../public/fonts/LibreBaskerville-Italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TrueSheet — print-accurate Avery label sheets",
    template: "%s · TrueSheet",
  },
  description:
    "Design and export print-accurate Avery US Letter and A4 label sheets in the browser. Verified millimetre geometry, printer calibration, and lossless PDF export.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta property="og:title" content="TrueSheet" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className={`${sans.variable} ${serif.variable} antialiased`}>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
