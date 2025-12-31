"use client";

import { Plus, X, Check } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BottomNavBar from "@/components/BottomNavBar";
import GoalChart from "@/components/GoalChart";
import TimeFilter from "@/components/TimeFilter";

export default function ProgressPage() {
    const [isWeightModalOpen, setIsWeightModalOpen] = useState(false);
    const [currentWeight, setCurrentWeight] = useState(68.2);
    const [tempWeight, setTempWeight] = useState("68.2");

    const handleSaveWeight = () => {
        const val = parseFloat(tempWeight);
        if (!isNaN(val)) {
            setCurrentWeight(val);
            setIsWeightModalOpen(false);
        }
    };

    return (
        <div className="relative min-h-screen bg-[#F2F4F7] flex flex-col">
            {/* Main Content */}
            <main className="flex-1 px-5 pt-8 pb-32 space-y-6">

                {/* Chart Section */}
                <GoalChart
                    currentWeight={currentWeight}
                    onEditGoal={() => {
                        setTempWeight(currentWeight.toString());
                        setIsWeightModalOpen(true);
                    }}
                />

                {/* Filter Section */}
                <section className="space-y-4">
                    <TimeFilter />

                    {/* Placeholder List Items */}
                    <div className="space-y-3 opacity-50 pointer-events-none">
                        <div className="h-20 bg-white rounded-[24px] w-full" />
                        <div className="h-20 bg-white rounded-[24px] w-full" />
                    </div>
                </section>
            </main>

            {/* Floating Add to align with Home */}
            <div className="fixed bottom-24 right-5 z-40">
                <button
                    className="h-16 w-16 rounded-full bg-[#1C1C1E] flex items-center justify-center shadow-2xl text-white hover:scale-105 transition-transform"
                >
                    <Plus size={32} strokeWidth={2.5} />
                </button>
            </div>

            {/* Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 z-50 rounded-t-[32px] shadow-[0_-5px_20px_rgba(0,0,0,0.03)]">
                <BottomNavBar />
            </div>

            {/* Weight Update Modal */}
            <AnimatePresence>
                {isWeightModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={() => setIsWeightModalOpen(false)}
                        />
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="relative w-full max-w-sm bg-white rounded-[32px] p-6 shadow-2xl"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold text-black">Update Weight</h3>
                                <button onClick={() => setIsWeightModalOpen(false)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
                                    <X size={18} className="text-black" />
                                </button>
                            </div>

                            <div className="flex flex-col gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">Current Weight (kg)</label>
                                    <input
                                        type="number"
                                        value={tempWeight}
                                        onChange={(e) => setTempWeight(e.target.value)}
                                        className="w-full h-16 bg-gray-50 rounded-2xl text-3xl font-bold text-black px-4 text-center border-2 border-transparent focus:border-[#D0FD3E] outline-none transition-colors"
                                        autoFocus
                                    />
                                </div>

                                <button
                                    onClick={handleSaveWeight}
                                    className="w-full h-14 bg-[#1C1C1E] rounded-xl text-white font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
                                >
                                    <span>Save Update</span>
                                    <Check size={20} className="text-[#D0FD3E]" />
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
