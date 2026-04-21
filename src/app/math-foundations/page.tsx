"use client";
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Page() {
    // Range Equation State
    const [power, setPower] = useState(1.2); // MW
    const [gain, setGain] = useState(45); // dBi
    const [lambda, setLambda] = useState(3.2); // cm
    const [rcs, setRcs] = useState(10); // m^2
    const [noise, setNoise] = useState(-110); // dBm

    // Doppler State
    const [velocity, setVelocity] = useState(400); // m/s
    const [freq, setFreq] = useState(9.4); // GHz

    // Range Equation Calculation
    const ptDBm = 10 * Math.log10(power * 1e6) + 30;
    const gainTotal = 2 * gain;
    const lambdaM = lambda / 100;
    const lambdaSqDB = 10 * Math.log10(Math.pow(lambdaM, 2));
    const sigmaDB = 10 * Math.log10(rcs);

    // Calculate SNR at 100km
    const rangeM = 100000;
    const pathLoss = 40 * Math.log10(rangeM) + 10 * Math.log10(Math.pow(4 * Math.PI, 3));
    const prDBm = ptDBm + gainTotal + lambdaSqDB + sigmaDB - pathLoss;
    const snr = +(prDBm - noise).toFixed(2);

    // Doppler Calc
    const c = 299792458;
    const dopplerShift = ((2 * velocity * freq * 1e9) / c) / 1000; // kHz

    // PD Data
    const pdData = useMemo(() => {
        return Array.from({ length: 20 }, (_, i) => {
            const s = i * 2;
            return {
                snr: s,
                pd: Math.min(1, Math.max(0, (s - 5) / 20))
            };
        });
    }, []);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">

            <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 border-b border-outline-variant/30 pb-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="w-2 h-2 bg-[#00FFC2] animate-pulse"></span>
                        <span className="text-[10px] font-mono text-[#00FFC2]">CORE_MATH // SOLVER_V4</span>
                    </div>
                    <h1 className="font-headline-xl text-white text-5xl font-black uppercase tracking-tighter">Mathematical Foundations</h1>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* RANGE SOLVER */}
                <div className="lg:col-span-8 glass-panel p-8 rounded-3xl relative">
                    <h3 className="font-headline-sm text-white uppercase text-sm italic font-black mb-8 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary-container">calculate</span>
                        Radar Range Equation Solver
                    </h3>

                    <div className="bg-black/40 p-8 rounded-2xl border border-white/5 text-center mb-10">
                        <p className="text-[10px] text-slate-500 uppercase mb-4 tracking-widest">Calculated Received Power (Pr)</p>
                        <h2 className="text-4xl font-mono text-[#00FFC2] font-black">{prDBm.toFixed(1)} <span className="text-xs opacity-50 font-light">dBm @ 100km</span></h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <div className="flex justify-between font-mono text-[10px] uppercase">
                                    <span className="text-slate-500">Peak_Power</span>
                                    <span className="text-white">{power} MW</span>
                                </div>
                                <input type="range" min="0.1" max="5.0" step="0.1" value={power} onChange={e => setPower(+e.target.value)} className="w-full h-1 bg-slate-800 accent-primary-container" />
                            </div>
                            <div className="space-y-3">
                                <div className="flex justify-between font-mono text-[10px] uppercase">
                                    <span className="text-slate-500">Antenna_Gain</span>
                                    <span className="text-white">{gain} dBi</span>
                                </div>
                                <input type="range" min="20" max="60" value={gain} onChange={e => setGain(+e.target.value)} className="w-full h-1 bg-slate-800 accent-primary-container" />
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <div className="flex justify-between font-mono text-[10px] uppercase">
                                    <span className="text-slate-500">Wavelength</span>
                                    <span className="text-white">{lambda} cm</span>
                                </div>
                                <input type="range" min="1" max="100" value={lambda} onChange={e => setLambda(+e.target.value)} className="w-full h-1 bg-slate-800 accent-primary-container" />
                            </div>
                            <div className="space-y-3">
                                <div className="flex justify-between font-mono text-[10px] uppercase">
                                    <span className="text-slate-500">Target_RCS</span>
                                    <span className="text-white">{rcs} m²</span>
                                </div>
                                <input type="range" min="0.01" max="100" step="0.01" value={rcs} onChange={e => setRcs(+e.target.value)} className="w-full h-1 bg-slate-800 accent-primary-container" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* PD PROBABILITY */}
                <div className="lg:col-span-4 glass-panel p-6 rounded-3xl border-t-4 border-secondary">
                    <h3 className="font-headline-sm text-white mb-8 uppercase text-xs italic font-black">Detection Probability (Pd)</h3>
                    <div className="h-48 mb-6">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={pdData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                                <XAxis dataKey="snr" hide />
                                <YAxis hide />
                                <Tooltip contentStyle={{ background: '#121417', border: '1px solid #ffffff10', fontSize: '10px' }} />
                                <Line type="monotone" dataKey="pd" stroke="#FBBC04" strokeWidth={3} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl space-y-4">
                        <div className="flex justify-between items-end">
                            <p className="text-[9px] text-slate-500 uppercase">Input_SNR</p>
                            <p className="font-mono text-white">{snr} dB</p>
                        </div>
                        <div className="flex justify-between items-end">
                            <p className="text-[9px] text-slate-500 uppercase">Detection_Confidence</p>
                            <p className={`font-mono text-lg ${snr > 15 ? 'text-[#00FFC2]' : 'text-error'}`}>{Math.max(0, Math.min(0.999, (snr + 5) / 30)).toFixed(3)}</p>
                        </div>
                    </div>
                </div>

                {/* DOPPLER SHIFT */}
                <div className="lg:col-span-12 glass-panel p-8 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h3 className="font-headline-sm text-white uppercase text-sm italic font-black mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary">speed</span>
                            Doppler Frequency Shift
                        </h3>
                        <p className="text-on-surface-variant text-sm mb-8 font-light leading-relaxed italic">
                            f<sub>d</sub> = (2 · v<sub>r</sub> · f) / c
                            <br />
                            Calculate frequency displacement based on relative target velocity and emitter carrier frequency.
                        </p>

                        <div className="space-y-8">
                            <div className="space-y-3">
                                <div className="flex justify-between font-mono text-[10px] uppercase">
                                    <span className="text-slate-500">Radial_Velocity</span>
                                    <span className="text-white">{velocity} m/s</span>
                                </div>
                                <input type="range" min="0" max="2500" value={velocity} onChange={e => setVelocity(+e.target.value)} className="w-full h-1 bg-slate-800 accent-secondary" />
                            </div>
                            <div className="space-y-3">
                                <div className="flex justify-between font-mono text-[10px] uppercase">
                                    <span className="text-slate-500">Carrier_Freq</span>
                                    <span className="text-white">{freq} GHz</span>
                                </div>
                                <input type="range" min="1.0" max="30.0" step="0.1" value={freq} onChange={e => setFreq(+e.target.value)} className="w-full h-1 bg-slate-800 accent-secondary" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 p-12 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center">
                        <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                            <span className="material-symbols-outlined text-secondary text-4xl">waves</span>
                        </div>
                        <p className="text-[10px] text-slate-500 uppercase mb-2 tracking-[0.2em]">Calculated Shift</p>
                        <h2 className="text-5xl font-black text-white font-mono">±{dopplerShift.toFixed(2)} <span className="text-lg opacity-50">kHz</span></h2>
                        <div className="mt-8 px-4 py-2 bg-secondary/10 border border-secondary/20 rounded text-[10px] text-secondary font-mono">MOTION_VECTOR: {velocity > 0 ? 'APPROACHING' : 'RECEDING'}</div>
                    </div>
                </div>
            </div>

            {/* FORMULA REFERENCE */}
            <footer className="glass-panel p-8 rounded-3xl bg-surface-container-low/20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <p className="text-[9px] text-slate-500 uppercase mb-2">Range_Constraint</p>
                        <p className="text-xs font-mono text-white leading-relaxed">R<sub>max</sub> = [(P<sub>t</sub> G<sup>2</sup> λ<sup>2</sup> σ) / ((4π)<sup>3</sup> P<sub>min</sub>)]<sup>1/4</sup></p>
                    </div>
                    <div>
                        <p className="text-[9px] text-slate-500 uppercase mb-2">Resolution_Limit</p>
                        <p className="text-xs font-mono text-white leading-relaxed">ΔR = c / (2 · BW)</p>
                    </div>
                    <div>
                        <p className="text-[9px] text-slate-500 uppercase mb-2">Integration_Gain</p>
                        <p className="text-xs font-mono text-white leading-relaxed">G<sub>n</sub> = 10 · log<sub>10</sub>(N)</p>
                    </div>
                </div>
            </footer>
        </motion.div>
    );
}
