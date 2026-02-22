import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaBlockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headlineRef.current, {
        y: 55,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: headlineRef.current,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
      gsap.from(ctaBlockRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ctaBlockRef.current,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="bg-[#030303] pt-24 pb-10 px-6 md:px-12 border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto">
        {/* ── Top CTA grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 pb-20 border-b border-white/8">
          {/* Left — Headline + CTA */}
          <div className="flex flex-col justify-between gap-8">
            <div>
              <h2
                ref={headlineRef}
                className="text-5xl md:text-6xl font-bold tracking-tighter leading-[0.92] mb-6"
              >
                YOUR BODY IS <br />
                <span className="text-ascend-amber">YOUR TEMPLE.</span>
              </h2>
              <p className="text-gray-400 max-w-sm mb-8 text-sm leading-relaxed">
                Start your ascension today. Limited memberships available to
                ensure a premium experience for all members.
              </p>
            </div>
            <div ref={ctaBlockRef}>
              <button className="flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-black font-bold tracking-widest uppercase text-xs hover:bg-ascend-amber transition-all duration-300 shadow-lg group">
                Secure Your Spot
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right — Nav links */}
          <div className="grid grid-cols-2 gap-8 md:justify-items-end">
            <div className="space-y-4">
              <h4 className="text-gray-200 font-bold uppercase tracking-widest text-xs mb-5">
                Sitemap
              </h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                {[
                  "Home",
                  "Philosophy",
                  "Gallery",
                  "Training",
                  "Membership",
                ].map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-gray-200 font-bold uppercase tracking-widest text-xs mb-5">
                Social
              </h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                {["Instagram", "Twitter / X", "YouTube", "TikTok"].map(
                  (social) => (
                    <li key={social}>
                      <a
                        href="#"
                        className="hover:text-white transition-colors duration-200"
                      >
                        {social}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 uppercase tracking-widest">
          <p className="font-display text-white/80 font-bold">ASCEND.</p>
          <p>&copy; 2026 Ascend Performance. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              Privacy
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors duration-200"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
