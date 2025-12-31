"use client";

import { X, Mic, Camera, RefreshCw, AlertCircle, Send, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";

interface ChatOverlayProps {
    onClose: () => void;
    initialMessage?: string;
}

interface MealWidgetData {
    title: string;
    calories: string;
    protein: string;
    image: string;
}

interface Message {
    id: string;
    role: 'user' | 'ai';
    text: string;
    widget?: MealWidgetData;
}

export default function ChatOverlay({ onClose, initialMessage }: ChatOverlayProps) {
    const [inputValue, setInputValue] = useState("");
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'ai',
            text: initialMessage || 'Hello! I am Coach AI. Tell me what you have in your fridge or how you are feeling today?'
        }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSendMessage = () => {
        if (!inputValue.trim()) return;

        const userText = inputValue.trim();
        const newMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            text: userText
        };

        setMessages(prev => [...prev, newMessage]);
        setInputValue("");
        setIsTyping(true);

        // AI Logic Simulation
        setTimeout(() => {
            let aiResponse: Message = {
                id: (Date.now() + 1).toString(),
                role: 'ai',
                text: ""
            };

            const lowerText = userText.toLowerCase();

            // Scenario A: Ingredient Chef
            if (lowerText.match(/chicken|salad|cucumber|oil|ingredient/)) {
                aiResponse.text = "Got it, Mostafa! Based on your goal to **Lose Weight**, here is a perfect recipe using what you have:";
                aiResponse.widget = {
                    title: "Mediterranean Chicken Bowl",
                    calories: "350 Cal",
                    protein: "45g Protein",
                    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1780&auto=format&fit=crop"
                };
            }
            // Scenario B: Sugar Context
            else if (lowerText.match(/sugar|sweet|cheat/)) {
                aiResponse.text = "⚠️ I noticed your sugar intake is high this week. Try to stick to fruit if you crave sweets. I can suggest a Berry Parfait?";
            }
            // Scenario C: Default
            else {
                const genericResponses = [
                    "I'm analyzing your metabolic rate... Keep going, you're doing great on your **Weight Loss** journey!",
                    "That sounds good! Remember to stay hydrated as well.",
                    "Noted. I'll update your dashboard accordingly."
                ];
                aiResponse.text = genericResponses[Math.floor(Math.random() * genericResponses.length)];
            }

            setMessages(prev => [...prev, aiResponse]);
            setIsTyping(false);
        }, 1500);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-end">

            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Main Container */}
            <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="w-full max-w-[430px] h-[75vh] bg-[#121212] rounded-t-[32px] flex flex-col relative overflow-hidden shadow-2xl z-10"
            >
                {/* Drag Handle */}
                <div className="w-full flex justify-center pt-4 pb-2 shrink-0" onClick={onClose /* allow clicking handle to close logic optionally, or just visual */}>
                    <div className="w-12 h-1.5 bg-zinc-700 rounded-full" />
                </div>

                {/* Header */}
                <div className="flex items-center justify-between px-6 pb-4 border-b border-white/5 shrink-0">
                    <div className="w-8" />
                    <h2 className="text-lg font-bold text-white tracking-wide uppercase">Coach AI</h2>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors">
                        <span className="text-sm font-medium">close</span>
                    </button>
                </div>

                {/* Chat Area */}
                <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">

                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>

                            {msg.role === 'ai' && (
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-6 h-6 rounded-full bg-[#D0FD3E]/20 flex items-center justify-center">
                                        <span className="text-[10px] font-bold text-[#D0FD3E]">AI</span>
                                    </div>
                                    <span className="text-xs text-gray-500">Coach AI</span>
                                </div>
                            )}

                            <div
                                className={`px-5 py-3 rounded-[24px] max-w-[85%] leading-relaxed text-[15px] ${msg.role === 'user'
                                    ? 'bg-[#D0FD3E] text-black font-semibold rounded-tr-sm'
                                    : 'bg-[#1C1C1E] text-gray-200 border border-white/5 rounded-tl-sm'
                                    }`}
                            >
                                {/* Parse simplistic bold markdown */}
                                {msg.text.split('**').map((part, i) =>
                                    i % 2 === 1 ? <strong key={i} className="text-white font-bold">{part}</strong> : part
                                )}
                            </div>

                            {/* Widget if present */}
                            {msg.widget && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-3 w-full max-w-[85%] bg-[#1C1C1E] rounded-[24px] p-4 border border-white/10 shadow-lg"
                                >
                                    <div className="flex gap-4 mb-4">
                                        <img src={msg.widget.image} className="w-16 h-16 rounded-2xl object-cover bg-gray-800" alt="Food" />
                                        <div>
                                            <h3 className="text-white font-bold text-lg leading-tight line-clamp-2">{msg.widget.title}</h3>
                                            <p className="text-gray-400 text-xs mt-1 font-medium">{msg.widget.calories} • {msg.widget.protein}</p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => alert("Meal logged! Great job.")}
                                        className="w-full bg-[#D0FD3E] h-12 rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-transform"
                                    >
                                        <span className="text-black font-bold">Eat This</span>
                                        <CheckCircle2 size={18} className="text-black" />
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-[#D0FD3E]/20 flex items-center justify-center">
                                <span className="text-[10px] font-bold text-[#D0FD3E]">AI</span>
                            </div>
                            <div className="bg-[#1C1C1E] px-4 py-3 rounded-[24px] rounded-tl-sm border border-white/5">
                                <div className="flex gap-1">
                                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        </div>
                    )}

                </div>

                {/* Footer Area */}
                <div className="p-6 pb-12 bg-gradient-to-t from-[#121212] via-[#121212] to-transparent space-y-5">

                    {/* Context Chips */}
                    <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
                        <button
                            onClick={() => setInputValue("I have chicken and salad")}
                            className="flex items-center gap-2 bg-[#1C1C1E] px-4 py-2.5 rounded-full border border-white/5 whitespace-nowrap hover:bg-white/10 transition-colors"
                        >
                            <Camera size={16} className="text-orange-400" />
                            <span className="text-white text-xs font-semibold">Ingredients</span>
                        </button>
                        <button
                            onClick={() => setInputValue("I want to swap my dinner")}
                            className="flex items-center gap-2 bg-[#1C1C1E] px-4 py-2.5 rounded-full border border-white/5 whitespace-nowrap hover:bg-white/10 transition-colors"
                        >
                            <RefreshCw size={16} className="text-blue-400" />
                            <span className="text-white text-xs font-semibold">Swap Dinner</span>
                        </button>
                        <button
                            onClick={() => setInputValue("I ate too much sugar")}
                            className="flex items-center gap-2 bg-[#1C1C1E] px-4 py-2.5 rounded-full border border-white/5 whitespace-nowrap hover:bg-white/10 transition-colors"
                        >
                            <AlertCircle size={16} className="text-red-400" />
                            <span className="text-white text-xs font-semibold">Sugar Alert</span>
                        </button>
                    </div>

                    {/* Input Bar */}
                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-14 bg-[#1C1C1E] rounded-[28px] px-6 flex items-center border border-white/5 focus-within:border-[#D0FD3E]/50 transition-colors">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Ask Coach AI..."
                                className="w-full bg-transparent text-white placeholder-gray-500 outline-none text-[15px]"
                            />
                        </div>
                        {inputValue.trim() ? (
                            <button
                                onClick={handleSendMessage}
                                className="w-14 h-14 rounded-full bg-[#D0FD3E] flex items-center justify-center shadow-[0_0_20px_rgba(208,253,62,0.3)] hover:scale-105 transition-transform"
                            >
                                <Send size={24} className="text-black" strokeWidth={2.5} />
                            </button>
                        ) : (
                            <button className="w-14 h-14 rounded-full bg-[#1C1C1E] flex items-center justify-center border border-white/10 text-gray-500">
                                <Mic size={24} strokeWidth={2.5} />
                            </button>
                        )}
                    </div>

                </div>

            </motion.div>
        </div>
    );
}
