export default function TimeFilter() {
    const periods = [
        { label: "This Week", active: true },
        { label: "Last Week", active: false },
        { label: "2 wks. ago", active: false },
        { label: "3 wks. ago", active: false },
    ];

    return (
        <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
            {periods.map((p) => (
                <button
                    key={p.label}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${p.active
                            ? "bg-white text-black shadow-sm border border-gray-100"
                            : "bg-transparent text-gray-400 hover:text-gray-600"
                        }`}
                >
                    {p.label}
                </button>
            ))}
        </div>
    );
}
