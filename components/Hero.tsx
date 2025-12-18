
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Video/Image Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2560" 
          alt="Luxury Car Lifestyle" 
          className="w-full h-full object-cover"
        />
        {/* Animated Overlay for cinematic effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-20"></div>
      </div>

      <div className="relative z-30 text-center px-6">
        <span className="block text-[#c5a059] text-xs tracking-[0.5em] uppercase mb-4 opacity-0 animate-[fadeInUp_1s_ease-out_forwards]">
          Exquisite Visual Storytelling
        </span>
        <h1 className="text-6xl md:text-9xl font-serif font-light mb-8 tracking-tighter opacity-0 animate-[fadeInUp_1.2s_ease-out_0.2s_forwards]">
          ANEEF
        </h1>
        <p className="max-w-xl mx-auto text-white/60 text-sm md:text-base leading-relaxed tracking-wide opacity-0 animate-[fadeInUp_1.4s_ease-out_0.4s_forwards]">
          Redefining lifestyle photography through a lens of absolute rarity. 
          Capturing the essence of the unused, the unrepeated, and the unique.
        </p>
        
        <div className="mt-12 opacity-0 animate-[fadeInUp_1.6s_ease-out_0.6s_forwards]">
          <a href="#portfolio" className="inline-block px-10 py-4 border border-white/20 hover:border-[#c5a059] hover:bg-[#c5a059] hover:text-black transition-all duration-500 text-xs tracking-[0.3em] uppercase">
            Explore Portfolio
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center opacity-40">
        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent"></div>
        <span className="text-[10px] tracking-[0.4em] uppercase mt-4">Scroll</span>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
