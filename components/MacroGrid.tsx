export default function MacroGrid() {
    const macros = [
        { label: "Protein", amount: "100g", left: "left", color: "text-macro-protein", ringColor: "#FF6B6B" },
        { label: "Carbs", amount: "150g", left: "left", color: "text-macro-carbs", ringColor: "#FFD93D" },
        { label: "Fat", amount: "30g", left: "left", color: "text-macro-fats", ringColor: "#4D96FF" },
    ];

    return (
        <div className="grid grid-cols-3 gap-4">
            {macros.map((macro) => (
                <div key={macro.label} className="bg-white rounded-[24px] p-4 py-6 shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3">
                    {/* Mini Progress Ring */}
                    <div className="relative w-14 h-14">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="28" cy="28" r="24" stroke="#F3F4F6" strokeWidth="4" fill="transparent" />
                            <circle
                                cx="28" cy="28" r="24"
                                stroke={macro.ringColor}
                                strokeWidth="4"
                                strokeDasharray={150}
                                strokeDashoffset={40}
                                strokeLinecap="round"
                                fill="transparent"
                            />
                        </svg>
                    </div>

                    <div className="text-center">
                        <p className="text-xl font-bold text-black">{macro.amount}</p>
                        <p className="text-xs text-gray-400 font-medium">{macro.left}</p>
                        <p className="text-xs text-gray-400">{macro.label}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
