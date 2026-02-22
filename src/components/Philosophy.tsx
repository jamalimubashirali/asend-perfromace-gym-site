import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Philosophy = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        x: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });
      gsap.from(imageRef.current, {
        x: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-12 bg-ascend-dark"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-16">
          <div className="w-8 h-[1px] bg-ascend-amber" />
          <span className="text-ascend-amber text-xs tracking-widest uppercase font-medium">
            Our Philosophy
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Text */}
          <div ref={textRef} className="flex flex-col justify-center space-y-7">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-none">
              FITNESS SHOULD BE <br />
              <span className="text-ascend-amber">ACCESSIBLE</span> TO EVERYONE.
            </h2>
            <p className="text-gray-400 leading-relaxed text-base max-w-md">
              Whether you're a seasoned athlete or just starting out, we have a
              variety of equipment and classes to suit your needs. Our cardio
              machines, weight lifting equipment, and functional training areas
              provide a comprehensive workout experience.
            </p>
            <p className="text-gray-400 leading-relaxed text-base max-w-md">
              At Ascend, we don't just provide equipment — we provide the
              catalyst for your transformation. Every detail is engineered to
              optimize your output and push your limits.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <button className="px-7 py-3 rounded-full bg-white text-black font-bold text-xs tracking-widest uppercase hover:bg-ascend-amber transition-all duration-300">
                Join Today
              </button>
              <button className="text-xs tracking-widest uppercase text-gray-400 hover:text-white transition-colors border-b border-white/20 hover:border-white/60 pb-0.5">
                Read Our Manifesto
              </button>
            </div>
          </div>

          {/* Right — Local Image */}
          <div
            ref={imageRef}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden group"
          >
            <img
              src="/assests/Gemini_Generated_Image_fg0rn9fg0rn9fg0r.png"
              alt="Ascend Performance Athlete"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            {/* Stat badge */}
            <div className="absolute bottom-6 left-6 bg-black/60 backdrop-blur-md rounded-2xl px-5 py-3 border border-white/10">
              <p className="text-xs text-gray-400 tracking-widest uppercase">
                Members Strong
              </p>
              <p className="text-3xl font-bold text-white mt-0.5">
                2,400<span className="text-ascend-amber">+</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
