import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { CuteRobotWatcher } from "@/components/CuteRobotWatcher";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aitoolsnest.com"),
  title: "AI Tool Nest | AI Tools, Guides, Comparisons & Workflows",
  description:
    "Discover practical AI tools, step-by-step tutorials, honest comparisons, and smart automation workflows for builders, teams, and creators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal font-sans">
        <CuteRobotWatcher />
        {children}
      </body>
    </html>
  );
}
