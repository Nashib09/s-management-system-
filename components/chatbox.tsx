'use client';

import { useState, useEffect, useRef } from 'react';

interface Message {
  senderId: string | { _id: string };
  text: string;
  createdAt?: string;
}

interface User {
  _id: string;
  name: string;
  role: string;
}

interface ChatBoxProps {
  activeUser: User;
  messages: Message[];
  currentUserId: string;
  onSendMessage: (text: string) => void;
}

export default function ChatBox({ 
  activeUser, 
  messages, 
  currentUserId, 
  onSendMessage 
}: ChatBoxProps) {
  const [inputText, setInputText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the bottom whenever messages update
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  return (
    <div className='flex-1 flex flex-col h-full bg-white'>
      {/* Header */}
      <div className='p-4 border-b font-bold bg-white flex justify-between items-center text-slate-900 shadow-sm'>
        <div className="flex flex-col">
          <span className="text-base">Chatting with {activeUser.name}</span>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest">{activeUser.role}</span>
        </div>
        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" title="Active conversation" />
      </div>

      {/* Messages Area */}
      <div className='flex-1 p-6 overflow-y-auto space-y-4 bg-gray-50/50'>
        {messages.length === 0 ? (
          <div className="flex h-full items-center justify-center text-slate-400 text-sm italic">
            No messages yet. Say hello!
          </div>
        ) : (
          messages.map((m, i) => {
            // Support both populated and unpopulated senderId
            const isMe = typeof m.senderId === 'string' 
              ? m.senderId === currentUserId 
              : m.senderId._id === currentUserId;

            return (
              <div
                key={i}
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`p-3 rounded-2xl max-w-[75%] text-sm shadow-sm ${
                    isMe
                      ? 'bg-indigo-600 text-white rounded-tr-none'
                      : 'bg-white border border-slate-200 text-slate-900 rounded-tl-none font-medium'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            );
          })
        )}
        {/* Invisible element to anchor the scroll */}
        <div ref={scrollRef} />
      </div>

      {/* Input Area */}
      <div className='p-4 border-t bg-white'>
        <div className='flex gap-2 items-center bg-slate-100 rounded-full px-4 py-1 focus-within:ring-2 focus-within:ring-indigo-500 transition-all'>
          <input
            type='text'
            value={inputText}
            placeholder='Type a message...'
            className='flex-1 bg-transparent p-2 text-sm text-slate-900 outline-none placeholder:text-slate-500'
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button
            onClick={handleSend}
            disabled={!inputText.trim()}
            className='text-indigo-600 hover:text-indigo-800 disabled:text-slate-400 p-1 transition-colors'
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              className="w-6 h-6"
            >
              <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}