"use client";

import { Plus, Flame, ChevronRight, Camera, ArrowRight, X, Check } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BottomNavBar from "@/components/BottomNavBar";

export default function ProgressPage() {
    const [currentWeight, setCurrentWeight] = useState(68.2);
    const [isWeightModalOpen, setIsWeightModalOpen] = useState(false);
    const [tempWeight, setTempWeight] = useState("68.2");

    // MOCK DATA
    const streakDays = [
        { day: 'S', active: true },
        { day: 'M', active: true },
        { day: 'T', active: true },
        { day: 'W', active: false }, // Missed
        { day: 'T', active: true },
        { day: 'F', active: true }, // Today
        { day: 'S', active: false },
    ];

    const weightHistory = [69.5, 69.2, 68.8, 68.5, 68.2];
    const goalWeight = 65.0;

    const bmiValue = 22.4; // Mock BMI
    // Simple position for BMI marker (0-100 scale where 18.5=20%, 25=60%, 30=90%)
    const bmiPosition = 45; // "Healthy" roughly middle

    const handleSaveWeight = () => {
        const val = parseFloat(tempWeight);
        if (!isNaN(val)) {
            setCurrentWeight(val);
            setIsWeightModalOpen(false);
        }
    };

    return (
        <div className="relative min-h-screen bg-[#F2F4F7] flex flex-col font-sans text-slate-900 pb-32">

            {/* Header */}
            <header className="px-6 pt-12 pb-4 flex items-center justify-between">
                <h1 className="text-3xl font-extrabold tracking-tight">Your Progress</h1>
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-8 h-8 rounded-full" />
                </div>
            </header>

            <main className="px-5 space-y-6 flex-1 overflow-y-auto pb-8">

                {/* 1. STREAK CARD */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-[32px] p-6 shadow-sm relative overflow-hidden"
                >
                    <div className="flex items-center justify-between mb-6 relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center">
                                <Flame className="text-[#FF5722] fill-[#FF5722]" size={28} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold leading-none">12 Day Streak</h2>
                                <p className="text-sm text-gray-400 font-medium mt-1">Keep the fire burning! 🔥</p>
                            </div>
                        </div>
                        <div className="bg-orange-50 text-[#FF5722] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                            Level 3
                        </div>
                    </div>

                    {/* Calendar Row */}
                    <div className="flex justify-between items-center relative z-10">
                        {streakDays.map((day, i) => (
                            <div key={i} className="flex flex-col items-center gap-2">
                                <span className="text-xs font-bold text-gray-300">{day.day}</span>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all
                                    ${day.active
                                        ? "bg-[#FF5722] text-white shadow-lg shadow-orange-500/30 scale-100"
                                        : "bg-gray-100 text-gray-300 scale-90"
                                    }`}
                                >
                                    {day.active && <Check size={14} strokeWidth={4} />}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>


                {/* 2. BODY GALLERY */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div className="flex items-center justify-between px-2 mb-3">
                        <h3 className="font-bold text-lg">Progress Photos</h3>
                        <button className="text-blue-500 text-sm font-semibold flex items-center gap-1">
                            See all <ChevronRight size={14} />
                        </button>
                    </div>

                    <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 pl-1">
                        {/* Upload Button */}
                        <button className="w-32 h-40 shrink-0 border-2 border-dashed border-gray-300 rounded-[24px] flex flex-col items-center justify-center gap-3 bg-gray-50 hover:bg-gray-100 transition-colors group">
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                                <Plus size={24} className="text-gray-400" />
                            </div>
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Upload</span>
                        </button>

                        {/* Placeholder 1 */}
                        <div className="w-32 h-40 shrink-0 bg-gray-200 rounded-[24px] overflow-hidden relative">
                            <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg">
                                <span className="text-[10px] font-bold text-white">Oct 12</span>
                            </div>
                            <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-end justify-center pb-4 opacity-50">
                                <Camera size={32} className="text-white/40" />
                            </div>
                        </div>

                        {/* Placeholder 2 */}
                        <div className="w-32 h-40 shrink-0 bg-gray-200 rounded-[24px] overflow-hidden relative">
                            <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg">
                                <span className="text-[10px] font-bold text-white">Nov 01</span>
                            </div>
                            <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-end justify-center pb-4 opacity-50">
                                <Camera size={32} className="text-white/40" />
                            </div>
                        </div>
                    </div>
                </motion.div>


                {/* 3. WEIGHT CHART (Custom SVG) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-[32px] p-6 shadow-sm cursor-pointer"
                    onClick={() => {
                        setTempWeight(currentWeight.toString());
                        setIsWeightModalOpen(true);
                    }}
                >
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Current Weight</h3>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-extrabold tracking-tight">{currentWeight}</span>
                                <span className="text-gray-500 font-medium">kg</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Goal</h3>
                            <p className="font-bold text-lg">{goalWeight} kg</p>
                        </div>
                    </div>

                    {/* SVG Chart */}
                    <div className="relative w-full h-32">
                        <svg viewBox="0 0 300 100" className="w-full h-full overflow-visible">
                            <defs>
                                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#D0FD3E" stopOpacity="0.5" />
                                    <stop offset="100%" stopColor="#D0FD3E" stopOpacity="0" />
                                </linearGradient>
                            </defs>

                            {/* Grid Lines */}
                            <line x1="0" y1="25" x2="300" y2="25" stroke="#f1f5f9" strokeDasharray="4 4" />
                            <line x1="0" y1="75" x2="300" y2="75" stroke="#f1f5f9" strokeDasharray="4 4" />

                            {/* The Bezier Curve */}
                            <path
                                d="M0,80 C50,80 80,60 150,50 C220,40 250,20 300,30"
                                fill="none"
                                stroke="#D0FD3E"
                                strokeWidth="4"
                                strokeLinecap="round"
                            />
                            {/* Area Fill */}
                            <path
                                d="M0,80 C50,80 80,60 150,50 C220,40 250,20 300,30 V100 H0 Z"
                                fill="url(#chartGradient)"
                                stroke="none"
                            />

                            {/* Points */}
                            <circle cx="0" cy="80" r="4" fill="white" stroke="#D0FD3E" strokeWidth="2" />
                            <circle cx="150" cy="50" r="4" fill="white" stroke="#D0FD3E" strokeWidth="2" />
                            <circle cx="300" cy="30" r="6" fill="#D0FD3E" stroke="white" strokeWidth="3" />
                        </svg>

                        {/* Label Badge on last point */}
                        <div className="absolute top-[10px] right-0 translate-x-1/4 bg-black text-white text-[10px] font-bold px-2 py-1 rounded-full">
                            Now
                        </div>
                    </div>
                </motion.div>


                {/* 4. BMI CARD */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-[32px] p-6 shadow-sm"
                >
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg">BMI Score</h3>
                        <span className={`text-sm font-bold px-3 py-1 rounded-full ${bmiValue < 25 ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                            {bmiValue} · Healthy
                        </span>
                    </div>

                    <div className="relative h-4 bg-gray-100 rounded-full w-full overflow-hidden">
                        {/* Sections */}
                        <div className="absolute inset-0 flex w-full h-full">
                            <div className="w-[30%] bg-blue-200/50" /> {/* Under */}
                            <div className="w-[40%] bg-green-200/50" /> {/* Healthy */}
                            <div className="w-[30%] bg-orange-200/50" /> {/* Over */}
                        </div>
                        {/* Marker */}
                        <div
                            className="absolute top-0 bottom-0 w-1.5 bg-black rounded-full shadow-md z-10 transition-all duration-500"
                            style={{ left: `${bmiPosition}%` }}
                        />
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-wide">
                        <span>Under</span>
                        <span>Healthy</span>
                        <span>Over</span>
                    </div>
                </motion.div>

            </main>

            {/* Floating Add (Keep Existing) */}
            <div className="fixed bottom-24 right-5 z-40">
                <button
                    onClick={() => setIsWeightModalOpen(true)} // Linking to weight modal for demo
                    className="h-16 w-16 rounded-full bg-[#1C1C1E] flex items-center justify-center shadow-2xl text-white hover:scale-105 transition-transform"
                >
                    <Plus size={32} strokeWidth={2.5} />
                </button>
            </div>

            {/* Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 z-50 rounded-t-[32px] shadow-[0_-5px_20px_rgba(0,0,0,0.03)]">
                <BottomNavBar />
            </div>

            {/* Weight Modal */}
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
