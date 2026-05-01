import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Philosophy from "@/components/Philosophy";
import Reservation from "@/components/Reservation";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-bg-primary text-diamond">
      <Navbar />
      <Hero />
      <Philosophy />
      <Experience />
      <Gallery />
      <Reservation />
      <Footer />
    </main>
  );
}
