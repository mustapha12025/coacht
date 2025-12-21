import { ReactNode } from 'react';

interface MobileLayoutProps {
    children: ReactNode;
}

export default function MobileLayout({ children }: MobileLayoutProps) {
    return (
        <div className="min-h-screen w-full max-w-[430px] mx-auto bg-background text-white relative shadow-2xl overflow-hidden flex flex-col">
            {children}
        </div>
    );
}
