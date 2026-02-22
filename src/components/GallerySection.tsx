import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  {
    src: "/assests/Gemini_Generated_Image_hwjjlkhwjjlkhwjj.png",
    label: "Strength Training",
    desc: "World-class weight floor",
    size: "lg", // tall card
  },
  {
    src: "/assests/Gemini_Generated_Image_hwjjlkhwjjlkhwjj (1).png",
    label: "Cardio Zone",
    desc: "State-of-the-art machines",
    size: "sm",
  },
  {
    src: "/assests/Gemini_Generated_Image_hwjjlkhwjjlkhwjj (2).png",
    label: "Group Classes",
    desc: "Energy fueled by community",
    size: "sm",
  },
  {
    src: "/assests/Gemini_Generated_Image_hwjjlkhwjjlkhwjj (3).png",
    label: "Recovery Suite",
    desc: "Your body deserves rest",
    size: "lg",
  },
  {
    src: "/assests/Gemini_Generated_Image_hwjjlkhwjjlkhwjj (4).png",
    label: "Personal Training",
    desc: "One-on-one excellence",
    size: "sm",
  },
];

const GallerySection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          delay: i * 0.1,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-12 bg-[#080808]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[1px] bg-ascend-amber" />
              <span className="text-ascend-amber text-xs tracking-widest uppercase font-medium">
                The Space
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
              OUR FACILITIES
            </h2>
          </div>
          <span className="hidden md:block text-xs tracking-widest text-gray-600 uppercase">
            05 — Gallery
          </span>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[220px]">
          {/* Large card — spans 2 rows */}
          <div
            ref={(el) => {
              cardsRef.current[0] = el;
            }}
            className="relative rounded-3xl overflow-hidden group row-span-2 cursor-pointer"
          >
            <img
              src={galleryImages[0].src}
              alt={galleryImages[0].label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="px-3 py-1 rounded-full bg-ascend-amber/20 border border-ascend-amber/40 text-ascend-amber text-[10px] tracking-widest uppercase backdrop-blur-sm">
                {galleryImages[0].label}
              </span>
              <p className="text-white text-sm font-medium mt-2">
                {galleryImages[0].desc}
              </p>
            </div>
          </div>

          {/* Small card 1 */}
          <div
            ref={(el) => {
              cardsRef.current[1] = el;
            }}
            className="relative rounded-3xl overflow-hidden group cursor-pointer"
          >
            <img
              src={galleryImages[1].src}
              alt={galleryImages[1].label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[10px] tracking-widest uppercase backdrop-blur-sm">
                {galleryImages[1].label}
              </span>
            </div>
          </div>

          {/* Small card 2 */}
          <div
            ref={(el) => {
              cardsRef.current[2] = el;
            }}
            className="relative rounded-3xl overflow-hidden group cursor-pointer"
          >
            <img
              src={galleryImages[2].src}
              alt={galleryImages[2].label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[10px] tracking-widest uppercase backdrop-blur-sm">
                {galleryImages[2].label}
              </span>
            </div>
          </div>

          {/* Small card 3 */}
          <div
            ref={(el) => {
              cardsRef.current[3] = el;
            }}
            className="relative rounded-3xl overflow-hidden group cursor-pointer"
          >
            <img
              src={galleryImages[3].src}
              alt={galleryImages[3].label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[10px] tracking-widest uppercase backdrop-blur-sm">
                {galleryImages[3].label}
              </span>
            </div>
          </div>

          {/* Small card 4 */}
          <div
            ref={(el) => {
              cardsRef.current[4] = el;
            }}
            className="relative rounded-3xl overflow-hidden group cursor-pointer"
          >
            <img
              src={galleryImages[4].src}
              alt={galleryImages[4].label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[10px] tracking-widest uppercase backdrop-blur-sm">
                {galleryImages[4].label}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
