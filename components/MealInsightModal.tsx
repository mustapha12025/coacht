"use client";

import { useState, useMemo } from "react";
import { X, Minus, Plus, Check, AlertTriangle } from "lucide-react";

interface MealInsightModalProps {
    onClose: () => void;
}

interface Ingredient {
    name: string;
    weight: number; // in grams
    calsPerGram: number;
}

export default function MealInsightModal({ onClose }: MealInsightModalProps) {
    const [ingredients, setIngredients] = useState<Ingredient[]>([
        { name: "Dough", weight: 100, calsPerGram: 2.5 },
        { name: "Tomato Sauce", weight: 50, calsPerGram: 0.8 },
        { name: "Cheese", weight: 80, calsPerGram: 4.0 },
    ]);

    const totalCalories = useMemo(() => {
        return Math.round(ingredients.reduce((acc, ing) => acc + (ing.weight * ing.calsPerGram), 0));
    }, [ingredients]);

    // Risk calculation: arbitrarily set > 500 as High, < 400 as Good
    const riskLevel = useMemo(() => {
        if (totalCalories > 550) return { level: "High", color: "text-red-500", label: "High Impact" };
        if (totalCalories > 400) return { level: "Medium", color: "text-orange-500", label: "Moderate Impact" };
        return { level: "Low", color: "text-[#D0FD3E]", label: "Good Choice" };
    }, [totalCalories]);

    const impactPercentage = Math.min((totalCalories / 800) * 100, 100);

    const updateWeight = (index: number, change: number) => {
        setIngredients(prev => {
            const newIngs = [...prev];
            const newWeight = Math.max(0, newIngs[index].weight + change);
            newIngs[index] = { ...newIngs[index], weight: newWeight };
            return newIngs;
        });
    };

    return (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-[400px] bg-background h-full sm:h-auto sm:rounded-3xl sm:max-h-[85vh] overflow-hidden flex flex-col relative shadow-2xl border border-white/10">

                {/* Header Image */}
                <div className="h-48 bg-zinc-800 relative shrink-0">
                    {/* Placeholder for Pizza Image */}
                    <div className="absolute inset-0 flex items-center justify-center text-zinc-500">
                        [Pizza Image Placeholder]
                    </div>
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white backdrop-blur-md hover:bg-black/70"
                    >
                        <X size={20} />
                    </button>
                    {/* Handle Bar (Visual only) */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1 bg-white/30 rounded-full" />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 overflow-y-auto">
                    <h2 className="text-2xl font-bold text-white mb-1">Margherita Pizza</h2>

                    {/* Impact Meter */}
                    <div className="mt-6 mb-2">
                        <div className="flex justify-between text-xs text-gray-400 mb-2 font-medium">
                            <span>Low Impact</span>
                            <span>High Impact</span>
                        </div>
                        <div className="h-2 w-full bg-gradient-to-r from-[#D0FD3E] via-orange-500 to-red-500 rounded-full relative">
                            <div
                                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg border-2 border-zinc-900 transition-all duration-300 ease-out"
                                style={{ left: `${impactPercentage}%` }}
                            />
                        </div>
                    </div>

                    {/* Dynamic Feedback */}
                    <div className={`flex items-center gap-2 mt-3 mb-8 ${riskLevel.color} font-medium`}>
                        {riskLevel.level === "High" ? <AlertTriangle size={18} /> : <Check size={18} />}
                        <span>{riskLevel.label}</span>
                        {riskLevel.level === "Low" && <span className="text-gray-400 text-sm font-normal ml-1 hidden sm:inline">- Great Choice: High protein and fits perfectly.</span>}
                        {/* Mobile simplified text */}
                        <span className="text-gray-400 text-sm font-normal ml-1 sm:hidden">
                            {riskLevel.level === "High" ? "Reducing portion helps." : "Fits your goals."}
                        </span>
                    </div>

                    {/* Ingredient Editor */}
                    <div className="space-y-6">
                        <div className="flex justify-between items-end">
                            <h3 className="text-lg font-bold text-white">Edit Ingredients</h3>
                            <div className="text-right">
                                <span className="text-xs text-gray-400 block uppercase tracking-wider">Total Calories</span>
                                <span className="text-xl font-bold text-white">{totalCalories}</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {ingredients.map((ing, idx) => (
                                <div key={ing.name} className="flex items-center justify-between bg-surface/50 p-3 rounded-xl border border-white/5">
                                    <span className="text-gray-200 font-medium">{ing.name}</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-gray-400 text-sm w-12 text-right">{ing.weight}g</span>
                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={() => updateWeight(idx, -10)}
                                                className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-zinc-700 transition-colors"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <button
                                                onClick={() => updateWeight(idx, 10)}
                                                className="w-8 h-8 rounded-full bg-primary text-black flex items-center justify-center hover:bg-lime-400 transition-colors"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Action Button */}
                <div className="p-6 pt-0 mt-auto bg-background">
                    <button className="w-full h-14 bg-primary rounded-2xl text-black font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg shadow-primary/20">
                        I Ate This
                    </button>
                </div>

            </div>
        </div>
    );
}
