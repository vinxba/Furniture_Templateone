import { ArrowRight, Truck, Shield, Palette, ChevronRight, Play, Star, Tag } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const sanctuaryCategories = [
  {
    name: 'Living',
    subtitle: 'Sophisticated Comfort',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop',
    span: 'col-span-1 row-span-2',
    tall: true,
  },
  {
    name: 'Bedroom',
    subtitle: 'Serene Retreats',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=300&fit=crop',
    span: 'col-span-1',
    tall: false,
  },
  {
    name: 'Dining',
    subtitle: 'Gather in Style',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400&h=300&fit=crop',
    span: 'col-span-1',
    tall: false,
  },
  {
    name: 'Office',
    subtitle: 'Command & Create',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&h=300&fit=crop',
    span: 'col-span-2',
    tall: false,
  },
];

const masterpieces = [
  {
    name: 'The Aurelius Lounge',
    description: 'Upholstered in rich Italian leather with a frame of solid Indonesian teak. A statement.',
    price: 42999,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop',
    badge: 'Best Seller',
    badgeColor: 'bg-amber',
  },
  {
    name: 'Verona Marble Suite',
    description: 'Carrara marble surfaces paired with brushed gold legs. Designed for the host.',
    price: 84500,
    originalPrice: 99000,
    image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=500&h=400&fit=crop',
    badge: 'New Arrival',
    badgeColor: 'bg-emerald',
  },
];

const features = [
  {
    icon: Truck,
    title: 'Complimentary Shipping',
    description: 'White-glove delivery to your doorstep across 80+ cities in India.',
  },
  {
    icon: Shield,
    title: 'Lifetime Assurance',
    description: 'Our pieces are heirlooms in the making, backed by our premium warranty.',
  },
  {
    icon: Palette,
    title: 'In-House Artistry',
    description: 'From forest to finish, our artisans curate every step of the creation.',
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden rounded-2xl mx-4 md:mx-12 mt-6">
        <img
          src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1400&h=700&fit=crop"
          alt="Luxury bedroom"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent" />
        <div className="relative z-10 flex flex-col justify-center h-full px-8 md:px-16 max-w-xl">
          <span className="text-xs font-body font-semibold tracking-widest uppercase text-emerald mb-3">
            EXCLUSIVE ACCESS
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-charcoal leading-[1.1] mb-2">
            Massive Price<br />Drop
          </h1>
          <h2 className="text-3xl md:text-5xl font-display italic text-gold mb-5">
            Fresh Finds July
          </h2>
          <p className="text-sm md:text-base text-charcoal/70 font-body mb-8 leading-relaxed max-w-md">
            Transform your sanctuary with our handcrafted Sheesham and Teak collections. Timeless luxury, now within reach.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('category')}
              className="bg-emerald text-white px-7 py-3 rounded-full text-sm font-body font-semibold hover:bg-emerald/90 transition-colors flex items-center gap-2"
            >
              Shop Now <ArrowRight className="w-4 h-4" />
            </button>
            <button className="border-2 border-charcoal text-charcoal px-7 py-3 rounded-full text-sm font-body font-semibold hover:bg-charcoal hover:text-white transition-colors">
              Explore Lookbook
            </button>
          </div>
        </div>
        <div className="absolute bottom-4 left-8 md:left-16 flex items-center gap-2 text-xs text-charcoal/60 font-body">
          <Tag className="w-3 h-3" />
          <span>Flat 15% Off on Handcrafted Premium Bedroom Collections.</span>
          <button className="text-emerald font-semibold underline">Apply</button>
        </div>
      </section>

      {/* Shop by Sanctuary */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-12 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-charcoal">
              Shop by Sanctuary
            </h2>
            <p className="text-sm text-muted-foreground font-body mt-1">
              Curated collections for every corner of your life
            </p>
          </div>
          <button
            onClick={() => onNavigate('category')}
            className="hidden md:flex items-center gap-1 text-sm font-body font-semibold text-emerald hover:underline"
          >
            View All Categories <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-2 gap-3 md:gap-4 h-[400px] md:h-[480px]">
          {sanctuaryCategories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => onNavigate('category')}
              className={`relative group overflow-hidden rounded-xl ${cat.span === 'col-span-1 row-span-2' ? 'row-span-2' : ''} ${cat.span === 'col-span-2' ? 'col-span-2' : ''}`}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-5">
                <span className="text-[10px] font-body font-semibold tracking-widest uppercase text-white/60">
                  {cat.name === 'Living' ? 'Artful Living' : cat.name}
                </span>
                <h3 className="text-xl md:text-2xl font-display font-semibold text-white">{cat.name}</h3>
                <p className="text-xs text-white/70 font-body">{cat.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Masterpieces of the Month */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-12 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-charcoal">
            Masterpieces of the Month
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {masterpieces.map((item) => (
            <div
              key={item.name}
              className="group bg-white rounded-2xl overflow-hidden shadow-emerald hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => onNavigate('product')}
            >
              <div className="relative h-[300px] md:h-[360px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className={`absolute top-4 left-4 ${item.badgeColor} text-white text-xs font-body font-semibold px-3 py-1 rounded-full`}>
                  {item.badge}
                </span>
              </div>
              <div className="p-6 md:p-8">
                <span className="text-[10px] font-body font-semibold tracking-widest uppercase text-gold">
                  {item.badge === 'Best Seller' ? 'PERMAFURNITURE' : 'DINING ESSENTIALS'}
                </span>
                <h3 className="text-xl md:text-2xl font-display font-semibold text-charcoal mt-1">{item.name}</h3>
                <p className="text-sm text-muted-foreground font-body mt-2 leading-relaxed">{item.description}</p>
                <div className="flex items-center justify-between mt-5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-display font-bold text-charcoal">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                    {item.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through font-body">
                        ₹{item.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                  <button className="w-10 h-10 rounded-full bg-emerald text-white flex items-center justify-center hover:bg-emerald/90 transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-12 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center p-8 rounded-2xl bg-white border border-border">
              <div className="w-14 h-14 rounded-full bg-emerald/10 flex items-center justify-center mx-auto mb-5">
                <feature.icon className="w-6 h-6 text-emerald" />
              </div>
              <h3 className="text-lg font-display font-semibold text-charcoal mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-12 py-12">
        <div className="bg-emerald rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl md:text-3xl font-display font-semibold text-white mb-2">
              Join the Inner Circle
            </h3>
            <p className="text-sm text-white/70 font-body">
              Subscribe for early access to limited-edition drops and luxury home styling insights.
            </p>
          </div>
          <div className="flex w-full md:w-auto gap-0">
            <input
              type="email"
              placeholder="Your elegant email address"
              className="bg-white/10 border border-white/20 text-white placeholder-white/50 rounded-l-full px-5 py-3 text-sm font-body w-full md:w-72 focus:outline-none focus:border-gold"
            />
            <button className="bg-gold text-charcoal px-6 py-3 rounded-r-full text-sm font-body font-semibold hover:bg-amber transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Testimonial Preview */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-12 py-16">
        <div className="text-center mb-12">
          <span className="text-xs font-body font-semibold tracking-widest uppercase text-emerald">
            THE HALL OF LOVE
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-charcoal mt-2">
            Trusted by 20 Lakh+ Happy Homes
          </h2>
          <div className="flex items-center justify-center gap-1 mt-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-5 h-5 text-amber fill-amber star-glow" />
            ))}
          </div>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="text-2xl font-display font-bold text-charcoal">4.9</span>
            <span className="text-lg text-muted-foreground font-display">/</span>
            <span className="text-lg text-muted-foreground font-display">5</span>
          </div>
          <p className="text-xs text-muted-foreground font-body">Global Satisfaction Score</p>
        </div>

        <button
          onClick={() => onNavigate('testimonials')}
          className="mx-auto flex items-center gap-2 bg-emerald text-white px-7 py-3 rounded-full text-sm font-body font-semibold hover:bg-emerald/90 transition-colors"
        >
          Share Your Story <ArrowRight className="w-4 h-4" />
        </button>

        {/* Featured Review Card */}
        <div className="mt-12 bg-white rounded-2xl overflow-hidden shadow-emerald max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-2/5 h-64 md:h-auto">
              <img
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop"
                alt="Customer home"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 text-amber fill-amber star-glow" />
                ))}
              </div>
              <p className="text-base font-display italic text-charcoal leading-relaxed mb-4">
                "The Sheesham wood finish is even more beautiful in person. It arrived on time, fully assembled, transforming your dining space into a haven of warmth and conversation."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald/20 flex items-center justify-center">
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
            <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-surface-dim transition-colors">
              <ChevronRight className="w-4 h-4 rotate-180" />
            </button>
            <button className="w-10 h-10 rounded-full bg-emerald text-white flex items-center justify-center hover:bg-emerald/90 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {[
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
          ].map((tour) => (
            <div key={tour.title} className="group relative rounded-2xl overflow-hidden h-[380px] cursor-pointer">
              <img
                src={tour.image}
                alt={tour.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute top-4 left-4 flex items-center gap-2">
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

      {/* Community CTA */}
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
              onClick={() => onNavigate('testimonials')}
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
