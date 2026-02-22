import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger);

const Testimonial = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax background
      gsap.to(bgImgRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      // Quote slide in
      gsap.from(quoteRef.current, {
        x: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: quoteRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // Content below quote
      gsap.from(contentRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-40 overflow-hidden"
    >
      {/* Background with parallax */}
      <div className="absolute inset-0 z-0">
        <img
          ref={bgImgRef}
          src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop"
          alt="Training background"
          className="w-full h-[130%] object-cover opacity-35 -top-[15%] absolute"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-[1px] bg-ascend-amber" />
          <span className="text-ascend-amber text-xs tracking-widest uppercase font-medium">
            The Ascend Experience
          </span>
        </div>

        <h2
          ref={quoteRef}
          className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-10 leading-tight max-w-3xl"
        >
          "THE MOST EXCLUSIVE TRAINING ENVIRONMENT I'VE EVER STEPPED INTO. THE
          RESULTS SPEAK FOR THEMSELVES."
        </h2>

        <div
          ref={contentRef}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-ascend-amber/30">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
                alt="Member"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-white font-bold uppercase tracking-wide text-sm">
                James R.
              </p>
              <p className="text-gray-400 text-xs uppercase tracking-wider">
                Elite Member
              </p>
            </div>
          </div>

          {/* Stats row */}
          <div className="flex gap-8 ml-0 sm:ml-auto">
            {[
              { val: "2,400+", label: "Members" },
              { val: "98%", label: "Satisfaction" },
              { val: "5★", label: "Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-bold text-ascend-amber">
                  {stat.val}
                </p>
                <p className="text-xs text-gray-500 uppercase tracking-widest mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
