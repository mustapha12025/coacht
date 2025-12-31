"use client";

import { X, ArrowRight, Zap, Trophy, Coins } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useSmartSwap } from "@/hooks/useSmartSwap";
import { Meal } from "@/data/meals_db";

interface SmartSwapDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    currentMeal: string; // Just for display context e.g. "Lunch"
    onSelectMeal: (meal: Meal) => void;
}

export default function SmartSwapDrawer({ isOpen, onClose, currentMeal, onSelectMeal }: SmartSwapDrawerProps) {
    const [activeFilters, setActiveFilters] = useState<string[]>(['economic']);

    // Use the hook to get suggestions based on active filter
    const { suggestions } = useSmartSwap(activeFilters);

    const toggleFilter = (filterId: string) => {
        setActiveFilters(prev => {
            if (prev.includes(filterId)) {
                return prev.filter(f => f !== filterId);
            }
            return [...prev, filterId];
        });
    };

    const filters = [
        { id: 'economic', label: 'Economic', icon: <Coins size={14} /> },
        { id: 'fast', label: 'Fast Prep', icon: <Zap size={14} /> },
        { id: 'protein', label: 'High Protein', icon: <Trophy size={14} /> },
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed bottom-0 left-0 right-0 z-[61] flex justify-center pointer-events-none"
                    >
                        <div className="w-full max-w-[430px] bg-[#1C1C1E] rounded-t-[32px] pt-6 pb-12 shadow-2xl overflow-hidden pointer-events-auto flex flex-col max-h-[85vh]">

                            {/* Header */}
                            <div className="px-6 flex items-center justify-between mb-6 shrink-0">
                                <div>
                                    <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">Smart Swap</span>
                                    <h2 className="text-2xl font-bold text-white">Swap {currentMeal}</h2>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Filters */}
                            <div className="px-6 mb-6 shrink-0">
                                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                                    {filters.map((f) => {
                                        const isActive = activeFilters.includes(f.id);
                                        return (
                                            <button
                                                key={f.id}
                                                onClick={() => toggleFilter(f.id)}
                                                className={`flex items-center gap-2 px-5 py-3 rounded-full border transition-all whitespace-nowrap ${isActive
                                                    ? "bg-[#D0FD3E] border-[#D0FD3E] text-black shadow-lg shadow-[#D0FD3E]/20"
                                                    : "bg-white/5 border-transparent text-gray-400 hover:bg-white/10"
                                                    }`}
                                            >
                                                {f.icon}
                                                <span className="font-bold text-sm">{f.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Suggestions List */}
                            <div className="flex-1 overflow-y-auto px-6 space-y-4 max-h-[60vh] scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
                                {suggestions.length === 0 ? (
                                    <div className="text-center py-10 text-gray-500">
                                        No meals found for these filters.
                                    </div>
                                ) : (
                                    suggestions.map((meal) => (
                                        <motion.div
                                            key={meal.id}
                                            layoutId={meal.id}
                                            className="bg-[#2C2C2E] p-3 rounded-2xl flex items-center gap-4 group cursor-pointer hover:bg-[#3A3A3C] transition-colors"
                                        >
                                            {/* Image */}
                                            <div className="w-16 h-16 bg-gray-800 rounded-xl overflow-hidden shrink-0">
                                                <img src={meal.image} alt={meal.name} className="w-full h-full object-cover" />
                                            </div>

                                            {/* Info */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <h3 className="text-white font-bold text-base truncate">{meal.name}</h3>
                                                    {meal.priceTier === 1 && <span title="Economic" className="text-sm">💰</span>}
                                                </div>

                                                <div className="flex items-center gap-3 mt-1">
                                                    <span className="text-[#D0FD3E] font-medium text-sm">{meal.calories} Cal</span>
                                                    <div className="w-1 h-1 rounded-full bg-gray-600" />
                                                    <span className="text-gray-400 text-xs">{meal.macros.p}g Protein</span>
                                                </div>
                                            </div>

                                            {/* Select Action */}
                                            <button
                                                onClick={() => onSelectMeal(meal)}
                                                className="w-10 h-10 rounded-full bg-[#D0FD3E] flex items-center justify-center text-black hover:scale-110 active:scale-95 transition-transform shadow-[0_0_15px_rgba(208,253,62,0.3)]"
                                            >
                                                <ArrowRight size={20} />
                                            </button>
                                        </motion.div>
                                    ))
                                )}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
