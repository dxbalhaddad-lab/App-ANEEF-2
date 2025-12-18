
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl font-serif font-light mb-8">Secure Your Legacy.</h2>
            <p className="text-white/50 font-light leading-relaxed max-w-md mb-12">
              Booking is limited and reserved for those who value absolute discretion and photographic excellence. 
              Please provide details about your vision below.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#c5a059]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </div>
                <span className="text-white/80 tracking-widest text-sm">concierge@aneef.com</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#c5a059]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </div>
                <span className="text-white/80 tracking-widest text-sm">Dubai | Milan | Monaco</span>
              </div>
            </div>
          </div>

          <form className="space-y-8 bg-black/40 p-8 md:p-12 border border-white/5 backdrop-blur-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-white/10 py-2 focus:border-[#c5a059] outline-none transition-colors text-white font-light" placeholder="Elias Al-Mansoori" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-white/10 py-2 focus:border-[#c5a059] outline-none transition-colors text-white font-light" placeholder="elias@example.com" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-white/40">Inquiry Type</label>
              <select className="w-full bg-transparent border-b border-white/10 py-2 focus:border-[#c5a059] outline-none transition-colors text-white/60 font-light appearance-none">
                <option className="bg-black">Personal Branding</option>
                <option className="bg-black">Luxury Campaign</option>
                <option className="bg-black">Editorial / Social Media</option>
                <option className="bg-black">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-white/40">Message / Vision</label>
              <textarea rows={4} className="w-full bg-transparent border-b border-white/10 py-2 focus:border-[#c5a059] outline-none transition-colors text-white font-light resize-none" placeholder="Describe the untouched reality you wish to capture..."></textarea>
            </div>

            <button type="submit" className="w-full py-4 bg-[#c5a059] text-black text-xs font-bold tracking-[0.4em] uppercase hover:bg-[#e2bd7a] transition-colors duration-500">
              Request Consultation
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
