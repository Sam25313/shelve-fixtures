import React, { useState, useEffect } from 'react';
import { ShoppingCart, ArrowRight, Store, Package, Award } from 'lucide-react';

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    { icon: Store, text: 'Commercial Grade' },
    { icon: Package, text: 'Quick Delivery' },
    { icon: Award, text: 'Quality Assured' }
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl"
          style={{ transform: `translateY(${-scrollY * 0.2}px)` }}
        />
      </div>

      {/* Navigation */}
      {/* <nav className="relative z-10 px-6 py-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <Store className="w-8 h-8 text-blue-400" />
          <span className="text-2xl font-bold text-white">ShelfMaster</span>
        </div>
        <div className="hidden md:flex space-x-8 text-gray-300">
          <a href="#products" className="hover:text-white transition-colors">Products</a>
          <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full transition-all transform hover:scale-105">
          Get Quote
        </button>
      </nav> */}

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-block">
              <span className="bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-medium border border-blue-400/30">
                Premium Retail Solutions
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Transform Your
              <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Retail Space
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 leading-relaxed">
              Professional shelving systems and counters designed for modern supermarkets. 
              Maximize efficiency, enhance customer experience, and boost your sales.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="group bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center space-x-2 transition-all transform hover:scale-105 shadow-lg shadow-blue-500/50">
                <ShoppingCart className="w-5 h-5" />
                <span>Browse Catalog</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold backdrop-blur-sm border border-white/20 transition-all transform hover:scale-105">
                Custom Solutions
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {features.map((feature, idx) => (
                <div 
                  key={idx}
                  className="flex flex-col items-center space-y-2 p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all"
                >
                  <feature.icon className="w-8 h-8 text-blue-400" />
                  <span className="text-sm text-gray-300 text-center">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Visual Display */}
          <div className="relative">
            <div className="relative z-10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
              {/* Mockup Shelving Display */}
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 h-32 rounded-2xl border-2 border-blue-400/30 flex items-center justify-center">
                  <div className="text-center">
                    <Package className="w-12 h-12 text-blue-300 mx-auto mb-2" />
                    <p className="text-white font-medium">Heavy Duty Shelving</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 h-24 rounded-xl border border-blue-400/20 flex items-center justify-center">
                    <p className="text-white text-sm font-medium">Wall Units</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 h-24 rounded-xl border border-purple-400/20 flex items-center justify-center">
                    <p className="text-white text-sm font-medium">Counters</p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 h-20 rounded-2xl border-2 border-purple-400/30 flex items-center justify-center">
                  <p className="text-white font-medium">Display Systems</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">500+</p>
                  <p className="text-sm text-gray-400">Products</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">1000+</p>
                  <p className="text-sm text-gray-400">Clients</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">24/7</p>
                  <p className="text-sm text-gray-400">Support</p>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-blue-500/30 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/30 rounded-full blur-2xl" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
}
export default HeroSection;