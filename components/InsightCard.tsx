import { Lightbulb } from "lucide-react";

export default function InsightCard() {
    return (
        <div className="bg-[#1C1C1E] rounded-[24px] p-5 flex items-center gap-4 shadow-lg">
            <div className="w-10 h-10 rounded-full bg-[#D0FD3E]/20 flex items-center justify-center shrink-0">
                <Lightbulb size={20} className="text-[#D0FD3E]" />
            </div>
            <p className="text-white/90 text-[15px] font-medium leading-normal">
                Let's stick to low sugar tonight for a better tomorrow! 🌿
            </p>
        </div>
    );
}
