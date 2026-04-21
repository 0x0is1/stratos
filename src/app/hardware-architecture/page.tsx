"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COMPONENTS = [
    { id: 'RX-011', name: 'GaAs LNA Module', band: 'X-Band', voltage: '5.0V', current: '120mA', desc: 'Gallium Arsenide Low Noise Amplifier with <1.2dB noise figure.' },
    { id: 'TX-904', name: 'GaN Power HEMT', band: 'Multi', voltage: '28.0V', current: '2.4A', desc: 'Gallium Nitride Transistor for high-power pulsatile operation.' },
    { id: 'DX-400', name: 'Ferrite Circulator', band: '9.2-9.6 GHz', voltage: 'N/A', current: '0mA', desc: 'Passive signal routing and isolation component.' },
    { id: 'LO-550', name: 'Reference Oscillator', band: '100 MHz', voltage: '3.3V', current: '45mA', desc: 'Ultra-stable clock source for phase coherence.' }
];

export default function Page() {
    const [diagActive, setDiagActive] = useState(false);
    const [selectedComp, setSelectedComp] = useState<typeof COMPONENTS[0] | null>(null);
    const [sensorData, setSensorData] = useState({ temp: 42.5, voltage: 28.02 });

    useEffect(() => {
        if (!diagActive) return;
        const interval = setInterval(() => {
            setSensorData({
                temp: +(42.5 + (Math.random() - 0.5) * 2).toFixed(1),
                voltage: +(28.02 + (Math.random() - 0.5) * 0.1).toFixed(2)
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [diagActive]);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">

            <header className="flex flex-col md:flex-row justify-between items-end gap-12 mb-12">
                <div className="max-w-2xl">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="w-1.5 h-1.5 bg-[#00FFC2] rounded-full"></span>
                        <span className="font-mono text-[10px] text-[#00FFC2] uppercase tracking-[0.4em] font-black">Technical_Deep-Dive // Series_04</span>
                    </div>
                    <h1 className="font-headline-xl text-white text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6">HARDWARE_ARCHITECTURE</h1>
                    <p className="font-body-md text-on-surface-variant max-w-xl font-light text-lg opacity-60">Structural breakdown of signal chains from high-power generation to ultra-low noise reception.</p>
                </div>
                <div className="flex gap-6 pb-2">
                    <button
                        onClick={() => setDiagActive(!diagActive)}
                        className={`px-10 py-5 font-black text-[11px] transition-all rounded-2xl flex items-center gap-3 uppercase tracking-widest ${diagActive ? 'bg-[#00FFC2] text-black shadow-[0_0_30px_rgba(0,255,194,0.3)]' : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'}`}
                    >
                        <span className="material-symbols-outlined text-lg">{diagActive ? 'check_circle' : 'radar'}</span>
                        {diagActive ? 'SYSTEM_SYNC_ACTIVE' : 'RUN_DEEP_SCAN'}
                    </button>
                    <button className="border border-white/20 text-white/40 px-10 py-5 font-black text-[11px] hover:text-[#00FFC2] hover:border-[#00FFC2] transition-all rounded-2xl uppercase tracking-widest">EX_SCHEMATIC</button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

                <div className="md:col-span-8 glass-panel p-0 rounded-2xl overflow-hidden border border-outline-variant/30 group relative aspect-video">
                    <img
                        alt="Hardware schematic"
                        className={`w-full h-full object-cover transition-all duration-1000 ${diagActive ? 'brightness-110 saturate-150 scale-105' : 'grayscale brightness-50'}`}
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkCar_hoMH-uGNctQCQeComATDSUl2qpsHXKn4YwYLgWXO_4VecV5H-QP3JPyLvoItQ8QuSeitDt-p36eLxGsSQBHEP9K_dezGI1FTlm2xuXiYZk14TyN87VtoXeUJHmqaQQSp3p9qVA92f6yTasyTLLdUswQ7Qv3gOhbK-jRFkU5DaRvagll2oHM7sAkYtC3KGlz5GuVqNJzSbSX27PBVh74yYoPbIh6P9mlzB2ThoYAT1-pF45aYB9JOOYODhz0iHIHRaL8mkUQz"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>

                    <AnimatePresence>
                        {diagActive && (
                            <>
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 pointer-events-none">
                                    <div className="absolute top-1/4 left-1/3 w-32 h-32 border-2 border-primary-container rounded-sm animate-pulse-slow">
                                        <div className="absolute -top-6 left-0 bg-primary-container text-black px-2 py-0.5 text-[9px] font-bold">TX_CHAIN_V4</div>
                                    </div>
                                    <div className="absolute bottom-1/3 right-1/4 w-24 h-24 border-2 border-secondary rounded-full animate-pulse-slow">
                                        <div className="absolute -top-6 right-0 bg-secondary text-black px-2 py-0.5 text-[9px] font-bold">LNA_CLUSTER</div>
                                    </div>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>

                    <div className="absolute bottom-6 left-8 space-y-2">
                        <h3 className="font-headline-md text-white">System Signal Chain</h3>
                        <div className="flex gap-4">
                            <div className="bg-black/80 px-3 py-2 border border-primary-container/20 rounded">
                                <p className="text-[9px] text-slate-500 uppercase">Core_Temp</p>
                                <p className="font-mono-data text-primary-container text-lg">{sensorData.temp}°C</p>
                            </div>
                            <div className="bg-black/80 px-3 py-2 border border-primary-container/20 rounded">
                                <p className="text-[9px] text-slate-500 uppercase">Voltage_Rail</p>
                                <p className="font-mono-data text-primary-container text-lg">{sensorData.voltage}V</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-4 space-y-8">
                    <div className="glass-panel p-10 rounded-[2.5rem] border border-white/5 bg-white/[0.01] relative overflow-hidden group">
                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#00FFC2]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <h3 className="font-headline-md text-white text-2xl font-black mb-8 flex items-center gap-3 uppercase tracking-tight">
                            <span className="material-symbols-outlined text-[#00FFC2]">swap_calls</span>
                            DUPLEXER_LOGIC
                        </h3>
                        <div className="space-y-8">
                            <div className="p-6 bg-black/40 rounded-[2rem] border border-white/5 relative group/bar overflow-hidden">
                                <div className="flex justify-between mb-4">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Isolation_Index</span>
                                    <span className="text-lg font-mono text-[#00FFC2] font-black">-82.4dB</span>
                                </div>
                                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                    <motion.div animate={{ width: diagActive ? '94%' : '80%' }} className="h-full bg-[#00FFC2] shadow-[0_0_15px_#00FFC2]" />
                                </div>
                            </div>
                            <p className="text-sm text-on-surface-variant font-light leading-relaxed opacity-60">"Protects sensitive receiver components during high-power transmit pulses. Switching latency optimized for target proximity."</p>
                            <div className="grid grid-cols-2 gap-4">
                                {['CIRCULATOR', 'TR_CELL', 'LIMITER', 'WAVEGUIDE'].map(item => (
                                    <div key={item} className="bg-white/5 p-4 text-[9px] font-black font-mono border-l-2 border-[#00FFC2] text-white/40 uppercase tracking-widest rounded-r-xl">{item}</div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="glass-panel p-10 rounded-[2.5rem] border border-white/5 bg-white/[0.01] flex-1 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-opacity">
                            <span className="material-symbols-outlined text-5xl text-[#00FFC2]">insights</span>
                        </div>
                        <h3 className="text-[11px] font-black text-[#00FFC2] mb-8 uppercase tracking-[0.3em]">LNA_Dynamic_Dynamics</h3>
                        <div className="space-y-8">
                            <div className="flex items-end gap-2 h-20 px-2 justify-between">
                                {[40, 70, 30, 90, 50, 80, 40, 60, 45, 75].map((h, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ height: '0%' }}
                                        animate={{ height: diagActive ? `${h + (Math.random() - 0.5) * 20}%` : `${h}%` }}
                                        className="bg-[#00FFC2]/20 flex-1 rounded-t-sm group-hover:bg-[#00FFC2]/40 transition-colors"
                                    />
                                ))}
                            </div>
                            <div className="grid grid-cols-2 text-[10px] gap-8 pt-4 border-t border-white/5">
                                <div>
                                    <p className="text-white/30 uppercase font-black tracking-widest mb-2">Noise_Fig</p>
                                    <p className="text-xl text-white font-black font-mono">1.12<span className="text-[#00FFC2] text-xs ml-1">dB</span></p>
                                </div>
                                <div>
                                    <p className="text-white/30 uppercase font-black tracking-widest mb-2">Sys_Gain</p>
                                    <p className="text-xl text-white font-black font-mono">24.5<span className="text-[#00FFC2] text-xs ml-1">dB</span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section className="mt-12 glass-panel p-8 rounded-2xl border border-outline-variant/30 shadow-2xl">
                <div className="flex justify-between items-center mb-8 border-b border-outline-variant/20 pb-4">
                    <h2 className="font-headline-md text-white uppercase tracking-tight">Component_Inventory_Matrix</h2>
                    <div className="flex items-center gap-2 bg-primary-container/10 px-3 py-1 rounded text-xs text-primary-container font-mono-data">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse"></span>
                        LIVE_HARDWARE_SYNC: NOMINAL
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-[10px] text-slate-500 uppercase tracking-widest border-b border-white/5">
                                <th className="py-4 px-2">NOMENCLATURE</th>
                                <th className="py-2 px-2">BAND</th>
                                <th className="py-4 px-2">VOLTAGE</th>
                                <th className="py-4 px-2">CURRENT</th>
                                <th className="py-4 px-2">STATUS</th>
                                <th className="py-4 px-2"></th>
                            </tr>
                        </thead>
                        <tbody className="text-xs font-mono-data">
                            {COMPONENTS.map(comp => (
                                <tr key={comp.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                                    <td className="py-4 px-2">
                                        <div className="flex flex-col">
                                            <span className="text-primary-container text-[10px]">{comp.id}</span>
                                            <span className="text-white font-bold">{comp.name}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-2 text-slate-400">{comp.band}</td>
                                    <td className="py-4 px-2 text-slate-200">{comp.voltage}</td>
                                    <td className="py-4 px-2 text-slate-200">{comp.current}</td>
                                    <td className="py-4 px-2">
                                        <span className="bg-primary-container/10 text-primary-container px-2 py-0.5 rounded text-[9px] font-bold">NOMINAL</span>
                                    </td>
                                    <td className="py-4 px-2 text-right">
                                        <button
                                            onClick={() => setSelectedComp(comp)}
                                            className="text-primary-container hover:text-white transition-colors"
                                        >
                                            <span className="material-symbols-outlined">info</span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <AnimatePresence>
                {selectedComp && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/80 backdrop-blur-sm"
                        onClick={() => setSelectedComp(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="max-w-md w-full glass-panel p-8 rounded-2xl relative border-t-2 border-primary-container"
                            onClick={e => e.stopPropagation()}
                        >
                            <span className="text-[10px] text-primary-container font-mono-data mb-2 block">{selectedComp.id} // SECURE_LOG</span>
                            <h2 className="font-headline-md text-white mb-4">{selectedComp.name}</h2>
                            <p className="text-on-surface-variant text-sm font-light leading-relaxed mb-6">{selectedComp.desc}</p>
                            <div className="grid grid-cols-2 gap-4 bg-black/40 p-4 rounded border border-white/5">
                                <div>
                                    <p className="text-[10px] text-slate-500 uppercase">Input Voltage</p>
                                    <p className="text-white font-mono-data">{selectedComp.voltage}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-500 uppercase">Draw</p>
                                    <p className="text-white font-mono-data">{selectedComp.current}</p>
                                </div>
                            </div>
                            <button onClick={() => setSelectedComp(null)} className="w-full mt-8 py-3 bg-primary-container text-black font-bold text-xs rounded hover:brightness-110">CLOSE_INSPECTION</button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
