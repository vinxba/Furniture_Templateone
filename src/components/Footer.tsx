import { Facebook, Twitter, Instagram, Share2 } from 'lucide-react';

const footerLinks = {
  explore: [
    { label: 'Living Room', href: '#' },
    { label: 'Bedroom', href: '#' },
    { label: 'Dining Room', href: '#' },
    { label: 'Home Decor', href: '#' },
    { label: 'Office', href: '#' },
  ],
  support: [
    { label: 'Track Order', href: '#' },
    { label: 'Sheesham Wood Care', href: '#' },
    { label: 'Shipping Policy', href: '#' },
    { label: 'Help Center', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
  categories: [
    { label: 'Premium Sofas', href: '#' },
    { label: 'King Size Beds', href: '#' },
    { label: 'Dining Sets', href: '#' },
    { label: 'Home Decor', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          <div>
            <h2 className="text-3xl font-display font-bold italic text-white mb-4">LuxeLiving</h2>
            <p className="text-sm text-gray-400 font-body leading-relaxed mb-6">
              Crafting timeless elegance for modern homes since 2015. Our pieces blend traditional craftsmanship with contemporary design.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full border border-gray-600 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-gray-600 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-gray-600 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-gray-600 flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-body font-semibold tracking-widest uppercase text-gold mb-5">Explore</h3>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors font-body">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-body font-semibold tracking-widest uppercase text-gold mb-5">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors font-body">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-body font-semibold tracking-widest uppercase text-gold mb-5">Newsletter</h3>
            <p className="text-sm text-gray-400 font-body mb-4">
              Join our exclusive club for first access to new collections.
            </p>
            <div className="flex gap-0">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-transparent border border-gray-600 rounded-l-lg px-4 py-2.5 text-sm font-body text-white placeholder-gray-500 focus:outline-none focus:border-gold"
              />
              <button className="bg-gold text-charcoal px-5 py-2.5 rounded-r-lg text-sm font-body font-semibold hover:bg-amber transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700">
        <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-5 text-center">
          <p className="text-xs text-gray-500 font-body">
            © 2024 LuxeLiving Furniture. Crafted for Timeless Elegance. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
