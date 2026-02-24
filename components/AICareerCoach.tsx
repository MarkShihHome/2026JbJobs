import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Loader2, Headset } from 'lucide-react';
import { getCareerAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

const AICareerCoach: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: '您好！我是您的專屬職涯小助手。我可以幫您分析職缺、優化履歷，或解答任何求職相關問題。請問今天有什麼我可以幫您的嗎？' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Friendly Young Asian Female Customer Service Avatar Image (Professional and welcoming)
  const AVATAR_URL = "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=200&auto=format&fit=crop";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    const advice = await getCareerAdvice(userMessage);

    setMessages(prev => [...prev, { role: 'model', text: advice }]);
    setIsLoading(false);
  };

  return (
    <>
      {/* Launcher Button - Young Friendly Asian Female Customer Service Avatar */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        {!isOpen && (
          <div className="mb-3 bg-white px-4 py-2 rounded-2xl shadow-xl border border-primary-100 animate-bounce-slow relative group cursor-pointer" onClick={() => setIsOpen(true)}>
            <span className="text-sm font-bold text-primary-700 whitespace-nowrap">想找好工作？問問我！</span>
            {/* Small triangle for speech bubble effect */}
            <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white border-b border-r border-primary-100 transform rotate-45"></div>
          </div>
        )}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`relative group p-0.5 rounded-full shadow-2xl transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center border-4 ${
            isOpen ? 'bg-gray-800 border-gray-100' : 'bg-white border-secondary-400'
          }`}
        >
          {isOpen ? (
            <div className="w-14 h-14 flex items-center justify-center">
              <X className="text-white" size={32} />
            </div>
          ) : (
            <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gray-100">
              <img 
                src={AVATAR_URL} 
                alt="Online Support" 
                className="w-full h-full object-cover scale-110"
              />
              <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full ring-2 ring-white"></div>
            </div>
          )}
        </button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-28 right-6 w-[350px] md:w-[400px] bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden border border-gray-100 h-[600px] animate-fade-in-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-800 to-primary-900 p-5 flex items-center justify-between">
            <div className="flex items-center space-x-3 text-white">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-secondary-400 bg-white shadow-inner">
                <img 
                  src={AVATAR_URL} 
                  alt="Avatar" 
                  className="w-full h-full object-cover scale-110"
                />
              </div>
              <div>
                <div className="font-bold text-xl leading-tight">職涯小助手</div>
                <div className="flex items-center text-xs text-secondary-300 mt-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-1.5 animate-pulse"></div>
                  親切專業的客服為您服務
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white transition-colors bg-white/10 p-1.5 rounded-full"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 bg-primary-50/30 space-y-5 custom-scrollbar">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'model' && (
                  <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 mr-2 border border-primary-200 bg-white shadow-sm mt-1">
                    <img 
                      src={AVATAR_URL} 
                      alt="AI" 
                      className="w-full h-full object-cover scale-110"
                    />
                  </div>
                )}
                <div 
                  className={`max-w-[85%] p-4 rounded-2xl text-[15px] leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-primary-700 text-white rounded-tr-none' 
                      : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 mr-2 border border-primary-200 bg-white shadow-sm">
                  <img 
                    src={AVATAR_URL} 
                    alt="AI" 
                    className="w-full h-full object-cover scale-110"
                  />
                </div>
                <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100 flex items-center space-x-3">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                  <span className="text-gray-400 text-xs font-medium">為您分析中...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Support Options */}
          {!isLoading && messages.length === 1 && (
            <div className="px-5 py-3 bg-white flex gap-2 overflow-x-auto no-scrollbar border-t border-gray-50">
              {['修改履歷', '面試技巧', '物流理貨職缺', '薪資行情'].map(option => (
                <button 
                  key={option}
                  onClick={() => {
                    setInput(option);
                    handleSend();
                  }}
                  className="whitespace-nowrap bg-white border border-primary-200 text-primary-700 text-sm px-4 py-2 rounded-full hover:bg-primary-50 hover:border-primary-400 transition-all shadow-sm font-medium"
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex items-center space-x-2 bg-gray-50 rounded-2xl px-5 py-3 border border-gray-200 focus-within:border-primary-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-primary-100 transition-all">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="輸入您的疑問，我會盡力幫您！"
                className="flex-1 bg-transparent outline-none text-[15px] text-gray-700 placeholder-gray-400"
                disabled={isLoading}
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className={`p-2 rounded-xl transition-all ${
                  input.trim() ? 'bg-primary-700 text-white hover:bg-primary-800 shadow-md' : 'bg-gray-200 text-gray-400'
                }`}
              >
                <Send size={18} />
              </button>
            </div>
            <div className="flex items-center justify-center mt-3 space-x-4">
               <p className="text-[10px] text-gray-400 flex items-center">
                <Headset size={10} className="mr-1" /> 由 AI 提供 24h 客服
               </p>
               <div className="h-2 w-[1px] bg-gray-200"></div>
               <p className="text-[10px] text-gray-400">親切、快速、專業</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AICareerCoach;