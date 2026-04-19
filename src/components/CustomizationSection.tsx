import { useState } from "react";
import { Check } from "lucide-react";

const CustomizationSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !details.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName("");
      setDetails("");
    }, 5000);
  };
  return (
    <section className="py-24 relative overflow-hidden" id="custom">
      {/* Ambient decorative blobs */}
      <div className="ambient-orb" style={{ width: 250, height: 250, top: '-5%', right: '-3%', background: 'rgba(212,176,173,0.06)', animationDelay: '2s' }} />
      
      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="font-body text-sm font-medium tracking-wider uppercase text-[#C9A598]">Make it Yours</span>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground leading-tight">
              Custom Arrangements
            </h2>
            <p className="font-body text-base text-muted-foreground leading-relaxed">
              Looking for something completely unique? Tell us about your vision, preferred colors, and special occasions. Our expert florists will hand-craft a bespoke bouquet just for you.
            </p>
          </div>
          
          <form className="liquid-glass-strong liquid-caustic rounded-[24px] p-8 space-y-5" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center space-y-4 py-8 relative z-[2]">
                <div className="w-16 h-16 liquid-glass-btn rounded-full flex items-center justify-center text-white mb-2">
                  <Check size={32} />
                </div>
                <h3 className="font-heading text-2xl text-foreground">We will customize it for you!</h3>
                <p className="font-body text-sm text-muted-foreground">Thank you, {name}. Our expert florists will carefully craft your unique bouquet.</p>
              </div>
            ) : (
              <div className="relative z-[2] space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none text-foreground block">Your Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe" 
                    className="liquid-glass-input flex h-12 w-full rounded-xl px-4 py-2 text-sm" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium leading-none text-foreground block">Occasion & Ideas</label>
                  <textarea 
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="I'd like a bright, summery bouquet for a birthday..." 
                    className="liquid-glass-input flex min-h-[120px] w-full rounded-xl px-4 py-3 text-sm resize-none" 
                  />
                </div>
                <button 
                  type="submit"
                  disabled={!name.trim() || !details.trim()}
                  className="w-full py-4 liquid-glass-btn liquid-caustic rounded-xl font-body uppercase text-sm font-medium disabled:opacity-50"
                >
                  <span className="relative z-[2]">Request Custom Build</span>
                </button>
              </div>
            )}
          </form>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div className="space-y-5 mt-12">
            <div className="liquid-glass rounded-[24px] p-2 hover:-translate-y-1 transition-all duration-500">
              <img src="/custom-red-rose.png" alt="Red Rose Bouquet in Black Cover" className="rounded-[18px] object-cover h-64 w-full" />
            </div>
            <div className="liquid-glass rounded-[24px] p-2 hover:-translate-y-1 transition-all duration-500">
              <img src="/custom-gift-box.png" alt="Elegant floral gift box" className="rounded-[18px] object-cover h-48 w-full" />
            </div>
          </div>
          <div className="space-y-5">
            <div className="liquid-glass rounded-[24px] p-2 hover:-translate-y-1 transition-all duration-500">
              <img src="/custom-teddy.png" alt="Teddy bear with flower bouquet" className="rounded-[18px] object-cover h-56 w-full" />
            </div>
            <div className="liquid-glass rounded-[24px] p-2 hover:-translate-y-1 transition-all duration-500">
              <img src="/custom-photo-bouquet.png" alt="Flower bouquet with photos" className="rounded-[18px] object-cover h-64 w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomizationSection;
