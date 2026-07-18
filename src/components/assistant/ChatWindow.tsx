'use client';

import React, { useRef, useEffect } from 'react';
import { Bot, User, Send, MessageSquare } from 'lucide-react';
import { ChatMessage } from '../../types';
import Button from '../common/Button';

interface ChatWindowProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  inputValue: string;
  setInputValue: (val: string) => void;
  isAiLoading: boolean;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  messages,
  onSendMessage,
  inputValue,
  setInputValue,
  isAiLoading,
}) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAiLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onSendMessage(inputValue);
  };

  return (
    <div className="flex flex-col h-[500px] border border-brand-border bg-white rounded-default overflow-hidden shadow-premium">
      {/* Messages Feed */}
      <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center text-brand-text-muted gap-2.5 p-6">
            <MessageSquare className="h-10 w-10 text-slate-300" />
            <span className="text-xs font-semibold text-brand-text-main">
              Clinical Chat Active
            </span>
            <span className="text-[11px] max-w-xs">
              Explain symptoms or ask questions about medication dosages and CDSCO recall statuses.
            </span>
          </div>
        ) : (
          messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div 
                key={msg.id} 
                className={`flex gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Avatar Icon */}
                <div 
                  className={`
                    h-8 w-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold font-technical select-none
                    ${isUser ? 'bg-brand-primary-container text-white' : 'bg-brand-surface-low text-brand-primary border border-brand-border'}
                  `}
                >
                  {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>

                {/* Message Bubble content */}
                <div 
                  className={`
                    p-3.5 rounded-default text-sm leading-relaxed shadow-[0_1px_2px_rgba(0,0,0,0.01)]
                    ${isUser 
                      ? 'bg-brand-primary text-white rounded-tr-none' 
                      : 'bg-brand-surface-low border border-brand-border text-brand-text-main rounded-tl-none'
                    }
                  `}
                >
                  <p>{msg.text}</p>
                  <span 
                    className={`
                      text-[9px] mt-1.5 block font-technical tracking-wider text-right uppercase
                      ${isUser ? 'text-white/60' : 'text-slate-400'}
                    `}
                  >
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            );
          })
        )}

        {/* AI typing state indicator with premium clinical computing styles */}
        {isAiLoading && (
          <div className="flex gap-3 max-w-[80%] items-start animate-fade-in">
            <div className="h-8 w-8 rounded-full bg-brand-primary-light border border-brand-primary/20 flex items-center justify-center shrink-0 shadow-sm relative">
              <Bot className="h-4.5 w-4.5 text-brand-primary animate-pulse" />
              <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-brand-success ring-1 ring-white animate-pulse" />
            </div>
            <div className="bg-brand-surface-low border border-brand-border text-brand-text-main p-3.5 rounded-default rounded-tl-none shadow-sm flex flex-col gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                <span className="w-1.5 h-1.5 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
              </div>
              <span className="text-[9px] font-technical uppercase font-bold tracking-wider text-brand-primary animate-pulse flex items-center gap-1">
                AI clinical triage model computing...
              </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input panel form */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-brand-border bg-brand-surface-low flex gap-2.5">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Describe your symptoms (e.g. cold, cough, dose instructions)..."
          className="flex-1 bg-white border border-brand-border rounded-sm px-4 py-2.5 text-sm focus:outline-none focus:ring-4 focus:ring-brand-primary/10 focus:border-brand-primary text-brand-text-main"
          disabled={isAiLoading}
        />
        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={!inputValue.trim() || isAiLoading}
          icon={<Send className="h-4 w-4" />}
        >
          Send
        </Button>
      </form>
    </div>
  );
};
export default ChatWindow;
