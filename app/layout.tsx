import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";

const description =
  "Iku Gadget & Stuff — gadget pilihan yang sudah lolos seleksi: original, bergaransi, dan benar-benar layak dipakai.";

export const metadata: Metadata = {
  title: "Iku Gadget & Stuff",
  description,
  openGraph: {
    title: "Iku Gadget & Stuff",
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Iku Gadget & Stuff",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="w-full max-w-full overflow-x-hidden">
      <body className="w-full max-w-full overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
