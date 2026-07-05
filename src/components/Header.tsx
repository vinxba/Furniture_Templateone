import { useState } from 'react';
import { Search, Heart, ShoppingCart, Sun, Moon, Menu, X } from 'lucide-react';
import { cn } from '@/lib/cn';

const navLinks = [
  { label: 'Living', href: 'living' },
  { label: 'Bedroom', href: 'bedroom' },
  { label: 'Dining', href: 'dining' },
  { label: 'Office', href: 'office' },
  { label: 'Decor', href: 'decor' },
  { label: 'Sale', href: 'sale', highlight: true },
];

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

export default function Header({ currentPage, onNavigate, darkMode, onToggleDark }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-border">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12 h-16 md:h-20 flex items-center justify-between gap-4">
        <button
          onClick={() => onNavigate('home')}
          className="flex-shrink-0"
        >
          <h1 className="text-2xl md:text-3xl font-display font-bold text-emerald italic tracking-tight">
            LuxeLiving
          </h1>
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => onNavigate(link.href === 'sale' ? 'category' : 'category')}
              className={cn(
                'text-sm font-body font-semibold tracking-wide transition-colors hover:text-emerald',
                currentPage === link.href
                  ? 'text-emerald border-b-2 border-emerald pb-0.5'
                  : link.highlight
                    ? 'text-amber'
                    : 'text-charcoal'
              )}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          {searchOpen ? (
            <div className="flex items-center gap-2 bg-surface-dim rounded-full px-3 py-1.5">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search elegance..."
                className="bg-transparent text-sm outline-none w-32 md:w-48 font-body"
              />
              <button onClick={() => setSearchOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden md:flex items-center gap-2 bg-surface-dim rounded-full px-4 py-2 text-sm text-muted-foreground font-body hover:bg-border transition-colors"
            >
              <Search className="w-4 h-4" />
              Search elegance...
            </button>
          )}

          <button className="p-2 hover:bg-surface-dim rounded-full transition-colors md:hidden" onClick={() => setSearchOpen(true)}>
            <Search className="w-5 h-5" />
          </button>

          <button className="p-2 hover:bg-surface-dim rounded-full transition-colors">
            <Heart className="w-5 h-5" />
          </button>

          <button className="p-2 hover:bg-surface-dim rounded-full transition-colors relative">
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-amber text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              2
            </span>
          </button>

          <button
            onClick={onToggleDark}
            className="p-2 hover:bg-surface-dim rounded-full transition-colors hidden md:flex"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-amber" />
            ) : (
              <Moon className="w-5 h-5 text-gold" />
            )}
          </button>

          <button
            className="p-2 hover:bg-surface-dim rounded-full transition-colors md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-white px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => {
                onNavigate(link.href === 'sale' ? 'category' : 'category');
                setMobileMenuOpen(false);
              }}
              className={cn(
                'block w-full text-left px-3 py-2.5 rounded-lg text-sm font-body font-semibold transition-colors',
                link.highlight
                  ? 'text-amber hover:bg-amber/10'
                  : 'text-charcoal hover:bg-surface-dim'
              )}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={onToggleDark}
            className="flex items-center gap-2 px-3 py-2.5 text-sm font-body font-semibold text-charcoal"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber" /> : <Moon className="w-4 h-4" />}
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      )}
    </header>
  );
}
