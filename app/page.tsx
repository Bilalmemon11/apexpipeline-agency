import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Comparison from "@/components/Comparison";
import Mechanism from "@/components/Mechanism";
import Criteria from "@/components/Criteria";
import Booking from "@/components/Booking";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A1128] text-[#F8FAFC] selection:bg-[#00E5FF]/20 selection:text-[#00E5FF]">
      <Navbar />
      <Hero />
      <Comparison />
      <Mechanism />
      <Criteria />
      <Booking />
      <Faq />
      <Footer />
    </main>
  );
}
