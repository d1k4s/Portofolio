import React, { useState, useRef, useEffect } from 'react';
import { useI18n } from '../context/I18nContext';
import { X, Send, User, ArrowUpRight, Sparkles } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
}

export const AskAI: React.FC = () => {
  const { lang, t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  const aiData = t.aiAssistant;

  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        sender: 'ai',
        text: aiData.welcomeMessage,
      },
    ]);
  }, [lang, aiData.welcomeMessage]);

  useEffect(() => {
    if (isOpen) {
      chatScrollRef.current?.scrollTo({
        top: chatScrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isTyping, isOpen]);

  const handleQuery = (queryText: string, specificAnswer?: string) => {
    if (!queryText.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: queryText,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    let chosenAnswer = specificAnswer;
    if (!chosenAnswer) {
      const lower = queryText.toLowerCase();
      if (lower.includes('stack') || lower.includes('bahasa') || lower.includes('skill') || lower.includes('teknologi')) {
        chosenAnswer = aiData.presets.find((p) => p.id === 'tech-stack')?.answer;
      } else if (lower.includes('bps') || lower.includes('kuliah') || lower.includes('polije') || lower.includes('pengalaman') || lower.includes('kerja')) {
        chosenAnswer = aiData.presets.find((p) => p.id === 'experience')?.answer;
      } else if (lower.includes('proyek') || lower.includes('project') || lower.includes('pos') || lower.includes('yolo') || lower.includes('vision')) {
        chosenAnswer = aiData.presets.find((p) => p.id === 'top-projects')?.answer;
      } else if (lower.includes('kontak') || lower.includes('hubungi') || lower.includes('email') || lower.includes('wa') || lower.includes('hire') || lower.includes('recruit')) {
        chosenAnswer = aiData.presets.find((p) => p.id === 'contact-how')?.answer;
      } else {
        chosenAnswer = aiData.fallbackAnswer;
      }
    }

    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: chosenAnswer || aiData.fallbackAnswer,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 500);
  };

  return (
    <>
      {/* Floating Pill Trigger (Exact Reference Design Language) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[160] flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#141414] text-[#f8f7f4] border border-[#2e2e2c] shadow-[0_12px_32px_rgba(0,0,0,0.35)] hover:border-white/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
        aria-label="Open portfolio AI assistant"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        <span className="text-xs font-bold tracking-tight uppercase">Ask AI</span>
        <span className="text-[10px] text-zinc-400 font-mono">v1.0</span>
      </button>

      {/* Floating Dialog Modal (Aswin Panengal Clean Minimalist Architecture) */}
      {isOpen && (
        <aside
          className="ask-ai-modal fixed bottom-20 right-4 sm:right-6 z-[160] w-[calc(100vw-32px)] sm:w-[440px] max-h-[85svh] bg-[#fafafa] dark:bg-[#1a1a19] text-[#141414] dark:text-[#f5f4f0] border border-[#deddd8] dark:border-[#333330] rounded-2xl shadow-[0_30px_70px_rgba(0,0,0,0.45)] flex flex-col overflow-hidden"
          role="dialog"
          aria-modal="true"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#deddd8] dark:border-[#333330] bg-[#f4f2ee] dark:bg-[#151514]">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#141414] text-[#fafafa] dark:bg-[#f5f4f0] dark:text-[#141414] flex items-center justify-center font-bold text-xs">
                DN
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider">
                    {aiData.title}
                  </h3>
                  <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-[#deddd8] dark:bg-[#2b2b28] text-zinc-600 dark:text-zinc-300">
                    ONLINE
                  </span>
                </div>
                <p className="text-[11px] text-[#5b5a57] dark:text-[#a09f9a] line-clamp-1 mt-0.5">
                  {aiData.disclaimer}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center text-[#5b5a57] dark:text-[#a09f9a] transition-colors"
              aria-label="Close assistant"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages Body */}
          <div
            ref={chatScrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3.5 max-h-[360px] text-xs sm:text-[13px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-5 h-5 rounded-md bg-[#deddd8] dark:bg-[#2e2e2a] flex items-center justify-center flex-shrink-0 text-[10px] mt-1 font-bold">
                    AI
                  </div>
                )}
                <div
                  className={`p-3 rounded-xl max-w-[86%] whitespace-pre-line leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#141414] text-[#f8f7f4] dark:bg-[#f5f4f0] dark:text-[#141414] rounded-tr-none font-medium'
                      : 'bg-[#eeede9] dark:bg-[#242422] border border-[#deddd8] dark:border-[#383834] rounded-tl-none font-normal'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.sender === 'user' && (
                  <div className="w-5 h-5 rounded-md bg-[#141414] text-[#f8f7f4] dark:bg-[#f5f4f0] dark:text-[#141414] flex items-center justify-center flex-shrink-0 text-[10px] mt-1">
                    <User size={11} />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 items-center text-xs text-[#5b5a57] dark:text-[#a09f9a]">
                <div className="w-5 h-5 rounded-md bg-[#deddd8] dark:bg-[#2e2e2a] flex items-center justify-center flex-shrink-0 text-[10px] font-bold">
                  AI
                </div>
                <div className="bg-[#eeede9] dark:bg-[#242422] border border-[#deddd8] dark:border-[#383834] px-3 py-1.5 rounded-lg flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce [animation-delay:0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce [animation-delay:0.3s]" />
                </div>
              </div>
            )}
          </div>

          {/* Quick Preset Prompts (Horizontal Scrollable Chips ala Reference) */}
          <div className="px-4 py-2.5 border-t border-[#deddd8] dark:border-[#333330] bg-[#f8f7f4] dark:bg-[#171716]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#5b5a57] dark:text-[#a09f9a] flex items-center gap-1">
                <Sparkles size={11} />
                {aiData.suggestedLabel}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {aiData.presets.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handleQuery(preset.query, preset.answer)}
                  disabled={isTyping}
                  className="text-[11px] px-2.5 py-1 rounded-md border border-[#deddd8] dark:border-[#383834] bg-white dark:bg-[#20201e] hover:border-[#141414] dark:hover:border-white transition-all text-left flex items-center gap-1 group disabled:opacity-40"
                >
                  <span>{preset.label}</span>
                  <ArrowUpRight size={11} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

          {/* Minimalist Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleQuery(inputValue);
            }}
            className="p-3 border-t border-[#deddd8] dark:border-[#333330] bg-[#fafafa] dark:bg-[#1a1a19] flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={aiData.placeholder}
              className="flex-1 bg-[#eeede9] dark:bg-[#232321] border border-transparent focus:border-[#141414] dark:focus:border-white rounded-lg px-3 py-2 text-xs focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="w-8 h-8 rounded-lg bg-[#141414] text-[#fafafa] dark:bg-[#f5f4f0] dark:text-[#141414] flex items-center justify-center hover:opacity-90 disabled:opacity-30 transition-opacity"
              aria-label="Send"
            >
              <Send size={13} />
            </button>
          </form>
        </aside>
      )}
    </>
  );
};
