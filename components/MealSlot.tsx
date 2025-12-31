import { RefreshCw, ArrowRight } from "lucide-react";
import { motion, PanInfo, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface QuickOption {
    name: string;
    emoji: string;
}

interface MealSlotProps {
    label: string;
    name: string;
    calories: number;
    imageEmoji: string;
    onSwap: () => void;
    onBack: () => void;
    onClick: () => void;
    quickOptions?: QuickOption[];
    onQuickSwap?: (option: QuickOption) => void;
}

export default function MealSlot({ label, name, calories, imageEmoji, onSwap, onBack, onClick, quickOptions, onQuickSwap }: MealSlotProps) {
    const [flash, setFlash] = useState(false);

    const handleDragEnd = (_: any, info: PanInfo) => {
        if (info.offset.x > 50) {
            onSwap();
        } else if (info.offset.x < -50) {
            onBack();
        }
    };

    const handleQuickSwapCall = (option: QuickOption, e: React.MouseEvent) => {
        e.stopPropagation();
        setFlash(true);
        setTimeout(() => setFlash(false), 300);
        if (onQuickSwap) onQuickSwap(option);
    };

    return (
        <div className="space-y-2">
            <div className="relative overflow-hidden rounded-[24px]">
                {/* Background Layer (Visual Hint) */}
                <div className="absolute inset-0 bg-gray-50 flex items-center justify-between px-6">
                    <span className="text-xs font-bold text-gray-400">BACK</span>
                    <span className="text-xs font-bold text-[#D0FD3E] drop-shadow-sm">SWAP</span>
                </div>

                <motion.div
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={handleDragEnd}
                    onClick={onClick}
                    className={`relative bg-white p-4 flex items-center justify-between shadow-sm border transition-all cursor-grab active:cursor-grabbing z-10 
                    ${flash ? 'border-[#D0FD3E] shadow-[0_0_20px_rgba(208,253,62,0.3)] bg-[#F9FFF0]' : 'border-gray-100 hover:border-gray-200'}
                    `}
                >
                    <div className="flex items-center gap-4 pointer-events-none">
                        {/* Image Placeholder */}
                        <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-3xl">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={imageEmoji}
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.5, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {imageEmoji}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                        <div>
                            <h3 className="text-black font-bold text-lg">{label}</h3>
                            <AnimatePresence mode="wait">
                                <motion.p
                                    key={name}
                                    initial={{ y: 5, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: -5, opacity: 0 }}
                                    className="text-gray-500 text-sm font-medium"
                                >
                                    {name}
                                </motion.p>
                            </AnimatePresence>
                            <p className="text-black/80 font-semibold text-sm mt-0.5">{calories} kcal</p>
                        </div>
                    </div>

                    <div
                        onClick={(e) => {
                            e.stopPropagation();
                            onSwap();
                        }}
                        className="flex items-center gap-2 text-gray-300 hover:text-black transition-colors cursor-pointer p-2"
                    >
                        <RefreshCw size={16} />
                    </div>
                </motion.div>
            </div>

            {/* QUICK OPTIONS ROW */}
            {quickOptions && quickOptions.length > 0 && (
                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar pl-1">
                    {quickOptions.map((opt, i) => (
                        <button
                            key={i}
                            onClick={(e) => handleQuickSwapCall(opt, e)}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-100 rounded-full shadow-sm hover:border-[#D0FD3E] active:scale-95 transition-all whitespace-nowrap"
                        >
                            <span className="text-xs">🔄</span>
                            <span className="text-xs font-bold text-gray-700">{opt.name}</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
