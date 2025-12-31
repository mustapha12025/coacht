"use client";

import { ChevronRight, Shield, LogOut, HelpCircle, ChevronLeft } from "lucide-react";
import { useUser } from "@/context/UserContext";
import BottomNavBar from "@/components/BottomNavBar";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SettingsPage() {
    const { userProfile, updateProfile } = useUser();

    // Local state for modals could go here if needed, 
    // but for simple toggles we use UserContext directly.
    const [isWeightModalOpen, setIsWeightModalOpen] = useState(false);
    const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
    const [tempValue, setTempValue] = useState("");

    const toggleDiabetes = () => {
        updateProfile({
            healthCondition: userProfile.healthCondition === 'diabetes' ? 'none' : 'diabetes'
        });
    };

    const toggleEconomic = () => {
        updateProfile({
            budgetPref: userProfile.budgetPref === 'economic' ? 'open' : 'economic'
        });
    };

    const toggleBurnedCalories = () => {
        updateProfile({
            addBurnedToBudget: !userProfile.addBurnedToBudget
        });
    };

    const saveWeight = () => {
        // In a real app we'd save this to a weight history too
        // For now just console log or toast
        setIsWeightModalOpen(false);
    };

    const saveGoal = () => {
        const val = parseInt(tempValue);
        if (!isNaN(val)) {
            updateProfile({ dailyCalories: val });
        }
        setIsGoalModalOpen(false);
    };

    return (
        <div className="relative min-h-screen bg-[#F2F4F7] flex flex-col font-sans text-slate-900 pb-32">

            {/* Header */}
            <header className="px-6 pt-12 pb-4 flex items-center justify-between sticky top-0 bg-[#F2F4F7] z-20">
                <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-black/5 transition-colors">
                    <ChevronLeft size={24} />
                </Link>
                <h1 className="text-xl font-bold tracking-tight">Settings</h1>
                <div className="w-8" /> {/* Spacer */}
            </header>

            <main className="px-5 space-y-8 flex-1 overflow-y-auto">

                {/* SECTION: APP LOGIC */}
                <section className="space-y-3">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-2">Preferences</h2>
                    <div className="bg-white rounded-[24px] overflow-hidden shadow-sm">

                        {/* Diabetes Mode */}
                        <div className="flex items-center justify-between p-4 border-b border-gray-100">
                            <div>
                                <h3 className="font-semibold text-[15px]">Diabetes Mode</h3>
                                <p className="text-xs text-gray-500 mt-0.5">Prioritize low sugar suggestions</p>
                            </div>
                            <button
                                onClick={toggleDiabetes}
                                className={`w-12 h-7 rounded-full transition-colors relative ${userProfile.healthCondition === 'diabetes' ? 'bg-green-500' : 'bg-gray-200'}`}
                            >
                                <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${userProfile.healthCondition === 'diabetes' ? 'translate-x-5' : 'translate-x-0'}`} />
                            </button>
                        </div>

                        {/* Add Burned Calories */}
                        <div className="flex items-center justify-between p-4 border-b border-gray-100">
                            <div>
                                <h3 className="font-semibold text-[15px]">Add Burned Calories</h3>
                                <p className="text-xs text-gray-500 mt-0.5">Increase daily budget with exercise</p>
                            </div>
                            <button
                                onClick={toggleBurnedCalories}
                                className={`w-12 h-7 rounded-full transition-colors relative ${userProfile.addBurnedToBudget ? 'bg-green-500' : 'bg-gray-200'}`}
                            >
                                <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${userProfile.addBurnedToBudget ? 'translate-x-5' : 'translate-x-0'}`} />
                            </button>
                        </div>

                        {/* Economic Filter */}
                        <div className="flex items-center justify-between p-4">
                            <div>
                                <h3 className="font-semibold text-[15px]">Economic Filter</h3>
                                <p className="text-xs text-gray-500 mt-0.5">Suggest budget-friendly ingredients</p>
                            </div>
                            <button
                                onClick={toggleEconomic}
                                className={`w-12 h-7 rounded-full transition-colors relative ${userProfile.budgetPref === 'economic' ? 'bg-green-500' : 'bg-gray-200'}`}
                            >
                                <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${userProfile.budgetPref === 'economic' ? 'translate-x-5' : 'translate-x-0'}`} />
                            </button>
                        </div>

                    </div>
                </section>

                {/* SECTION: MY BODY */}
                <section className="space-y-3">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-2">My Body</h2>
                    <div className="bg-white rounded-[24px] overflow-hidden shadow-sm">

                        {/* Current Weight */}
                        <button
                            onClick={() => { setTempValue("68.2"); setIsWeightModalOpen(true); }}
                            className="w-full flex items-center justify-between p-4 border-b border-gray-100 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                        >
                            <span className="font-semibold text-[15px]">Current Weight</span>
                            <div className="flex items-center gap-2">
                                <span className="text-gray-500 text-sm">68.2 kg</span>
                                <ChevronRight size={18} className="text-gray-300" />
                            </div>
                        </button>

                        {/* Daily Goal */}
                        <button
                            onClick={() => { setTempValue(userProfile.dailyCalories.toString()); setIsGoalModalOpen(true); }}
                            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                        >
                            <span className="font-semibold text-[15px]">Daily Goal</span>
                            <div className="flex items-center gap-2">
                                <span className="text-gray-500 text-sm">{userProfile.dailyCalories} kcal</span>
                                <ChevronRight size={18} className="text-gray-300" />
                            </div>
                        </button>

                    </div>
                </section>

                {/* SECTION: AESTHETICS (Extra Touch?) or just SUPPORT as requested */}

                {/* SECTION: SUPPORT */}
                <section className="space-y-3">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-2">Support</h2>
                    <div className="bg-white rounded-[24px] overflow-hidden shadow-sm">

                        <button className="w-full flex items-center justify-between p-4 border-b border-gray-100 hover:bg-gray-50 max-h-[56px]">
                            <div className="flex items-center gap-3">
                                <HelpCircle size={20} className="text-blue-500" />
                                <span className="font-semibold text-[15px]">Help Center</span>
                            </div>
                            <ChevronRight size={18} className="text-gray-300" />
                        </button>

                        <button className="w-full flex items-center justify-between p-4 border-b border-gray-100 hover:bg-gray-50 max-h-[56px]">
                            <div className="flex items-center gap-3">
                                <Shield size={20} className="text-gray-500" />
                                <span className="font-semibold text-[15px]">Privacy Policy</span>
                            </div>
                            <ChevronRight size={18} className="text-gray-300" />
                        </button>

                        <button className="w-full flex items-center justify-between p-4 hover:bg-red-50 max-h-[56px]">
                            <div className="flex items-center gap-3">
                                <LogOut size={20} className="text-red-500" />
                                <span className="font-semibold text-[15px] text-red-500">Log Out</span>
                            </div>
                        </button>

                    </div>
                </section>

                <p className="text-center text-xs text-gray-400 font-medium pt-4 pb-8">
                    Coach AI v1.0.2
                </p>

            </main>

            {/* Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 z-50 rounded-t-[32px] shadow-[0_-5px_20px_rgba(0,0,0,0.03)]">
                <BottomNavBar />
            </div>

            {/* MODALS */}
            <AnimatePresence>
                {/* Weight Modal */}
                {isWeightModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={() => setIsWeightModalOpen(false)}
                        />
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                            className="relative w-full max-w-xs bg-white rounded-[24px] p-6 shadow-2xl"
                        >
                            <h3 className="font-bold text-lg mb-4">Update Weight</h3>
                            <input
                                type="number"
                                value={tempValue}
                                onChange={(e) => setTempValue(e.target.value)}
                                className="w-full bg-gray-100 rounded-xl p-3 text-xl font-bold text-center mb-6 outline-none focus:ring-2 ring-green-400"
                                autoFocus
                            />
                            <button onClick={saveWeight} className="w-full bg-[#1C1C1E] text-white font-bold py-3 rounded-xl">Save</button>
                        </motion.div>
                    </div>
                )}

                {/* Goal Modal */}
                {isGoalModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={() => setIsGoalModalOpen(false)}
                        />
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                            className="relative w-full max-w-xs bg-white rounded-[24px] p-6 shadow-2xl"
                        >
                            <h3 className="font-bold text-lg mb-4">Daily Calorie Goal</h3>
                            <p className="text-xs text-gray-500 mb-4">Recommended: 2000-2500 for maintenance.</p>
                            <input
                                type="number"
                                value={tempValue}
                                onChange={(e) => setTempValue(e.target.value)}
                                className="w-full bg-gray-100 rounded-xl p-3 text-xl font-bold text-center mb-6 outline-none focus:ring-2 ring-green-400"
                                autoFocus
                            />
                            <button onClick={saveGoal} className="w-full bg-[#D0FD3E] text-black font-bold py-3 rounded-xl">Set Goal</button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </div>
    );
}
