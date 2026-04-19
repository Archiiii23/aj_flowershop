import featured1 from "@/assets/featured-bouquet-1.jpg";
import featured2 from "@/assets/featured-bouquet-2.jpg";
import { Plus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

const FeaturedSection = () => {
  const { addToCart } = useCart();

  return (
    <section className="py-24" id="shop">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="liquid-glass liquid-refraction rounded-3xl p-8 space-y-4 hover:-translate-y-1 transition-transform duration-500">
            <h2 className="font-heading text-4xl font-light text-foreground relative z-[1]">Our Bouquet</h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-sm relative z-[1]">
              Each bouquet is hand-crafted with love, using only the freshest seasonal blooms selected every morning.
            </p>
          </div>
          <div className="liquid-glass liquid-refraction rounded-3xl p-8 space-y-4 hover:-translate-y-1 transition-transform duration-500">
            <h2 className="font-heading text-4xl font-light text-foreground relative z-[1]">Our Prices</h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-sm relative z-[1]">
              Starting from ₹100. Premium bouquets, subscription plans, and custom arrangements available for every occasion.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <div className="liquid-glass liquid-caustic rounded-[24px] p-[10px] relative group cursor-pointer hover:-translate-y-2 transition-all duration-500">
            <img
              src={featured1}
              alt="Pastel bouquet held in kraft paper"
              className="w-full h-72 object-cover rounded-[16px] relative z-[1]"
              loading="lazy"
              width={640}
              height={800}
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart({ id: "featured-1", name: "Featured Pastel Bouquet", price: 45, image: featured1 });
              }}
              className="absolute bottom-5 right-5 liquid-glass-btn p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all duration-300 z-[2]"
              aria-label="Add to cart"
            >
              <Plus size={20} strokeWidth={2} />
            </button>
          </div>
          <div className="liquid-glass liquid-caustic rounded-[24px] p-[10px] mt-10 relative group cursor-pointer hover:-translate-y-2 transition-all duration-500">
            <img
              src={featured2}
              alt="Dried flowers and eucalyptus bouquet"
              className="w-full h-72 object-cover rounded-[16px] relative z-[1]"
              loading="lazy"
              width={640}
              height={800}
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart({ id: "featured-2", name: "Dried Eucalyptus Bouquet", price: 50, image: featured2 });
              }}
              className="absolute bottom-5 right-5 liquid-glass-btn p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all duration-300 z-[2]"
              aria-label="Add to cart"
            >
              <Plus size={20} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
