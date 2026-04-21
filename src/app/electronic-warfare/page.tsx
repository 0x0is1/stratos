"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const INITIAL_LOGS = [
    { id: 1, time: '14:02:11.23', source: 'XRS-99-BATTALION', protocol: 'DECEPTION_ECHO', magnitude: '124 dBm', status: 'NEUTRALIZED' },
    { id: 2, time: '14:02:15.88', source: 'GROUND_STATION_A4', protocol: 'SPOT_NOISE', magnitude: '82 dBm', status: 'MONITORING' },
    { id: 3, time: '14:02:44.02', source: 'UNKNOWN_UAV_7', protocol: 'DRFM_REPLAY', magnitude: '156 dBm', status: 'THREAT_ACTIVE' }
];

export default function ElectronicWarfarePage() {
    const [isDefenseActive, setIsDefenseActive] = useState(false);
    const [jammingMode, setJammingMode] = useState<string | null>(null);
    const [logs, setLogs] = useState(INITIAL_LOGS);
    const [threatLevel, setThreatLevel] = useState(1);

    // Simulated real-time log updates
    useEffect(() => {
        if (isDefenseActive) {
            const interval = setInterval(() => {
                const newLog = {
                    id: Date.now(),
                    time: new Date().toLocaleTimeString(),
                    source: `NODE_${Math.floor(Math.random() * 100)}`,
                    protocol: ['SCAN_DETECTION', 'UPLINK_INTERCEPT', 'GHOST_PULSE'][Math.floor(Math.random() * 3)],
                    magnitude: `${Math.floor(Math.random() * 50 + 70)} dBm`,
                    status: 'NEUTRALIZED'
                };
                setLogs(prev => [newLog, ...prev.slice(0, 5)]);
            }, 3000);
            return () => clearInterval(interval);
        }
    }, [isDefenseActive]);

    const handleEngageDefense = () => {
        setIsDefenseActive(!isDefenseActive);
        if (!isDefenseActive) {
            setThreatLevel(0);
        } else {
            setThreatLevel(1);
        }
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 p-6 pb-32">

            <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8 border-b border-white/5 pb-8">
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <span className={`w-2 h-2 rounded-full ${isDefenseActive ? 'bg-[#00FFC2] animate-pulse' : 'bg-error'}`}></span>
                        <span className="font-mono text-[10px] text-slate-500 uppercase tracking-[0.4em]">SYSTEM_MODULE // EW_CONTROL_CENTER</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">Electronic Warfare</h1>
                    <p className="text-on-surface-variant font-mono text-sm mt-4 opacity-70">SPECTRUM_INTELLIGENCE // ACTIVE_THREAT_DETECTION</p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={handleEngageDefense}
                        className={`px-8 py-4 font-black uppercase text-[11px] tracking-widest transition-all rounded-2xl flex items-center gap-3 shadow-xl ${isDefenseActive
                                ? 'bg-[#00FFC2] text-black hover:brightness-110'
                                : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                            }`}
                    >
                        <span className="material-symbols-outlined text-lg">{isDefenseActive ? 'security' : 'shield'}</span>
                        {isDefenseActive ? 'DEACTIVATE_PROTOCOL' : 'ENGAGE_TACTICAL_SHIELD'}
                    </button>
                    <button className="glass-panel px-6 py-4 font-black uppercase text-[11px] tracking-widest text-[#00FFC2] hover:bg-white/5 transition-all rounded-2xl border border-[#00FFC2]/20 flex items-center gap-3">
                        <span className="material-symbols-outlined text-lg">share</span>
                        EXTRACT_INTEL
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

                {/* RWR MONITOR */}
                <div className="md:col-span-8 glass-panel rounded-[3rem] p-10 relative overflow-hidden min-h-[500px] flex flex-col justify-center items-center bg-[#0A0B0D]">
                    <div className="absolute top-10 left-10 flex items-center gap-3 z-10">
                        <div className={`w-2 h-2 rounded-full ${isDefenseActive ? 'bg-[#00FFC2] animate-pulse' : 'bg-slate-700'}`}></div>
                        <span className="font-mono text-[10px] text-white uppercase tracking-widest font-black">RWR_ACTIVE_MONITOR</span>
                    </div>

                    {/* Radar Visualizer */}
                    <div className="relative w-80 h-80 flex items-center justify-center">
                        <div className="absolute inset-0 border border-[#00FFC2]/10 rounded-full"></div>
                        <div className="absolute inset-8 border border-[#00FFC2]/15 rounded-full"></div>
                        <div className="absolute inset-16 border border-[#00FFC2]/20 rounded-full"></div>
                        <div className="absolute inset-24 border border-[#00FFC2]/25 rounded-full"></div>

                        <div className="absolute w-full h-[1px] bg-white/5"></div>
                        <div className="absolute h-full w-[1px] bg-white/5"></div>

                        {/* Rotating Sweep */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 z-10 pointer-events-none"
                            style={{ background: 'conic-gradient(from 0deg, rgba(0, 255, 194, 0.4) 0%, transparent 25%)' }}
                        />

                        {/* Threats */}
                        <AnimatePresence>
                            {!isDefenseActive && (
                                <>
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center">
                                        <span className="material-symbols-outlined text-error text-3xl animate-bounce">warning</span>
                                        <span className="text-[10px] font-mono font-black text-error bg-error/10 px-2 py-0.5 rounded mt-2">SA-15_GAUNTLET</span>
                                    </motion.div>
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute bottom-10 right-0 flex flex-col items-center">
                                        <span className="material-symbols-outlined text-secondary text-2xl">radio_button_checked</span>
                                        <span className="text-[9px] font-mono font-black text-secondary bg-secondary/10 px-2 py-0.5 rounded mt-1 uppercase">LOCK-ON_DETECTED</span>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="absolute bottom-10 inset-x-10 flex justify-between font-mono text-[10px] text-slate-500">
                        <div className="space-y-1">
                            <p>AZIMUTH: <span className="text-white">284.2°</span></p>
                            <p>ELEVATION: <span className="text-white">12.4°</span></p>
                        </div>
                        <div className="text-right space-y-1">
                            <p>FREQ_BAND: <span className="text-white">X-BAND (9.4GHz)</span></p>
                            <p>MODULATION: <span className="text-white">LINEAR_FM</span></p>
                        </div>
                    </div>
                </div>

                {/* JAMMING CONTROLS */}
                <div className="md:col-span-4 space-y-8">
                    <div className="glass-panel rounded-[2.5rem] p-8">
                        <h3 className="text-lg font-black text-[#00FFC2] mb-6 uppercase tracking-wider flex items-center gap-3">
                            <span className="material-symbols-outlined">settings_input_antenna</span>
                            Electronic_Jamming
                        </h3>
                        <div className="space-y-4">
                            {[
                                { id: 'NOISE', title: 'Noise Jamming', desc: 'Saturation of receptor bands via barrage noise.' },
                                { id: 'DECEPTION', title: 'Deception EW', desc: 'DRFM ghost target generation at 400MHz BW.' },
                                { id: 'PULSE', title: 'Pulse Compression', desc: 'Active phase-cancellation of enemy emissions.' }
                            ].map(mode => (
                                <button
                                    key={mode.id}
                                    onClick={() => setJammingMode(mode.id)}
                                    className={`w-full text-left p-4 rounded-2xl border transition-all flex justify-between items-center group ${jammingMode === mode.id
                                            ? 'bg-[#00FFC2]/10 border-[#00FFC2] border-2 ring-4 ring-[#00FFC2]/5'
                                            : 'bg-white/[0.03] border-white/5 hover:border-white/20'
                                        }`}
                                >
                                    <div>
                                        <p className={`font-black text-sm uppercase ${jammingMode === mode.id ? 'text-[#00FFC2]' : 'text-white'}`}>{mode.title}</p>
                                        <p className="text-[10px] text-slate-500 mt-1 leading-tight">{mode.desc}</p>
                                    </div>
                                    <span className={`material-symbols-outlined text-sm ${jammingMode === mode.id ? 'text-[#00FFC2]' : 'text-slate-700 opacity-0 group-hover:opacity-100'}`}>
                                        {jammingMode === mode.id ? 'check_circle' : 'circle'}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="glass-panel rounded-[2.5rem] p-8 bg-gradient-to-br from-white/[0.03] to-transparent">
                        <h3 className="text-sm font-black text-white mb-6 uppercase tracking-widest opacity-50">System_Integrity</h3>
                        <div className="flex items-end justify-between h-20 gap-1.5 pb-4 border-b border-white/5">
                            {[40, 70, 90, 45, 80, 20, 60, 95].map((h, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ duration: 1, delay: i * 0.1 }}
                                    className={`w-full ${i === 5 && !isDefenseActive ? 'bg-error animate-pulse' : 'bg-primary-container/40'}`}
                                />
                            ))}
                        </div>
                        <div className="flex justify-between mt-4 font-mono text-[9px] text-slate-500 px-1">
                            <span>0GHz</span>
                            <span>CENT_LOCK</span>
                            <span>18GHz</span>
                        </div>
                    </div>
                </div>

                {/* RCS REDUCTION */}
                <div className="md:col-span-12 lg:col-span-4 glass-panel rounded-[2.5rem] overflow-hidden flex flex-col border border-white/5 bg-white/[0.01]">
                    <div className="h-56 relative group">
                        <img
                            alt="Stealth Wireframe"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxSifCFfETxf04J4tpgapEv-wzxWSZfn9g_WP-AMDZ2EXZHuQS8nxFQf7hPSteYq5Qsbjmnlioulskhhg3MWtdGO90xKgX4WLpxVT6v1elSXbG1uArsiQvjg_n5suuXXwlObg-ZaHorKsrErMIRPFniPXTpAVvkPg51c8juSfB5JJOTLGMYdEBDKGg6rpfuGu-_4Ih6k5IDUEGNahF02iDYQxZgmyq0ClKBjHl5PTKCrJi5QY428kxXKtPCfRdznb6uyNVvFVhuRN-"
                            className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-80 transition-all duration-700 scale-110 group-hover:scale-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-transparent to-transparent"></div>
                        <div className="absolute top-6 left-6 bg-black/60 px-3 py-1 rounded-full border border-white/10 backdrop-blur">
                            <span className="font-mono text-[9px] text-[#00FFC2] font-black uppercase tracking-widest">RCS_REDUCTION // LVL_4</span>
                        </div>
                    </div>
                    <div className="p-8">
                        <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-4">Material Suppression</h3>
                        <p className="text-sm text-slate-500 leading-relaxed italic mb-8">"Active analysis of RAM (Radar Absorbent Material) effectiveness under high-frequency interrogation."</p>

                        <div className="space-y-6">
                            {[
                                { label: 'COATING_THICKNESS', val: '2.44 MM', progress: 78 },
                                { label: 'ABSORPTION_EFFICIENCY', val: '94.2%', progress: 94 }
                            ].map((s, i) => (
                                <div key={i} className="space-y-3">
                                    <div className="flex justify-between font-mono text-[10px]">
                                        <span className="text-slate-500">{s.label}</span>
                                        <span className="text-[#00FFC2]">{s.val}</span>
                                    </div>
                                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${s.progress}%` }}
                                            transition={{ duration: 1.5 }}
                                            className="h-full bg-primary-container"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* DATA TABLE */}
                <div className="md:col-span-12 lg:col-span-8 glass-panel rounded-[2.5rem] overflow-hidden flex flex-col bg-white/[0.01]">
                    <div className="px-8 py-6 border-b border-white/5 bg-white/[0.02] flex justify-between items-center">
                        <h2 className="text-xs font-black text-white uppercase tracking-[0.3em] flex items-center gap-3">
                            <span className="w-1 h-3 bg-primary-container"></span>
                            TACTICAL_INTERCEPT_LOG
                        </h2>
                        <div className="flex gap-4">
                            <span className="font-mono text-[10px] text-slate-500">ENTRIES: {logs.length}</span>
                        </div>
                    </div>
                    <div className="overflow-x-auto no-scrollbar">
                        <table className="w-full text-left font-mono text-[11px]">
                            <thead>
                                <tr className="text-slate-500 bg-white/[0.01] uppercase border-b border-white/5">
                                    <th className="px-8 py-5">TIMESTAMP</th>
                                    <th className="px-8 py-5">SOURCE_ID</th>
                                    <th className="px-8 py-5">PROTOCOL</th>
                                    <th className="px-8 py-5">MAGNITUDE</th>
                                    <th className="px-8 py-5 text-right">STATUS</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {logs.map((log) => (
                                    <motion.tr
                                        layout
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        key={log.id}
                                        className="hover:bg-white/[0.03] transition-colors"
                                    >
                                        <td className="px-8 py-5 text-[#00FFC2]/60">{log.time}</td>
                                        <td className="px-8 py-5 text-white">{log.source}</td>
                                        <td className="px-8 py-5 text-slate-400 italic">"{log.protocol}"</td>
                                        <td className="px-8 py-5 text-secondary">{log.magnitude}</td>
                                        <td className="px-8 py-5 text-right">
                                            <span className={`px-3 py-1 rounded text-[9px] font-black border ${log.status === 'THREAT_ACTIVE'
                                                    ? 'bg-error/10 text-error border-error/20'
                                                    : 'bg-[#00FFC2]/10 text-[#00FFC2] border-[#00FFC2]/20'
                                                }`}>
                                                {log.status}
                                            </span>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>

        </motion.div>
    );
}
