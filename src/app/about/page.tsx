import React from 'react';

const AboutPage = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 md:px-8">
      {/* Hero Section: The Power of Nature */}
      <section className="max-w-7xl mx-auto text-center mb-20">
        <h1 className="text-4xl md:text-7xl font-extrabold mb-6 tracking-tight">
          THE UNTAMED <span className="text-gradient">FORCE</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          Nature is not just a place to visit; it is the heartbeat of our planet. 
          Its power is seen in the silent prowl of a predator and the thunderous 
          crash of a waterfall. We exist to bridge the gap between humanity and the wild.
        </p>
      </section>

      {/* Poly-Featured Bento Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Large Feature Card */}
        <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-3xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all duration-500">
          <img 
            src="/n1.jpeg" 
            alt="Nature's Power" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-80 transition-all duration-700" 
          />
          <div className="relative p-8 h-full flex flex-col justify-end bg-gradient-to-t from-black via-transparent to-transparent">
            <h3 className="text-3xl font-bold mb-2">The Apex Predator</h3>
            <p className="text-gray-300 text-sm">Understanding the balance of the ecosystem through its most powerful inhabitants.</p>
          </div>
        </div>

        {/* Small Glass Card 1 */}
        <div className="md:col-span-2 p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 flex flex-col justify-center animate-3d">
          <h4 className="text-2xl font-bold text-emerald-400 mb-4">Our Mission</h4>
          <p className="text-gray-400 leading-relaxed">
            To preserve the "Power of Nature" by documenting the rarest species on Earth. 
            Through high-definition visuals and raw storytelling, we bring the jungle to your screen.
          </p>
        </div>

        {/* Image Card - n2 */}
        <div className="md:col-span-1 h-64 relative rounded-3xl overflow-hidden border border-white/10">
          <img src="/n2.jpeg" className="w-full h-full object-cover" alt="Wild 2" />
        </div>

        {/* Image Card - n3 */}
        <div className="md:col-span-1 h-64 relative rounded-3xl overflow-hidden border border-white/10">
          <img src="/n3.jpeg" className="w-full h-full object-cover" alt="Wild 3" />
        </div>

        {/* Long Quote Card */}
        <div className="md:col-span-4 p-12 rounded-3xl bg-gradient-to-r from-emerald-900/40 to-teal-900/40 border border-white/10 text-center">
          <blockquote className="text-2xl md:text-4xl italic font-serif text-white/90">
            "In every walk with nature, one receives far more than he seeks."
          </blockquote>
          <p className="mt-4 text-emerald-400 font-bold">— John Muir</p>
        </div>
      </div>

      {/* Biodiversity Stats - 3D Animated Row */}
      <section className="max-w-7xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Species Tracked', value: '500+' },
          { label: 'Protected Acres', value: '1.2M' },
          { label: 'Global Partners', value: '85' },
          { label: 'Wildlife Photos', value: '10k+' },
        ].map((stat, i) => (
          <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center hover:bg-emerald-500/10 transition-colors">
            <h5 className="text-3xl font-black text-white">{stat.value}</h5>
            <p className="text-xs uppercase tracking-widest text-emerald-500 font-bold">{stat.label}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default AboutPage;