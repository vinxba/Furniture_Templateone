import { useState } from 'react';
import { ChevronRight, Star, Truck, ShoppingCart, MessageCircle, ChevronDown, Leaf, Eye } from 'lucide-react';
import { cn } from '@/lib/cn';

interface ProductPageProps {
  onNavigate: (page: string) => void;
}

const thumbnails = [
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100&h=100&fit=crop',
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=100&h=100&fit=crop',
];

const mainImages = [
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop',
];

const woodFinishes = [
  { name: 'Columbian Walnut', hex: '#5C3A1E' },
  { name: 'Honey Oak', hex: '#C08A3E' },
  { name: 'Dark Mahogany', hex: '#3D1F12' },
];

const frequentlyBoughtTogether = [
  {
    name: 'Kesarth Nightstand',
    price: 8499,
    image: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=300&h=300&fit=crop',
  },
  {
    name: 'Ortho Zen Mattress',
    price: 18999,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=300&h=300&fit=crop',
    tag: 'SAVE UP TO 35%',
  },
  {
    name: 'Lumina Floor Lamp',
    price: 4299,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057ab788?w=300&h=300&fit=crop',
  },
];

const bundleTotal = frequentlyBoughtTogether.reduce((sum, item) => sum + item.price, 0);

export default function ProductPage({ onNavigate }: ProductPageProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('King Size');
  const [selectedFinish, setSelectedFinish] = useState(0);
  const [specsOpen, setSpecsOpen] = useState(true);
  const [pincode, setPincode] = useState('');

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-body text-muted-foreground mb-8">
        <button onClick={() => onNavigate('home')} className="hover:text-emerald transition-colors">HOME</button>
        <ChevronRight className="w-3 h-3" />
        <button onClick={() => onNavigate('category')} className="hover:text-emerald transition-colors">BEDROOM</button>
        <ChevronRight className="w-3 h-3" />
        <span className="text-charcoal font-semibold">BEDS</span>
        <ChevronRight className="w-3 h-3" />
        <span className="text-charcoal font-semibold">KESARTH LUXE FABRIC BED</span>
      </nav>

      {/* Product Section */}
      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        {/* Image Gallery */}
        <div>
          <div className="relative rounded-2xl overflow-hidden bg-surface-dim mb-4">
            <img
              src={mainImages[selectedImage]}
              alt="Kesarth Luxe Fabric Bed"
              className="w-full h-[400px] md:h-[520px] object-cover"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-emerald text-white text-[10px] font-body font-semibold px-3 py-1 rounded-full">
                PREMIUM CHOICE
              </span>
              <span className="bg-gold text-charcoal text-[10px] font-body font-semibold px-3 py-1 rounded-full">
                BEST SELLER
              </span>
            </div>
            <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm text-charcoal text-xs font-body font-semibold px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white transition-colors">
              <Eye className="w-4 h-4" /> View 360°
            </button>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {thumbnails.map((thumb, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={cn(
                  'flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-colors',
                  selectedImage === i ? 'border-emerald' : 'border-transparent hover:border-border'
                )}
              >
                <img src={thumb} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4 h-4 text-amber fill-amber star-glow" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground font-body">(128 Reviews)</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-display font-semibold text-charcoal mb-2">
            Kesarth Luxe Fabric Bed
          </h1>
          <p className="text-sm text-muted-foreground font-body leading-relaxed mb-6">
            Elevate your sanctuary with the timeless elegance of Sheesham wood and vibrant floral upholstery.
          </p>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-display font-bold text-charcoal">₹54,999</span>
            <span className="text-lg text-muted-foreground line-through font-body">₹78,000</span>
            <span className="bg-amber/10 text-amber text-xs font-body font-semibold px-2.5 py-1 rounded-full">30% OFF</span>
          </div>

          {/* Select Size */}
          <div className="mb-6">
            <h4 className="text-xs font-body font-semibold tracking-widest uppercase text-charcoal mb-3">SELECT SIZE</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: 'King Size', dimensions: '78 x 72 inches' },
                { name: 'Queen Size', dimensions: '78 x 60 inches' },
              ].map((size) => (
                <button
                  key={size.name}
                  onClick={() => setSelectedSize(size.name)}
                  className={cn(
                    'p-4 rounded-xl border-2 text-left transition-colors',
                    selectedSize === size.name
                      ? 'border-emerald bg-emerald/5'
                      : 'border-border hover:border-emerald/50'
                  )}
                >
                  <span className="text-sm font-body font-semibold text-charcoal block">{size.name}</span>
                  <span className="text-xs text-muted-foreground font-body">{size.dimensions}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Wood Finish */}
          <div className="mb-6">
            <h4 className="text-xs font-body font-semibold tracking-widest uppercase text-charcoal mb-3">WOOD FINISH</h4>
            <div className="flex gap-3">
              {woodFinishes.map((finish, i) => (
                <button
                  key={finish.name}
                  onClick={() => setSelectedFinish(i)}
                  className={cn(
                    'w-10 h-10 rounded-full border-2 transition-all',
                    selectedFinish === i
                      ? 'border-emerald ring-2 ring-emerald/30 scale-110'
                      : 'border-transparent hover:scale-105'
                  )}
                  style={{ backgroundColor: finish.hex }}
                  title={finish.name}
                />
              ))}
            </div>
          </div>

          {/* Check Delivery */}
          <div className="bg-surface-dim rounded-xl p-5 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Truck className="w-4 h-4 text-charcoal" />
              <h4 className="text-xs font-body font-semibold tracking-widest uppercase text-charcoal">CHECK DELIVERY</h4>
            </div>
            <div className="flex gap-2">
              <input
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter Pincode"
                className="flex-1 bg-white border border-border rounded-lg px-4 py-2.5 text-sm font-body text-charcoal placeholder-muted-foreground focus:outline-none focus:border-emerald"
              />
              <button className="bg-emerald text-white px-5 py-2.5 rounded-lg text-sm font-body font-semibold hover:bg-emerald/90 transition-colors">
                CHECK
              </button>
            </div>
            <p className="text-xs text-muted-foreground font-body mt-2">
              Delivery within 10-15 business days • Free Assembly included
            </p>
          </div>

          {/* Add to Cart */}
          <div className="flex gap-3 mb-6">
            <button className="flex-1 bg-emerald text-white py-3.5 rounded-full text-sm font-body font-semibold flex items-center justify-center gap-2 hover:bg-emerald/90 transition-colors">
              <ShoppingCart className="w-4 h-4" /> Add to Cart
            </button>
            <button className="w-12 h-12 rounded-full bg-emerald/10 text-emerald flex items-center justify-center hover:bg-emerald/20 transition-colors">
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>

          {/* Technical Specifications */}
          <div className="border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => setSpecsOpen(!specsOpen)}
              className="w-full flex items-center justify-between p-4 hover:bg-surface-dim transition-colors"
            >
              <span className="text-sm font-body font-semibold text-charcoal">Technical Specifications</span>
              <ChevronDown className={cn('w-4 h-4 text-muted-foreground transition-transform', specsOpen && 'rotate-180')} />
            </button>
            {specsOpen && (
              <div className="px-4 pb-4 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] font-body font-semibold tracking-widest uppercase text-muted-foreground">MATERIAL</span>
                  <p className="text-sm font-body text-charcoal mt-0.5">Premium Sheesham Wood</p>
                </div>
                <div>
                  <span className="text-[10px] font-body font-semibold tracking-widest uppercase text-muted-foreground">FINISH</span>
                  <p className="text-sm font-body text-charcoal mt-0.5">Columbian Walnut</p>
                </div>
                <div>
                  <span className="text-[10px] font-body font-semibold tracking-widest uppercase text-muted-foreground">WARRANTY</span>
                  <p className="text-sm font-body text-charcoal mt-0.5">36 Months Manufacturer</p>
                </div>
                <div>
                  <span className="text-[10px] font-body font-semibold tracking-widest uppercase text-muted-foreground">STORAGE</span>
                  <p className="text-sm font-body text-charcoal mt-0.5">Manual Box Storage</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Craftsmanship Section */}
      <section className="mt-16 grid md:grid-cols-5 gap-6">
        <div className="md:col-span-3 bg-surface-dim rounded-2xl p-8 md:p-12">
          <span className="text-[10px] font-body font-semibold tracking-widest uppercase text-gold">CRAFTSMANSHIP</span>
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-charcoal mt-2 mb-5">
            Designed for Timeless Comfort
          </h2>
          <p className="text-sm text-muted-foreground font-body leading-relaxed">
            The Kesarth Luxe Fabric Bed is more than just a piece of furniture; it's a testament to refined living. Handcrafted from the finest Grade-A Sheesham wood, every joint is secured with architectural precision. The headboard features a curated selection of floral upholstery that brings a vibrant, botanical energy into your bedroom, balanced by the deep, warm tones of our signature Walnut finish.
          </p>
        </div>
        <div className="md:col-span-2 bg-emerald rounded-2xl p-8 md:p-10 flex flex-col justify-center items-center text-center">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-5">
            <Leaf className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-display font-semibold text-white mb-3">Eco-Friendly Sourcing</h3>
          <p className="text-sm text-white/80 font-body leading-relaxed">
            Our wood is sourced from sustainably managed plantations, ensuring beauty that doesn't cost the Earth.
          </p>
        </div>
      </section>

      {/* Frequently Bought Together */}
      <section className="mt-16 mb-12">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-charcoal">
            Frequently Bought Together
          </h2>
          <button className="hidden md:flex items-center gap-1 text-sm font-body font-semibold text-emerald hover:underline">
            Bundle & Save 15% <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {frequentlyBoughtTogether.map((item) => (
            <div key={item.name} className="bg-white border border-border rounded-2xl overflow-hidden group">
              <div className="relative h-44 md:h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.tag && (
                  <span className="absolute top-3 left-3 bg-amber text-white text-[10px] font-body font-semibold px-2.5 py-1 rounded-full">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="p-4">
                <h4 className="text-sm font-display font-semibold text-charcoal mb-1">{item.name}</h4>
                <p className="text-sm font-body font-semibold text-charcoal">₹{item.price.toLocaleString('en-IN')}</p>
              </div>
            </div>
          ))}

          {/* Bundle Card */}
          <div className="bg-emerald rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-display font-semibold text-white mb-2">The Complete Look</h3>
              <p className="text-sm text-white/70 font-body">
                Add all recommended items to your sanctuary.
              </p>
            </div>
            <div>
              <span className="text-[10px] font-body font-semibold tracking-widest uppercase text-white/50">BUNDLE PRICE</span>
              <p className="text-2xl font-display font-bold text-gold mt-1">
                ₹{bundleTotal.toLocaleString('en-IN')}
              </p>
              <button className="w-full bg-gold text-charcoal py-2.5 rounded-full text-sm font-body font-semibold mt-4 hover:bg-amber transition-colors">
                Buy All Items
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
