import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-white/10 bg-black/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tighter text-gradient">WILDLIFE.</h1>
        <div className="hidden md:flex space-x-8 font-medium">
          <Link href="/" className="hover:text-emerald-400 transition">Home</Link>
          <Link href="/about" className="hover:text-emerald-400 transition">Nature</Link>
          <Link href="/animals" className="hover:text-emerald-400 transition">Species</Link>
          <Link href="/contact" className="hover:text-emerald-400 transition">Contact</Link>
        </div>
        {/* Mobile Menu Icon (Simple version) */}
        <div className="md:hidden text-2xl">☰</div>
      </div>
    </nav>
  );
}