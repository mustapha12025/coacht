import { Home, ChartLine, Settings } from 'lucide-react';

export default function BottomNav() {
    return (
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-surface border-t border-white/10 flex justify-around items-center z-50 max-w-[430px] mx-auto">
            <button className="flex flex-col items-center justify-center text-primary">
                <Home size={24} />
            </button>
            <button className="flex flex-col items-center justify-center text-gray-400 hover:text-white transition-colors">
                <ChartLine size={24} />
            </button>
            <button className="flex flex-col items-center justify-center text-gray-400 hover:text-white transition-colors">
                <Settings size={24} />
            </button>
        </nav>
    );
}
