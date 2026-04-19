import { Star, Quote } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Sarah Jenkins",
    date: "2 weeks ago",
    text: "The most beautiful bouquet I've ever received! The pastel colors were so vibrant and the flowers lasted for almost two weeks. Absolutely amazing service.",
    rating: 5,
  },
  {
    id: 2,
    name: "Emily R.",
    date: "1 month ago",
    text: "AJ Flower Shop is my go-to for every occasion. They hand-select the freshest blooms and their delivery is always on time. My mother loved her birthday arrangement!",
    rating: 5,
  },
  {
    id: 3,
    name: "Michael T.",
    date: "3 months ago",
    text: "Great selection and incredibly polite staff. The presentation with the custom white-framed packaging is top notch. Highly recommended.",
    rating: 5,
  },
];

const ReviewSection = () => {
  return (
    <section className="py-24 relative" id="reviews">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
            Customer Love
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex text-[#D4A0A0]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={28} fill="currentColor" className="drop-shadow-sm" strokeWidth={1} />
              ))}
            </div>
            <span className="font-heading text-3xl font-medium text-foreground">
              4.9<span className="text-muted-foreground text-xl font-light">/5</span>
            </span>
          </div>
          <p className="font-body text-sm text-muted-foreground tracking-wide">
             Based on over 500+ blooming reviews
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="liquid-glass-strong liquid-refraction p-8 rounded-[24px] relative flex flex-col space-y-6 hover:-translate-y-2 transition-all duration-500 ease-out"
            >
              <Quote className="absolute top-6 right-8 text-[#D4B8AD]/20 w-12 h-12 -z-0" />
              
              <div className="flex text-[#D4A0A0] z-10 relative">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={1} />
                ))}
              </div>

              <p className="font-body text-sm text-foreground/75 leading-loose flex-grow z-10 relative">
                "{review.text}"
              </p>

              <div className="flex items-center justify-between pt-4 z-10 relative" style={{ borderTop: '1px solid rgba(212,184,173,0.2)' }}>
                <span className="font-heading text-xl font-medium text-foreground">
                  {review.name}
                </span>
                <span className="font-body text-xs liquid-glass-tag px-3 py-1 rounded-full text-[#8a4f58] font-medium">
                  {review.date}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ReviewSection;
