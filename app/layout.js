import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata = {
  title: "Parcel Studio | Brand, web and marketing for small teams",
  description:
    "Parcel Studio is a small design agency that builds brands, websites and campaigns for founders who want to be remembered.",
  openGraph: {
    title: "Parcel Studio",
    description: "Brand, web and marketing for small teams.",
    type: "website",
  },
};

// runs before paint so the saved theme never flashes
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
