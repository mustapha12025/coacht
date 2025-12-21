import { RefreshCw } from "lucide-react";

interface MealSlotProps {
    label: string;
    name: string;
    calories: number;
    imageEmoji: string;
}

export default function MealSlot({ label, name, calories, imageEmoji }: MealSlotProps) {
    return (
        <div className="bg-white rounded-[24px] p-4 flex items-center justify-between shadow-sm border border-gray-100 hover:border-gray-200 transition-colors cursor-pointer group">
            <div className="flex items-center gap-4">
                {/* Image Placeholder */}
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-3xl">
                    {imageEmoji}
                </div>
                <div>
                    <h3 className="text-black font-bold text-lg">{label}</h3>
                    <p className="text-gray-500 text-sm font-medium">{name}</p>
                    <p className="text-black/80 font-semibold text-sm mt-0.5">{calories} kcal</p>
                </div>
            </div>

            <div className="flex items-center gap-2 text-gray-300 group-hover:text-gray-400 transition-colors">
                <span className="text-xs font-medium uppercase tracking-wider">Swap</span>
                <RefreshCw size={16} />
            </div>
        </div>
    );
}
