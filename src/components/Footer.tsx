import React from 'react';
import Link from 'next/link';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t border-white/10 bg-black/40 backdrop-blur-xl pt-16 pb-8 px-6">
      {/* Glow Effect Decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent shadow-[0_0_20px_rgba(16,185,129,0.8)]" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* Brand Section */}
        <div className="md:col-span-1 space-y-4">
          <h2 className="text-2xl font-black tracking-tighter text-gradient">WILDLIFE.</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Exploring the raw power of nature and protecting the magnificent creatures 
            that call this planet home. Join our digital expedition.
          </p>
        </div>

        {/* Quick Navigation */}
        <div className="space-y-4">
          <h3 className="text-white font-bold uppercase tracking-widest text-xs">Navigation</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-emerald-400 transition-colors">About Nature</Link></li>
            <li><Link href="/animals" className="hover:text-emerald-400 transition-colors">Wild Species</Link></li>
            <li><Link href="/contact" className="hover:text-emerald-400 transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Legal & Safety */}
        <div className="space-y-4">
          <h3 className="text-white font-bold uppercase tracking-widest text-xs">Guidelines</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer transition-colors">Wildlife Safety</li>
            <li className="hover:text-white cursor-pointer transition-colors">Photography Ethics</li>
            <li className="hover:text-white cursor-pointer transition-colors">Terms of Use</li>
          </ul>
        </div>

        {/* Newsletter / Suggestion CTA */}
        <div className="space-y-4">
          <h3 className="text-white font-bold uppercase tracking-widest text-xs">Stay Connected</h3>
          <div className="flex flex-col gap-3">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-emerald-500 text-white transition-all"
            />
            <button className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2 rounded-lg transition-all shadow-lg shadow-emerald-900/40">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-[10px] uppercase tracking-widest">
          © {currentYear} Amazing Wild Animals. Built with Next.js & Tailwind CSS.
        </p>
        
        {/* Mini Social Icons for Footer */}
        <div className="flex gap-6 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
          <span className="cursor-pointer hover:text-red-500 transition-colors">YouTube</span>
          <span className="cursor-pointer hover:text-green-500 transition-colors">WhatsApp</span>
          <span className="cursor-pointer hover:text-blue-400 transition-colors">Twitter</span>
          <span className="cursor-pointer hover:text-white transition-colors">GitHub</span>
        </div>
      </div>

      {/* Subtle Background Text */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none select-none opacity-[0.02]">
        <h1 className="text-[15rem] font-black leading-none translate-y-20">NATURE</h1>
      </div>
    </footer>
  );
};

export default Footer;