
import React from 'react';

const Philosophy: React.FC = () => {
  return (
    <section className="py-24 md:py-40 bg-[#080808] px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="relative group overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=1200" 
              alt="Luxury Detail" 
              className="w-full h-[600px] object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
            />
            <div className="absolute inset-0 ring-1 ring-white/10 ring-inset"></div>
          </div>
          
          <div className="space-y-8">
            <div className="text-[#c5a059] font-serif italic text-3xl">أَنيف</div>
            <h2 className="text-4xl md:text-5xl font-serif font-light leading-tight">
              The Art of the <br /> <span className="italic">Untouched.</span>
            </h2>
            <div className="space-y-6 text-white/50 leading-relaxed font-light">
              <p>
                Derived from ancient Arabic, <span className="text-white font-medium">ANEEF</span> describes that which is new, حديث, and pristine. It represents a reality that has never been touched or experienced before.
              </p>
              <p>
                In a world of repetition and echoes, ANEEF stands for the <span className="italic text-white">First Time</span>. Every photograph I take is a bespoke creation—an original visual document of your unique identity that transcends mass-consumed digital trends.
              </p>
              <p>
                It is a philosophy of pride, rarity, and absolute exclusivity.
              </p>
            </div>
            
            <div className="pt-8">
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <div className="text-white text-xl font-serif">Pristine</div>
                  <div className="text-white/30 text-[10px] uppercase tracking-widest mt-1">Untouched</div>
                </div>
                <div>
                  <div className="text-white text-xl font-serif">Original</div>
                  <div className="text-white/30 text-[10px] uppercase tracking-widest mt-1">Non-repeating</div>
                </div>
                <div>
                  <div className="text-white text-xl font-serif">Elite</div>
                  <div className="text-white/30 text-[10px] uppercase tracking-widest mt-1">Refined</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
