import { ArrowRight, X, Flower2, Heart, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import heroBouquet from "@/assets/hero-bouquet.jpg";

const HeroSection = () => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [showAbout, setShowAbout] = useState(false);

  useEffect(() => {
    let currentAngle = 0;
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!imgRef.current) return;
      
      const rect = imgRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const angleRad = Math.atan2(e.clientY - centerY, e.clientX - centerX);
      let targetAngle = angleRad * (180 / Math.PI);

      const delta = targetAngle - currentAngle;
      if (delta > 180) targetAngle -= 360;
      if (delta < -180) targetAngle += 360;

      currentAngle = targetAngle;
      imgRef.current.style.transform = `scale(1.2) rotate(${targetAngle}deg)`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (showAbout) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [showAbout]);

  return (
    <>
      <section className="min-h-screen flex items-center pt-20 overflow-hidden relative">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground">
              A.J Flower Shop
            </p>
            <h1 className="font-calligraphy text-6xl md:text-7xl lg:text-[8rem] font-calligraphy tracking-wide text-[#8a4f58] pb-4">
              FLOWERS
            </h1>
            <p className="font-body text-base text-muted-foreground max-w-md leading-relaxed">
              Here you will find the most perfect bouquet.
            </p>
            <button
              onClick={() => setShowAbout(true)}
              className="liquid-glass-btn liquid-caustic inline-flex items-center gap-2 font-body text-sm tracking-widest uppercase text-white px-7 py-3.5 rounded-full cursor-pointer group"
            >
              Read More <ArrowRight size={16} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="liquid-glass liquid-refraction p-[12px] rounded-full aspect-square w-full max-w-[500px] mx-auto overflow-hidden relative">
              <img
                ref={imgRef}
                src={heroBouquet}
                alt="Elegant bouquet of pink and cream roses"
                className="w-full h-full object-cover rounded-full"
                style={{ transition: 'transform 0.1s ease-out' }}
                width={800}
                height={800}
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Modal */}
      {showAbout && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          style={{ animation: "aboutFadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
        >
          <div
            className="absolute inset-0"
            style={{ backdropFilter: 'blur(16px) brightness(1.02)', backgroundColor: 'rgba(232,213,204,0.25)' }}
            onClick={() => setShowAbout(false)}
          />

          <div
            className="relative w-full max-w-lg rounded-3xl overflow-hidden liquid-glass-strong liquid-caustic"
            style={{ animation: "aboutSlideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)" }}
          >
            <div className="h-[2px] w-full" style={{ background: "linear-gradient(90deg, transparent, rgba(212,160,160,0.5), rgba(201,165,152,0.6), rgba(212,160,160,0.5), transparent)" }} />

            <button
              onClick={() => setShowAbout(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-foreground/50 hover:text-foreground hover:bg-white/30 transition-all cursor-pointer z-10"
            >
              <X size={18} strokeWidth={2} />
            </button>

            <div className="p-8 pt-6 relative z-[2]">
              <div className="text-center mb-6">
                <p className="font-body text-xs tracking-[0.3em] uppercase text-[#8a4f58]/60 mb-2">
                  About Us
                </p>
                <h2 className="font-calligraphy text-3xl md:text-4xl text-[#8a4f58] mb-1">
                  A.J Flower Shop
                </h2>
                <div className="w-12 h-px mx-auto mt-3" style={{ background: 'linear-gradient(90deg, transparent, rgba(212,160,160,0.5), transparent)' }} />
              </div>

              <p className="font-body text-sm text-foreground/70 leading-relaxed text-center mb-6">
                Welcome to <strong className="text-foreground">A.J Flower Shop</strong> — your premier destination for exquisite floral
                arrangements crafted with love and artistry. We believe every bloom tells a story, and
                every bouquet carries an emotion that words simply cannot express.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                {[
                  { Icon: Flower2, title: "Fresh Blooms", desc: "Hand-picked daily from the finest gardens" },
                  { Icon: Heart, title: "Made with Love", desc: "Every arrangement crafted with passion & care" },
                  { Icon: Sparkles, title: "Custom Orders", desc: "Personalized bouquets for every occasion" },
                ].map(({ Icon, title, desc }) => (
                  <div key={title} className="text-center p-4 rounded-2xl liquid-glass">
                    <Icon size={24} className="text-[#8a4f58] mx-auto mb-2" strokeWidth={1.5} />
                    <h3 className="font-body text-xs font-semibold tracking-wider uppercase text-[#8a4f58] mb-1">{title}</h3>
                    <p className="font-body text-xs text-foreground/60 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>

              <p className="font-body text-xs text-foreground/50 text-center italic leading-relaxed">
                "From weddings & anniversaries to everyday moments of joy — we turn your feelings into flowers."
              </p>

              <div className="text-center mt-6">
                <button
                  onClick={() => setShowAbout(false)}
                  className="liquid-glass-btn liquid-caustic inline-flex items-center gap-2 font-body text-xs tracking-widest uppercase text-white px-6 py-2.5 rounded-full cursor-pointer"
                >
                  Explore Our Collection
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes aboutFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes aboutSlideUp {
          from { opacity: 0; transform: translateY(30px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  );
};

export default HeroSection;
