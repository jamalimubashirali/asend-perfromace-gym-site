import { useEffect, useRef } from "react";
import { Check, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const tiers = [
  {
    name: "Basic",
    price: "$150",
    desc: "For the dedicated athlete who needs the best equipment without the frills.",
    features: [
      "Access to training floor",
      "Standard recovery zones",
      "Performance tracking tools",
      "Locker room access",
    ],
    cta: "Select Basic",
    featured: false,
  },
  {
    name: "Elite",
    price: "$850",
    desc: "Our most exclusive tier. A fully personalized, tech-driven approach to human performance.",
    features: [
      "24/7 Priority Access",
      "Daily Private Coaching",
      "Laundry Service",
      "Private Locker Access",
      "AI Performance Agents",
      "Adaptive Optimization",
    ],
    cta: "Apply For Elite",
    featured: true,
  },
  {
    name: "Premium",
    price: "$350",
    desc: "For those who want a community of high-performers and a complete recovery suite.",
    features: [
      "Everything in Basic",
      "Unlimited HIIT Classes",
      "Bi-weekly 1:1 Coaching",
      "Full Luxury Spa Access",
    ],
    cta: "Select Premium",
    featured: false,
  },
];

const MembershipTiers = () => {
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
          y: 50,
          scale: 0.92,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: i * 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="membership"
      ref={sectionRef}
      className="py-32 px-6 md:px-12 bg-[#080808] relative overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-ascend-amber/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div ref={titleRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-[1px] bg-ascend-amber" />
            <span className="text-ascend-amber text-xs tracking-widest uppercase font-medium">
              The Club
            </span>
            <div className="w-8 h-[1px] bg-ascend-amber" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
            MEMBERSHIP TIERS
          </h2>
          <p className="text-gray-500 max-w-md mx-auto text-sm leading-relaxed">
            Choose your level of commitment. Elevate your potential.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {tiers.map((tier, index) => (
            <div
              key={tier.name}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                tier.featured
                  ? "bg-gradient-to-b from-white/8 to-black border border-ascend-amber/30 lg:-translate-y-6 shadow-[0_0_50px_rgba(255,170,0,0.08)]"
                  : "bg-white/[0.03] border border-white/8 hover:bg-white/[0.05]"
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 rounded-full bg-ascend-amber text-black text-[10px] font-bold tracking-widest uppercase">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-7">
                <h3
                  className={`text-sm font-bold tracking-widest uppercase mb-1.5 flex items-center gap-2 ${tier.featured ? "text-ascend-amber" : "text-gray-400"}`}
                >
                  {tier.name}{" "}
                  {tier.featured && (
                    <Star className="w-3.5 h-3.5 fill-current" />
                  )}
                </h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span
                    className={`font-sans font-medium ${tier.featured ? "text-5xl text-white" : "text-3xl"}`}
                  >
                    {tier.price}
                  </span>
                  <span className="text-xs text-gray-500">/mo</span>
                </div>
                <p
                  className={`text-sm leading-relaxed ${tier.featured ? "text-gray-300" : "text-gray-500"}`}
                >
                  {tier.desc}
                </p>
              </div>

              <ul className="space-y-3.5 mb-8">
                {tier.features.map((feat, i) => (
                  <li
                    key={i}
                    className={`flex items-start gap-3 text-sm ${tier.featured ? "text-gray-200" : "text-gray-400"}`}
                  >
                    <Check
                      className={`w-4 h-4 mt-0.5 shrink-0 ${tier.featured ? "text-ascend-amber" : "text-gray-600"}`}
                    />
                    {feat}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                  tier.featured
                    ? "bg-ascend-amber text-black hover:bg-white shadow-lg shadow-ascend-amber/20"
                    : "border border-white/20 text-white hover:bg-white hover:text-black"
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembershipTiers;
