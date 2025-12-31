"use client";

import { useState, useEffect } from "react";
import { Plus, Flame, Check } from "lucide-react";
import ChatOverlay from "@/components/ChatOverlay";
import FabMenu from "@/components/FabMenu";
import WorkoutModal from "@/components/WorkoutModal";
import MealInsightModal, { MealData } from "@/components/MealInsightModal";
import BottomNavBar from "@/components/BottomNavBar";
import SmartSwapDrawer from "@/components/SmartSwapDrawer";
import { Meal } from "@/data/meals_db";

// Components
import DateStrip from "@/components/DateStrip";
import CalorieHero from "@/components/CalorieHero";
import MacroGrid from "@/components/MacroGrid";
import InsightCard from "@/components/InsightCard";
import WorkoutCard from "@/components/WorkoutCard";
import MealSlot from "@/components/MealSlot";

// Context
import { useUser } from "@/context/UserContext";
import { AnimatePresence, motion } from "framer-motion";

// --- STATE MOCK DATA ---
const MEAL_SWAP_OPTIONS = {
  breakfast: [
    { name: "Oatmeal & Berries", calories: 350, icon: "🥣" },
    { name: "Greek Yogurt Bowl", calories: 350, icon: "🍦" }
  ],
  lunch: [
    { name: "Chicken Salad", calories: 450, icon: "🥗" },
    { name: "Turkey Wrap", calories: 450, icon: "🌯" }
  ],
  dinner: [
    { name: "Salmon & Veggies", calories: 550, icon: "🐟" },
    { name: "Tofu Stir-Fry", calories: 550, icon: "🍲" }
  ]
};

// --- INSIGHT MODAL DATA ---
const MOCK_INSIGHT_DATA: Record<string, MealData> = {
  'pasta': {
    id: 'pasta',
    name: 'Creamy Tomato Pasta',
    image: 'https://images.unsplash.com/photo-1626844131082-256783844137?q=80&w=1935&auto=format&fit=crop',
    ingredients: [
      { name: 'Pasta', weight: 150, calPer100g: 131 },
      { name: 'Tomato Cream Sauce', weight: 120, calPer100g: 80 },
      { name: 'Parmesan Cheese', weight: 20, calPer100g: 431 }
    ]
  },
  'burger': {
    id: 'burger',
    name: 'Classic Cheeseburger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop',
    ingredients: [
      { name: 'Beef Patty', weight: 150, calPer100g: 250 },
      { name: 'Brioche Bun', weight: 80, calPer100g: 280 },
      { name: 'Cheddar Cheese', weight: 30, calPer100g: 402 },
      { name: 'Lettuce & Onion', weight: 50, calPer100g: 15 }
    ]
  },
  'chicken': {
    id: 'chicken',
    name: 'Grilled Chicken Breast',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?q=80&w=1969&auto=format&fit=crop',
    ingredients: [
      { name: 'Chicken Breast', weight: 200, calPer100g: 165 },
      { name: 'Olive Oil', weight: 10, calPer100g: 884 },
      { name: 'Mixed Spices', weight: 5, calPer100g: 0 }
    ]
  },
  'tuna': {
    id: 'tuna',
    name: 'Fresh Tuna Salad',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1780&auto=format&fit=crop',
    ingredients: [
      { name: 'Tuna', weight: 120, calPer100g: 132 },
      { name: 'Mixed Greens', weight: 100, calPer100g: 20 },
      { name: 'Vinaigrette', weight: 30, calPer100g: 450 }
    ]
  },
  'turkey': {
    id: 'turkey',
    name: 'Turkey Sandwich',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=1773&auto=format&fit=crop',
    ingredients: [
      { name: 'Turkey Breast', weight: 100, calPer100g: 104 },
      { name: 'Whole Wheat Bread', weight: 60, calPer100g: 247 },
      { name: 'Mustard', weight: 15, calPer100g: 66 }
    ]
  },
  'default': {
    id: 'default',
    name: 'Unknown Meal',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1780&auto=format&fit=crop',
    ingredients: []
  }
};

// --- WORKOUT PLAN DATA ---
const WORKOUT_PLAN = [
  { focus: "Push (Chest/Tri/Shoulders)", calories: 350, duration: 45 },
  { focus: "Pull (Back/Biceps)", calories: 400, duration: 50 },
  { focus: "Legs & Abs", calories: 500, duration: 60 },
  { focus: "Rest / Light Cardio", calories: 150, duration: 30 }
];


export default function Home() {
  const { logWorkout, userProfile } = useUser();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isFabMenuOpen, setIsFabMenuOpen] = useState(false);
  const [isWorkoutModalOpen, setIsWorkoutModalOpen] = useState(false);

  // Toast State
  const [toast, setToast] = useState<{ message: string, visible: boolean }>({ message: '', visible: false });

  // Smart Swap Drawer State
  const [swapState, setSwapState] = useState<{ isOpen: boolean; mealId: string | null }>({
    isOpen: false,
    mealId: null
  });

  // Data State for Modal
  const [selectedMealData, setSelectedMealData] = useState<MealData | null>(null);

  // State for Nutrition Display Mode ('left' or 'eaten')
  const [nutritionView, setNutritionView] = useState<'left' | 'eaten'>('left');

  // State for Meal Swaps (0 = Original, 1 = Alternative)
  const [mealIndices, setMealIndices] = useState({
    breakfast: 0,
    lunch: 0,
    dinner: 0
  });

  // Workout State
  const [currentDayIndex, setCurrentDayIndex] = useState(0);

  const toggleNutritionView = () => {
    setNutritionView(prev => prev === 'left' ? 'eaten' : 'left');
  };

  const handleFabMealSelect = (mealId: string) => {
    setIsFabMenuOpen(false);

    if (mealId === 'log_workout') {
      setIsWorkoutModalOpen(true);
      return;
    }
    if (mealId === 'snap_food') {
      setToast({ message: "Camera active...", visible: true });
      setTimeout(() => setToast({ message: '', visible: false }), 2000);
      return;
    }
    if (mealId === 'voice_log') {
      setToast({ message: "Listening...", visible: true });
      setTimeout(() => setToast({ message: '', visible: false }), 2000);
      return;
    }

    // Use fallback if ID not found
    const data = MOCK_INSIGHT_DATA[mealId] || MOCK_INSIGHT_DATA['default'];
    setSelectedMealData(data);
  };

  const INSIGHT_MESSAGE = "Let's stick to low sugar tonight for a better tomorrow! 🌿";

  const handleSlotClick = () => {
    setSelectedMealData(MOCK_INSIGHT_DATA['chicken']);
  };

  const handleSwap = (type: keyof typeof MEAL_SWAP_OPTIONS, direction: 'next' | 'prev') => {
    setMealIndices(prev => ({
      ...prev,
      [type]: direction === 'next' ? 1 : 0
    }));
  };

  // New Handler for Smart Swap
  const openSmartSwap = (mealId: string) => {
    setSwapState({ isOpen: true, mealId });
  };

  const handleSmartSwapSelect = (meal: Meal) => {
    // Logic to actually replace the meal in the main list would go here
    // For now, demo just closes and alerts
    console.log("Swapped to", meal.name);
    setSwapState({ isOpen: false, mealId: null });
    // Show toast for swap
    setToast({ message: `Swapped to ${meal.name}`, visible: true });
    setTimeout(() => setToast({ message: '', visible: false }), 3000);
  };

  const currentWorkout = WORKOUT_PLAN[currentDayIndex % WORKOUT_PLAN.length];

  const handleWorkoutComplete = (calories: number) => {
    // SILENT SYNC LOGIC
    logWorkout(calories);

    // Close immediate
    setIsWorkoutModalOpen(false);

    // Show Toast
    setToast({ message: `🔥 +${calories} kcal added to your day`, visible: true });
    setTimeout(() => setToast({ message: '', visible: false }), 4000);

    // Advance day
    setCurrentDayIndex(prev => prev + 1);
  };

  return (
    <div className="relative min-h-screen pb-32 bg-[#F2F4F7]">

      {/* Top Header */}
      <header className="sticky top-0 bg-[#F2F4F7] z-30 px-5 pt-6 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Apple Logo SVG */}
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-black" xmlns="http://www.w3.org/2000/svg">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.8-1.31.05-2.3-1.23-3.13-2.45-1.63-2.37-2.83-5.59-1.69-8.4 1.14-2.83 4.19-3.47 5.75-2.07l.03.03c.5.42 1.34 1.39 2.45 1.39 1.11 0 1.95-.97 2.45-1.39l.03-.03c1.56-1.4 4.61-.76 5.75 2.07.41 1.05.69 2.14.84 3.24-2.6.86-3.84 3.73-2.87 6.13zm-4.36-16.1c-2.15 0-3.95 1.76-3.95 3.92 0 .14.02.26.04.39 2.17-.18 4.07-1.92 4.07-4.13 0-.11 0-.25-.03-.38-.04 0-.09.02-.13.02z" />
          </svg>
          <span className="text-2xl font-bold tracking-tight text-black">Coach AI</span>
        </div>

        <div className="flex items-center gap-1 bg-white rounded-full px-3 py-1.5 shadow-sm border border-gray-100">
          <Flame size={18} className="text-orange-500 fill-orange-500" />
          <span className="text-black font-bold text-sm">{userProfile.burnedCalories || 0}</span>
        </div>
      </header>

      {/* Date Strip */}
      <div className="sticky top-[68px] bg-[#F2F4F7] z-30 pb-2">
        <DateStrip />
      </div>

      <main className="px-5 space-y-5 relative z-10 mt-2">

        {/* Calorie & Macros */}
        <section className="space-y-4">
          <CalorieHero
            viewMode={nutritionView}
            onClick={toggleNutritionView}
          />
          <MacroGrid
            viewMode={nutritionView}
            onClick={toggleNutritionView}
          />
        </section>

        {/* Alerts & Insights */}
        <section onClick={() => setIsChatOpen(true)} className="cursor-pointer active:scale-[0.99] transition-transform">
          <InsightCard message={INSIGHT_MESSAGE} />
        </section>

        {/* Daily Workout (Dynamic) */}
        <section>
          <WorkoutCard
            dayNumber={currentDayIndex + 1}
            focus={currentWorkout.focus}
            duration={currentWorkout.duration}
            onComplete={() => handleWorkoutComplete(currentWorkout.calories)} // Default complete from card vs modal
            onClick={() => setIsWorkoutModalOpen(true)}
          />
        </section>

        {/* Meals Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-black pl-1">Today's Meals</h2>
          <div className="space-y-3">
            {/* Breakfast */}
            <MealSlot
              label="Breakfast"
              name={MEAL_SWAP_OPTIONS.breakfast[mealIndices.breakfast].name}
              calories={MEAL_SWAP_OPTIONS.breakfast[mealIndices.breakfast].calories}
              imageEmoji={MEAL_SWAP_OPTIONS.breakfast[mealIndices.breakfast].icon}
              onSwap={() => openSmartSwap('Breakfast')}
              onBack={() => handleSwap('breakfast', 'prev')}
              onClick={handleSlotClick}
              quickOptions={[
                { name: "Oatmeal", emoji: "🥣" },
                { name: "Pancakes", emoji: "🥞" },
                { name: "Toast", emoji: "🍞" }
              ]}
              onQuickSwap={(opt) => {
                setToast({ message: `Swapped to ${opt.name}`, visible: true });
                setTimeout(() => setToast({ message: '', visible: false }), 2000);
              }}
            />

            {/* Lunch */}
            <MealSlot
              label="Lunch"
              name={MEAL_SWAP_OPTIONS.lunch[mealIndices.lunch].name}
              calories={MEAL_SWAP_OPTIONS.lunch[mealIndices.lunch].calories}
              imageEmoji={MEAL_SWAP_OPTIONS.lunch[mealIndices.lunch].icon}
              onSwap={() => openSmartSwap('Lunch')}
              onBack={() => handleSwap('lunch', 'prev')}
              onClick={handleSlotClick}
              quickOptions={[
                { name: "Chorba", emoji: "🥣" },
                { name: "Sardines", emoji: "🐟" },
                { name: "Caesar", emoji: "🥗" }
              ]}
              onQuickSwap={(opt) => {
                setToast({ message: `Swapped to ${opt.name}`, visible: true });
                setTimeout(() => setToast({ message: '', visible: false }), 2000);
              }}
            />

            {/* Dinner */}
            <MealSlot
              label="Dinner"
              name={MEAL_SWAP_OPTIONS.dinner[mealIndices.dinner].name}
              calories={MEAL_SWAP_OPTIONS.dinner[mealIndices.dinner].calories}
              imageEmoji={MEAL_SWAP_OPTIONS.dinner[mealIndices.dinner].icon}
              onSwap={() => openSmartSwap('Dinner')}
              onBack={() => handleSwap('dinner', 'prev')}
              onClick={handleSlotClick}
              quickOptions={[
                { name: "Soup", emoji: "🥣" },
                { name: "Pizza", emoji: "🍕" },
                { name: "Bourak", emoji: "🌭" }
              ]}
              onQuickSwap={(opt) => {
                setToast({ message: `Swapped to ${opt.name}`, visible: true });
                setTimeout(() => setToast({ message: '', visible: false }), 2000);
              }}
            />
          </div>
        </section>

      </main>

      {/* Floating Controls */}
      <div className="fixed bottom-24 left-0 right-0 px-6 max-w-[430px] mx-auto z-40 flex justify-end">
        <button
          className="h-16 w-16 rounded-full bg-[#D0FD3E] flex items-center justify-center shadow-xl shadow-[#D0FD3E]/30 text-black hover:scale-110 active:scale-95 transition-all"
          onClick={() => setIsFabMenuOpen(true)}
        >
          <Plus size={32} strokeWidth={2.5} />
        </button>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 z-50 rounded-t-[32px] shadow-[0_-5px_20px_rgba(0,0,0,0.03)]">
        <BottomNavBar />
      </div>

      {/* TOAST NOTIFICATION */}
      <AnimatePresence>
        {toast.visible && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-28 left-0 right-0 z-[100] flex justify-center pointer-events-none"
          >
            <div className="bg-[#1C1C1E] text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 backdrop-blur-md border border-white/10">
              <div className="w-5 h-5 rounded-full bg-[#D0FD3E] flex items-center justify-center text-black">
                <Check size={12} strokeWidth={4} />
              </div>
              <span className="font-semibold text-sm">{toast.message}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlays */}
      {isChatOpen && <ChatOverlay onClose={() => setIsChatOpen(false)} initialMessage={INSIGHT_MESSAGE} />}

      {isFabMenuOpen && (
        <FabMenu
          onClose={() => setIsFabMenuOpen(false)}
          onMealSelect={handleFabMealSelect}
        />
      )}

      {isWorkoutModalOpen && (
        <WorkoutModal
          data={currentWorkout}
          onClose={() => setIsWorkoutModalOpen(false)}
          onLog={handleWorkoutComplete}
        />
      )}

      {/* Conditionally render modal only if data exists */}
      {selectedMealData && (
        <MealInsightModal
          data={selectedMealData}
          onClose={() => setSelectedMealData(null)}
        />
      )}

      {/* Smart Swap Drawer */}
      <SmartSwapDrawer
        isOpen={swapState.isOpen}
        onClose={() => setSwapState({ isOpen: false, mealId: null })}
        currentMeal={swapState.mealId || "Meal"}
        onSelectMeal={handleSmartSwapSelect}
      />
    </div>
  );
}
