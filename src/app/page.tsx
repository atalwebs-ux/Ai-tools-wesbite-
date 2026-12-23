import { Navbar } from "@/components/Navbar";
import { BlogPageClient } from "@/components/BlogPageClient";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div id="home" className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Navbar />
      <BlogPageClient />
      <Footer />
    </div>
  );
}
