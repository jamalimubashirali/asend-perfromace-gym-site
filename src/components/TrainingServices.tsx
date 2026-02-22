import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Personal Training",
    desc: "One-on-one sessions focused on bio-mechanic efficiency and peak output.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Group Fitness Classes",
    desc: "Surround yourself with the driven. Push harder than you ever could alone.",
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop",
  },
  {
    title: "Functional Training",
    desc: "Training that transcends the gym. Build a body that performs in the real world.",
    image: "/assests/Gemini_Generated_Image_hwjjlkhwjjlkhwjj (3).png",
  },
];

const TrainingServices = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      cardsRef.current.forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          scale: 0.95,
          duration: 0.8,
          ease: "power3.out",
          delay: i * 0.15,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="training"
      ref={sectionRef}
      className="py-24 md:py-32 bg-ascend-dark"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div
          ref={titleRef}
          className="flex items-end justify-between mb-14 pb-6 border-b border-white/10"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[1px] bg-ascend-amber" />
              <span className="text-ascend-amber text-xs tracking-widest uppercase font-medium">
                Trainings
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
              TRAINING PROTOCOLS
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-xs tracking-widest text-gray-500 uppercase hover:text-white transition-colors group">
            See All{" "}
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="group relative h-[380px] rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-7">
                <h3 className="text-lg font-bold uppercase tracking-wide mb-2 group-hover:text-ascend-amber transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500 mb-4">
                  {service.desc}
                </p>
                <div className="flex items-center justify-between">
                  <div className="w-7 h-7 rounded-full border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainingServices;
