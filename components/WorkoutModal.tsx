import { X, Calendar, ChevronRight, Check, Pencil, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface WorkoutModalProps {
    data: {
        focus: string;
        calories: number;
        duration: number;
    };
    onClose: () => void;
    onLog: (calories: number) => void;
}

// Initial Plan Data
const INITIAL_PLAN = [
    { day: 1, focus: "Push (Chest/Tri/Shoulders)", category: "Gym" },
    { day: 2, focus: "Pull (Back/Biceps)", category: "Gym" },
    { day: 3, focus: "Legs & Abs", category: "Gym" },
    { day: 4, focus: "Rest / Light Cardio", category: "Rest" },
];

// Editor Options structure
const ACTIVITY_CATEGORIES = [
    { id: "Gym", icon: "🏋️", label: "Gym" },
    { id: "Home", icon: "🏠", label: "Home" },
    { id: "Cardio", icon: "🏃", label: "Cardio" },
    { id: "Sport", icon: "⚽", label: "Sport" },
    { id: "Rest", icon: "😴", label: "Rest" },
];

const FOCUS_AREAS: Record<string, string[]> = {
    "Gym": ["Chest", "Back", "Legs", "Shoulders", "Arms", "Abs", "Push", "Pull"],
    "Home": ["Full Body", "HIIT", "Yoga", "Abs", "Pushups"],
    "Cardio": ["Run", "Walk", "Cycle", "HIIT", "Swim"],
    "Sport": ["Football", "Basketball", "Boxing", "Tennis", "General"],
    "Rest": ["Active Recovery", "Full Rest", "Stretch"],
};

export default function WorkoutModal({ data, onClose, onLog }: WorkoutModalProps) {
    // View State
    const [view, setView] = useState<'main' | 'calendar' | 'types'>('main');

    // Editor State
    const [plan, setPlan] = useState(INITIAL_PLAN);
    const [editingDayId, setEditingDayId] = useState<number | null>(null);
    const [editorCategory, setEditorCategory] = useState("Gym");

    // Validated Data State
    const [currentFocus, setCurrentFocus] = useState(data.focus);
    const [duration, setDuration] = useState(data.duration);
    const [intensity, setIntensity] = useState(5); // 1-10

    const calculatedCalories = Math.round(duration * (intensity + 3));

    // Handlers
    const handleUpdatePlan = (dayId: number, newFocus: string, newCategory: string) => {
        setPlan(prev => prev.map(d => d.day === dayId ? { ...d, focus: newFocus, category: newCategory } : d));

        // If we edited the currently selected day (simulated logic since we don't pass day ID in props correctly yet)
        // just update the main focus for feedback
        if (dayId === 1) setCurrentFocus(newFocus);

        setEditingDayId(null);
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-end justify-center md:items-center">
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
                className="relative w-full max-w-[430px] bg-[#1C1C1E] rounded-t-[32px] md:rounded-[32px] overflow-hidden flex flex-col shadow-2xl pb-8 max-h-[90vh]"
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 pb-2 shrink-0 z-10 bg-[#1C1C1E]">
                    <h2 className="text-2xl font-bold text-white">
                        {editingDayId ? `Edit Day ${editingDayId}` :
                            view === 'main' ? 'Log Workout' :
                                view === 'calendar' ? 'Workout Plan' : 'Select Type'}
                    </h2>
                    <div className="flex items-center gap-4">
                        {/* Calendar Icon Trigger */}
                        {!editingDayId && (
                            <button
                                onClick={() => setView(view === 'calendar' ? 'main' : 'calendar')}
                                className={`transition-colors ${view === 'calendar' ? 'text-[#D0FD3E]' : 'text-gray-400 hover:text-white'}`}
                            >
                                <Calendar size={24} />
                            </button>
                        )}
                        <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                            <X size={18} />
                        </button>
                    </div>
                </div>

                {/* Body Content Container */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8 relative min-h-[400px]">

                    <AnimatePresence mode="popLayout" initial={false}>
                        {/* MAIN VIEW */}
                        {view === 'main' && !editingDayId && (
                            <motion.div
                                key="main"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                {/* Selected Workout Display */}
                                <div
                                    onClick={() => setView('types')}
                                    className="bg-[#2C2C2E] rounded-2xl p-4 flex items-center gap-4 cursor-pointer hover:bg-[#3A3A3C] transition-colors border border-transparent hover:border-gray-600"
                                >
                                    <div className="w-12 h-12 bg-[#D0FD3E] rounded-xl flex items-center justify-center text-2xl">
                                        💪
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">Selected Plan</p>
                                        <h3 className="text-white font-bold text-lg">{currentFocus}</h3>
                                    </div>
                                    <ChevronRight className="text-gray-500" />
                                </div>

                                {/* Sliders... (Reused UI) */}
                                <div className="space-y-4">
                                    <div className="flex justify-between items-end">
                                        <label className="text-white font-semibold">Duration</label>
                                        <span className="text-[#D0FD3E] font-mono text-xl">{duration} min</span>
                                    </div>
                                    <input type="range" min="0" max="120" value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#D0FD3E]" />
                                </div>

                                <div className="space-y-4">
                                    <div className="flex justify-between items-end">
                                        <label className="text-white font-semibold">Intensity</label>
                                        <span className={`font-mono text-xl ${intensity <= 3 ? "text-blue-400" :
                                                intensity <= 6 ? "text-yellow-400" :
                                                    intensity <= 8 ? "text-orange-500" : "text-red-500"
                                            }`}>Level {intensity}</span>
                                    </div>
                                    <input type="range" min="1" max="10" value={intensity} onChange={(e) => setIntensity(Number(e.target.value))} className="w-full h-2 bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 rounded-lg appearance-none cursor-pointer accent-white" />
                                    <p className="text-center text-sm font-medium pt-1 text-gray-300">
                                        {intensity <= 3 ? "Light Warmup 😌" :
                                            intensity <= 6 ? "Sweating / Moderate 😅" :
                                                intensity <= 8 ? "Hard Training 😤" : "Total Failure / Extreme 🥵"}
                                    </p>
                                </div>

                                <div className="flex items-center justify-center gap-2 pt-2">
                                    <span className="text-gray-400">Estimated Burn:</span>
                                    <span className="text-3xl font-bold text-white tracking-tight">{calculatedCalories}</span>
                                    <span className="text-[#D0FD3E] text-sm font-bold">CAL</span>
                                </div>
                            </motion.div>
                        )}


                        {/* CALENDAR VIEW (PLAN EDITOR) */}
                        {view === 'calendar' && !editingDayId && (
                            <motion.div
                                key="calendar"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="space-y-3"
                            >
                                <p className="text-gray-400 text-sm mb-4">Tap a pencil to edit that day's routine.</p>
                                <div className="space-y-3">
                                    {plan.map((day) => (
                                        <div
                                            key={day.day}
                                            className="flex items-center justify-between p-4 bg-[#2C2C2E] rounded-2xl group transition-colors"
                                        >
                                            <div
                                                className="cursor-pointer flex-1"
                                                onClick={() => {
                                                    setCurrentFocus(day.focus);
                                                    setView('main');
                                                }}
                                            >
                                                <span className="text-[#D0FD3E] font-bold text-xs uppercase tracking-wider block mb-1">Day {day.day}</span>
                                                <h3 className="text-white font-bold">{day.focus}</h3>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                {currentFocus === day.focus && <Check className="text-[#D0FD3E]" size={20} />}
                                                <button
                                                    onClick={() => {
                                                        setEditingDayId(day.day);
                                                        setEditorCategory(day.category); // Pre-fill category
                                                    }}
                                                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
                                                >
                                                    <Pencil size={18} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}


                        {/* DAY EDITOR SHEET */}
                        {editingDayId !== null && (
                            <motion.div
                                key="editor"
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 50 }}
                                className="space-y-6"
                            >
                                {/* Row 1: Categories */}
                                <div className="space-y-3">
                                    <label className="text-gray-400 text-xs font-bold uppercase tracking-wider">Activity Type</label>
                                    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                                        {ACTIVITY_CATEGORIES.map(cat => (
                                            <button
                                                key={cat.id}
                                                onClick={() => setEditorCategory(cat.id)}
                                                className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all whitespace-nowrap ${editorCategory === cat.id
                                                    ? "bg-[#D0FD3E] border-[#D0FD3E] text-black shadow-lg shadow-[#D0FD3E]/20"
                                                    : "bg-[#2C2C2E] border-transparent text-gray-400 hover:bg-[#3A3A3C]"
                                                    }`}
                                            >
                                                <span className="text-lg">{cat.icon}</span>
                                                <span className="font-bold text-sm">{cat.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Row 2: Focus Areas */}
                                <div className="space-y-3">
                                    <label className="text-gray-400 text-xs font-bold uppercase tracking-wider">Focus Area</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {FOCUS_AREAS[editorCategory].map(focus => (
                                            <button
                                                key={focus}
                                                onClick={() => handleUpdatePlan(editingDayId!, focus, editorCategory)}
                                                className="bg-[#2C2C2E] p-4 rounded-xl text-white font-medium hover:bg-white hover:text-black transition-colors text-center"
                                            >
                                                {focus}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    onClick={() => setEditingDayId(null)}
                                    className="w-full flex items-center justify-center gap-2 text-gray-500 py-4 hover:text-white transition-colors"
                                >
                                    <ArrowLeft size={16} />
                                    <span className="text-sm font-medium">Cancel Edit</span>
                                </button>
                            </motion.div>
                        )}

                        {/* TYPE SELECTOR (Legacy/Manual) */}
                        {view === 'types' && !editingDayId && (
                            <motion.div key="types" className="text-center py-10">
                                <p className="text-gray-400">Manual Type Selector (Superseded by Plan Editor)</p>
                                <button onClick={() => setView('main')} className="text-[#D0FD3E] mt-4 font-bold">Go Back</button>
                            </motion.div>
                        )}

                    </AnimatePresence>
                </div>

                {/* Action Button (Main View) */}
                {view === 'main' && !editingDayId && (
                    <div className="px-6 shrink-0 mt-auto">
                        <button
                            onClick={() => onLog(calculatedCalories)}
                            className="w-full h-14 bg-[#D0FD3E] rounded-full text-black font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg shadow-[#D0FD3E]/20"
                        >
                            Log Workout
                        </button>
                    </div>
                )}

            </motion.div>
        </div>
    );
}
