
import React, { useState, useRef, useEffect } from 'react';
import { askGuide } from '../services/geminiService';
import { ChatMessage } from '../types';

export const AIChatGuide: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Namaskara! I'm Vishwa, your digital guide to Uttara Kannada. Ask me anything about local food, hidden waterfalls, or how to get around!" }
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

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const result = await askGuide(userMsg, messages);
    
    setMessages(prev => [...prev, { 
      role: 'model', 
      content: result.text,
      groundingUrls: result.urls 
    }]);
    setIsLoading(false);
  };

  return (
    <section id="guide" className="py-20 bg-emerald-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="text-4xl font-serif text-white mb-6">Talk to Vishwa,<br />Your Local AI Guide</h3>
          <p className="text-emerald-100/80 mb-8 leading-relaxed text-lg">
            Wondering when to visit Jog Falls? Or where to find the best Karwar fish thali? Our AI guide uses real-time search to give you the most accurate answers.
          </p>
          <ul className="space-y-4">
            {["Real-time weather & events", "Itinerary planning", "Cultural insights", "Transport guides"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-emerald-50">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl flex flex-col h-[500px] border border-white/20 relative overflow-hidden">
          <div className="p-4 bg-emerald-50 border-b border-emerald-100 flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold">V</div>
             <div>
               <p className="font-bold text-slate-800 leading-none">Vishwa AI</p>
               <span className="text-[10px] text-emerald-600 uppercase font-bold tracking-widest">Guide Online</span>
             </div>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${
                  msg.role === 'user' 
                    ? 'bg-emerald-600 text-white rounded-tr-none' 
                    : 'bg-slate-100 text-slate-700 rounded-tl-none'
                }`}>
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  
                  {msg.groundingUrls && msg.groundingUrls.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-200">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Sources:</p>
                      <div className="flex flex-wrap gap-2">
                        {msg.groundingUrls.map((url, idx) => (
                          <a key={idx} href={url.uri} target="_blank" rel="noopener noreferrer" className="text-[10px] bg-white border border-slate-200 px-2 py-1 rounded-md hover:border-emerald-500 hover:text-emerald-600 transition-colors">
                            {url.title}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none flex gap-1">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-100">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about local spots, travel tips..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-emerald-600 hover:bg-emerald-700 text-white w-10 h-10 rounded-xl flex items-center justify-center transition-colors disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
