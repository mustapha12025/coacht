import { Flame } from "lucide-react";

interface CalorieHeroProps {
    viewMode: 'left' | 'eaten';
    onClick: () => void;
}

export default function CalorieHero({ viewMode, onClick }: CalorieHeroProps) {
    const totalCalories = 2531;
    const burned = 0; // consistent with "0 eaten" in the prompt image
    const left = totalCalories - burned;

    return (
        <div
            onClick={onClick}
            className="w-full bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer active:scale-[0.99] transition-transform select-none"
        >
            <div>
                {viewMode === 'left' ? (
                    <>
                        <h2 className="text-5xl font-bold text-black tracking-tight">{left}</h2>
                        <p className="text-gray-500 font-medium mt-1">Calories left</p>
                    </>
                ) : (
                    <>
                        <div className="flex items-baseline gap-1">
                            <h2 className="text-5xl font-bold text-black tracking-tight">{burned}</h2>
                            <span className="text-2xl font-semibold text-gray-400">/{totalCalories}</span>
                        </div>
                        <p className="text-gray-500 font-medium mt-1">Calories eaten</p>
                    </>
                )}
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
                        stroke={viewMode === 'left' ? "#D0FD3E" : "#1C1C1E"} // Lime for left, Dark for eaten
                        strokeWidth="8"
                        strokeDasharray={251}
                        strokeDashoffset={viewMode === 'left' ? 60 : 251} // Mock progress: fullish for left, empty for eaten
                        strokeLinecap="round"
                        fill="transparent"
                        className="transition-all duration-500 ease-out"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Flame className="text-black fill-black" size={24} />
                </div>
            </div>
        </div>
    );
}
