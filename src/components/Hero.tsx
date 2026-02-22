import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(headlineRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        delay: 0.2,
      })
        .from(subRef.current, { opacity: 0, y: 25, duration: 0.8 }, "-=0.5")
        .from(ctaRef.current, { opacity: 0, y: 20, duration: 0.7 }, "-=0.4");

      // Parallax zoom — video slowly scales as user scrolls away
      gsap.to(videoRef.current, {
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      // Overlay darkens on scroll
      gsap.to(overlayRef.current, {
        opacity: 0.9,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "60% top",
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* ── Fullscreen Video ── */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover origin-center"
        src="/assests/asend-hero-video.mp4"
      />

      {/* ── Gradient overlay ── */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(5,5,5,0.60) 0%, rgba(5,5,5,0.40) 45%, rgba(5,5,5,0.85) 100%)",
          opacity: 0.75,
        }}
      />

      {/* ── Content: padded so it sits below navbar and above bottom ── */}
      <div
        className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4
                      pt-20 pb-20 max-w-5xl mx-auto"
      >
        {/* Eyebrow */}
        <p className="text-[10px] tracking-[0.28em] uppercase text-ascend-amber font-medium mb-5 opacity-90">
          Achieve Your Fitness Goals
        </p>

        {/* Headline — deliberately sized to fit inside one viewport */}
        <div ref={headlineRef} className="mb-6">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.88] drop-shadow-2xl">
            FIND YOUR <span className="text-ascend-amber">STRENGTH.</span>
            <br />
            <span className="text-white/50">ASCEND YOUR</span> LIMITS.
          </h1>
        </div>

        {/* Subtitle */}
        <p
          ref={subRef}
          className="text-sm md:text-base text-white/65 max-w-md mx-auto mb-8 font-light tracking-wide leading-relaxed"
        >
          Premium performance coaching for those who demand more from their
          bodies and their lives.
        </p>

        {/* CTAs */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="px-8 py-3 rounded-full bg-white text-black font-bold text-xs tracking-widest uppercase hover:bg-ascend-amber transition-all duration-300 shadow-xl shadow-black/30 active:scale-95">
            Join The Elite
          </button>
          <button className="px-8 py-3 rounded-full border border-white/25 text-white text-xs tracking-widest uppercase hover:bg-white/10 hover:border-white/50 transition-all duration-300 flex items-center gap-2 group backdrop-blur-sm">
            View The Space
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* ── Scroll indicator — pinned to true bottom of section ── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5">
        <p className="text-[9px] tracking-[0.25em] uppercase text-white/35">
          Scroll
        </p>
        <div className="w-px h-8 bg-gradient-to-b from-white/25 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
