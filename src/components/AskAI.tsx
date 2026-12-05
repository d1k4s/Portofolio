import React, { useState, useRef, useEffect } from 'react';
import { useI18n } from '../context/I18nContext';
import { X, Send, ArrowUpRight } from 'lucide-react';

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
      } else if (lower.includes('kuliah') || lower.includes('polije') || lower.includes('pendidikan') || lower.includes('pengalaman') || lower.includes('kerja')) {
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
      {/* Floating Pill Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[160] flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--sc-canvas)] text-[var(--sc-ink)] border border-[var(--line)] shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:border-[var(--sc-ink)] hover:shadow-md transition-all font-mono text-xs"
        aria-label="Open portfolio AI assistant"
      >
        <span className="w-2 h-2 rounded-full bg-[var(--sc-ink)]" />
        <span className="font-semibold tracking-tight">
          {lang === 'id' ? 'Tanya Dika' : 'Ask Dika'}
        </span>
      </button>

      {/* Floating Dialog Modal (Aswin Panengal Minimal Monochrome Style) */}
      {isOpen && (
        <aside
          className="ask-ai-modal fixed bottom-20 right-4 sm:right-6 z-[160] w-[calc(100vw-32px)] sm:w-[420px] max-h-[82svh] bg-[var(--sc-canvas)] text-[var(--sc-ink)] border border-[var(--line)] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] flex flex-col overflow-hidden font-sans"
          role="dialog"
          aria-modal="true"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--line)] bg-[var(--sc-surface)]">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[var(--sc-ink)] uppercase">
                {aiData.title}
              </span>
              <span className="text-[10px] text-[var(--sc-ink-soft)] font-mono">
                {lang === 'id' ? '/ interaktif' : '/ interactive'}
              </span>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-6 h-6 rounded flex items-center justify-center text-[var(--sc-ink-soft)] hover:text-[var(--sc-ink)] hover:bg-[var(--line)] transition-colors"
              aria-label="Close assistant"
            >
              <X size={15} />
            </button>
          </div>

          {/* Messages Body */}
          <div
            ref={chatScrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[340px] text-xs leading-relaxed"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`p-3 rounded-lg max-w-[88%] whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-[var(--sc-ink)] text-[var(--sc-canvas)] font-medium'
                      : 'bg-[var(--sc-surface)] border border-[var(--line)] text-[var(--sc-ink)]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 items-center text-xs text-[var(--sc-ink-soft)]">
                <div className="bg-[var(--sc-surface)] border border-[var(--line)] px-3 py-1.5 rounded-lg flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce [animation-delay:0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-bounce [animation-delay:0.3s]" />
                </div>
              </div>
            )}
          </div>

          {/* Quick Preset Prompts */}
          <div className="px-4 py-2.5 border-t border-[var(--line)] bg-[var(--sc-surface)]">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--sc-ink-soft)]">
                {aiData.suggestedLabel}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {aiData.presets.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handleQuery(preset.query, preset.answer)}
                  disabled={isTyping}
                  className="text-[11px] px-2.5 py-1 rounded border border-[var(--line)] bg-[var(--sc-canvas)] text-[var(--sc-ink)] hover:border-[var(--sc-ink)] transition-colors text-left flex items-center gap-1 group disabled:opacity-40"
                >
                  <span>{preset.label}</span>
                  <ArrowUpRight size={10} className="opacity-50 group-hover:opacity-100 transition-opacity" />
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
            className="p-3 border-t border-[var(--line)] bg-[var(--sc-canvas)] flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={aiData.placeholder}
              className="flex-1 bg-[var(--sc-surface)] border border-[var(--line)] focus:border-[var(--sc-ink)] rounded px-3 py-2 text-xs text-[var(--sc-ink)] focus:outline-none transition-colors font-mono"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="w-8 h-8 rounded bg-[var(--sc-ink)] text-[var(--sc-canvas)] flex items-center justify-center hover:opacity-90 disabled:opacity-30 transition-opacity"
              aria-label="Send"
            >
              <Send size={12} />
            </button>
          </form>
        </aside>
      )}
    </>
  );
};
