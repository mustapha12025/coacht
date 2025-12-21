interface ProgressRingProps {
    label: string;
    current: number;
    max: number;
    color?: string;
    size?: number;
    stroke?: number;
}

export default function ProgressRing({
    label,
    current,
    max,
    color = "text-primary",
    size = 120,
    stroke = 8,
}: ProgressRingProps) {
    const radius = size / 2 - stroke * 2;
    const circumference = radius * 2 * Math.PI;
    const progress = Math.min(current / max, 1);
    const offset = circumference - progress * circumference;

    return (
        <div className="flex flex-col items-center justify-center">
            <div className="relative" style={{ width: size, height: size }}>
                <svg
                    className="transform -rotate-90 w-full h-full"
                >
                    {/* Background circle */}
                    <circle
                        className="text-surface"
                        strokeWidth={stroke}
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx={size / 2}
                        cy={size / 2}
                    />
                    {/* Progress circle */}
                    <circle
                        className={color}
                        strokeWidth={stroke}
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx={size / 2}
                        cy={size / 2}
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <span className="text-2xl font-bold">{current}</span>
                    <span className="text-xs text-gray-400 uppercase tracking-wider">{label}</span>
                </div>
            </div>
        </div>
    );
}
