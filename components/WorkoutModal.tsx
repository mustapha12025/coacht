import { X } from "lucide-react";

interface WorkoutModalProps {
    onClose: () => void;
}

export default function WorkoutModal({ onClose }: WorkoutModalProps) {
    return (
        <div className="fixed inset-0 z-[60] bg-black flex flex-col items-center justify-center animate-in fade-in duration-200">
            <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 text-gray-400 hover:text-white"
            >
                <X size={24} />
            </button>
            <div className="text-center p-6">
                <h2 className="text-2xl font-bold text-white mb-2">Workout Details</h2>
                <p className="text-gray-400">Not implemented yet.</p>
            </div>
        </div>
    );
}
