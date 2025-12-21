export default function DateStrip() {
    const days = [
        { day: "W", date: 12, active: true },
        { day: "T", date: 13 },
        { day: "F", date: 14 },
        { day: "S", date: 15 },
        { day: "S", date: 16 },
        { day: "M", date: 17 },
        { day: "T", date: 18 },
    ];

    return (
        <div className="flex justify-between items-center py-4 px-2">
            {days.map((item, index) => (
                <div key={index} className="flex flex-col items-center gap-2 cursor-pointer">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium border ${item.active ? 'bg-black text-white border-black shadow-lg scale-110' : 'bg-transparent text-gray-400 border-gray-200'}`}>
                        {item.day}
                    </div>
                    <span className={`text-sm font-semibold ${item.active ? 'text-black' : 'text-gray-400'}`}>
                        {item.date}
                    </span>
                </div>
            ))}
        </div>
    );
}
