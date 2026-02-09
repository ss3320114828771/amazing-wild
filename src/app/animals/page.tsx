import React from 'react';

const animals = [
  { id: 1, img: '/n1.jpeg', title: 'The Great Hunter', category: 'Carnivores', size: 'md:col-span-2' },
  { id: 2, img: '/n2.jpeg', title: 'Forest Guardian', category: 'Mammals', size: 'md:col-span-1' },
  { id: 3, img: '/ne.jpeg', title: 'Mountain Spirit', category: 'Rare', size: 'md:col-span-1' },
  { id: 4, img: '/n3.jpeg', title: 'Deep Wilderness', category: 'Jungle', size: 'md:col-span-1' },
  { id: 5, img: '/n4.jpeg', title: 'Silent Predator', category: 'Felines', size: 'md:col-span-2' },
  { id: 6, img: '/n5.jpeg', title: 'Savanna King', category: 'Africa', size: 'md:col-span-3' },
];

const AnimalsPage = () => {
  return (
    <div className="min-h-screen pt-28 pb-20 px-4 md:px-12">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-16">
        <h2 className="text-sm uppercase tracking-[0.4em] text-emerald-500 font-bold mb-4">
          Species Catalog
        </h2>
        <h1 className="text-5xl md:text-7xl font-black text-white leading-none">
          WILD <span className="text-gradient underline decoration-white/10">GALLERY</span>
        </h1>
      </div>

      {/* Advanced Masonry-style Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {animals.map((animal) => (
          <div 
            key={animal.id} 
            className={`group relative overflow-hidden rounded-[2rem] bg-slate-900 border border-white/5 shadow-2xl transition-all duration-500 hover:border-emerald-500/40 ${animal.size} h-[400px] md:h-[500px]`}
          >
            {/* Image with Advanced Zoom */}
            <img 
              src={animal.img} 
              alt={animal.title} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-1"
            />

            {/* Glassmorphism Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content that "pops up" on hover */}
            <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                {animal.category}
              </span>
              <h3 className="text-3xl font-bold text-white mt-3 mb-2">
                {animal.title}
              </h3>
              <p className="text-gray-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                Observe the raw power and intricate details of this magnificent creature in its natural habitat.
              </p>
              
              <button className="mt-6 px-6 py-2 bg-white text-black font-bold rounded-full text-sm hover:bg-emerald-500 hover:text-white transition-colors duration-300">
                View Details
              </button>
            </div>

            {/* 3D Reflection Light Effect */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </div>
        ))}
      </div>

      {/* Suggestion Section for Customers */}
      <section className="max-w-4xl mx-auto mt-32 p-10 rounded-[3rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 text-center backdrop-blur-md">
        <h2 className="text-3xl font-bold mb-4">WANT TO SEE MORE?</h2>
        <p className="text-gray-400 mb-8">
          We are constantly updating our gallery with rare sightings. Suggest an animal you'd love to see featured in our next expedition.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <input 
            type="text" 
            placeholder="Enter animal name..." 
            className="bg-black/40 border border-white/20 rounded-2xl px-6 py-4 focus:outline-none focus:border-emerald-500 md:w-80"
          />
          <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-lg shadow-emerald-900/20">
            Submit Suggestion
          </button>
        </div>
      </section>
    </div>
  );
};

export default AnimalsPage;