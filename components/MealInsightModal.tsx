"use client";

import { X, Minus, Plus, AlertTriangle, Scale, Weight, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Data Types
export interface Ingredient {
    name: string;
    weight: number; // in grams
    calPer100g: number;
}

export interface MealData {
    id: string;
    name: string;
    image: string;
    ingredients: Ingredient[];
    hasBreadRisk?: boolean; // Optional for mock data
}

interface MealInsightModalProps {
    data: MealData;
    onClose: () => void;
}

export default function MealInsightModal({ data, onClose }: MealInsightModalProps) {
    // Mode State
    const [inputMode, setInputMode] = useState<'visual' | 'precise'>('visual');

    // Visual Mode State
    const [portionSize, setPortionSize] = useState<0.75 | 1 | 1.5>(1);
    const [withBread, setWithBread] = useState(false);

    // Precise Mode State (Ingredients)
    const [ingredients, setIngredients] = useState<Ingredient[]>(data.ingredients);

    const [totalCalories, setTotalCalories] = useState(0);

    // Calculate Calories based on Mode
    useEffect(() => {
        // Base Calories from default ingredients
        const baseCalories = data.ingredients.reduce((acc, ing) => {
            return acc + (ing.weight / 100) * ing.calPer100g;
        }, 0);

        if (inputMode === 'visual') {
            let cals = baseCalories * portionSize;
            if (withBread) cals += 150;
            setTotalCalories(Math.round(cals));
        } else {
            // Precise Mode: Sum current ingredients
            const preciseTotal = ingredients.reduce((acc, ing) => {
                return acc + (ing.weight / 100) * ing.calPer100g;
            }, 0);
            setTotalCalories(Math.round(preciseTotal));
        }
    }, [inputMode, portionSize, withBread, ingredients, data.ingredients]);

    // Handle weight change (Precise Mode)
    const updateIngredientWeight = (index: number, change: number) => {
        const newIngredients = [...ingredients];
        const newWeight = Math.max(0, newIngredients[index].weight + change);
        newIngredients[index].weight = newWeight;
        setIngredients(newIngredients);
    };

    // Determine Impact Level
    const impactLevel = Math.min(100, (totalCalories / 800) * 100);
    const isHighImpact = totalCalories > 600;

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
                className="relative w-full max-w-[430px] bg-[#1C1C1E] rounded-t-[32px] md:rounded-[32px] overflow-hidden max-h-[90vh] flex flex-col shadow-2xl"
            >

                {/* Header Image */}
                <div className="relative h-64 w-full shrink-0">
                    <img
                        src={data.image}
                        alt={data.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1E] via-transparent to-transparent" />

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                    >
                        <X size={18} />
                    </button>

                    {/* Title Overlay */}
                    <div className="absolute bottom-4 left-6 right-6">
                        <h2 className="text-3xl font-bold text-white drop-shadow-md">{data.name}</h2>
                    </div>
                </div>

                {/* Scrollable Body */}
                <div className="flex-1 overflow-y-auto p-6 pt-2 space-y-8 no-scrollbar">

                    {/* Health Score */}
                    <div className="space-y-3">
                        <h3 className="text-white font-bold text-sm tracking-wide">HEALTH SCORE</h3>
                        <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-gray-500">
                            <span>Unhealthy</span>
                            <span>Optimal</span>
                        </div>
                        <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500" />
                        </div>
                        {/* Indicator Position */}
                        <div className="relative h-4 mt-[-14px]">
                            <motion.div
                                animate={{ left: `${impactLevel}%` }}
                                className="absolute w-4 h-4 bg-white border-2 border-[#1C1C1E] rounded-full shadow-lg transform -translate-x-1/2"
                            />
                        </div>

                        {isHighImpact ? (
                            <div className="flex items-center gap-2 text-red-400">
                                <AlertTriangle size={16} />
                                <span className="text-sm font-bold">High Impact Meal</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 text-green-400">
                                <span className="text-sm font-bold">Good Choice!</span>
                            </div>
                        )}
                    </div>

                    {/* Total Calories */}
                    <div className="flex justify-end items-end gap-1 border-b border-gray-800 pb-2">
                        <span className="text-gray-400 text-sm font-medium mb-1.5 uppercase tracking-wide">Total Calories</span>
                        <span className="text-4xl font-bold text-white">{totalCalories}</span>
                    </div>

                    {/* HYBRID INPUT CONTROLS */}
                    <div className="space-y-6">

                        {inputMode === 'visual' ? (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                                {/* Segmented Control */}
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm font-medium text-gray-400">
                                        <span>Small</span>
                                        <span className="text-white">Medium (Standard)</span>
                                        <span>Large</span>
                                    </div>
                                    <div className="bg-[#2C2C2E] p-1 rounded-2xl flex">
                                        {[0.75, 1, 1.5].map((size) => (
                                            <button
                                                key={size}
                                                onClick={() => setPortionSize(size as any)}
                                                className={`flex-1 py-4 rounded-xl text-sm font-bold transition-all ${portionSize === size ? 'bg-[#3A3A3C] text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}
                                            >
                                                {size}x
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Bread Toggle - Conditional */}
                                {data.hasBreadRisk && (
                                    <div
                                        onClick={() => setWithBread(!withBread)}
                                        className={`cursor-pointer border-2 rounded-2xl p-4 flex items-center justify-between transition-all ${withBread ? 'border-[#D0FD3E] bg-[#D0FD3E]/5' : 'border-transparent bg-[#2C2C2E]'}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="text-2xl">🥖</span>
                                            <div>
                                                <p className={`font-bold ${withBread ? 'text-white' : 'text-gray-400'}`}>With Bread</p>
                                                <p className="text-xs text-gray-500">+150 kcal</p>
                                            </div>
                                        </div>
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${withBread ? 'border-[#D0FD3E] bg-[#D0FD3E]' : 'border-gray-500'}`}>
                                            {withBread && <ArrowRight size={14} className="text-black" />}
                                        </div>
                                    </div>
                                )}

                                {/* Switch to Scale */}
                                <div className="flex justify-center pt-2">
                                    <button
                                        onClick={() => setInputMode('precise')}
                                        className="flex items-center gap-2 text-sm text-[#D0FD3E] hover:text-[#D0FD3E]/80 transition-colors py-2 px-4 rounded-full bg-[#D0FD3E]/10"
                                    >
                                        <Scale size={16} />
                                        <span>Use Kitchen Scale</span>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-white font-bold text-lg">Edit Ingredients</h3>
                                    <button
                                        onClick={() => setInputMode('visual')}
                                        className="text-[#D0FD3E] text-sm font-bold flex items-center gap-1"
                                    >
                                        <Weight size={14} />
                                        Visual Estimate
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {ingredients.map((ing, i) => (
                                        <div key={ing.name} className="flex items-center justify-between bg-[#2C2C2E] p-4 rounded-2xl">
                                            <span className="text-white font-medium">{ing.name}</span>

                                            <div className="flex items-center gap-4">
                                                <span className="text-gray-400 text-sm tabular-nums w-10 text-right">{ing.weight}g</span>
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => updateIngredientWeight(i, -10)}
                                                        className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white hover:bg-black/60 active:scale-95 transition-all text-lg"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <button
                                                        onClick={() => updateIngredientWeight(i, 10)}
                                                        className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white hover:bg-black/80 active:scale-95 transition-all"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                    </div>

                </div>

                {/* Fixed Footer Action */}
                <div className="p-6 pt-4 bg-[#1C1C1E] border-t border-gray-800">
                    <button
                        onClick={onClose}
                        className="w-full h-14 bg-[#D0FD3E] rounded-full text-black font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg shadow-[#D0FD3E]/20"
                    >
                        Add {totalCalories} kcal
                    </button>
                </div>

            </motion.div>
        </div>
    );
}
