import { useState } from 'react';
import { ShoppingCart, Menu, X, Search, Phone, Mail, User } from 'lucide-react';

const Header = ()=> {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Products', href: '#products' },
    { name: 'Categories', href: '#categories' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-6 ">
              <a href="tel:+254700000000" className="flex items-center gap-2 hover:text-blue-400 transition">
                <Phone size={16} />
                <span className="hidden sm:inline">+254 700 000 000</span>
              </a>
              <a href="mailto:info@shelfstore.co.ke" className="flex items-center gap-2 hover:text-blue-400 transition">
                <Mail size={16} />
                <span className="hidden md:inline">info@shelfstore.co.ke</span>
              </a>
            </div>
            <div className="text-xs sm:text-sm">
              <span className="hidden sm:inline">Fast Delivery Across Kenya | </span>
              <span className="text-green-400">M-Pesa Payments Accepted</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#home" className="text-2xl font-bold text-slate-900 hover:text-blue-600 transition">
              <span className="text-blue-600">Shelving</span>Pro
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-700 hover:text-blue-600 font-medium transition duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search shelving units..."
                className="w-full px-4 py-2 pr-10 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Account */}
            <button className="hidden sm:flex items-center gap-2 text-slate-700 hover:text-blue-600 transition">
              <User size={22} />
              <span className="hidden lg:inline font-medium">Account</span>
            </button>

            {/* Cart */}
            <button className="relative flex items-center gap-2 text-slate-700 hover:text-blue-600 transition">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
              <span className="hidden lg:inline font-medium">Cart</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-slate-700 hover:text-blue-600 transition"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-4">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search shelving units..."
              className="w-full px-4 py-2 pr-10 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200">
          <nav className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-700 hover:text-blue-600 font-medium py-2 transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#account"
                className="text-slate-700 hover:text-blue-600 font-medium py-2 transition sm:hidden"
                onClick={() => setIsMenuOpen(false)}
              >
                My Account
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
export default Header;