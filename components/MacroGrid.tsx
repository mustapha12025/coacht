interface MacroGridProps {
    viewMode: 'left' | 'eaten';
    onClick: () => void;
}

export default function MacroGrid({ viewMode, onClick }: MacroGridProps) {
    const macros = [
        {
            label: "Protein",
            max: 164,
            current: 0,
            color: "text-macro-protein",
            ringColor: "#FF6B6B",
            bgIcon: "🍗"
        },
        {
            label: "Carbs",
            max: 310,
            current: 0,
            color: "text-macro-carbs",
            ringColor: "#FFD93D",
            bgIcon: "🌾"
        },
        {
            label: "Fats",
            max: 70,
            current: 0,
            color: "text-macro-fats",
            ringColor: "#4D96FF",
            bgIcon: "🥑"
        },
    ];

    return (
        <div className="grid grid-cols-3 gap-4">
            {macros.map((macro) => {
                const left = macro.max - macro.current;
                const displayValue = viewMode === 'left' ? `${left}g` : `${macro.current}`;
                const suffix = viewMode === 'left' ? 'left' : 'eaten';
                const subLabel = viewMode === 'eaten' ? `/${macro.max}g` : macro.label;

                return (
                    <div
                        key={macro.label}
                        onClick={onClick}
                        className="bg-white rounded-[24px] p-4 py-6 shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-4 cursor-pointer active:scale-[0.98] transition-transform select-none"
                    >
                        <div className="text-center w-full">
                            {viewMode === 'left' ? (
                                <>
                                    <p className="text-xl font-bold text-black">{displayValue}</p>
                                    <p className="text-xs text-gray-500 font-medium">{macro.label} {suffix}</p>
                                </>
                            ) : (
                                <>
                                    <div className="flex items-baseline justify-center gap-0.5">
                                        <p className="text-xl font-bold text-black">{displayValue}</p>
                                        <p className="text-[10px] text-gray-400 font-medium">/{macro.max}g</p>
                                    </div>
                                    <p className="text-xs text-gray-500 font-medium whitespace-nowrap overflow-hidden text-ellipsis px-1">
                                        {macro.label} {suffix}
                                    </p>
                                </>
                            )}
                        </div>

                        {/* Mini Progress Ring */}
                        <div className="relative w-14 h-14">
                            {/* Icon Background */}
                            <div className="absolute inset-0 flex items-center justify-center z-10 opacity-60 text-lg">
                                {/* Simple unicode icons as in mockup */}
                                <span style={{ color: macro.ringColor }} className="filter saturate-50">{macro.bgIcon}</span>
                            </div>

                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="28" cy="28" r="24" stroke="#F3F4F6" strokeWidth="4" fill="transparent" />
                                <circle
                                    cx="28" cy="28" r="24"
                                    stroke={macro.ringColor}
                                    strokeWidth="4"
                                    strokeDasharray={150}
                                    strokeDashoffset={viewMode === 'left' ? 40 : 150} // Mock: left has progress, eaten is empty
                                    strokeLinecap="round"
                                    fill="transparent"
                                    className="bg-blend-multiply"
                                />
                            </svg>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
