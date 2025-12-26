import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Products } from "@/components/sections/Products";
import { Services } from "@/components/sections/Services";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen selection:bg-cyan-500/30 selection:text-cyan-200">
      <Hero />
      <About />
      <Products />
      <Services />
      <Footer />
    </main>
  );
}
