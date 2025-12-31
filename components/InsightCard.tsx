import { MessageCircle, CornerUpLeft } from "lucide-react";

interface InsightCardProps {
    onClick?: () => void;
    message?: string;
}

export default function InsightCard({ onClick, message }: InsightCardProps) {
    const text = message || "👋 I'm here. Tap to chat or adjust your plan.";

    return (
        <div
            onClick={onClick}
            className="bg-[#1C1C1E] rounded-[24px] p-5 flex items-start gap-4 shadow-lg cursor-pointer active:scale-[0.98] transition-all border border-white/5 relative"
        >
            <div className="w-10 h-10 rounded-full bg-[#D0FD3E] flex items-center justify-center shrink-0 mt-1">
                <MessageCircle size={20} className="text-black fill-black/20" />
            </div>

            <div className="flex-1">
                <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1 block">Coach AI</span>
                    <span className="text-[10px] text-gray-600">Just now</span>
                </div>
                <p className="text-white/90 text-[15px] font-medium leading-relaxed pr-8">
                    {text}
                </p>

                <div className="flex justify-end mt-2">
                    <div className="flex items-center gap-1.5 text-[#D0FD3E] bg-[#D0FD3E]/10 px-3 py-1 rounded-full">
                        <span className="text-xs font-bold">Reply</span>
                        <CornerUpLeft size={12} strokeWidth={3} />
                    </div>
                </div>
            </div>
        </div>
    );
}
