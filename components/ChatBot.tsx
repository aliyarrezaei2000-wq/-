import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2, Sparkles } from 'lucide-react';
import { createChatSession } from '../services/geminiService';
import { ChatMessage } from '../types';
import { GenerateContentResponse } from "@google/genai";

const ChatBot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'سلام! من هوش مصنوعی سایت بابه مزاری هستم. هر سوالی درباره تاریخچه، زندگی‌نامه و اندیشه‌های استاد مزاری دارید بپرسید.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize chat session on mount
    chatRef.current = createChatSession();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      if (!chatRef.current) {
         chatRef.current = createChatSession();
      }

      // Using streaming for better UX
      const resultStream = await chatRef.current.sendMessageStream({ message: userMessage });
      
      let fullResponse = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]); // Add empty placeholder

      for await (const chunk of resultStream) {
          const c = chunk as GenerateContentResponse;
          const text = c.text || '';
          fullResponse += text;
          
          setMessages(prev => {
              const newMessages = [...prev];
              newMessages[newMessages.length - 1] = { role: 'model', text: fullResponse };
              return newMessages;
          });
      }

    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: 'متاسفانه خطایی در ارتباط رخ داد. لطفاً دوباره تلاش کنید.', isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col h-[600px] border border-gray-200">
        
        {/* Header */}
        <div className="bg-mazari-dark p-4 flex items-center gap-3 border-b border-gray-700">
          <div className="p-2 bg-mazari-gold rounded-full text-mazari-dark">
            <Sparkles size={20} />
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">دستیار هوشمند تاریخ</h2>
            <p className="text-gray-400 text-xs">پاسخگویی با استفاده از Gemini AI</p>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center ${
                msg.role === 'user' ? 'bg-mazari-blue text-white' : 'bg-green-600 text-white'
              }`}>
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              
              <div className={`max-w-[80%] rounded-2xl p-4 leading-7 text-sm md:text-base ${
                msg.role === 'user' 
                  ? 'bg-mazari-blue text-white rounded-tr-none' 
                  : msg.isError 
                    ? 'bg-red-50 text-red-600 border border-red-200 rounded-tl-none'
                    : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
              }`}>
                {msg.text || (isLoading && idx === messages.length - 1 ? <Loader2 className="animate-spin" size={20}/> : '')}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="سوالی درباره تاریخ یا زندگی بابه مزاری بپرسید..."
              className="w-full pl-4 pr-12 py-4 rounded-xl border border-gray-300 focus:outline-none focus:border-mazari-blue focus:ring-1 focus:ring-mazari-blue transition-all"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="absolute left-2 p-2 bg-mazari-blue text-white rounded-lg hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} className="transform rotate-180" />}
            </button>
          </div>
          <p className="text-center text-xs text-gray-400 mt-2">
            هوش مصنوعی ممکن است اشتباه کند. اطلاعات را بررسی کنید.
          </p>
        </div>

      </div>
    </div>
  );
};

export default ChatBot;