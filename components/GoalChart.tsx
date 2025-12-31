interface GoalChartProps {
    onEditGoal?: () => void;
    currentWeight?: number;
}

export default function GoalChart({ onEditGoal, currentWeight = 68.2 }: GoalChartProps) {

    // Calculate Y position based on weight (Range 60kg - 80kg)
    // 80kg = 0% height (Top), 60kg = 100% height (Bottom)
    const minW = 60;
    const maxW = 80;
    const range = maxW - minW;
    const percentage = Math.max(0, Math.min(1, (currentWeight - minW) / range));
    // SVG Coordinate: 0 is top, 100 is bottom. So we invert.
    const yPos = 100 - (percentage * 100);

    return (
        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-6">
                <h2 className="text-xl font-bold text-black">Goal Progress</h2>
                <div
                    onClick={onEditGoal}
                    className="px-3 py-1.5 bg-gray-50 rounded-full flex items-center gap-1.5 border border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors active:scale-95"
                >
                    <span className="w-3 h-3 text-black">🏳️</span>
                    <span className="text-xs font-bold text-black">80%</span>
                    <span className="text-xs text-gray-400">of goal</span>
                    <span className="text-xs text-gray-400">✎</span>
                </div>
            </div>

            <div className="relative h-64 w-full">
                {/* Y Axis Labels */}
                <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-xs text-gray-400 font-medium">
                    <span>80</span>
                    <span>75</span>
                    <span>70</span>
                    <span>65</span>
                    <span>60</span>
                </div>

                {/* Grid Lines */}
                <div className="absolute left-8 right-0 top-2 bottom-8 flex flex-col justify-between">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="h-px bg-gray-50 w-full dashed" />
                    ))}
                </div>

                {/* Chart Area */}
                <div className="absolute left-8 right-0 top-2 bottom-8">
                    <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                        {/* 
                   Green Line (Past/Progress)
                   Ends at x=70, y=yPos
                */}
                        <path
                            d={`M 0 90 Q 10 80, 20 70 T 40 85 T 60 55 T 70 ${yPos}`}
                            fill="none"
                            stroke="#D0FD3E" // Neon Lime
                            strokeWidth="3"
                            strokeLinecap="round"
                            className="shadow-sm transition-all duration-500 ease-out"
                        />

                        {/* 
                   Black Line (Projected)
                   Starts at x=70, y=yPos
                */}
                        <path
                            d={`M 70 ${yPos} Q 80 ${yPos + 10}, 100 20`}
                            fill="none"
                            stroke="#1C1C1E"
                            strokeWidth="3"
                            strokeLinecap="round"
                            className="transition-all duration-500 ease-out"
                        />

                        {/* Intersection Dot */}
                        <circle cx="70" cy={yPos} r="4" fill="white" stroke="#D0FD3E" strokeWidth="2" className="transition-all duration-500 ease-out" />
                    </svg>

                    {/* Tooltip Bubble */}
                    <div
                        className="absolute left-[70%] bg-[#1C1C1E] text-white px-3 py-2 rounded-xl text-xs shadow-xl transform -translate-x-1/2 -translate-y-full z-10 w-24 text-center transition-all duration-500 ease-out"
                        style={{ top: `${yPos}%`, marginTop: '-12px' }}
                    >
                        <p className="font-bold">{currentWeight} Kg</p>
                        <p className="text-gray-400 text-[10px]">Today</p>
                        {/* Arrow */}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 border-8 border-transparent border-t-[#1C1C1E]" />
                    </div>

                </div>

                {/* X Axis Labels */}
                <div className="absolute left-8 right-0 bottom-0 flex justify-between text-xs text-gray-400 font-medium pt-4">
                    <span>Sat</span>
                    <span>Sun</span>
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                </div>
            </div>

            {/* Feedback Pill */}
            <div className="mt-4 bg-[#D0FD3E]/10 rounded-xl px-4 py-3 text-center">
                <p className="text-emerald-700 text-xs font-bold tracking-wide">
                    Great job! Consistency is key, and you're mastering it!
                </p>
            </div>

        </div>
    );
}
