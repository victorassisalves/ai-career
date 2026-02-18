import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import axios from 'axios';

const Chat = ({ userId }) => {
  const [messages, setMessages] = useState([
    { role: 'agent', content: "Systems online. I am your ADK Concierge. How can I assist with your curriculum today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput("");
    setLoading(true);

    try {
        // Prepare history for backend (simple format)
        // Note: Backend expects list of dicts, format might need adjustment depending on concierge logic
        const history = messages.map(m => ({
            user: m.role === 'user' ? m.content : '',
            agent: m.role === 'agent' ? m.content : ''
        })).filter(h => h.user || h.agent);

        const response = await axios.post('http://localhost:8000/chat/', {
            user_id: userId,
            message: userMsg,
            history: history
        });

        setMessages(prev => [...prev, { role: 'agent', content: response.data.response }]);
    } catch (error) {
        setMessages(prev => [...prev, { role: 'agent', content: "Error: Connection to ADK Mainframe failed. Ensure backend is running." }]);
        console.error(error);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[500px] bg-slate-900/40 border border-white/5 rounded-2xl backdrop-blur-md">
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
         <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
            <Bot size={16} /> ADK Concierge Link
         </h3>
         <div className="flex gap-1.5">
           <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
         </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
         {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
               {msg.role === 'agent' && (
                 <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center border border-indigo-500/30 shrink-0">
                    <Bot size={16} className="text-indigo-400" />
                 </div>
               )}
               <div className={`max-w-[80%] rounded-2xl p-3 text-sm leading-relaxed ${
                 msg.role === 'user'
                   ? 'bg-indigo-600 text-white rounded-br-none'
                   : 'bg-slate-800/50 text-slate-300 border border-white/5 rounded-bl-none'
               }`}>
                  <div className="whitespace-pre-wrap">{msg.content}</div>
               </div>
               {msg.role === 'user' && (
                 <div className="w-8 h-8 rounded-lg bg-slate-700/50 flex items-center justify-center shrink-0">
                    <User size={16} className="text-slate-400" />
                 </div>
               )}
            </div>
         ))}
         {loading && (
            <div className="flex gap-3 justify-start">
               <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center border border-indigo-500/30 shrink-0">
                  <Bot size={16} className="text-indigo-400" />
               </div>
               <div className="bg-slate-800/50 rounded-2xl rounded-bl-none p-3 border border-white/5 flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin text-indigo-400" />
                  <span className="text-xs text-slate-500 font-mono">Processing Intent...</span>
               </div>
            </div>
         )}
         <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-white/5 bg-slate-900/50 rounded-b-2xl">
         <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Ask about ADK or request a project swarm..."
              className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-500 text-white p-2.5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
               <Send size={18} />
            </button>
         </div>
      </div>
    </div>
  );
};

export default Chat;
