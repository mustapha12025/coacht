"use client";

import { Plus } from "lucide-react";
import BottomNavBar from "@/components/BottomNavBar";
import GoalChart from "@/components/GoalChart";
import TimeFilter from "@/components/TimeFilter";

export default function ProgressPage() {
    return (
        <div className="relative min-h-screen bg-[#F2F4F7] flex flex-col">
            {/* Main Content */}
            <main className="flex-1 px-5 pt-8 pb-32 space-y-6">

                {/* Chart Section */}
                <GoalChart />

                {/* Filter Section */}
                <section className="space-y-4">
                    <TimeFilter />

                    {/* Placeholder List Items (if needed, mimicking 'Recently Eaten' or similar history) */}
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
        </div>
    );
}
