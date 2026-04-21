"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export function TopNavBar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (path: string) => {
        if (!pathname) return false;
        if (path === '/home' && (pathname === '/' || pathname === '/home')) return true;
        return pathname === path || pathname.startsWith(path + '/');
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0c0e]/95 backdrop-blur-xl border-b border-[#00FFC2]/20 h-16' : 'bg-transparent h-24'} flex justify-between items-center w-full px-12`}>
            <div className="flex items-center gap-6">
                <Link href="/home" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 bg-[#00FFC2]/10 rounded-lg flex items-center justify-center border border-[#00FFC2]/30 group-hover:bg-[#00FFC2]/20 transition-all">
                        <span className="material-symbols-outlined text-[#00FFC2] text-2xl font-bold">radar</span>
                    </div>
                    <span className="text-2xl font-black tracking-widest text-white group-hover:text-[#00FFC2] transition-colors font-headline-lg uppercase italic">
                        STRATOS
                    </span>
                </Link>
            </div>
            <div className="hidden xl:flex items-center gap-12">
                <nav className="flex gap-10 font-mono uppercase tracking-[0.2em] text-[10px] font-black">
                    {[
                        { name: 'Hardware', path: '/hardware-architecture' },
                        { name: 'Tactical View', path: '/home' },
                        { name: 'Simulations', path: '/simulation-environment' },
                        { name: 'Encyclopedia', path: '/radar-encyclopedia' }
                    ].map((link) => (
                        <Link
                            key={link.path}
                            className={`${isActive(link.path) ? "text-[#00FFC2] border-b-2 border-[#00FFC2]" : "text-white/40 hover:text-[#00FFC2] border-transparent border-b-2"} pb-2 transition-all`}
                            href={link.path}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 bg-white/5 p-1 rounded-full border border-white/10 px-4">
                        <span className="text-[9px] font-mono text-primary-container/60 uppercase tracking-widest font-black">Secure_Node_V4</span>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-[#00FFC2]/30 overflow-hidden bg-surface-container hover:scale-110 transition-transform cursor-pointer">
                        <img
                            className="w-full h-full object-cover"
                            alt="Analyst profile"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDD8mzeEWqnsIpt5hbqsJHxb50OkIvCY0KUUl44M-NCb7ONtcBCrpPkq3lilv5PAoDNCBn8eEnjZI-ks1ISj0VMi0iZKSMA0tgcuPyaFDa2kX4ueR1IIl6n553lsMwh6SEuBAzJfskPxJ_077YJnzsOjzdCyd5jPSSwlxmID8qohJDkAhPmh3OJpZnaB1SZCey-vgBoniIHMKAAesUGb8PjgZZL8u9-BDA7MqgWtiIgzy9EG9ju0Sk9F_Tw9fFHlYDvC-ULW7eWNyoT"
                        />
                    </div>
                </div>
            </div>
        </header>
    );
}

export function SideNavBar() {
    const pathname = usePathname();
    const isActive = (path: string) => {
        if (!pathname) return false;
        return pathname === path || (path !== '/' && pathname.startsWith(path + '/'));
    };

    const navItems = [
        { name: 'Tactical View', path: '/home', icon: 'radar' },
        { name: 'Waveforms', path: '/antenna-wave-lab', icon: 'insights' },
        { name: 'Hardware', path: '/hardware-architecture', icon: 'settings_input_component' },
        { name: 'Simulations', path: '/simulation-environment', icon: 'model_training' },
        { name: 'Data Logs', path: '/signal-processing-lab', icon: 'query_stats' },
        { name: 'EW Systems', path: '/electronic-warfare', icon: 'security' },
        { name: 'DIY Showcase', path: '/project-showcase-diy', icon: 'precision_manufacturing' },
        { name: 'Encyclopedia', path: '/radar-encyclopedia', icon: 'menu_book' }
    ];

    return (
        <aside className="fixed left-0 top-24 h-[calc(100vh-6rem)] w-20 hover:w-72 transition-all duration-500 bg-[#0a0c0e]/95 backdrop-blur-3xl border-r border-white/5 flex flex-col z-40 group shadow-2xl overflow-hidden rounded-r-3xl m-4">
            <div className="px-6 py-8 flex items-center gap-4">
                <div className="w-8 h-8 rounded bg-[#00FFC2] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-black text-sm font-bold">security</span>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="text-sm font-black text-white font-headline-md tracking-tighter uppercase whitespace-nowrap">DASHBOARD</div>
                </div>
            </div>
            <nav className="flex-1 space-y-2 px-3">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        className={`group/item h-12 flex items-center rounded-xl transition-all font-mono text-[10px] font-black uppercase tracking-widest relative ${isActive(item.path) ? "text-[#00FFC2] bg-[#00FFC2]/10" : "text-white/40 hover:bg-white/5 hover:text-white"}`}
                        href={item.path}
                    >
                        <div className={`w-14 flex items-center justify-center shrink-0`}>
                            <span className={`material-symbols-outlined text-xl transition-transform group-hover/item:scale-110 ${isActive(item.path) ? "text-[#00FFC2]" : "text-inherit"}`}>
                                {item.icon}
                            </span>
                        </div>
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                            {item.name}
                        </span>
                        {isActive(item.path) && (
                            <motion.div layoutId="activeInd" className="absolute left-0 w-1 h-6 bg-[#00FFC2] rounded-r-full shadow-[0_0_10px_#00FFC2]" />
                        )}
                    </Link>
                ))}
            </nav>
            <div className="mt-auto border-t border-white/5 py-8">
            </div>
        </aside>
    );
}

export function BottomNavBar() {
    const pathname = usePathname();
    const isActive = (path: string) => pathname === path;

    return (
        <nav className="lg:hidden fixed bottom-6 left-6 right-6 h-20 bg-black/80 backdrop-blur-2xl border border-white/10 flex justify-around items-center px-6 z-50 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            {[
                { name: 'Tactical', path: '/home', icon: 'radar' },
                { name: 'Waves', path: '/antenna-wave-lab', icon: 'insights' },
                { name: 'DIY', path: '/project-showcase-diy', icon: 'precision_manufacturing' },
                { name: 'Logs', path: '/signal-processing-lab', icon: 'query_stats' }
            ].map((item) => (
                <Link
                    key={item.path}
                    href={item.path}
                    className={`flex flex-col items-center gap-1.5 px-4 py-2 rounded-2xl transition-all ${isActive(item.path) ? "text-[#00FFC2] bg-[#00FFC2]/10" : "text-white/40"}`}
                >
                    <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                    <span className="text-[9px] font-black uppercase tracking-widest">{item.name}</span>
                </Link>
            ))}
        </nav>
    );
}
