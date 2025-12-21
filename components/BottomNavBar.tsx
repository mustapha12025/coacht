"use client";

import { Home, BarChart2, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNavBar() {
    const pathname = usePathname();

    return (
        <div className="flex justify-around items-center h-full max-w-[430px] mx-auto">
            <Link href="/" className="flex flex-col items-center gap-1 w-16">
                <Home
                    size={24}
                    className={pathname === "/" ? "text-black" : "text-gray-400"}
                    strokeWidth={pathname === "/" ? 2.5 : 2}
                />
                <span className={`text-[10px] font-medium ${pathname === "/" ? "text-black" : "text-gray-400"}`}>
                    Home
                </span>
            </Link>

            <Link href="/progress" className="flex flex-col items-center gap-1 w-16">
                <BarChart2
                    size={24}
                    className={pathname === "/progress" ? "text-black" : "text-gray-400"}
                    strokeWidth={pathname === "/progress" ? 2.5 : 2}
                />
                <span className={`text-[10px] font-medium ${pathname === "/progress" ? "text-black" : "text-gray-400"}`}>
                    Progress
                </span>
            </Link>

            <Link href="/settings" className="flex flex-col items-center gap-1 w-16">
                <Settings
                    size={24}
                    className={pathname === "/settings" ? "text-black" : "text-gray-400"}
                    strokeWidth={pathname === "/settings" ? 2.5 : 2}
                />
                <span className={`text-[10px] font-medium ${pathname === "/settings" ? "text-black" : "text-gray-400"}`}>
                    Settings
                </span>
            </Link>
        </div>
    );
}
