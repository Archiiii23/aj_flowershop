import tulip from "@/assets/tulip-bouquet.jpg";
import sunflower from "@/assets/sunflower-bouquet.jpg";
import lily from "@/assets/lily-bouquet.jpg";
import rose from "@/assets/rose-bouquet.jpg";
import seasonal from "@/assets/seasonal-bouquet.jpg";
import lavender from "@/assets/lavender-bouquet.jpg";
import peony from "@/assets/peony-bouquet.jpg";
import daisy from "@/assets/daisy-bouquet.jpg";
import { Plus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useRef } from "react";
import { useLenis } from "@studio-freight/react-lenis";

const bouquets = [
  { id: "tulip", name: "Tulip Bouquet", price: 200, image: tulip },
  { id: "sunflower", name: "Sunflower Bouquet", price: 250, image: sunflower },
  { id: "lily", name: "Lily Bouquet", price: 150, image: lily },
  { id: "rose", name: "Rose Bouquet", price: 150, image: rose },
  { id: "seasonal", name: "Seasonal Mix", price: 120, image: seasonal },
  { id: "lavender", name: "Lavender Bouquet", price: 140, image: lavender },
  { id: "peony", name: "Peony Bouquet", price: 100, image: peony },
  { id: "daisy", name: "Daisy Bouquet", price: 130, image: daisy },
];

const GallerySection = () => {
  const { addToCart } = useCart();
  const parallaxRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLenis(() => {
    parallaxRefs.current.forEach((el, i) => {
      if (!el) return;
      const rect = el.parentElement!.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const speed = i % 2 === 0 ? 0.05 : 0.08;
        const yPos = (rect.top - window.innerHeight / 2) * speed;
        el.style.transform = `translate3d(0, ${yPos}px, 0)`;
      }
    });
  });

  return (
    <section className="py-24 relative" id="portfolio">
      <div className="container mx-auto px-6">
        <h2 className="font-heading text-4xl md:text-5xl font-light text-center text-foreground mb-16">
          Trend Bouquet
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 stagger-reveal revealed">
          {bouquets.map((bouquet, index) => (
            <div
              key={bouquet.id}
              className="group cursor-pointer flex flex-col"
            >
              <div className="liquid-glass rounded-[24px] p-[10px] relative hover:-translate-y-2 transition-all duration-500">
                <div className="overflow-hidden rounded-[16px] h-64">
                  <div ref={el => parallaxRefs.current[index] = el} className="w-full h-[120%] -mt-[10%]">
                    <img
                      src={bouquet.image}
                      alt={bouquet.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      width={640}
                      height={800}
                    />
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(bouquet);
                  }}
                  className="absolute bottom-4 right-4 liquid-glass-btn p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all duration-300 z-[2]"
                  aria-label="Add to cart"
                >
                  <Plus size={20} strokeWidth={2} />
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <p className="font-body text-sm text-foreground">{bouquet.name}</p>
                <span className="font-body text-xs px-3 py-1 rounded-full liquid-glass-tag text-[#8a4f58] font-medium">
                  ₹{bouquet.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
