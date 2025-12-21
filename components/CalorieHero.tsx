import { Flame } from "lucide-react";

export default function CalorieHero() {
    return (
        <div className="w-full bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
                <h2 className="text-5xl font-bold text-black tracking-tight">1000</h2>
                <p className="text-gray-500 font-medium mt-1">Calories left</p>
            </div>

            {/* Progress Ring */}
            <div className="relative w-24 h-24">
                <svg className="w-full h-full transform -rotate-90">
                    {/* Background */}
                    <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="#E5E7EB"
                        strokeWidth="8"
                        fill="transparent"
                    />
                    {/* Progress */}
                    <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="#D0FD3E" // Neon Lime accent
                        strokeWidth="8"
                        strokeDasharray={251}
                        strokeDashoffset={60}
                        strokeLinecap="round"
                        fill="transparent"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Flame className="text-black fill-black" size={24} />
                </div>
            </div>
        </div>
    );
}
