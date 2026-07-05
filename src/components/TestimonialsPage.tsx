import { useState } from 'react';
import { Star, ArrowRight, ChevronRight, ChevronLeft, Play, Quote, Users, ArrowUpRight } from 'lucide-react';

interface TestimonialsPageProps {
  onNavigate: (page: string) => void;
}

const testimonials = [
  {
    name: 'Priyanka M.',
    location: 'Jaipur',
    text: "Dinner parties are so much better now. The table is sturdy and elegant!",
    rating: 5,
  },
  {
    name: 'Rajesh K.',
    location: 'Bangalore',
    text: "The purple velvet chair is the crown jewel of my library. Stunning!",
    rating: 5,
  },
  {
    name: 'Sarah L.',
    location: 'Chennai',
    text: "Absolutely love the upholstered finish. It's timeless and so easy to maintain.",
    rating: 5,
  },
  {
    name: 'Meera Iyer',
    location: 'Delhi',
    text: "The quality of Sheesham wood is impeccable. It's rare to find such craftsmanship online. The delivery was white-glove level. Installation team was very professional.",
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    location: 'Hyderabad',
    text: "The modular kitchen install was fantastic. From planning to execution, Stellar all the way!",
    rating: 5,
  },
];

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=250&fit=crop', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop', span: 'col-span-1 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300&h=250&fit=crop', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=300&h=250&fit=crop', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&h=250&fit=crop', span: 'col-span-1 row-span-1' },
  { src: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=300&h=300&fit=crop', span: 'col-span-1 row-span-1' },
];

const tours = [
  {
    title: "Inside Sarah's Cozy Modern Home Tour",
    subtitle: 'HomeTour',
    location: 'Vasant Kunj, New Delhi',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=500&fit=crop',
    tag: 'LuxeLiving Experience',
  },
  {
    title: "Priya's Family: A Morning Moment",
    subtitle: 'LuxeLiving',
    location: 'Juhu, Mumbai',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=500&fit=crop',
    tag: 'Customer Stories & Testimonials',
  },
  {
    title: 'The Creative Workspace',
    subtitle: 'LuxeLiving',
    location: 'Koramangala, Bangalore',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=500&fit=crop',
    tag: 'Designed for Focus',
  },
];

export default function TestimonialsPage({ onNavigate }: TestimonialsPageProps) {
  const [currentTour, setCurrentTour] = useState(0);

  return (
    <div>
      {/* Trust Stats Hero */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-12 py-16 text-center">
        <span className="text-xs font-body font-semibold tracking-widest uppercase text-emerald">
          THE HALL OF LOVE
        </span>
        <h1 className="text-4xl md:text-6xl font-display font-bold text-charcoal mt-3 mb-4">
          Trusted by 20 Lakh+<br />
          <span className="text-emerald italic">Happy Homes</span>
        </h1>
        <div className="flex items-center justify-center gap-0.5 mb-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} className="w-6 h-6 text-amber fill-amber star-glow" />
          ))}
        </div>
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="text-3xl font-display font-bold text-charcoal">4.9</span>
          <span className="text-xl text-muted-foreground font-display">/</span>
          <span className="text-xl text-muted-foreground font-display">5</span>
        </div>
        <p className="text-sm text-muted-foreground font-body mb-8">Global Satisfaction Score</p>
        <button className="bg-emerald text-white px-8 py-3 rounded-full text-sm font-body font-semibold flex items-center gap-2 mx-auto hover:bg-emerald/90 transition-colors">
          Share Your Story <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Featured Testimonial */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-12 pb-16">
        <div className="bg-white rounded-2xl overflow-hidden shadow-emerald max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-2/5 h-64 md:h-auto relative">
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop"
                alt="Customer home"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 p-8 md:p-10 flex flex-col justify-center relative">
              <Quote className="absolute top-4 right-6 w-16 h-16 text-gold/10" />
              <div className="flex items-center gap-0.5 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 text-amber fill-amber star-glow" />
                ))}
              </div>
              <p className="text-lg font-display italic text-charcoal leading-relaxed mb-5 relative z-10">
                "The Sheesham wood finish is even more beautiful in person. It arrived on time, fully assembled, transforming your dining space into a haven of warmth and conversation."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald/20 flex items-center justify-center">
                  <span className="text-sm font-body font-bold text-emerald">AS</span>
                </div>
                <div>
                  <p className="text-sm font-body font-semibold text-charcoal">Ananya Sharma</p>
                  <p className="text-xs text-muted-foreground font-body">Bangalore, Karnataka</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Real Homes Gallery */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-12 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-charcoal">
            The Real Homes Gallery
          </h2>
          <p className="text-sm text-muted-foreground font-body mt-2">
            Curated moments of elegance from across India
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[180px] md:auto-rows-[200px]">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`rounded-xl overflow-hidden relative group cursor-pointer ${img.span}`}
            >
              <img
                src={img.src}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </div>
          ))}
        </div>

        {/* Community CTA Card */}
        <div className="mt-6 bg-emerald rounded-2xl p-8 md:p-10 max-w-md mx-auto text-center">
          <h3 className="text-2xl font-display font-semibold text-white mb-2">
            Join our Community
          </h3>
          <p className="text-sm text-white/70 font-body mb-5">
            Experience the LuxeLiving HomeVibe. Every piece tells a story, and yours is next.
          </p>
          <button
            onClick={() => onNavigate('home')}
            className="text-gold text-sm font-body font-semibold flex items-center gap-1 mx-auto hover:underline"
          >
            View All 2000+ Stories <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Scattered Testimonials */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {testimonials.slice(0, 2).map((t) => (
            <div key={t.name} className="bg-white border border-border rounded-xl p-6">
              <div className="flex items-center gap-0.5 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-amber fill-amber star-glow" />
                ))}
              </div>
              <p className="text-sm font-display italic text-charcoal leading-relaxed mb-3">"{t.text}"</p>
              <p className="text-xs text-muted-foreground font-body">— {t.name}, {t.location}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cinematic Home Tours */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-12 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-charcoal">
              Cinematic Home Tours
            </h2>
            <p className="text-sm text-muted-foreground font-body mt-1">
              Step inside the most beautiful homes across the country
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentTour(Math.max(0, currentTour - 1))}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-surface-dim transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentTour(Math.min(tours.length - 1, currentTour + 1))}
              className="w-10 h-10 rounded-full bg-emerald text-white flex items-center justify-center hover:bg-emerald/90 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {tours.map((tour) => (
            <div key={tour.title} className="group relative rounded-2xl overflow-hidden h-[380px] cursor-pointer">
              <img
                src={tour.image}
                alt={tour.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="text-[10px] font-body font-semibold tracking-wider uppercase bg-white/90 text-charcoal px-2.5 py-1 rounded-full">
                  {tour.tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Play className="w-8 h-8 text-white/90 fill-white/90" />
                </div>
                <h3 className="text-lg font-display font-semibold text-white">{tour.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-white/70 font-body">{tour.subtitle}</span>
                  <span className="text-xs text-white/50">|</span>
                  <span className="text-xs text-white/70 font-body">{tour.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-12 py-12">
        <div className="bg-emerald rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-display font-semibold text-white mb-2">
            Inspired by these stories?
          </h3>
          <p className="text-sm text-white/70 font-body mb-6 max-w-lg mx-auto">
            Join the LuxeLiving family and share your interior journey with us. Selected stories win exclusive home décor rewards!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button className="bg-gold text-charcoal px-7 py-3 rounded-full text-sm font-body font-semibold hover:bg-amber transition-colors">
              Share Your Story
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="border-2 border-white/40 text-white px-7 py-3 rounded-full text-sm font-body font-semibold hover:bg-white/10 transition-colors"
            >
              Visit Our Stories
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
