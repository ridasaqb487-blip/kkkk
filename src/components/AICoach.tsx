import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Sparkles, Loader2, BrainCircuit } from 'lucide-react';
import { getFitnessAdvice } from '../services/geminiService';
import { cn } from '../lib/utils';
import ReactMarkdown from 'react-markdown';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export function AICoach() {
  const [messages, setMessages] = React.useState<Message[]>([
    { 
      id: '1', 
      role: 'assistant', 
      content: "Hello! I'm your Vitality AI Coach. I've analyzed your recent workouts and see you've been focusing on strength training. How are you feeling today? Anything specific you'd like to work on?" 
    }
  ]);
  const [input, setInput] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Context for AI
    const context = `User wants advice on: ${input}. Recent data: 5 workouts this week, focused on strength. Goal: Muscle growth.`;
    
    const response = await getFitnessAdvice(context);
    
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response || "I'm sorry, I couldn't process that. Can you try again?"
    };

    setMessages(prev => [...prev, botMessage]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-14rem)] max-w-4xl mx-auto bg-white rounded-[2rem] border border-slate-100 shadow-geometric-lg overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
        <BrainCircuit size={300} />
      </div>

      {/* Chat Header */}
      <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-white shrink-0 relative z-10">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-100 ring-8 ring-emerald-50">
            <Bot size={32} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">Vitality AI Coach</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Analysis</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
           <button className="w-10 h-10 flex items-center justify-center text-slate-300 hover:text-emerald-500 transition-colors rounded-xl bg-slate-50 border border-slate-100">
             <Sparkles size={20} />
           </button>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-slate-50/30"
      >
        <AnimatePresence>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex gap-4 max-w-[85%]",
                m.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm",
                m.role === 'user' ? "bg-slate-800 text-white" : "bg-emerald-500 text-white"
              )}>
                {m.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className={cn(
                "p-4 rounded-2xl shadow-sm",
                m.role === 'user' 
                  ? "bg-slate-800 text-white rounded-tr-none" 
                  : "bg-white text-slate-700 border border-slate-100 rounded-tl-none"
              )}>
                <div className="prose prose-sm prose-slate max-w-none prose-p:leading-relaxed prose-pre:bg-slate-900 prose-pre:text-white">
                   <ReactMarkdown>{m.content}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-4 mr-auto"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <Bot size={20} />
            </div>
            <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-3 text-slate-400">
               <Loader2 className="animate-spin" size={18} />
               Thinking...
            </div>
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 border-t border-slate-100 bg-white shrink-0">
        <div className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask your coach anything... (e.g., How can I improve my recovery?)"
            className="w-full pl-6 pr-16 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 transition-all outline-none text-slate-800"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-emerald-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-emerald-100 hover:bg-emerald-600 transition-all disabled:opacity-50 disabled:shadow-none"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="mt-4 text-[10px] text-center text-slate-400 font-medium uppercase tracking-widest">
           Powered by Gemini AI for personalized health insights
        </p>
      </div>
    </div>
  );
}
