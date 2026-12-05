import { Navbar } from "@/components/Navbar";
import { BlogPageClient } from "@/components/BlogPageClient";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar />
      <BlogPageClient />
      <FaqSection />
      <Footer />
    </div>
  );
}
