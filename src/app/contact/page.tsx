import React from 'react';

const ContactPage = () => {
  const socials = [
    { name: 'YouTube', color: 'from-red-600 to-rose-700', link: '#', icon: '▶' },
    { name: 'WhatsApp', color: 'from-green-500 to-emerald-700', link: '#', icon: '💬' },
    { name: 'Facebook', color: 'from-blue-600 to-indigo-800', link: '#', icon: 'f' },
    { name: 'GitHub', color: 'from-gray-700 to-slate-900', link: '#', icon: 'git' },
    { name: 'Twitter', color: 'from-sky-400 to-blue-500', link: '#', icon: '𝕏' }
  ];

  return (
    <div className="min-h-screen pt-28 pb-16 px-4 md:px-12 bg-transparent">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 animate-pulse">
            GET IN <span className="text-gradient">TOUCH</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            Have a question about the wild? Want to join an expedition? Reach out through our advanced portal below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Side: Contact Form (Advanced Glassmorphism) */}
          <div className="p-8 md:p-12 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl group-hover:bg-emerald-500/40 transition-all duration-700" />
            
            <form className="relative z-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-emerald-500">Full Name</label>
                  <input type="text" placeholder="SAJID HUSSAIN" className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500 text-white transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-emerald-500">Email Address</label>
                  <input type="email" placeholder="sajidsyedhafizsajidsyed@gmail.com" className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500 text-white transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-emerald-500">Message</label>
                <textarea rows={5} placeholder="Tell us about your interest in wildlife..." className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-emerald-500 text-white transition-all"></textarea>
              </div>
              <button className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl font-black text-white uppercase tracking-widest shadow-lg shadow-emerald-500/20 hover:scale-[1.02] active:scale-95 transition-all">
                Send Transmission
              </button>
            </form>
          </div>

          {/* Right Side: Social Media & Directions */}
          <div className="space-y-8">
            {/* Social Media Boxed Buttons */}
            <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10">
              <h3 className="text-2xl font-bold mb-6 text-white">Connect with the Wild</h3>
              <div className="flex flex-wrap gap-4">
                {socials.map((social) => (
                  <a 
                    key={social.name} 
                    href={social.link}
                    className={`flex-1 min-w-[120px] py-4 rounded-2xl bg-gradient-to-br ${social.color} flex flex-col items-center justify-center gap-2 hover:scale-110 hover:-rotate-3 transition-all duration-300 shadow-xl border border-white/20`}
                  >
                    <span className="text-2xl">{social.icon}</span>
                    <span className="text-[10px] uppercase font-black tracking-tighter">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Directions & Location */}
            <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-emerald-900/20 to-black/40 border border-white/10 overflow-hidden relative group">
               <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2 text-white">Our Basecamp</h3>
                <p className="text-gray-400 mb-6">123 Jungle Reserve Road, Amazon Basin, Earth.</p>
                <div className="h-48 rounded-2xl bg-slate-800 border border-white/10 flex items-center justify-center relative overflow-hidden">
                   {/* Placeholder for Map - using ne.jpeg for visual texture */}
                   <img src="/n3.jpeg" alt="Location Map" className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale group-hover:grayscale-0 transition-all duration-1000" />
                   <div className="relative z-10 bg-black/60 px-6 py-2 rounded-full border border-emerald-500/50 text-emerald-400 font-bold animate-bounce">
                     📍 Open in Maps
                   </div>
                </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;