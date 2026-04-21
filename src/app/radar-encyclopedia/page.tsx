"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ENCYCLOPEDIA_DATA = [
    {
        id: 'PR-001',
        title: 'Pulse Radar',
        icon: 'radar',
        desc: 'The fundamental architecture utilizing short electromagnetic bursts. Employs Time-of-Flight (ToF) calculations to determine object range and spatial coordinates with high peak power output.',
        content: 'Pulse radars transmit a steady stream of very short duration pulses. Between pulses, the transmitter is turned off and the receiver is turned on. This distance is calculated using the speed of light. Pulse radars are widely used in air traffic control and weather monitoring.'
    },
    {
        id: 'CW-004',
        title: 'Continuous Wave (CW)',
        icon: 'waves',
        desc: 'Utilizes constant transmission of stable frequency energy. Primarily leveraged for high-precision Doppler shift velocity measurements where range identification is secondary to motion vectoring.',
        content: 'CW radar transmits a continuous signal. It cannot measure range unless the signal is modulated (like in FMCW), but it is exceptionally accurate at measuring the relative velocity of moving targets through the Doppler effect.'
    },
    {
        id: 'FMCW-009',
        title: 'FMCW Radar',
        icon: 'query_stats',
        desc: 'Frequency Modulated Continuous Wave. Modulates signal frequency linearly to measure both range and velocity simultaneously. Essential for short-range automotive and industrial sensors.',
        content: 'By sweeping the frequency of a continuous wave, the reflected signal will have a different frequency than the transmitted signal at any given moment. This frequency difference is proportional to the distance of the object.'
    },
    {
        id: 'SAR-012',
        title: 'Synthetic Aperture (SAR)',
        icon: 'satellite_alt',
        desc: 'A form of radar that is used to create two-dimensional images or three-dimensional reconstructions of objects. SAR uses the motion of the radar antenna over a target region.',
        content: 'SAR bypasses the physical limit of antenna size by using the platform\'s motion to "synthesize" a massive virtual antenna. This allows for high-resolution ground mapping from orbital altitudes regardless of weather or light.'
    },
    {
        id: 'GPR-088',
        title: 'Ground Penetrating (GPR)',
        icon: 'layers',
        desc: 'Subsurface imaging using low-frequency pulses to detect buried structures, utilities, or geological features. Essential for civil engineering and archaeology.',
        content: 'GPR uses high-frequency radio waves to map structures and utilities buried under the ground. It relies on changes in the dielectric constant of the materials it passes through to create a cross-sectional image.'
    },
    {
        id: 'AESA-900',
        title: 'Active Phase Array (AESA)',
        icon: 'grid_view',
        desc: 'Next-generation solid-state radar with thousands of individual transmit/receive modules. Allows for instantaneous beam steering without physical movement.',
        content: 'AESA radars are the gold standard for modern fighter jets and missile defense. By electronically controlling the phase of the signal from thousands of modules, the radar can "look" in multiple directions at once and track hundreds of targets simultaneously.'
    }
];

export default function Page() {
    const [search, setSearch] = useState('');
    const [selectedItem, setSelectedItem] = useState<typeof ENCYCLOPEDIA_DATA[0] | null>(null);
    const [isReading, setIsReading] = useState(false);

    const filteredData = ENCYCLOPEDIA_DATA.filter(item =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.desc.toLowerCase().includes(search.toLowerCase())
    );

    const handleOpenArticle = (item: typeof ENCYCLOPEDIA_DATA[0]) => {
        setSelectedItem(item);
        setIsReading(true);
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen space-y-12 pb-32 px-6">

            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#00FFC2 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

            <header className="mb-20 relative z-10 border-b border-white/5 pb-16 pt-12">
                <div className="flex items-center gap-3 mb-6">
                    <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
                    <span className="font-mono text-primary-container text-[11px] uppercase tracking-[0.4em] font-black">Knowledge Hub // Tactical_Archives_v4</span>
                </div>
                <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-12">
                    <div className="max-w-3xl">
                        <h1 className="text-6xl md:text-8xl font-black text-white uppercase mb-8 tracking-tighter leading-none">Radar Encyclopedia</h1>
                        <p className="text-on-surface-variant text-xl font-light leading-relaxed opacity-70">
                            Deep-dive technical repository of signal classification, hardware architectures, and orbital detection logic. Synchronized with the Global Intelligence Network.
                        </p>
                    </div>
                    <div className="relative group min-w-[360px] lg:min-w-[450px]">
                        <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-primary-container/40 group-focus-within:text-primary-container transition-colors text-xl">search</span>
                        <input
                            type="text"
                            placeholder="SEARCH_SIGNAL_DATABASE..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-6 pl-14 pr-6 text-white font-mono text-xs focus:outline-none focus:border-primary-container/50 focus:ring-1 focus:ring-primary-container/20 transition-all uppercase tracking-widest placeholder:opacity-30"
                        />
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
                {filteredData.map((item) => (
                    <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.98, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        key={item.id}
                        className="glass-panel p-10 rounded-[2.5rem] transition-all flex flex-col group relative overflow-hidden border border-white/5 hover:border-primary-container/30 bg-white/[0.01] hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                    >
                        <div className="flex justify-between items-start mb-10">
                            <div className="w-16 h-16 bg-primary-container/5 rounded-[1.25rem] flex items-center justify-center border border-primary-container/10 group-hover:bg-primary-container/10 transition-all group-hover:scale-110">
                                <span className="material-symbols-outlined text-primary-container text-3xl">{item.icon}</span>
                            </div>
                            <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest bg-white/[0.03] px-3 py-1.5 rounded-full border border-white/5 font-black">UUID: {item.id}</span>
                        </div>
                        <h3 className="font-headline-md text-white text-3xl mb-4 group-hover:text-primary-container transition-colors uppercase font-black tracking-tight leading-tight">{item.title}</h3>
                        <p className="text-on-surface-variant text-[14px] mb-12 leading-relaxed font-light italic opacity-60 line-clamp-3">
                            "{item.desc}"
                        </p>
                        <button
                            onClick={() => handleOpenArticle(item)}
                            className="mt-auto w-full py-5 border-2 border-white/5 rounded-2xl text-[11px] font-black text-white hover:bg-primary-container hover:text-black hover:border-primary-container transition-all uppercase tracking-[0.3em] flex items-center justify-center gap-3 group"
                        >
                            Open_Full_Log
                            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </button>
                    </motion.div>
                ))}
            </div>

            {/* DETAIL MODAL */}
            <AnimatePresence>
                {selectedItem && isReading && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/95 backdrop-blur-3xl">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 50 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 50 }}
                            className="glass-panel max-w-4xl w-full max-h-[90vh] overflow-y-auto no-scrollbar rounded-[3.5rem] border border-primary-container/20 relative shadow-[0_0_100px_rgba(0,0,0,0.5)]"
                        >
                            <div className="sticky top-0 right-0 p-8 flex justify-end z-20 pointer-events-none">
                                <button
                                    onClick={() => { setSelectedItem(null); setIsReading(false); }}
                                    className="w-14 h-14 flex items-center justify-center bg-black/60 backdrop-blur hover:bg-red-500/20 text-white rounded-full transition-all border border-white/10 group pointer-events-auto"
                                >
                                    <span className="material-symbols-outlined group-hover:rotate-90 transition-transform">close</span>
                                </button>
                            </div>

                            <div className="px-12 md:px-24 pb-24 -mt-12 relative z-10">
                                <div className="flex items-center gap-6 mb-12">
                                    <div className="w-20 h-20 bg-primary-container text-black rounded-[2rem] flex items-center justify-center shadow-lg">
                                        <span className="material-symbols-outlined text-4xl">{selectedItem.icon}</span>
                                    </div>
                                    <div>
                                        <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none mb-2">{selectedItem.title}</h2>
                                        <div className="flex items-center gap-3">
                                            <span className="w-1.5 h-1.5 bg-primary-container rounded-full animate-pulse"></span>
                                            <p className="text-primary-container font-mono text-[11px] uppercase tracking-widest font-black opacity-80">Ref_Database: {selectedItem.id} // SECURED</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-12 text-on-surface-variant leading-relaxed">
                                    <p className="text-2xl font-light text-primary-container italic leading-relaxed opacity-90">"{selectedItem.desc}"</p>
                                    <div className="h-px bg-gradient-to-r from-primary-container/30 to-transparent w-full"></div>
                                    <div className="prose prose-invert max-w-none">
                                        <p className="text-xl text-slate-200 leading-loose font-light">{selectedItem.content}</p>
                                        <p className="text-lg text-slate-400 leading-loose font-light mt-8">
                                            Current SIGINT intelligence suggests that {selectedItem.title} remains a cornerstone of orbital surveillance. Recent technical enhancements in Phase-4 deployment have increased sensitivity by 14% while reducing thermal noise across the 12-18GHz K-band. Strategic integration with the centralized kernel is recommended for full mission capability.
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-20 flex flex-wrap gap-6">
                                    <button className="flex-1 min-w-[200px] py-6 bg-white/[0.03] border border-white/10 rounded-2xl text-[11px] font-black text-white uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-4">
                                        <span className="material-symbols-outlined text-lg">download</span>
                                        Export_Technical_PDF
                                    </button>
                                    <button className="flex-1 min-w-[200px] py-6 bg-primary-container text-black rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-lg hover:brightness-110 transition-all">
                                        Synchronize_to_Lab
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </motion.div>
    );
}
