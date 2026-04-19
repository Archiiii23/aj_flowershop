import { Flower2, Truck, Camera } from "lucide-react";

const features = [
  {
    icon: Flower2,
    title: "15 Branches",
    description: "15 branches in the city",
  },
  {
    icon: Truck,
    title: "Fast Shipping",
    description: "Fast shipping within an hour",
  },
  {
    icon: Camera,
    title: "Preview Photo",
    description: "Preview photo before delivery",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 relative" id="contact">
      <div className="container mx-auto px-6">
        <h2 className="font-heading text-4xl md:text-5xl font-light text-center text-foreground mb-16">
          Why Choose Us?
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="liquid-glass-strong liquid-caustic rounded-3xl p-8 text-center hover:-translate-y-2 transition-all duration-500"
            >
              <div
                className="w-14 h-14 mx-auto mb-5 rounded-full liquid-glass flex items-center justify-center relative z-[2]"
              >
                <feature.icon size={24} strokeWidth={1.5} className="text-[#8a4f58]" />
              </div>
              <h3 className="font-heading text-lg mb-2 text-foreground relative z-[2]">{feature.title}</h3>
              <p className="font-body text-sm text-muted-foreground relative z-[2]">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
