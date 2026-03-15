"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Loader2, Sparkles, Bot, X, MessageSquareQuote } from "lucide-react";

type Message = {
    role: "user" | "ai";
    content: string;
};

const HeroChat = () => {
  const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: "ai", content: "Hi! I'm Shanika's friend and personal assistant. Ask me anything about her background or skills!" }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isLoading, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: "user", content: input };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInput("");
        setIsLoading(true);

        try {
            const response = await fetch("https://portfolio-assistant-7yz9.onrender.com/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: newMessages }),
            });

            if (!response.ok) throw new Error("Failed to fetch response");

            const data = await response.json();
            setMessages((prev) => [...prev, { role: "ai", content: data.response }]);
        } catch (error) {
            setMessages((prev) => [...prev, { role: "ai", content: "Sorry, I had trouble connecting. Is the backend running?" }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative flex flex-col items-center justify-center">
            {/* Bot Avatar Trigger */}
            <div
                onClick={() => setIsOpen(true)}
                className="group cursor-pointer flex flex-col items-center space-y-4 transition-all hover:scale-105"
            >
                <div className="relative">
                    {/* Glowing Aura */}
                    <div className="absolute inset-0 bg-purple-500 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse" />

                    {/* The Bot Circle */}
                    <div className="relative w-40 h-40 md:w-50 md:h-50 bg-zinc-900 border-2 border-purple-500/30 rounded-full flex items-center justify-center shadow-2xl shadow-purple-500/20 group-hover:border-purple-500 transition-colors overflow-hidden">
                        <Bot size={70} className="text-purple-400 group-hover:text-purple-300 transition-colors" />

                        {/* Status Indicator */}
                        <div className="absolute bottom-4 right-4 w-4 h-4 bg-green-500 rounded-full border-4 border-zinc-900 animate-pulse" />
                    </div>
                </div>

                {/* Action Label */}
                <div className="flex flex-col items-center gap-1">
                    <div className="bg-purple-600/10 border border-purple-500/20 px-4 py-1.5 rounded-full flex items-center gap-2">
                        <Sparkles size={18} className="text-purple-400" />
                        <span className="text-[11px] font-bold text-purple-300 tracking-wider uppercase">Click to assist</span>
                    </div>
                    <p className="text-xs text-zinc-500 font-medium tracking-tight">Ask me about Shanika's journey</p>
                </div>
            </div>

            {/* Chat Dialog / Popover */}
            {isOpen && (
                <div className="fixed bottom-6 right-6 z-[100] w-[calc(100vw-3rem)] sm:w-[400px] h-[600px] sm:h-[500px]">
                    {/* Backdrop for mobile */}
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm sm:hidden"
                        onClick={() => setIsOpen(false)}
                    />

                    <div className="relative w-full h-full bg-slate-900 border border-slate-800 rounded-2xl shadow-3xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
                        {/* Header */}
                        <div className="px-5 py-4 bg-purple-600 flex justify-between items-center shadow-lg">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-purple-500 rounded-lg">
                                    <Bot size={20} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-sm">AI Assistant</h3>
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                                        <span className="text-[10px] text-purple-100 font-medium uppercase tracking-tight">Always active</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}
                                className="text-purple-100 hover:text-white transition-colors p-1"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-950/50">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                                    <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${msg.role === "user"
                                        ? "bg-purple-600 text-white rounded-br-none"
                                        : "bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700/50"
                                        }`}>
                                        {msg.content}
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="bg-slate-800 border border-slate-700 px-4 py-2 rounded-2xl rounded-bl-none flex items-center gap-2">
                                        <Loader2 size={14} className="animate-spin text-purple-400" />
                                        <span className="text-xs text-slate-400">Thinking...</span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Footer */}
                        <form onSubmit={handleSubmit} className="p-4 bg-slate-900 border-t border-slate-800 flex gap-2">
                            <input
                                type="text"
                                autoFocus
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Message assistant..."
                                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 transition-all text-slate-200"
                                disabled={isLoading}
                            />
                            <button
                                type="submit"
                                disabled={isLoading || !input.trim()}
                                className="bg-purple-600 text-white p-2.5 rounded-xl hover:bg-purple-500 disabled:opacity-30 transition-all"
                            >
                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default HeroChat