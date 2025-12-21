import { Play } from "lucide-react";

export default function WorkoutCard() {
    return (
        <div className="bg-white rounded-[24px] p-4 flex items-center justify-between shadow-sm border border-gray-100">
            <div className="flex items-center gap-4">
                {/* Placeholder Icon */}
                <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center">
                    <span className="text-2xl">💪</span>
                </div>
                <div>
                    <h3 className="text-black font-bold text-lg">Today's Workout</h3>
                    <p className="text-[#D0FD3E] font-medium text-sm">Chest Day - 45 mins</p>
                </div>
            </div>

            <button className="w-10 h-10 rounded-full bg-[#D0FD3E] flex items-center justify-center text-black hover:scale-105 transition-transform">
                <Play size={20} fill="currentColor" />
            </button>
        </div>
    );
}
