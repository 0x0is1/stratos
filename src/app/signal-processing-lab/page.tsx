"use client";
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Page() {
    const [running, setRunning] = useState(true);
    const [frequency, setFrequency] = useState(2.4); // GHz
    const [amplitude, setAmplitude] = useState(80);
    const [noiseLevel, setNoiseLevel] = useState(15);
    const [filterType, setFilterType] = useState<'NONE' | 'LOW_PASS' | 'HIGH_PASS'>('NONE');
    const [points, setPoints] = useState<number[]>([]);

    useEffect(() => {
        if (!running) return;
        let frame = 0;
        const iv = setInterval(() => {
            frame++;
            const newPoints = Array.from({ length: 100 }, (_, i) => {
                const x = i / 10;
                let y = Math.sin(x * frequency + frame * 0.5) * amplitude;

                // Add Noise
                y += (Math.random() - 0.5) * noiseLevel;

                // Simple Filter Simulation
                if (filterType === 'LOW_PASS' && frequency > 3) y *= 0.2;
                if (filterType === 'HIGH_PASS' && frequency < 2) y *= 0.2;

                return 100 + y;
            });
            setPoints(newPoints);
        }, 50);
        return () => clearInterval(iv);
    }, [running, frequency, amplitude, noiseLevel, filterType]);

    const wavePath = useMemo(() => {
        if (points.length === 0) return "";
        return `M 0 ${points[0]} ` + points.map((p, i) => `L ${(i / 99) * 1000} ${p}`).join(" ");
    }, [points]);

    // FFT Mock Calculation
    const fftBars = useMemo(() => {
        return Array.from({ length: 32 }, (_, i) => {
            const center = Math.floor((frequency / 5) * 31);
            let val = Math.max(5, 100 - Math.abs(i - center) * 15);
            if (filterType === 'LOW_PASS' && i > 16) val *= 0.1;
            if (filterType === 'HIGH_PASS' && i < 16) val *= 0.1;
            return val + (Math.random() * 5);
        });
    }, [frequency, filterType]);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">

            <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 border-b border-outline-variant/30 pb-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="w-2 h-2 bg-[#00FFC2] animate-pulse"></span>
                        <span className="text-[10px] font-mono text-[#00FFC2]">DSP_LAB // FFT_ENGINE_ACTIVE</span>
                    </div>
                    <h1 className="font-headline-xl text-white text-5xl font-black uppercase tracking-tighter">Signal Processing Lab</h1>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => setRunning(!running)} className="bg-primary-container text-black px-6 py-2 font-bold text-xs uppercase rounded flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">{running ? 'pause' : 'play_arrow'}</span>
                        {running ? 'STOP_STREAM' : 'RESUME_STREAM'}
                    </button>
                    <button className="border border-[#00FFC2] text-[#00FFC2] px-6 py-2 font-bold text-xs uppercase rounded">SNAPSHOT</button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* WAVEFORM MONITOR */}
                <div className="lg:col-span-8 glass-panel p-8 rounded-3xl relative overflow-hidden">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="font-headline-sm text-white uppercase flex items-center gap-2 text-sm italic">
                            <span className="material-symbols-outlined text-primary-container">waves</span>
                            Real-Time Temporal Oscilloscope
                        </h3>
                        <div className="flex gap-4 font-mono text-[10px]">
                            <div className="text-right">
                                <p className="text-slate-500 uppercase">Input_Freq</p>
                                <p className="text-[#00FFC2]">{frequency.toFixed(2)} GHz</p>
                            </div>
                            <div className="text-right">
                                <p className="text-slate-500 uppercase">V-Peak</p>
                                <p className="text-[#00FFC2]">{amplitude.toFixed(1)} mV</p>
                            </div>
                        </div>
                    </div>

                    <div className="h-64 bg-black/40 rounded-xl border border-white/5 relative overflow-hidden flex items-center">
                        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#00FFC2 1px, transparent 1px), linear-gradient(90deg, #00FFC2 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                        <svg className="w-full h-full" viewBox="0 0 1000 200" preserveAspectRatio="none">
                            <path d={wavePath} fill="none" stroke="#00FFC2" strokeWidth="2" />
                            <motion.path d={wavePath} fill="none" stroke="#00FFC2" strokeWidth="1" opacity={0.3} style={{ filter: 'blur(4px)' }} />
                        </svg>

                        <AnimatePresence>
                            {(filterType !== 'NONE') && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-primary-container/5 pointer-events-none flex items-center justify-center">
                                    <div className="border border-primary-container/20 px-3 py-1 text-[8px] font-mono text-primary-container uppercase tracking-widest">{filterType}_ACTIVE</div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="mt-8 grid grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-[9px] text-slate-500 uppercase font-black">Gen_Frequency (GHz)</label>
                            <input type="range" min="0.5" max="5.0" step="0.1" value={frequency} onChange={e => setFrequency(+e.target.value)} className="w-full h-1 bg-slate-800 accent-primary-container" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[9px] text-slate-500 uppercase font-black">Output_Amplitude</label>
                            <input type="range" min="10" max="150" value={amplitude} onChange={e => setAmplitude(+e.target.value)} className="w-full h-1 bg-slate-800 accent-primary-container" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[9px] text-slate-500 uppercase font-black">Noise_Floor (dB)</label>
                            <input type="range" min="0" max="50" value={noiseLevel} onChange={e => setNoiseLevel(+e.target.value)} className="w-full h-1 bg-slate-800 accent-primary-container" />
                        </div>
                    </div>
                </div>

                {/* FILTER & STATS */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="glass-panel p-6 rounded-3xl">
                        <h3 className="font-headline-sm text-white mb-6 uppercase text-xs italic font-black">Digital_Filtering_Matrix</h3>
                        <div className="grid grid-cols-1 gap-3">
                            {(['NONE', 'LOW_PASS', 'HIGH_PASS'] as const).map(type => (
                                <button
                                    key={type}
                                    onClick={() => setFilterType(type)}
                                    className={`w-full py-4 px-6 text-left border rounded-xl transition-all flex justify-between items-center ${filterType === type ? 'bg-primary-container text-black border-primary-container' : 'bg-white/5 text-slate-400 border-white/5 hover:border-white/20'}`}
                                >
                                    <span className="font-mono text-[11px] font-bold tracking-tight">{type}</span>
                                    {filterType === type && <span className="material-symbols-outlined text-sm">check_circle</span>}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="glass-panel p-6 rounded-3xl border-t-4 border-secondary">
                        <h3 className="font-headline-sm text-white mb-6 uppercase text-xs italic font-black">Signal_Stats</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-end border-b border-white/5 pb-2">
                                <span className="text-[10px] text-slate-500 uppercase">SNR_Margin</span>
                                <span className="font-mono text-white text-lg">{(amplitude / (noiseLevel + 1)).toFixed(1)} dB</span>
                            </div>
                            <div className="flex justify-between items-end border-b border-white/5 pb-2">
                                <span className="text-[10px] text-slate-500 uppercase">RMS_Energy</span>
                                <span className="font-mono text-white text-lg">{(amplitude * 0.707).toFixed(1)} mV</span>
                            </div>
                            <div className="flex justify-between items-end">
                                <span className="text-[10px] text-slate-500 uppercase">THD_Ratio</span>
                                <span className="font-mono text-white text-lg">0.034%</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FFT SPECTRUM */}
                <div className="lg:col-span-12 glass-panel p-8 rounded-3xl">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="font-headline-sm text-white uppercase text-xs italic font-black flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary">analytics</span>
                            Discrete Fourier Transform (FFT) View
                        </h3>
                        <p className="text-[10px] text-slate-500 font-mono">RESOLUTION: 2048-BIN // WINDOW: HANNING</p>
                    </div>

                    <div className="h-48 flex items-end gap-1 px-2 border-l border-b border-white/10">
                        {fftBars.map((v, i) => (
                            <motion.div
                                key={i}
                                animate={{ height: `${v}%` }}
                                className={`flex-1 min-w-[4px] rounded-t-sm transition-colors duration-300 ${v > 80 ? 'bg-primary-container' : 'bg-primary-container/20 hover:bg-primary-container/40'}`}
                            />
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 font-mono text-[9px] text-slate-500 uppercase tracking-widest px-2">
                        <span>DC_BLOCK</span>
                        <span>{frequency.toFixed(1)} GHz (PEAK)</span>
                        <span>NYQUIST_LIMIT</span>
                    </div>
                </div>
            </div>

            {/* MATH FOOTER */}
            <footer className="glass-panel p-6 rounded-2xl flex items-center justify-between border border-white/5 bg-surface-container-low/20">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full border border-primary-container/20 flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary-container">functions</span>
                    </div>
                    <div>
                        <p className="text-[11px] text-white font-bold font-mono">y[n] = x[n] * h[n] + ν[n]</p>
                        <p className="text-[9px] text-slate-500 uppercase">Convolution Integral with Gaussian Noise Variance</p>
                    </div>
                </div>
                <div className="hidden md:block">
                    <p className="text-[9px] text-slate-500 text-right uppercase mb-1">Processing_Latency</p>
                    <p className="text-xs font-mono text-[#00FFC2] text-right">0.142 ms // NVIDIA_RTX_ACCEL</p>
                </div>
            </footer>
        </motion.div>
    );
}
