import { Phone, Mail, MapPin, Clock, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="liquid-glass-footer py-16 mt-4">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        {/* Brand Info */}
        <div className="space-y-4">
          <h3 className="font-heading text-3xl font-light text-foreground">AJ Flower Shop</h3>
          <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto md:mx-0">
            Delivering the freshest, hand-picked blooms. Let us help you find the perfect arrangement for your loved ones.
          </p>
        </div>

        {/* Contact Info */}
        <div className="space-y-6 flex flex-col items-center md:items-start">
          <h4 className="font-heading text-xl font-medium text-foreground">Contact Us</h4>
          <div className="space-y-4 font-body text-sm text-muted-foreground">
            {[
              { Icon: Phone, text: "+91 98765 43210" },
              { Icon: Mail, text: "hello@ajflowershop.com" },
              { Icon: MapPin, text: "123 Floral Avenue, Bloom City" },
            ].map(({ Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center liquid-glass-tag">
                  <Icon size={14} className="text-[#8a4f58]" />
                </div>
                <span>{text}</span>
              </div>
            ))}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center liquid-glass-tag">
                <Instagram size={14} className="text-[#8a4f58]" />
              </div>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#8a4f58] transition-colors">
                @ajflowershop
              </a>
            </div>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="space-y-6 flex flex-col items-center md:items-start">
          <h4 className="font-heading text-xl font-medium text-foreground">Fast Delivery</h4>
          <div className="liquid-glass liquid-caustic rounded-[24px] p-6 text-center md:text-left w-full max-w-sm">
            <div className="flex items-center justify-center md:justify-start gap-3 text-foreground font-medium mb-2 relative z-[2]">
              <Clock size={20} className="text-[#C9A598]" />
              <span>Express Delivery</span>
            </div>
            <p className="font-body text-sm text-muted-foreground relative z-[2]">
              All confirmed orders are gently handled and guaranteed to be delivered within <strong className="text-[#8a4f58]">2-3 hours</strong>.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-16 pt-8 text-center font-body text-xs text-muted-foreground" style={{ borderTop: '1px solid rgba(212,184,173,0.2)' }}>
        &copy; {new Date().getFullYear()} AJ Flower Shop. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
