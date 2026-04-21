"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import RadiationPatternScene from '@/components/RadiationPatternScene';

export default function Page() {
    const [elements, setElements] = useState(Array(64).fill(true));
    const [theta, setTheta] = useState(45.2);
    const [phi, setPhi] = useState(12.8);
    const [gain, setGain] = useState(18.4);

    const toggleElement = (idx: number) => {
        const newElements = [...elements];
        newElements[idx] = !newElements[idx];
        setElements(newElements);

        // Mock gain calculation based on active elements
        const activeCount = newElements.filter(e => e).length;
        setGain(+(10 * Math.log10(activeCount + 1)).toFixed(2));
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">

            <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 border-b border-outline-variant/30 pb-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="w-2 h-2 bg-[#00FFC2] animate-pulse"></span>
                        <span className="text-[10px] font-mono text-[#00FFC2]">ANTENNA_LAB // SIGGEN_ACTIVE</span>
                    </div>
                    <h1 className="font-headline-xl text-white text-5xl font-black uppercase">ANTENNA & WAVE LAB</h1>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => setElements(Array(64).fill(true))} className="bg-primary-container text-black px-6 py-2 font-bold text-xs uppercase rounded">RESET_ARRAY</button>
                    <button className="border border-[#00FFC2] text-[#00FFC2] px-6 py-2 font-bold text-xs uppercase rounded">EXPORT_DATA</button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

                <div className="md:col-span-8 glass-panel p-8 rounded-2xl relative overflow-hidden group min-h-[500px]">
                    <div className="flex justify-between mb-8 relative z-10">
                        <div>
                            <h3 className="font-headline-md text-[#00FFC2]">Radiation Pattern_3D</h3>
                            <p className="text-[10px] text-slate-500 font-mono uppercase">Interactive Gain Lobe Analysis</p>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] text-slate-500 uppercase">Current Gain</p>
                            <p className="text-3xl font-mono text-primary-container">{gain} dBi</p>
                        </div>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 top-32 bg-black/40 rounded-xl overflow-hidden border border-white/5 mx-8 mb-8">
                        <React.Suspense fallback={<div className="w-full h-full flex items-center justify-center text-primary-container font-mono text-xs">LOADING_3D_MESH...</div>}>
                            <RadiationPatternScene
                                elementsCount={elements.filter(e => e).length}
                                theta={theta}
                                phi={phi}
                            />
                        </React.Suspense>
                        <div className="absolute inset-0 pointer-events-none border border-primary-container/10"></div>

                        <div className="absolute bottom-6 left-6 space-y-4 w-48 z-10 px-4 py-3 bg-black/60 backdrop-blur rounded-lg border border-white/5">
                            <div className="space-y-1">
                                <label className="text-[9px] text-slate-500 uppercase font-bold flex justify-between">
                                    <span>Elevation (Θ)</span>
                                    <span className="text-primary-container">{theta.toFixed(1)}°</span>
                                </label>
                                <input type="range" min="0" max="360" step="0.1" value={theta} onChange={e => setTheta(+e.target.value)} className="w-full h-1 bg-slate-800 accent-primary-container opacity-70 hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[9px] text-slate-500 uppercase font-bold flex justify-between">
                                    <span>Azimuth (Φ)</span>
                                    <span className="text-primary-container">{phi.toFixed(1)}°</span>
                                </label>
                                <input type="range" min="0" max="360" step="0.1" value={phi} onChange={e => setPhi(+e.target.value)} className="w-full h-1 bg-slate-800 accent-primary-container opacity-70 hover:opacity-100 transition-opacity" />
                            </div>
                        </div>

                        <div className="absolute top-6 right-6 flex flex-col gap-2 z-10">
                            {['LOBE_ACTIVE', 'SIG_LOCK', 'PHASE_STABLE'].map(status => (
                                <div key={status} className="flex items-center gap-2 bg-black/40 px-2 py-1 rounded border border-white/5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse"></div>
                                    <span className="text-[8px] font-mono text-primary-container">{status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ARRAY CONFIGURATOR */}
                <div className="md:col-span-4 glass-panel p-8 rounded-2xl flex flex-col">
                    <h3 className="font-headline-sm text-white mb-6 uppercase flex items-center gap-2 text-sm">
                        <span className="material-symbols-outlined text-primary-container">grid_view</span>
                        Element_Activation_Matrix
                    </h3>

                    <div className="flex-1 flex items-center justify-center py-8">
                        <div className="grid grid-cols-8 gap-2 w-full aspect-square">
                            {elements.map((isActive, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ scale: 1.2 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => toggleElement(i)}
                                    className={`cursor-pointer rounded-sm transition-all duration-300 ${isActive ? 'bg-primary-container shadow-[0_0_10px_rgba(0,255,194,0.3)]' : 'bg-white/5 border border-white/5'}`}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="mt-auto space-y-3">
                        <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                            <span>Elements Active:</span>
                            <span className="text-white">{elements.filter(e => e).length} / 64</span>
                        </div>
                        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                            <motion.div animate={{ width: `${elements.filter(e => e).length / 64 * 100}%` }} className="h-full bg-primary-container" />
                        </div>
                        <p className="text-[9px] text-on-surface-variant font-light italic mt-4">Toggle elements to simulate destructive interference and sidelobe formation.</p>
                    </div>
                </div>

                {/* BEAMFORMING LOGIC */}
                <div className="md:col-span-5 glass-panel p-8 rounded-2xl border-l-4 border-secondary">
                    <h3 className="font-headline-sm text-white mb-6 uppercase flex items-center gap-2 text-sm">
                        <span className="material-symbols-outlined text-secondary">hub</span>
                        BEAMFORMING_TOPOLOGY
                    </h3>
                    <div className="h-48 bg-black/40 rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden mb-6">
                        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#FBBC04 0.5px, transparent 0.5px), linear-gradient(90deg, #FBBC04 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }}></div>
                        <svg className="w-full h-full p-8 overflow-visible">
                            <motion.path
                                d="M 0 50 Q 50 10 100 50 T 200 50 T 300 50 T 400 50"
                                fill="none"
                                stroke="#FBBC04"
                                strokeWidth="2"
                                animate={{ d: `M 0 50 Q 50 ${10 + (360 - theta) / 4} 100 50 T 200 50 T 300 50 T 400 50` }}
                            />
                        </svg>
                        <div className="absolute bottom-4 right-6 text-[9px] font-mono text-secondary">PHASE_ERR: 0.02ps</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 p-4 rounded border border-white/5">
                            <p className="text-[9px] text-slate-500 uppercase">Phase_Accuracy</p>
                            <p className="text-xl font-bold font-mono text-white">0.12°</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded border border-white/5">
                            <p className="text-[9px] text-slate-500 uppercase">Cons_Draw</p>
                            <p className="text-xl font-bold font-mono text-white">14.2W</p>
                        </div>
                    </div>
                </div>

                {/* PROPAGATION MAP */}
                <div className="md:col-span-7 glass-panel p-0 rounded-2xl overflow-hidden border border-outline-variant/30 group relative aspect-video cursor-crosshair">
                    <img alt="Propagation Map" className="w-full h-full object-cover grayscale brightness-50" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAewVYCX0gyot8b66Ytj0SVrVYU7pygfGFfRyR4CeCJDWZ54nDtA6bgWB5n2gExSw1Tp7v7oMDFz89I81lstotHSv4zvAAg8Qju4RIjMVdSc-etGyNbiPq3-hWOV__f0fr7OrpPq44VF3Fp4ZycPtgQ2bgHeEBJlu9nR8JaLs7Ka8fPSTmVlE8onNtxEceYPXDrlWpElGbk6om2iTUfnqDsrdkF6oVVypOD09c4RpoKgz1ywokBEnBeB0FiHHRWLZ0dnfRZmqfyNPHg" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                            animate={{ scale: [1, 2, 1], opacity: [0.2, 0.4, 0.2] }}
                            transition={{ repeat: Infinity, duration: 4 }}
                            className="w-64 h-64 border border-primary-container rounded-full"
                        />
                        <div className="absolute w-2 h-2 bg-primary-container rounded-full shadow-[0_0_20px_#00FFC2]"></div>
                    </div>

                    <div className="absolute top-6 left-8">
                        <h3 className="font-headline-md text-white">Wave Propagation</h3>
                        <p className="text-[9px] font-mono text-primary-container uppercase">Urban LOS Environment Simulation</p>
                    </div>

                    <div className="absolute bottom-6 left-8 right-8 grid grid-cols-3 gap-4">
                        <div className="bg-black/60 backdrop-blur p-3 border border-white/5 rounded">
                            <p className="text-[8px] text-slate-500">REFRACTION_LOSS</p>
                            <p className="text-xs font-mono text-primary-container">-2.4 dB</p>
                        </div>
                        <div className="bg-black/60 backdrop-blur p-3 border border-white/5 rounded">
                            <p className="text-[8px] text-slate-500">DOPPLER_SHIFT</p>
                            <p className="text-xs font-mono text-primary-container">44.1 Hz</p>
                        </div>
                        <div className="bg-black/60 backdrop-blur p-3 border border-white/5 rounded">
                            <p className="text-[8px] text-slate-500">DELAY_SPREAD</p>
                            <p className="text-xs font-mono text-primary-container">12 ns</p>
                        </div>
                    </div>
                </div>
            </div>

            <section className="mt-20 space-y-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 max-w-7xl mx-auto">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                            <span className="font-mono text-[10px] text-secondary uppercase tracking-[0.4em] font-black">Technical_Research // Sector_Alpha</span>
                        </div>
                        <h2 className="font-headline-xl text-white uppercase text-4xl md:text-5xl font-black tracking-tighter">Strategic_Analysis_Journals</h2>
                        <p className="font-body-md text-on-surface-variant max-w-xl font-light mt-4 text-sm opacity-60">Peer-reviewed logs on signal degradation, multi-path resolution, and next-generation beamforming.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
                    {[
                        { title: 'Phase-4 Beam Steering', date: 'DEC 12, 2024', author: 'Dr. Arcus', desc: 'Overcoming near-field interference in urban signal propagation using optimized GaN-HEMT phase shifters.' },
                        { title: 'The Quantum Doppler Paradox', date: 'NOV 28, 2024', author: 'Specter_7', desc: 'Analyzing the effects of high-velocity target detection at sub-millimeter wave frequencies.' },
                        { title: 'Antenna Array Sidelobes', date: 'OCT 15, 2024', author: 'Void_Main', desc: 'A deep dive into reducing destructive interference in high-density sensor environments.' }
                    ].map((blog, idx) => (
                        <div key={idx} className="glass-panel p-10 rounded-[2.5rem] border border-white/5 hover:border-secondary/40 bg-white/[0.01] group transition-all cursor-pointer">
                            <div className="mb-8 flex justify-between items-center font-mono text-[9px] uppercase font-black text-secondary/50">
                                <span className="bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">{blog.date}</span>
                                <span>Ref: TR-00{idx + 1}</span>
                            </div>
                            <h3 className="font-headline-md text-white text-2xl font-black mb-4 group-hover:text-secondary transition-colors">{blog.title}</h3>
                            <p className="text-on-surface-variant text-sm font-light leading-relaxed mb-10 opacity-60">"{blog.desc}"</p>
                            <div className="flex items-center justify-between pt-8 border-t border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-xs text-secondary">person</span>
                                    </div>
                                    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">{blog.author}</span>
                                </div>
                                <span className="material-symbols-outlined text-secondary opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all">menu_book</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </motion.div>
    );
}
