import { useState } from 'react';
import { Heart, ShoppingCart, ChevronRight, ChevronDown, ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/cn';

interface CategoryPageProps {
  onNavigate: (page: string) => void;
}

const products = [
  {
    id: 1,
    name: 'The Serenity Sofa',
    rating: 4.9,
    description: 'Handcrafted Sheesham wood frame with premium...',
    price: 34999,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
    badge: 'Best Seller',
    badgeColor: 'bg-amber',
    freeDelivery: true,
  },
  {
    id: 2,
    name: 'Verona Lounge',
    rating: 4.8,
    description: 'Contoured design with fluted fabric detailing and elegant...',
    price: 42500,
    image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&h=300&fit=crop',
    badge: 'New Arrival',
    badgeColor: 'bg-emerald',
    freeDelivery: true,
  },
  {
    id: 3,
    name: 'Royal Amethyst Armchair',
    rating: 5.0,
    description: 'Deep lavender velvet with ergonomic support and...',
    price: 18900,
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=300&fit=crop',
    badge: 'Limited Edition',
    badgeColor: 'bg-gold',
    freeDelivery: true,
  },
  {
    id: 4,
    name: 'Modular Cloud',
    rating: 4.7,
    description: 'Configure your space with this ultra-plush modular...',
    price: 58000,
    image: 'https://images.unsplash.com/photo-1550254478-ead40cc54513?w=400&h=300&fit=crop',
    badge: null,
    badgeColor: '',
    freeDelivery: true,
  },
  {
    id: 5,
    name: 'Emerald Velvet Chesterfield',
    rating: 4.9,
    description: 'Classic deep-button tufting meets modern emerald velvet...',
    price: 67500,
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=300&fit=crop',
    badge: 'Best Seller',
    badgeColor: 'bg-amber',
    freeDelivery: true,
  },
  {
    id: 6,
    name: 'Oslo Recliner',
    rating: 4.6,
    description: 'Scandinavian-inspired recliner with premium leather...',
    price: 45900,
    image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop',
    badge: 'New Arrival',
    badgeColor: 'bg-emerald',
    freeDelivery: true,
  },
];

const priceRanges = [
  { label: 'Below ₹20,000', checked: false },
  { label: '₹20,000 - ₹50,000', checked: false },
  { label: 'Above ₹50,000', checked: false },
];

const materials = [
  { label: 'Sheesham Wood', checked: false },
  { label: 'Teak Wood', checked: false },
  { label: 'Velvet Upholstery', checked: false },
  { label: 'Cotton Fabric', checked: false },
];

const colors = [
  { name: 'Gold', hex: '#D4AF37' },
  { name: 'Emerald', hex: '#064E3B' },
  { name: 'Walnut', hex: '#7C3A1E' },
  { name: 'Silver', hex: '#C0C0C0' },
  { name: 'Charcoal', hex: '#374151' },
  { name: 'Amethyst', hex: '#7C3AED' },
];

export default function CategoryPage({ onNavigate }: CategoryPageProps) {
  const [sortBy, setSortBy] = useState('Popularity');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const toggleFilter = (value: string, list: string[], setter: (v: string[]) => void) => {
    setter(
      list.includes(value)
        ? list.filter((v) => v !== value)
        : [...list, value]
    );
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-body text-muted-foreground mb-8">
        <button onClick={() => onNavigate('home')} className="hover:text-emerald transition-colors">Home</button>
        <ChevronRight className="w-3 h-3" />
        <button onClick={() => onNavigate('category')} className="hover:text-emerald transition-colors">Living Room</button>
        <ChevronRight className="w-3 h-3" />
        <span className="text-charcoal font-semibold">Sofas</span>
      </nav>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className="hidden md:block w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-8">
            <div>
              <h3 className="text-xl font-display font-semibold text-charcoal mb-4">Filters</h3>
            </div>

            {/* Price Range */}
            <div>
              <h4 className="text-xs font-body font-semibold tracking-widest uppercase text-charcoal mb-3">PRICE RANGE</h4>
              <div className="space-y-2.5">
                {priceRanges.map((range) => (
                  <label key={range.label} className="flex items-center gap-2.5 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedPriceRange.includes(range.label)}
                      onChange={() => toggleFilter(range.label, selectedPriceRange, setSelectedPriceRange)}
                      className="w-4 h-4 rounded border-border text-emerald focus:ring-emerald accent-emerald"
                    />
                    <span className="text-sm text-charcoal/80 font-body group-hover:text-charcoal transition-colors">{range.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Material */}
            <div>
              <h4 className="text-xs font-body font-semibold tracking-widest uppercase text-charcoal mb-3">MATERIAL</h4>
              <div className="space-y-2.5">
                {materials.map((mat) => (
                  <label key={mat.label} className="flex items-center gap-2.5 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedMaterials.includes(mat.label)}
                      onChange={() => toggleFilter(mat.label, selectedMaterials, setSelectedMaterials)}
                      className="w-4 h-4 rounded border-border text-emerald focus:ring-emerald accent-emerald"
                    />
                    <span className="text-sm text-charcoal/80 font-body group-hover:text-charcoal transition-colors">{mat.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Primary Color */}
            <div>
              <h4 className="text-xs font-body font-semibold tracking-widest uppercase text-charcoal mb-3">PRIMARY COLOR</h4>
              <div className="flex flex-wrap gap-2.5">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => toggleFilter(color.name, selectedColors, setSelectedColors)}
                    className={cn(
                      'w-8 h-8 rounded-full border-2 transition-all',
                      selectedColors.includes(color.name)
                        ? 'border-emerald ring-2 ring-emerald/30 scale-110'
                        : 'border-transparent hover:scale-105'
                    )}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Discount */}
            <div>
              <h4 className="text-xs font-body font-semibold tracking-widest uppercase text-charcoal mb-3">DISCOUNT</h4>
              <div className="relative">
                <select className="w-full appearance-none bg-white border border-border rounded-lg px-4 py-2.5 text-sm font-body text-charcoal pr-10 focus:outline-none focus:border-emerald">
                  <option>10% or more</option>
                  <option>20% or more</option>
                  <option>30% or more</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-end justify-between mb-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold">
                <span className="text-charcoal">Luxury </span>
                <span className="text-emerald italic">Sofas</span>
              </h1>
              <p className="text-sm text-muted-foreground font-body mt-1">
                Discover timeless elegance and artisan craftsmanship for your home.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <span className="text-sm text-muted-foreground font-body">Sort By:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white border border-border rounded-lg px-4 py-2 text-sm font-body text-charcoal pr-10 focus:outline-none focus:border-emerald"
                >
                  <option>Popularity</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                  <option>Rating</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden border border-border hover:shadow-emerald transition-shadow group cursor-pointer"
                onClick={() => onNavigate('product')}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className={cn(
                      'absolute top-3 left-3 text-white text-[10px] font-body font-semibold px-2.5 py-1 rounded-full',
                      product.badgeColor
                    )}>
                      {product.badge}
                    </span>
                  )}
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <Heart className="w-4 h-4 text-charcoal" />
                  </button>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-display font-semibold text-charcoal">{product.name}</h3>
                    <span className="flex items-center gap-1 text-xs font-body text-amber font-semibold">
                      ★ {product.rating}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground font-body mb-3 leading-relaxed">{product.description}</p>
                  <p className="text-sm font-body text-charcoal mb-3">
                    Starting from <span className="font-semibold text-emerald">₹{product.price.toLocaleString('en-IN')}</span>
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-body text-emerald flex items-center gap-1">
                      <Truck className="w-3 h-3" /> Free Delivery
                    </span>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="bg-emerald text-white px-4 py-2 rounded-full text-xs font-body font-semibold flex items-center gap-1.5 hover:bg-emerald/90 transition-colors"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-12">
            <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-surface-dim transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center text-sm font-body font-semibold transition-colors',
                  currentPage === page
                    ? 'bg-emerald text-white'
                    : 'border border-border hover:bg-surface-dim text-charcoal'
                )}
              >
                {page}
              </button>
            ))}
            <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-surface-dim transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Truck(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </svg>
  );
}
