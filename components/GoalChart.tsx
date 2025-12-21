export default function GoalChart() {
    return (
        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-6">
                <h2 className="text-xl font-bold text-black">Goal Progress</h2>
                <div className="px-3 py-1.5 bg-gray-50 rounded-full flex items-center gap-1.5 border border-gray-100">
                    <span className="w-3 h-3 text-black">🏳️</span>
                    <span className="text-xs font-bold text-black">80%</span>
                    <span className="text-xs text-gray-400">of goal</span>
                    <span className="text-xs text-gray-300">✎</span>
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
                   Path roughly mimics the "upload" shape: going up, slight dip, then peak
                */}
                        <path
                            d="M 0 90 Q 10 80, 20 70 T 40 85 T 60 55 T 70 30"
                            fill="none"
                            stroke="#D0FD3E" // Neon Lime
                            strokeWidth="3"
                            strokeLinecap="round"
                            className="shadow-sm"
                        />

                        {/* 
                   Black Line (Projected/Recent Drop)
                   Starts where green ends (70, 30), dips down, then curves up
                */}
                        <path
                            d="M 70 30 Q 75 50, 85 45 T 100 20"
                            fill="none"
                            stroke="#1C1C1E"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />

                        {/* Intersection Dot */}
                        <circle cx="70" cy="30" r="1.5" fill="white" stroke="#D0FD3E" strokeWidth="1" />
                    </svg>

                    {/* Tooltip Bubble (Absolute Positioned over the peak) */}
                    <div className="absolute top-[20%] left-[65%] bg-[#1C1C1E] text-white px-3 py-2 rounded-xl text-xs shadow-xl transform -translate-x-1/2 -translate-y-full z-10 w-24 text-center">
                        <p className="font-bold">68.2 Kg</p>
                        <p className="text-gray-400 text-[10px]">21 Oct 2024</p>
                        {/* Little triangle arrow */}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 border-8 border-transparent border-t-[#1C1C1E]" />
                    </div>

                    {/* Glowing Dot Effect */}
                    <div className="absolute top-[28%] left-[68%] w-3 h-3 bg-white rounded-full border-2 border-[#D0FD3E] shadow-[0_0_10px_rgba(208,253,62,0.6)]" />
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
