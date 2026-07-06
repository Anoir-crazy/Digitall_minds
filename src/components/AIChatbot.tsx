import React, { useState } from 'react';
import { X, Send, Bot, Sparkles, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/mockData';
import { aiService } from '../services/aiService';

interface AIChatbotProps {
  lang: 'ar' | 'en';
}

export const AIChatbot: React.FC<AIChatbotProps> = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      sender: 'Digital Mind AI', 
      text: lang === 'ar' ? 'مرحباً بك في Digital Mind Hub! أنا المساعد الذكي، أستطيع توجيهك للخدمات أو التعليم أو الاستثمار أو متجر Tajeer Dz.' : 'Welcome to Digital Mind Hub! I can route you to services, learning, investment, or the Tajeer Dz store.', 
      isBot: true 
    }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const t = {
    title: { ar: 'المساعد الذكي لـ Digital Mind Hub', en: 'Digital Mind Hub AI Assistant' },
    status: { ar: 'متصل ومستعد للمساعدة ⚡', en: 'Online & Ready to Help ⚡' },
    placeholder: { ar: 'اسألني عن التأمين، الدفع، التوصيل...', en: 'Ask about deposit, payment, delivery...' },
    send: { ar: 'إرسال', en: 'Send' },
    quick: { ar: 'أسئلة شائعة سريعة:', en: 'Quick FAQs:' }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    const newMsgs = [...messages, { id: Date.now(), sender: lang === 'ar' ? 'أنت' : 'You', text: userText, isBot: false }];
    setMessages(newMsgs);
    setInput('');
    setIsThinking(true);

    try {
      const reply = await aiService.ask(userText, lang);
      setMessages([...newMsgs, { id: Date.now() + 1, sender: 'Digital Mind AI', text: reply.answer, isBot: true }]);
    } catch {
      const fallback = lang === 'ar'
        ? 'حدث ضغط مؤقت على نظام الذكاء الاصطناعي. أعد صياغة طلبك وسأوجهك فوراً.'
        : 'The AI system is temporarily busy. Please rephrase your request and I will route you instantly.';
      setMessages([...newMsgs, { id: Date.now() + 1, sender: 'Digital Mind AI', text: fallback, isBot: true }]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleQuickQuestion = (qText: string, aText: string) => {
    const newMsgs = [
      ...messages,
      { id: Date.now(), sender: lang === 'ar' ? 'أنت' : 'You', text: qText, isBot: false }
    ];
    setMessages(newMsgs);

    setTimeout(() => {
      setMessages([...newMsgs, { id: Date.now() + 1, sender: 'Digital Mind AI', text: aText, isBot: true }]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fadeIn">
      
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-amber-500 to-emerald-600 hover:from-amber-600 hover:to-emerald-700 text-white p-4 rounded-full shadow-2xl flex items-center justify-center gap-2 transform hover:scale-110 transition-all duration-300 group"
          title="المساعد الذكي"
        >
          <Bot className="w-7 h-7 animate-bounce" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-extrabold text-sm whitespace-nowrap px-1">
            {lang === 'ar' ? 'مساعدة فورية؟' : 'Need AI Help?'}
          </span>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white dark:border-slate-900 animate-ping"></span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white dark:bg-slate-900 w-96 sm:w-[400px] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col h-[520px] overflow-hidden animate-scaleIn">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-700 p-4 text-white flex items-center justify-between border-b border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-emerald-500 flex items-center justify-center shadow-md">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-white flex items-center gap-1.5">
                  {t.title[lang]}
                </h3>
                <p className="text-[11px] text-emerald-400 font-bold">{t.status[lang]}</p>
              </div>
            </div>

            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full bg-slate-800 hover:bg-red-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick FAQ Chips */}
          <div className="p-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-700 overflow-x-auto whitespace-nowrap flex gap-2 custom-scrollbar">
            <span className="text-xs font-bold text-slate-400 flex items-center gap-1 py-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-amber-500" /> {t.quick[lang]}
            </span>
            {FAQS.slice(1, 4).map((faq, i) => (
              <button
                key={i}
                onClick={() => handleQuickQuestion(faq.q[lang], faq.a[lang])}
                className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:border-amber-500 text-slate-700 dark:text-slate-200 px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm transition-all flex-shrink-0"
              >
                {faq.q[lang]}
              </button>
            ))}
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar bg-slate-50/50 dark:bg-slate-900/30">
            {messages.map((m) => (
              <div key={m.id} className={`flex flex-col max-w-[85%] ${m.isBot ? 'mr-auto items-start' : 'ml-auto items-end'}`}>
                <span className="text-[10px] text-slate-400 font-bold mb-1 px-1">{m.sender}</span>
                <div className={`p-3.5 rounded-2xl text-xs sm:text-sm font-semibold leading-relaxed shadow-sm ${
                  m.isBot ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-tr-none' : 'bg-amber-500 text-white rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="flex flex-col max-w-[85%] mr-auto items-start">
                <span className="text-[10px] text-slate-400 font-bold mb-1 px-1">Digital Mind AI</span>
                <div className="p-3.5 rounded-2xl text-xs sm:text-sm font-semibold leading-relaxed shadow-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-tr-none">
                  <span className="inline-flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce [animation-delay:120ms]"></span>
                    <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce [animation-delay:240ms]"></span>
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex gap-2 items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder[lang]}
              className="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
            />
            <button
              type="submit"
              disabled={isThinking}
              className="bg-amber-500 hover:bg-amber-600 text-white p-3 rounded-xl font-bold shadow-md shadow-amber-500/20 transition-all flex items-center justify-center"
              title={t.send[lang]}
            >
              <Send className="w-4 h-4 rtl:rotate-180" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
};
