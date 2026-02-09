export default function Home() {
  const images = ['/n1.jpeg', '/n2.jpeg', '/n3.jpeg', '/n4.jpeg', '/n5.jpeg'];

  return (
    <main className="pt-32 pb-20 px-6">
      <section className="max-w-7xl mx-auto text-center">
        <h2 className="text-5xl md:text-8xl font-black mb-6 animate-pulse">
          THE POWER OF <span className="text-gradient">NATURE</span>
        </h2>
        <p className="max-w-2xl mx-auto text-gray-300 text-lg md:text-xl mb-12">
          Experience the raw, untamed beauty of the animal kingdom. From the deepest jungles to the highest peaks.
        </p>

        {/* Animated 3D Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.slice(0, 3).map((img, idx) => (
            <div key={idx} className="group relative h-96 overflow-hidden rounded-3xl border border-white/20 animate-3d shadow-2xl">
              <img src={img} alt="wildlife" className="object-cover w-full h-full group-hover:scale-110 transition duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                <p className="text-xl font-bold">Wild Essence 0{idx + 1}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}