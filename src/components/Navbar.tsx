import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

const Navbar = () => {
  const { setIsCartOpen, cartCount } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 liquid-glass-nav">
      <div className="container mx-auto flex items-center justify-between py-5 px-6">
        <div className="flex items-center gap-10">
          <a href="/" className="font-heading text-xl tracking-wide text-foreground">
            A.J Flower Shop
          </a>
          <div className="hidden md:flex items-center gap-1">
            {["Home", "Shop", "Contact", "Portfolio"].map((label) => (
              <a
                key={label}
                href={label === "Home" ? "#" : `#${label.toLowerCase()}`}
                className="font-body text-sm tracking-widest uppercase px-5 py-2.5 rounded-full text-foreground/60 hover:text-foreground transition-all duration-400"
                style={{
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.background = 'linear-gradient(135deg, rgba(245,237,232,0.5), rgba(255,252,250,0.35))';
                  (e.target as HTMLElement).style.boxShadow = '0 2px 12px rgba(180,150,138,0.08), inset 0 1px 0 rgba(255,255,255,0.5)';
                  (e.target as HTMLElement).style.border = '1px solid rgba(255,248,244,0.4)';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.background = 'transparent';
                  (e.target as HTMLElement).style.boxShadow = 'none';
                  (e.target as HTMLElement).style.border = '1px solid transparent';
                }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative p-3 rounded-full text-foreground/60 hover:text-foreground liquid-glass-subtle transition-all duration-400 cursor-pointer"
        >
          <ShoppingCart size={20} strokeWidth={1.5} />
          {cartCount > 0 && (
            <span
              className="absolute top-0 right-0 w-5 h-5 text-white text-[10px] font-bold rounded-full flex items-center justify-center liquid-glass-btn"
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
