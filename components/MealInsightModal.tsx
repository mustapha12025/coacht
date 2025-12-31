"use client";

import { X, Minus, Plus, ChevronRight, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUser } from "@/context/UserContext";

// Interface compatible with Meal DB and legacy MealData
interface ModalMealData {
    id: string;
    name: string;
    image: string;
    calories: number; // Base calories per standard unit
    unitType?: 'piece' | 'serving' | 'bowl' | 'plate';
    macros?: { p: number; c: number; f: number };
    ingredients?: { name: string; weight: number }[];
    hasBreadRisk?: boolean;
}

interface MealInsightModalProps {
    data: ModalMealData | any;
    onClose: () => void;
}

export default function MealInsightModal({ data, onClose }: MealInsightModalProps) {
    const { logFood } = useUser();
    const [activeTab, setActiveTab] = useState<'overview' | 'ingredients'>('overview');

    // Portion State
    const [isPrecise, setIsPrecise] = useState(false);
    const [pieceCount, setPieceCount] = useState(1);
    const [bowlSize, setBowlSize] = useState<0.75 | 1 | 1.5>(1);
    const [customGrams, setCustomGrams] = useState(0); // Set on init
    const [withBread, setWithBread] = useState(false);

    // Normalize Data
    const unitType = data.unitType || 'plate';
    const baseCalories = data.calories || data.defaultCalPerUnit || 300;
    const baseP = data.macros?.p || 20;
    const baseC = data.macros?.c || 30;
    const baseF = data.macros?.f || 10;
    const ingredients = data.ingredients || [
        { name: "Main Ingredient", weight: 150 },
        { name: "Side Veggies", weight: 80 },
        { name: "Sauce/Oil", weight: 20 }
    ];

    // Calculate Base Weight (to allow per-gram math)
    const baseWeight = ingredients.reduce((sum: number, i: any) => sum + i.weight, 0) || 250;

    // Init customGrams
    useEffect(() => {
        setCustomGrams(baseWeight);
    }, [baseWeight]);

    // Calculate Totals
    let multiplier = 1;
    if (isPrecise) {
        multiplier = customGrams / baseWeight;
    } else {
        if (unitType === 'piece') multiplier = pieceCount;
        else multiplier = bowlSize;
    }

    let totalCalories = Math.round(baseCalories * multiplier);
    if (withBread) totalCalories += 150;

    const totalP = Math.round(baseP * multiplier);
    const totalC = Math.round(baseC * multiplier) + (withBread ? 30 : 0);
    const totalF = Math.round(baseF * multiplier) + (withBread ? 1 : 0);

    // Mock Prep Text
    const prepText = "Typical preparation involves mixing the main ingredients and cooking over medium heat. Adjust spices to taste for optimal flavor. Serve hot with a side of fresh herbs.";
    const prepSteps = prepText.split('. ').filter(s => s.trim().length > 0);

    const handleLog = () => {
        logFood(totalCalories);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[70] flex items-end justify-center md:items-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
                onClick={onClose}
            />

            {/* Modal Content */}
            <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative w-full max-w-[430px] bg-[#1C1C1E] rounded-t-[32px] md:rounded-[32px] overflow-hidden max-h-[92vh] flex flex-col shadow-2xl"
            >

                {/* 1. HERO HEADER */}
                <div className="relative h-72 w-full shrink-0">
                    <img
                        src={data.image}
                        alt={data.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1E] via-[#1C1C1E]/50 to-transparent" />

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 transition-colors z-10"
                    >
                        <X size={20} />
                    </button>

                    <div className="absolute bottom-6 left-6 right-6">
                        <span className="text-[#D0FD3E] font-bold text-xs uppercase tracking-wider mb-2 block">Smart Log</span>
                        <h2 className="text-3xl font-bold text-white leading-tight mb-3">{data.name}</h2>

                        {/* New Macro Info Row */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-gray-300">
                            <div className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-blue-500" />
                                <span>{totalP}g Protein</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                                <span>{totalC}g Carbs</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-pink-500" />
                                <span>{totalF}g Fat</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. TABS ROW */}
                <div className="px-6 pb-2 shrink-0">
                    <div className="flex p-1 bg-[#2C2C2E] rounded-xl">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'overview' ? 'bg-[#3A3A3C] text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            Overview
                        </button>
                        <button
                            onClick={() => setActiveTab('ingredients')}
                            className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'ingredients' ? 'bg-[#3A3A3C] text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            Ingredients
                        </button>
                    </div>
                </div>

                {/* 3. CONTENT AREA */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                    <AnimatePresence mode="wait">

                        {/* OVERVIEW TAB */}
                        {activeTab === 'overview' && (
                            <motion.div
                                key="overview"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="space-y-8"
                            >
                                {/* Portion Selector Block */}
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center text-gray-400 text-xs font-bold uppercase tracking-wider">
                                        <span>Portion Multiplier</span>
                                        {/* Toggle Between Grams/Visual */}
                                        <button
                                            onClick={() => setIsPrecise(!isPrecise)}
                                            className="text-[#D0FD3E] hover:underline flex items-center gap-1"
                                        >
                                            {isPrecise ? "Switch to Visual" : "⚖️ Switch to Exact Grams"}
                                        </button>
                                    </div>

                                    {/* CONTROLS */}
                                    {isPrecise ? (
                                        // EXACT GRAMS STEPPER
                                        <div className="flex items-center justify-between bg-[#2C2C2E] p-2 rounded-2xl animate-in fade-in slide-in-from-right-4">
                                            <button
                                                onClick={() => setCustomGrams(Math.max(0, customGrams - 10))}
                                                className="w-14 h-14 rounded-xl bg-black/40 flex items-center justify-center text-white hover:bg-black/60 transition-colors"
                                            >
                                                <Minus size={20} />
                                            </button>
                                            <div className="text-center">
                                                <span className="text-3xl font-bold text-white block">{Math.round(customGrams)}</span>
                                                <span className="text-[10px] text-gray-500 uppercase tracking-wider">Grams</span>
                                            </div>
                                            <button
                                                onClick={() => setCustomGrams(customGrams + 10)}
                                                className="w-14 h-14 rounded-xl bg-[#D0FD3E] flex items-center justify-center text-black hover:bg-[#bcec30] transition-colors"
                                            >
                                                <Plus size={20} />
                                            </button>
                                        </div>
                                    ) : (
                                        // VISUAL SELECTOR
                                        <>
                                            {unitType === 'piece' ? (
                                                <div className="flex items-center justify-between bg-[#2C2C2E] p-2 rounded-2xl">
                                                    <button
                                                        onClick={() => setPieceCount(Math.max(1, pieceCount - 1))}
                                                        className="w-14 h-14 rounded-xl bg-black/40 flex items-center justify-center text-white hover:bg-black/60 transition-colors"
                                                    >
                                                        <Minus size={20} />
                                                    </button>
                                                    <div className="text-center">
                                                        <span className="text-3xl font-bold text-white block">{pieceCount}</span>
                                                        <span className="text-[10px] text-gray-500 uppercase tracking-wider">Pieces</span>
                                                    </div>
                                                    <button
                                                        onClick={() => setPieceCount(pieceCount + 1)}
                                                        className="w-14 h-14 rounded-xl bg-[#D0FD3E] flex items-center justify-center text-black hover:bg-[#bcec30] transition-colors"
                                                    >
                                                        <Plus size={20} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="flex gap-3">
                                                    {[0.75, 1, 1.5].map((s) => (
                                                        <button
                                                            key={s}
                                                            onClick={() => setBowlSize(s as any)}
                                                            className={`flex-1 py-5 rounded-2xl flex flex-col items-center gap-2 border-2 transition-all ${bowlSize === s
                                                                ? 'bg-[#D0FD3E]/10 border-[#D0FD3E] text-white'
                                                                : 'bg-[#2C2C2E] border-transparent text-gray-500 hover:bg-[#3A3A3C]'}`}
                                                        >
                                                            <span className="text-2xl">{s === 0.75 ? '🥣' : s === 1 ? '🍲' : '🥘'}</span>
                                                            <span className="text-xs font-bold">{s === 0.75 ? 'Small' : s === 1 ? 'Std' : 'Large'}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>

                                {/* Bread Toggle (Polished) */}
                                {(data.hasBreadRisk || unitType === 'bowl' || unitType === 'plate') && (
                                    <div
                                        onClick={() => setWithBread(!withBread)}
                                        className={`cursor-pointer border border-dashed rounded-2xl p-5 flex items-center justify-between transition-all group ${withBread ? 'border-[#D0FD3E] bg-[#D0FD3E]/5' : 'border-gray-700 hover:border-gray-500 hover:bg-[#2C2C2E]'}`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl transition-colors ${withBread ? 'bg-[#D0FD3E] text-black' : 'bg-white/10 text-white'}`}>🥖</div>
                                            <div>
                                                <p className={`font-bold text-sm transition-colors ${withBread ? 'text-white' : 'text-gray-300'}`}>Add Bread Side?</p>
                                                <p className="text-[10px] text-gray-500">+150 kcal (Approx 1/4 baguette)</p>
                                            </div>
                                        </div>
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${withBread ? 'bg-[#D0FD3E] border-[#D0FD3E]' : 'border-gray-600'}`}>
                                            {withBread && <Check size={14} className="text-black" strokeWidth={3} />}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {/* INGREDIENTS TAB */}
                        {activeTab === 'ingredients' && (
                            <motion.div
                                key="ingredients"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                {/* Prep Steps (Parsed) */}
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xl">🧑‍🍳</span>
                                        <h3 className="text-white font-bold">Preparation</h3>
                                    </div>
                                    <div className="bg-[#2C2C2E] rounded-2xl p-5 space-y-4">
                                        {prepSteps.map((step, idx) => (
                                            <div key={idx} className="flex gap-3">
                                                <span className="text-[#D0FD3E] font-bold text-sm shrink-0 mt-0.5">{idx + 1}.</span>
                                                <p className="text-gray-300 text-sm leading-relaxed">{step}.</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider ml-1">Base Ingredients</h3>
                                    {ingredients.map((ing, i) => (
                                        <div key={i} className="flex items-center justify-between bg-[#2C2C2E] p-4 rounded-xl border border-transparent hover:border-gray-700 transition-colors">
                                            <span className="text-white text-sm font-medium">• {ing.name}</span>
                                            <span className="text-gray-500 text-xs font-bold">{ing.weight}g</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* 4. Footer Action */}
                <div className="p-6 pt-4 bg-[#1C1C1E] border-t border-gray-800">
                    <button
                        onClick={handleLog}
                        className="w-full h-14 bg-[#D0FD3E] rounded-full text-black font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-[#D0FD3E]/20 flex items-center justify-center gap-2"
                    >
                        <span>Eat This</span>
                        <div className="w-1 h-1 rounded-full bg-black/30" />
                        <span className="opacity-70">{totalCalories} kcal</span>
                    </button>
                    <p className="text-center text-[10px] text-gray-600 mt-2 font-medium">
                        Log to your daily consumed total
                    </p>
                </div>

            </motion.div>
        </div>
    );
}
