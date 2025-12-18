
import React, { useState, useRef, useEffect } from 'react';
import { generateBrandAdvice } from '../services/geminiService';
import { AssistantMessage } from '../types';

const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<AssistantMessage[]>([
    { role: 'assistant', content: "Welcome to the world of ANEEF. I am your visual concierge. How may I assist you in defining your untouched reality today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: AssistantMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await generateBrandAdvice(input);
    setMessages(prev => [...prev, { role: 'assistant', content: response || "I seem to have lost connection to the studio." }]);
    setIsLoading(false);
  };

  return (
    <section className="py-24 bg-black px-6">
      <div className="max-w-4xl mx-auto border border-white/5 bg-[#0a0a0a] overflow-hidden">
        <div className="p-8 border-b border-white/5 flex items-center justify-between">
          <div>
            <span className="text-[#c5a059] text-[10px] tracking-[0.4em] uppercase block mb-1">Interactive</span>
            <h3 className="text-2xl font-serif">Brand Concierge</h3>
          </div>
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        </div>

        <div 
          ref={scrollRef}
          className="h-80 overflow-y-auto p-8 space-y-6 scroll-smooth"
        >
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-4 text-sm leading-relaxed ${
                msg.role === 'user' 
                ? 'bg-[#c5a059]/10 text-[#c5a059] border border-[#c5a059]/20' 
                : 'text-white/70 italic font-serif text-lg'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="p-4 text-white/30 animate-pulse text-xs tracking-widest uppercase">
                Consulting the Artisan...
              </div>
            </div>
          )}
        </div>

        <div className="p-6 bg-white/5 flex items-center gap-4">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about shoot preparation, aesthetics, or the ANEEF philosophy..."
            className="flex-1 bg-transparent border-b border-white/10 py-2 outline-none focus:border-[#c5a059] transition-colors text-white/80 text-sm font-light"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="px-6 py-2 border border-white/10 hover:border-[#c5a059] hover:text-[#c5a059] transition-all text-[10px] uppercase tracking-widest disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </section>
  );
};

export default Assistant;
