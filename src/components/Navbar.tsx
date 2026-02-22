import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Track scroll for background opacity transition
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });

    // GSAP stagger reveal — use fromTo so opacity:1 is guaranteed
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-nav-item]",
        { opacity: 0, y: -16 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.07,
          delay: 0.4,
          duration: 0.55,
          ease: "power2.out",
        },
      );
    }, navRef);

    return () => {
      window.removeEventListener("scroll", onScroll);
      ctx.revert();
    };
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(5, 5, 5, 0.92)"
          : "linear-gradient(to bottom, rgba(5,5,5,0.75) 0%, transparent 100%)",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 md:px-10">
        {/* Logo */}
        <a
          href="#"
          data-nav-item
          className="text-lg font-bold tracking-tight font-display text-white hover:text-ascend-amber transition-colors duration-200 shrink-0"
        >
          ASCEND.
        </a>

        {/* Center nav links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Philosophy", href: "#philosophy" },
            { label: "Gallery", href: "#gallery" },
            { label: "Training", href: "#training" },
            { label: "Membership", href: "#membership" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              data-nav-item
              className="text-[11px] font-medium tracking-[0.18em] uppercase text-white/65 hover:text-white transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-ascend-amber group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* CTA button */}
        <button
          data-nav-item
          className="hidden md:flex items-center px-6 py-2.5 rounded-full bg-white text-black text-[11px] font-bold tracking-[0.18em] uppercase hover:bg-ascend-amber transition-all duration-300 shadow-md active:scale-95 shrink-0"
        >
          Join Now
        </button>

        {/* Mobile hamburger (visual only) */}
        <div
          className="md:hidden flex flex-col gap-1.5 cursor-pointer group"
          data-nav-item
        >
          <span className="w-6 h-px bg-white group-hover:bg-ascend-amber transition-colors" />
          <span className="w-4 h-px bg-white group-hover:bg-ascend-amber transition-colors" />
          <span className="w-6 h-px bg-white group-hover:bg-ascend-amber transition-colors" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
