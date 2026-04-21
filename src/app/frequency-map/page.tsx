"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const BANDS = [
    {
        id: 'L',
        range: '1.0 - 2.0 GHz',
        desc: 'Superior for long-range surveillance and tracking through heavy rain and foliage.',
        clutter: 45,
        resolution: 30,
        color: 'text-primary-container',
        bgColor: 'bg-primary-container',
        fromColor: 'from-primary-container/20',
        toColor: 'to-primary-container/5'
    },
    {
        id: 'S',
        range: '2.0 - 4.0 GHz',
        desc: 'Primary band for air traffic control and medium-range maritime surveillance.',
        clutter: 60,
        resolution: 55,
        color: 'text-secondary-container',
        bgColor: 'bg-secondary-container',
        fromColor: 'from-secondary-container/20',
        toColor: 'to-secondary-container/5'
    },
    {
        id: 'X',
        range: '8.0 - 12.0 GHz',
        desc: 'The sweet spot for military fire control and weather monitoring. Offers exceptional balance between resolution and atmospheric resilience.',
        clutter: 85,
        resolution: 92,
        color: 'text-primary-fixed',
        bgColor: 'bg-primary-fixed',
        fromColor: 'from-primary-fixed/20',
        toColor: 'to-primary-fixed/5'
    },
    {
        id: 'Ku',
        range: '12.0 - 18.0 GHz',
        desc: 'Moderate rain fade characteristics. Widely used for satellite communications and mobile speed radar systems.',
        clutter: 70,
        resolution: 88,
        color: 'text-tertiary-fixed-dim',
        bgColor: 'bg-tertiary-fixed-dim',
        fromColor: 'from-tertiary-fixed-dim/20',
        toColor: 'to-tertiary-fixed-dim/5'
    },
    {
        id: 'Ka',
        range: '27.0 - 40.0 GHz',
        desc: 'High atmospheric absorption. Used for close-range targeting and ultra-high resolution mapping applications.',
        clutter: 30,
        resolution: 98,
        color: 'text-secondary',
        bgColor: 'bg-secondary',
        fromColor: 'from-secondary/20',
        toColor: 'to-secondary/5'
    }
];

export default function Page() {
    const [selectedBand, setSelectedBand] = useState(BANDS[2]); // Default to X-Band

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>

            <div className="max-w-[1440px] mx-auto p-8">

                <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <span className="text-primary-container font-label-caps uppercase tracking-[0.2em] block mb-2">Signal Analysis Module</span>
                        <h1 className="font-headline-xl text-primary mb-2">Interactive Frequency Map</h1>
                        <p className="text-on-surface-variant max-w-2xl font-body-lg">Precision spectral distribution and atmospheric penetration metrics across primary military and research radar bands.</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="px-4 py-2 bg-surface-container border border-outline-variant rounded-lg flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></div>
                            <span className="font-mono-data text-xs uppercase text-on-surface-variant">System Status: Nominal</span>
                        </div>
                    </div>
                </div>

                <section className="mb-12">
                    <div className="glass-panel rounded-xl overflow-hidden relative border border-primary-container/20">

                        <div className="absolute inset-0 spectrum-grid opacity-30"></div>
                        <div className="relative p-8 pt-12">

                            <div className="flex justify-between items-center mb-4 font-mono-data text-[10px] text-primary-container/50 px-2">
                                <span>1 GHz</span>
                                <span>5 GHz</span>
                                <span>10 GHz</span>
                                <span>15 GHz</span>
                                <span>20 GHz</span>
                                <span>25 GHz</span>
                                <span>30 GHz</span>
                                <span>40 GHz</span>
                            </div>

                            <div className="h-64 w-full flex items-end gap-1 relative">

                                {BANDS.map((band) => (
                                    <div
                                        key={band.id}
                                        onClick={() => setSelectedBand(band)}
                                        className={`group relative flex-1 cursor-pointer transition-all hover:from-opacity-30 ${band.fromColor} ${band.toColor} border-x border-white/10 flex flex-col justify-end items-center pb-4 ${selectedBand.id === band.id ? 'h-[95%] bg-gradient-to-t border-t-2 border-t-white' : 'h-[60%] opacity-60 hover:opacity-100'}`}
                                    >
                                        <span className={`font-headline-md ${band.color}`}>{band.id}</span>
                                        <div className={`absolute top-4 left-0 right-0 h-[2px] ${band.bgColor}/40`}></div>
                                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-surface-container-high px-2 py-1 rounded text-[10px] font-mono-data text-white whitespace-nowrap transition-opacity">{band.range}</div>
                                    </div>
                                ))}

                                <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
                                    <path d="M0,200 Q200,180 400,100 T800,220 T1200,50" fill="none" stroke="rgba(255, 255, 255, 0.2)" stroke-dasharray="5,5" strokeWidth="2"></path>
                                </svg>
                            </div>

                            <div className="mt-8 flex flex-wrap gap-8 justify-center border-t border-outline-variant/30 pt-6">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-primary-container"></div>
                                    <span className="font-label-caps text-on-surface-variant">Optimal Penetration</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-primary-fixed"></div>
                                    <span className="font-label-caps text-on-surface-variant">High Precision</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full border border-dashed border-white/40"></div>
                                    <span className="font-label-caps text-on-surface-variant">Attenuation Curve</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

                    <div className="md:col-span-8 glass-panel p-8 rounded-xl flex flex-col md:flex-row gap-8">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-4">
                                <span className={`text-4xl font-black ${selectedBand.color} font-headline-xl`}>{selectedBand.id}-BAND</span>
                                <span className={`px-3 py-1 ${selectedBand.bgColor}/10 ${selectedBand.color} rounded text-xs font-mono-data border ${selectedBand.bgColor}/20`}>{selectedBand.range}</span>
                            </div>
                            <p className="text-on-surface-variant font-body-md mb-6">{selectedBand.desc}</p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-surface-container-low rounded-lg border border-outline-variant/50">
                                    <span className="text-[10px] font-label-caps text-slate-500 block mb-1">Clutter Resistance</span>
                                    <div className="flex items-center gap-2">
                                        <div className="h-1.5 flex-1 bg-surface-variant rounded-full overflow-hidden">
                                            <div className={`h-full ${selectedBand.bgColor} transition-all duration-500`} style={{ width: `${selectedBand.clutter}%` }}></div>
                                        </div>
                                        <span className={`font-mono-data text-xs ${selectedBand.color}`}>{selectedBand.clutter}%</span>
                                    </div>
                                </div>
                                <div className="p-4 bg-surface-container-low rounded-lg border border-outline-variant/50">
                                    <span className="text-[10px] font-label-caps text-slate-500 block mb-1">Target Resolution</span>
                                    <div className="flex items-center gap-2">
                                        <div className="h-1.5 flex-1 bg-surface-variant rounded-full overflow-hidden">
                                            <div className={`h-full ${selectedBand.bgColor} transition-all duration-500`} style={{ width: `${selectedBand.resolution}%` }}></div>
                                        </div>
                                        <span className={`font-mono-data text-xs ${selectedBand.color}`}>{selectedBand.resolution}%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-64">
                            <div className={`aspect-square bg-black/40 rounded-lg border ${selectedBand.bgColor}/30 p-2 overflow-hidden relative`}>
                                <img alt="Radar scan data visualization" className={`w-full h-full object-cover rounded opacity-60 grayscale mix-blend-screen transition-all duration-700 ${selectedBand.id === 'L' ? 'rotate-90' : selectedBand.id === 'S' ? 'hue-rotate-90' : selectedBand.id === 'Ka' ? 'invert' : ''}`} src="https://lh3.googleusercontent.com/aida-public/AB6AXuChmgyBnQvPGdg4J0V0oGAaSuBCxVv8IrLtwfim76QqJyvWkd85-LslveMvdFdkA_jX6MEqyJbHsfhT2S8SskGs9gPqAwdaI9l5Y4n58Jmnh8WTIGAfpHbn8u8yCxh9clNu_GG3WnafYU-4o0p9EciPyJeYAYZaAqfC5h1b1bSLwJdrwL_xl7YRmmbjpEtWI6O6HHslRFCSgueSrlmhM2v8dbbRLNBoUZG0YQ19ybjOJ-8zTrL2W5YBtAA82PiP0d4VYv0z67DpYQ8J" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                                <div className="absolute bottom-4 left-4">
                                    <span className={`text-[10px] font-mono-data ${selectedBand.color} uppercase tracking-tighter`}>Live Capture: SIG_{Math.floor(Math.random() * 900) + 100}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-4 flex flex-col gap-6">
                        {BANDS.slice(0, 2).map((band) => (
                            <div
                                key={band.id}
                                onClick={() => setSelectedBand(band)}
                                className={`glass-panel p-6 rounded-xl cursor-pointer transition-colors border-2 ${selectedBand.id === band.id ? 'border-primary-container' : 'border-transparent hover:border-primary-container/30'}`}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className={`font-headline-md ${band.color} leading-none`}>{band.id}-BAND</h3>
                                        <p className="text-[10px] font-mono-data text-slate-500 mt-1">{band.range}</p>
                                    </div>
                                    <span className={`material-symbols-outlined ${band.color}`}>
                                        {band.id === 'L' ? 'cloud_queue' : 'satellite_alt'}
                                    </span>
                                </div>
                                <p className="text-sm text-on-surface-variant font-body-md line-clamp-2">{band.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="md:col-span-12 glass-panel rounded-xl overflow-hidden">
                        <div className="px-6 py-4 border-b border-outline-variant/30 bg-surface-container-low flex justify-between items-center">
                            <h3 className="font-label-caps text-primary tracking-widest">WAVELENGTH METADATA MATRIX</h3>
                            <div className="flex gap-4">
                                <span className="text-[10px] font-mono-data text-slate-500 uppercase">Total Capacity: 400 Gbps</span>
                                <span className="text-[10px] font-mono-data text-slate-500 uppercase">Errors: 0.0001%</span>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left font-mono-data text-sm">
                                <thead>
                                    <tr className="border-b border-outline-variant/20 bg-surface-container-high/50 text-slate-400">
                                        <th className="px-6 py-3 font-semibold uppercase tracking-tighter">Band Designation</th>
                                        <th className="px-6 py-3 font-semibold uppercase tracking-tighter">λ Range</th>
                                        <th className="px-6 py-3 font-semibold uppercase tracking-tighter">Atmospheric Loss</th>
                                        <th className="px-6 py-3 font-semibold uppercase tracking-tighter">Primary Deployment</th>
                                        <th className="px-6 py-3 font-semibold uppercase tracking-tighter">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-outline-variant/10">
                                    {BANDS.map(band => (
                                        <tr key={band.id} onClick={() => setSelectedBand(band)} className={`cursor-pointer transition-colors ${selectedBand.id === band.id ? 'bg-primary-container/10' : 'hover:bg-primary-container/5'}`}>
                                            <td className={`px-6 py-4 font-bold ${band.color}`}>{band.id}-Band</td>
                                            <td className="px-6 py-4">{band.range}</td>
                                            <td className="px-6 py-4 text-orange-400">{band.clutter > 50 ? 'Moderate' : 'Low'}</td>
                                            <td className="px-6 py-4">{band.desc.split('.')[0]}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-0.5 rounded text-[10px] border ${selectedBand.id === band.id ? 'bg-green-950/30 text-green-400 border-green-500/30' : 'bg-slate-800 text-slate-500 border-slate-700'}`}>
                                                    {selectedBand.id === band.id ? 'ACTIVE' : 'STANDBY'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

        </motion.div>
    );
}
