"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import ChatOverlay from "@/components/ChatOverlay";
import FabMenu from "@/components/FabMenu";
import WorkoutModal from "@/components/WorkoutModal";
import MealInsightModal from "@/components/MealInsightModal";

// New Components
import DateStrip from "@/components/DateStrip";
import CalorieHero from "@/components/CalorieHero";
import MacroGrid from "@/components/MacroGrid";
import InsightCard from "@/components/InsightCard";
import WorkoutCard from "@/components/WorkoutCard";
import MealSlot from "@/components/MealSlot";
import BottomNavBar from "@/components/BottomNavBar";

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isFabMenuOpen, setIsFabMenuOpen] = useState(false);
  const [isWorkoutModalOpen, setIsWorkoutModalOpen] = useState(false);
  const [isMealModalOpen, setIsMealModalOpen] = useState(false);

  const handleMealSelect = () => {
    setIsFabMenuOpen(false);
    setTimeout(() => setIsMealModalOpen(true), 150);
  };

  return (
    <div className="relative min-h-screen pb-32 bg-[#F2F4F7]">
      {/* Scrollable Date Strip */}
      <div className="sticky top-0 bg-[#F2F4F7] z-30 pt-4 pb-2">
        <DateStrip />
      </div>

      <main className="px-5 space-y-5 relative z-10">

        {/* Calorie & Macros */}
        <section className="space-y-4">
          <CalorieHero />
          <MacroGrid />
        </section>

        {/* Alerts & Insights */}
        <section onClick={() => setIsChatOpen(true)} className="cursor-pointer active:scale-[0.99] transition-transform">
          <InsightCard />
        </section>

        {/* Daily Workout */}
        <section onClick={() => setIsWorkoutModalOpen(true)} className="cursor-pointer active:scale-[0.99] transition-transform">
          <WorkoutCard />
        </section>

        {/* Meals Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-black pl-1">Today's Meals</h2>
          <div className="space-y-3">
            <div onClick={handleMealSelect}>
              <MealSlot
                label="Breakfast"
                name="Oatmeal & Berries"
                calories={350}
                imageEmoji="🥣"
              />
            </div>
            <div onClick={handleMealSelect}>
              <MealSlot
                label="Lunch"
                name="Chicken Salad"
                calories={450}
                imageEmoji="🥗"
              />
            </div>
            <div onClick={handleMealSelect}>
              <MealSlot
                label="Dinner"
                name="Salmon & Veggies"
                calories={550}
                imageEmoji="🐟"
              />
            </div>
          </div>
        </section>

      </main>

      {/* Floating Controls */}
      <div className="fixed bottom-24 left-0 right-0 px-6 max-w-[430px] mx-auto z-40 flex items-center gap-4">
        <div
          className="flex-1 bg-black/90 backdrop-blur-md rounded-full h-14 flex items-center px-6 shadow-2xl cursor-pointer hover:bg-black transition-colors"
          onClick={() => setIsChatOpen(true)}
        >
          <span className="text-white/60 font-medium text-[15px]">Ask Coach AI...</span>
          <span className="ml-2 text-[#D0FD3E] text-xs font-bold uppercase tracking-wide">Beta</span>
        </div>
        <button
          className="h-16 w-16 rounded-full bg-[#D0FD3E] flex items-center justify-center shadow-xl shadow-[#D0FD3E]/30 text-black hover:scale-105 transition-transform"
          onClick={() => setIsFabMenuOpen(true)}
        >
          <Plus size={32} strokeWidth={2.5} />
        </button>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 z-50 rounded-t-[32px] shadow-[0_-5px_20px_rgba(0,0,0,0.03)]">
        <BottomNavBar />
      </div>

      {/* Overlays */}
      {isChatOpen && <ChatOverlay onClose={() => setIsChatOpen(false)} />}

      {isFabMenuOpen && (
        <FabMenu
          onClose={() => setIsFabMenuOpen(false)}
          onMealSelect={handleMealSelect}
        />
      )}

      {isWorkoutModalOpen && <WorkoutModal onClose={() => setIsWorkoutModalOpen(false)} />}

      {isMealModalOpen && <MealInsightModal onClose={() => setIsMealModalOpen(false)} />}
    </div>
  );
}
