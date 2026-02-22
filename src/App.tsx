import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import GallerySection from "./components/GallerySection";
import TrainingServices from "./components/TrainingServices";
import MembershipTiers from "./components/MembershipTiers";
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-ascend-dark min-h-screen text-white selection:bg-ascend-amber selection:text-black">
      <Navbar />

      {/* ── 1. Hero ── full viewport height */}
      <Hero />

      {/* ── 2. Philosophy ── */}
      <div className="pt-4">
        <Philosophy />
      </div>

      {/* ── Thin amber rule divider ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="h-px bg-gradient-to-r from-transparent via-ascend-amber/20 to-transparent" />
      </div>

      {/* ── 3. Gallery ── */}
      <GallerySection />

      {/* ── Thin rule divider ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      </div>

      {/* ── 4. Training ── */}
      <TrainingServices />

      {/* ── Thin rule divider ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      </div>

      {/* ── 5. Membership ── */}
      <MembershipTiers />

      {/* ── 6. Testimonial ── */}
      <Testimonial />

      {/* ── 7. Footer ── */}
      <Footer />
    </div>
  );
}
