"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function Page() {
    const [sweepAngle, setSweepAngle] = useState(0);
    const [targets, setTargets] = useState<{ id: number, x: number, y: number, type: string }[]>([]);
    const [terminalLines, setTerminalLines] = useState<string[]>(["SYSTEM_INITIALIZED", "FREQUENCIES_LOCKED"]);

    useEffect(() => {
        const sweepInterval = setInterval(() => {
            setSweepAngle(prev => (prev + 2) % 360);
        }, 30);

        const targetInterval = setInterval(() => {
            if (Math.random() > 0.7) {
                setTargets(prev => [
                    ...prev.slice(-10),
                    { id: Date.now(), x: Math.random() * 100, y: Math.random() * 100, type: ['UAV', 'SIGINT', 'COMM'][Math.floor(Math.random() * 3)] }
                ]);
                setTerminalLines(prev => [...prev.slice(-4), `DETECTION_ALERT: ${Date.now()}`]);
            }
        }, 3000);

        return () => {
            clearInterval(sweepInterval);
            clearInterval(targetInterval);
        };
    }, []);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-0">

            {/* HERO SECTION WITH LIVE RADAR */}
            <section className="relative h-screen flex items-center overflow-hidden border-b border-outline-variant bg-black">
                <img className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale" alt="Main Radar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTU4Zp9yABqQlziedSNXB1FGUuOVpWa_p-kwzx0cR5rl81AvCd2KcLzYQJ_rJ2qBbRmhkngj_sI8PrBcvWkXglMl5JomDYHuEr9SpAlZdIjGmaJXBysCBLKrGEteeY_MRwqoiQmVL90ZQ69NX2dvxM6q5JbqFcBh-HFww9YVLPRGoHWyHqzX3REjCdF8pXkue9i27RfJvZqi8pm7tQzghvOXBNiFKMHKRnSkd92GU7gvQ3QVyNXWHdYyFZzZ23iB9Fm_DOsJBCrWyX" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#121417] via-[#121417]/80 to-transparent"></div>

                <div className="relative z-10 max-w-5xl px-12 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 w-full">
                    <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
                        <div className="inline-block py-1 px-3 border border-primary-container text-primary-container font-mono text-[10px] mb-6 animate-pulse">
                            SIGINT_V4 // SECTOR_ACTIVE
                        </div>
                        <h1 className="font-headline-xl text-primary text-6xl md:text-7xl uppercase leading-[0.9] mb-6">
                            THE RADIANCE<br />OF <span className="text-primary-container">DETECTION</span>
                        </h1>
                        <p className="font-body-lg text-on-surface-variant max-w-xl mb-10 leading-relaxed">
                            An exhaustive archive of the signals that define our world. Exploring the history, complex mathematics, and open-source DIY future of precision detection technology.
                        </p>
                        <div className="flex gap-4">
                            <Link href="/simulation-environment" className="bg-primary-container text-black font-bold text-xs px-10 py-5 hover:brightness-110 transition-all rounded">INITIALIZE_EXPLORATION</Link>
                            <Link href="/radar-encyclopedia" className="border border-primary-container text-primary-container font-bold text-xs px-10 py-5 hover:bg-primary-container/10 transition-all rounded">VIEW_DATABASE</Link>
                        </div>
                    </motion.div>

                    {/* LIVE RADAR DISPLAY */}
                    <div className="hidden lg:flex justify-center relative">
                        <div className="w-80 h-80 rounded-full border-2 border-primary-container/20 relative aspect-square">
                            {/* Radial Lines */}
                            <div className="absolute inset-0 rounded-full border border-primary-container/10" style={{ transform: 'scale(0.7)' }}></div>
                            <div className="absolute inset-0 rounded-full border border-primary-container/10" style={{ transform: 'scale(0.4)' }}></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-full h-px bg-primary-container/10"></div>
                                <div className="absolute w-px h-full bg-primary-container/10"></div>
                            </div>

                            {/* Sweep */}
                            <div
                                className="absolute inset-0 rounded-full opacity-60 pointer-events-none"
                                style={{
                                    background: `conic-gradient(from ${sweepAngle}deg, transparent 0deg, rgba(0, 255, 194, 0.4) 10deg, transparent 40deg)`
                                }}
                            ></div>

                            {/* Targets */}
                            <AnimatePresence>
                                {targets.map(t => (
                                    <motion.div
                                        key={t.id}
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute w-2 h-2 bg-secondary rounded-full"
                                        style={{ left: `${t.x}%`, top: `${t.y}%`, boxShadow: '0 0 10px #FBBC04' }}
                                    >
                                        <div className="absolute -top-4 -left-4 text-[8px] text-secondary font-mono whitespace-nowrap">{t.type}_{t.id.toString().slice(-4)}</div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Terminal Feed */}
                        <div className="absolute -bottom-12 right-0 w-64 bg-black/60 backdrop-blur border border-primary-container/20 p-4 font-mono text-[9px] text-primary-container space-y-1 rounded shadow-2xl">
                            {terminalLines.map((line, i) => (
                                <div key={i} className="flex gap-2">
                                    <span className="opacity-50">[{new Date().toLocaleTimeString().split(' ')[0]}]</span>
                                    <span>{line}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* QUICK ACCESS GRID */}
            <section className="py-32 px-12 bg-surface-dim relative z-10 border-b border-white/5">
                <div className="mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-12 max-w-7xl mx-auto">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-1.5 h-1.5 bg-[#00FFC2] rounded-full"></span>
                            <span className="font-mono text-[10px] text-[#00FFC2] uppercase tracking-[0.4em] font-black">Strategic_Intelligence // Access_Matrix</span>
                        </div>
                        <h2 className="font-headline-xl text-white uppercase text-5xl md:text-7xl font-black tracking-tighter">Tactical_Index</h2>
                        <p className="font-body-md text-on-surface-variant max-w-xl font-light mt-6 text-lg opacity-60">Classified Signal Classification & Research Modules. Encrypted access required for deep-packet inspection.</p>
                    </div>
                    <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10">
                        {['QUICK', 'DETAILED', 'LIVE'].map(view => (
                            <button key={view} className="px-6 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl text-white/40 hover:text-white transition-all">{view}</button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
                    {[
                        { title: 'Pulse Radar', icon: 'pulse_alert', path: '/radar-encyclopedia', desc: 'Precision range calculations using high-peak EM bursts.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgtmK_83CdX4VppOV9FQnuzdiqF2X-EpfsWm-GvvxEr08pWS_8afJJEiglG13R5X2KMifbbRETEEynZ1rGRrcFGkkorF8QB_qKuZPKbrjUpBk02iC3Ram5cK-eCTT3d0KXu_MBYIYCzzSse9gho6t7MpIpKhEGPx_s1BgrxUjz1jK90mqu9NW2Wi58lrVh3JeIZtpR8t8eUzogC4QqPmxDko2NUbu9kWwZmcore-Ff2NEhSh4SZuuoQoxJSC_mTw9Q2B-9h7AVd-kE' },
                        { title: 'FMCW Systems', icon: 'waves', path: '/antenna-wave-lab', desc: 'Simultaneous range and velocity mapping via frequency deltas.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBC5gN45HbYAivJIgJq4t4-jdBdnWTQ8Zx9Zoj_wdVJeXEIvrAKgatZOO4j2pEmoqVPNJZ_aAx6i5pBqaejEvZWdYdMPMaFywLjDahE1KHVsHa7rFPsFBUvwK3-fe2F8PeluXRXzqcE3YfuMWE4S5ASl_2ils-WcdrBalgDE4E-KXkSEow1LLpFlwtW_NyRSTp91hLuxFOf0ZGn9h640dwEqVP98wv8vRrsC4vUDGipj3xuoEhwzY-tyO5K3VlbfQ0Rws2zimeXutrN' },
                        { title: 'Orbitals', icon: 'satellite_alt', path: '/global-network', desc: 'Space-based SIGINT platforms for atmospheric monitoring.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5m9HRhkgaPO-yKBLCBzq4Npn9ZyNNsflQmWz1CwH6-Z4hEvYMHTjV-9gWNybaca21pEg1JF9ytFzHN-e2KEKuVX-KdT5X_Gt-5llF8d2fmcbika1Chkh7dae6qkXju_5xch0SvvjhascEbDvf5_uiv4lwk0RP_al_sKkJWrstYuqwrVctO-mEdxlCuS1rXJQkqNNIuxKhLWOPyQX0OdnYwY5xdXAsQciREZHM9MPxLMIbAm3vdOxyNsau1qh_fRi5D7Qx9DFEEh4S' },
                        { title: 'Hardware', icon: 'settings_input_component', path: '/hardware-architecture', desc: 'GaN-based power HEMTs and ultra-stable clock clusters.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkCar_hoMH-uGNctQCQeComATDSUl2qpsHXKn4YwYLgWXO_4VecV5H-QP3JPyLvoItQ8QuSeitDt-p36eLxGsSQBHEP9K_dezGI1FTlm2xuXiYZk14TyN87VtoXeUJHmqaQQSp3p9qVA92f6yTasyTLLdUswQ7Qv3gOhbK-jRFkU5DaRvagll2oHM7sAkYtC3KGlz5GuVqNJzSbSX27PBVh74yYoPbIh6P9mlzB2ThoYAT1-pF45aYB9JOOYODhz0iHIHRaL8mkUQz' }
                    ].map((item, idx) => (
                        <Link key={idx} href={item.path} className="glass-panel group hover:border-[#00FFC2]/50 transition-all rounded-[2.5rem] relative overflow-hidden flex flex-col bg-white/[0.01]">
                            <div className="aspect-square relative overflow-hidden">
                                <img src={item.img} className="w-full h-full object-cover grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-40 group-hover:scale-110 transition-all duration-1000" alt={item.title} />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c0e] via-[#0a0c0e]/80 to-transparent"></div>
                                <div className="absolute top-8 left-8 text-[#00FFC2]/20 group-hover:text-[#00FFC2] transition-colors">
                                    <span className="material-symbols-outlined text-5xl">{item.icon}</span>
                                </div>
                            </div>
                            <div className="p-10 -mt-20 relative z-10 space-y-4">
                                <h3 className="font-headline-md text-white text-3xl font-black uppercase tracking-tight group-hover:text-[#00FFC2] transition-colors">{item.title}</h3>
                                <p className="text-on-surface-variant text-[14px] leading-relaxed font-light opacity-60 line-clamp-2">"{item.desc}"</p>
                                <div className="pt-6 flex justify-between items-center border-t border-white/5 mt-6">
                                    <span className="font-mono text-[9px] text-[#00FFC2] font-black tracking-widest">ACCESS_CODE: 0xAF23</span>
                                    <span className="material-symbols-outlined text-[#00FFC2] text-xl group-hover:translate-x-2 transition-transform">arrow_forward</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* SYSTEM HIGHLIGHT */}
            <section className="py-40 px-12 bg-black overflow-hidden relative border-b border-white/5">
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#00FFC2 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
                    <div className="space-y-12">
                        <div className="flex items-center gap-4">
                            <span className="w-12 h-px bg-[#00FFC2]"></span>
                            <span className="text-[#00FFC2] font-mono text-[11px] font-black uppercase tracking-[0.4em] block">Flagship Development // Sector_K</span>
                        </div>
                        <h2 className="text-6xl md:text-8xl font-black text-white leading-none uppercase tracking-tighter">PLFM_CORE<br /><span className="text-[#00FFC2]">OS_RUNTIME</span></h2>
                        <p className="text-on-surface-variant text-xl leading-relaxed font-light opacity-70">The PLFM (Pulse Linear Frequency Modulation) framework is our core engine for high-performance gesture recognition and low-power spatial mapping. Engineered for sub-millimeter precision in contested RF environments.</p>
                        <div className="flex gap-16">
                            <div className="space-y-2">
                                <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Detection_Rate</div>
                                <div className="text-4xl font-black text-white tracking-widest font-mono">120<span className="text-[#00FFC2] text-xl ml-1">Hz</span></div>
                            </div>
                            <div className="space-y-2">
                                <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Power_Draw</div>
                                <div className="text-4xl font-black text-white tracking-widest font-mono">4.2<span className="text-[#00FFC2] text-xl ml-1">mW</span></div>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-8 items-center pt-8">
                            <Link href="/project-showcase-diy" className="bg-white text-black font-black text-[11px] px-12 py-6 rounded-2xl hover:bg-[#00FFC2] transition-all uppercase tracking-widest shadow-xl">Source_Files_v4</Link>
                            <Link href="/simulation-environment" className="text-white font-black text-[11px] hover:text-[#00FFC2] uppercase tracking-widest border-b border-white/20 hover:border-[#00FFC2] transition-all pb-2">View Simulation</Link>
                        </div>
                    </div>
                    <div className="relative group">
                        <div className="absolute inset-0 bg-[#00FFC2] blur-[150px] opacity-10 group-hover:opacity-20 transition-opacity"></div>
                        <div className="relative glass-panel p-6 rounded-[4rem] border border-white/5 bg-white/[0.01] overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-[#00FFC2]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                            <img alt="System Core" className="rounded-[3rem] w-full h-auto opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 blur-[2px] group-hover:blur-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqHWLx0Ngf4mXOcjBTrHWFmEg76NKHdc1SYuXNqc9pBGsLoyNCeA7Tua7DrtaLUbt1xZZOTZEzgWAvFNbJ5LHAXfiPgcsjLcxauz_aY1iuEHT5jdAtdDDb8MbAwkfzIX4xSSAZMfsbhYydY4n5gWxyf590nR26F1J-E0S4Em8qODO_rrZbzEBLE8iBD9b2X7Q0Dw5dzZQbb40jqYgbsqdRJUdtjUAdw6dGUzGnDYL9Ov4N77xO77Dm-KhHaHFdaQsIp_I9xYsFkaIB" />
                        </div>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="py-20 px-12 bg-[#0A0C0E] border-t border-white/5">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
                    <div className="space-y-4">
                        <h4 className="text-primary-container font-black text-2xl tracking-tighter">RADAR_OS / SIGINT</h4>
                        <p className="text-on-surface-variant text-sm max-w-xs font-light">Global open-source intelligence platform for advanced RF research and signal classification.</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
                        <div className="space-y-4">
                            <p className="text-[10px] font-bold text-white uppercase tracking-widest">TACTICAL</p>
                            <nav className="flex flex-col gap-2 text-xs text-slate-500">
                                <Link href="/home" className="hover:text-primary-container transition-colors">Tactical View</Link>
                                <Link href="/global-network" className="hover:text-primary-container transition-colors">Global Net</Link>
                                <Link href="/space-based-radar" className="hover:text-primary-container transition-colors">Orbitals</Link>
                            </nav>
                        </div>
                        <div className="space-y-4">
                            <p className="text-[10px] font-bold text-white uppercase tracking-widest">LABS</p>
                            <nav className="flex flex-col gap-2 text-xs text-slate-500">
                                <Link href="/simulation-environment" className="hover:text-primary-container transition-colors">Simulations</Link>
                                <Link href="/signal-processing-lab" className="hover:text-primary-container transition-colors">DSP Lab</Link>
                                <Link href="/antenna-wave-lab" className="hover:text-primary-container transition-colors">Waveform Lab</Link>
                            </nav>
                        </div>
                        <div className="space-y-4">
                            <p className="text-[10px] font-bold text-white uppercase tracking-widest">SYSTEM</p>
                            <nav className="flex flex-col gap-2 text-xs text-slate-500">
                                <Link href="/" className="hover:text-primary-container transition-colors">Terminal</Link>
                                <Link href="/" className="hover:text-primary-container transition-colors">Diagnostics</Link>
                                <Link href="/" className="hover:text-primary-container transition-colors">Help_Center</Link>
                            </nav>
                        </div>
                    </div>
                </div>
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[9px] font-mono text-slate-600 uppercase tracking-widest">
                    <div>© 2024 PRECISION_RADAR_FOUNDATION // BUILD: 0xA19B2</div>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link href="/" className="hover:text-white transition-colors">Privacy</Link>
                        <Link href="/" className="hover:text-white transition-colors">Legal</Link>
                        <Link href="/" className="hover:text-white transition-colors">Cookies</Link>
                    </div>
                </div>
            </footer>

        </motion.div>
    );
}
