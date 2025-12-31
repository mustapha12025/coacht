import { Play, CheckCircle2 } from "lucide-react";

interface WorkoutCardProps {
    dayNumber: number;
    focus: string;
    duration: number;
    onComplete: () => void;
    onClick: () => void;
}

export default function WorkoutCard({ dayNumber, focus, duration, onComplete, onClick }: WorkoutCardProps) {
    return (
        <div
            onClick={onClick}
            className="bg-white rounded-[24px] p-4 flex items-center justify-between shadow-sm border border-gray-100 cursor-pointer active:scale-[0.99] transition-transform select-none group"
        >
            <div className="flex items-center gap-4">
                {/* Icon */}
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-[#D0FD3E]/20 transition-colors">
                    <span className="text-2xl">💪</span>
                </div>
                <div>
                    <h3 className="text-black font-bold text-lg">Next Up: {focus}</h3>
                    <p className="text-gray-500 font-medium text-sm">Day {dayNumber} of Plan • {duration} mins</p>
                </div>
            </div>

            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onComplete();
                }}
                className="w-10 h-10 rounded-full bg-[#f2f4f7] border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-[#D0FD3E] hover:text-black hover:border-[#D0FD3E] transition-all"
            >
                <CheckCircle2 size={20} />
            </button>
        </div>
    );
}
