import { X, Sparkles, Mic, Camera, Plus, ChevronRight } from "lucide-react";

interface FabMenuProps {
    onClose: () => void;
    onMealSelect: () => void;
}

export default function FabMenu({ onClose, onMealSelect }: FabMenuProps) {
    return (
        <div className="fixed inset-0 z-[60] flex items-end justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
                onClick={onClose}
            />

            {/* Menu Content */}
            <div className="relative w-full max-w-[430px] bg-[#1C1C1E] rounded-t-[32px] p-6 pb-12 animate-in slide-in-from-bottom duration-300">

                {/* Handle Bar */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-zinc-700 rounded-full" />

                {/* Action Buttons */}
                <div className="space-y-3 mt-4">
                    {/* AI Food Search */}
                    <button
                        onClick={onMealSelect}
                        className="w-full h-16 bg-zinc-800/80 rounded-[20px] flex items-center justify-between px-5 hover:bg-zinc-800 transition-colors"
                    >
                        <div className="flex items-center gap-4">
                            <Sparkles className="text-[#D0FD3E]" size={24} />
                            <span className="text-lg font-semibold text-white">AI Food Search</span>
                        </div>
                        <ChevronRight className="text-zinc-500" size={24} />
                    </button>

                    {/* Voice Log (Primary) */}
                    <button
                        onClick={onMealSelect}
                        className="w-full h-20 bg-[#D0FD3E] rounded-[20px] flex items-center justify-between px-5 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center">
                                <Mic className="text-black" size={24} />
                            </div>
                            <div className="flex flex-col items-start">
                                <span className="text-lg font-bold text-black">Voice Log</span>
                                <span className="text-xs font-medium text-black/60">Speak your meal to log it</span>
                            </div>
                        </div>
                        <ChevronRight className="text-black/40" size={24} />
                    </button>

                    {/* Snap Photo */}
                    <button
                        onClick={onMealSelect}
                        className="w-full h-16 bg-zinc-800/80 rounded-[20px] flex items-center justify-between px-5 hover:bg-zinc-800 transition-colors"
                    >
                        <div className="flex items-center gap-4">
                            <Camera className="text-blue-400" size={24} />
                            <div className="flex flex-col items-start">
                                <span className="text-lg font-semibold text-white">Snap Photo</span>
                                <span className="text-xs text-zinc-400">Log with your camera</span>
                            </div>
                        </div>
                        <ChevronRight className="text-zinc-500" size={24} />
                    </button>
                </div>

                {/* Likely for Lunch Section */}
                <div className="mt-8">
                    <h3 className="text-zinc-400 font-medium mb-4 px-1">Likely for Lunch</h3>
                    <div className="space-y-3">
                        {/* List Items */}
                        {[
                            { icon: "🍝", name: "Pasta" },
                            { icon: "🥗", name: "Tuna Salad" },
                            { icon: "🥪", name: "Turkey Sandwich" }
                        ].map((item) => (
                            <div key={item.name} className="flex items-center justify-between bg-zinc-800/50 p-4 rounded-[20px]">
                                <div className="flex items-center gap-4">
                                    <span className="text-2xl">{item.icon}</span>
                                    <span className="text-white font-semibold">{item.name}</span>
                                </div>
                                <button
                                    onClick={onMealSelect}
                                    className="w-10 h-10 rounded-full bg-[#D0FD3E] flex items-center justify-center text-black hover:bg-lime-400 transition-colors"
                                >
                                    <Plus size={20} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
