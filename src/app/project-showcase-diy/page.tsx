"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from './data';
import { SafeImage } from '@/components/SafeImage';

const MARKET_ITEMS = [
    { title: 'LimeSDR', specs: '100kHz-3.8GHz Wideband', icon: 'memory' },
    { title: 'HackRF One', specs: '1MHz to 6GHz SDR', icon: 'settings_input_antenna' },
    { title: 'BladeRF', specs: '40kLE Altera Cyclone IV', icon: 'router' },
    { title: 'ADALM-Pluto', specs: 'Active Learning Module', icon: 'cable' }
];

export default function Page() {
    const [filter, setFilter] = useState('ALL');
    const [selectedProject, setSelectedProject] = useState<any>(null);
    const [statusMessage, setStatusMessage] = useState<{ text: string, type: 'success' | 'info' | 'error' } | null>(null);

    const filteredProjects = filter === 'ALL'
        ? PROJECTS
        : PROJECTS.filter((p: any) => p.category === filter);

    const handleDownload = (projectName: string) => {
        setStatusMessage({ text: `INITIATING_DOWNLOAD: ${projectName.toUpperCase()}_v4.zip`, type: 'info' });
        setTimeout(() => {
            setStatusMessage({ text: `DOWNLOAD_COMPLETE: ${projectName}_v4.zip stored in /system/downloads`, type: 'success' });
            setTimeout(() => setStatusMessage(null), 3000);
        }, 1500);
    };

    const handleAcquisition = (itemName: string) => {
        setStatusMessage({ text: `RESERVING_MODULE: ${itemName.toUpperCase()}...`, type: 'info' });
        setTimeout(() => {
            setStatusMessage({ text: `ACQUISITION_SUCCESS: ${itemName} added to your cargo manifest.`, type: 'success' });
            setTimeout(() => setStatusMessage(null), 3000);
        }, 2000);
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-24 pb-32">
            {/* STATUS NOTIFICATION */}
            <AnimatePresence>
                {statusMessage && (
                    <motion.div
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 20, opacity: 1 }}
                        exit={{ y: -100, opacity: 0 }}
                        className="fixed top-20 left-1/2 -translate-x-1/2 z-[200] w-full max-w-md px-6 py-4 bg-black/90 backdrop-blur-xl border border-primary-container/30 rounded-xl shadow-[0_0_30px_rgba(0,255,194,0.1)] flex items-center gap-4"
                    >
                        <div className={`w-2 h-2 rounded-full animate-pulse ${statusMessage.type === 'success' ? 'bg-primary-container' : 'bg-blue-400'}`}></div>
                        <span className="font-mono text-[11px] text-white tracking-widest">{statusMessage.text}</span>
                        <button onClick={() => setStatusMessage(null)} className="ml-auto text-slate-500 hover:text-white">
                            <span className="material-symbols-outlined text-sm">close</span>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <section className="max-w-7xl mx-auto space-y-12 px-6">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
                    <header>
                        <div className="flex items-center gap-3 text-primary-container mb-3 text-xs">
                            <span className="material-symbols-outlined text-sm">precision_manufacturing</span>
                            <span className="font-label-caps tracking-[0.3em] uppercase">Flagship_Active_Project</span>
                        </div>
                        <h1 className="font-headline-xl text-white text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">PLFM_CORE</h1>
                        <p className="text-on-surface-variant font-body-lg max-w-2xl font-light mt-6 text-lg opacity-80">Phased Array Low-Frequency Module for civilian atmospheric monitoring. Open-source hardware architecture.</p>
                    </header>
                    <button onClick={() => handleDownload('PLFM_CORE_REPO')} className="bg-primary-container text-black px-10 py-5 font-bold hover:brightness-110 transition-all flex items-center gap-4 rounded-lg shadow-[0_4px_20px_rgba(0,255,194,0.2)] uppercase text-[11px] tracking-[0.2em] group">
                        <span className="material-symbols-outlined text-lg group-hover:rotate-12 transition-transform">terminal</span>
                        FORK_V4_REPOSITORY
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12">
                    <div className="lg:col-span-8 glass-panel rounded-3xl overflow-hidden relative group border border-white/5 h-[500px]">
                        <img className="w-full h-full object-cover opacity-40 group-hover:opacity-70 transition-opacity duration-1000 blur-[1px] group-hover:blur-0 scale-105 group-hover:scale-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5m9HRhkgaPO-yKBLCBzq4Npn9ZyNNsflQmWz1CwH6-Z4hEvYMHTjV-9gWNybaca21pEg1JF9ytFzHN-e2KEKuVX-KdT5X_Gt-5llF8d2fmcbika1Chkh7dae6qkXju_5xch0SvvjhascEbDvf5_uiv4lwk0RP_al_sKkJWrstYuqwrVctO-mEdxlCuS1rXJQkqNNIuxKhLWOPyQX0OdnYwY5xdXAsQciREZHM9MPxLMIbAm3vdOxyNsau1qh_fRi5D7Qx9DFEEh4S" alt="Blueprint" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                        <div className="absolute inset-x-12 bottom-12">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="font-mono text-primary-container text-[10px] tracking-widest bg-black/60 px-4 py-1.5 rounded-full border border-primary-container/20">ARCH_SYSTEM_V3.SVG</span>
                                <span className="w-2 h-2 bg-primary-container animate-pulse rounded-full"></span>
                            </div>
                            <h3 className="font-headline-lg text-white text-5xl font-black uppercase tracking-tight leading-none">SIGNAL_FLOW_DIAGRAM</h3>
                        </div>
                    </div>

                    <div className="lg:col-span-4 glass-panel rounded-3xl p-12 border border-primary-container/10 flex flex-col justify-between bg-white/[0.01] items-stretch relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
                        <div className="space-y-8 font-mono text-[12px] relative z-10">
                            <div className="flex justify-between border-b border-white/5 pb-6">
                                <span className="text-slate-500 uppercase tracking-widest font-bold">DSP_KERNEL.PY</span>
                                <span className="material-symbols-outlined text-lg text-primary-container">code</span>
                            </div>
                            <div className="space-y-3 leading-relaxed">
                                <p className="text-primary-container opacity-90 font-bold">import radar_core as rc</p>
                                <p className="text-slate-400 italic"># Initialize sweep processor</p>
                                <p className="text-slate-200">def process_sweep(data):</p>
                                <p className="pl-6 text-white/50">    fft = rc.fft.shift(data)</p>
                                <p className="pl-6 text-white/50">    mask = fft &gt; THRESHOLD</p>
                                <p className="pl-6 text-primary-container/60 font-bold">    return rc.filter.lp(fft)</p>
                            </div>
                        </div>
                        <div className="space-y-6 pt-10">
                            <div className="flex justify-between items-end">
                                <span className="font-mono text-[10px] text-primary-container uppercase tracking-widest block font-bold">Deployment_Integrity</span>
                                <span className="text-xs font-mono text-primary-container font-black">88%</span>
                            </div>
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden w-full">
                                <motion.div initial={{ width: 0 }} animate={{ width: '88%' }} className="h-full bg-primary-container shadow-[0_0_15px_#00FFC2]" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto space-y-16 px-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 border-b border-white/5 pb-12">
                    <div>
                        <h2 className="font-headline-xl text-white text-5xl font-black uppercase tracking-tighter">Community Repositories</h2>
                        <p className="text-on-surface-variant text-lg font-light mt-4 opacity-70">Verified technical projects from the global SIGINT and RF research community.</p>
                    </div>
                    <div className="flex flex-wrap bg-white/5 p-2 rounded-2xl border border-white/10 backdrop-blur-md">
                        {['ALL', 'ANTENNA', 'DSP', 'HARDWARE', 'SIGINT', 'SPACE_RADAR'].map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-4 py-3 text-[10px] font-black rounded-xl flex items-center transition-all uppercase tracking-widest ${filter === cat ? 'bg-primary-container text-black shadow-lg' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {filteredProjects.map((item: any) => (
                        <motion.article
                            layout
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            onClick={() => setSelectedProject(item)}
                            key={item.id}
                            className="flex flex-col rounded-[2.5rem] border border-white/5 hover:border-primary-container/40 bg-white/[0.02] transition-all group overflow-hidden cursor-pointer shadow-xl hover:shadow-primary-container/5 relative"
                        >
                            <div className="aspect-video relative overflow-hidden bg-slate-900/50">
                                <SafeImage src={item.img} alt={item.title} className="w-full h-full grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000" />
                                <div className="absolute top-8 left-8 bg-black/60 backdrop-blur px-4 py-1.5 font-black text-[10px] uppercase tracking-widest rounded-full border border-white/10 text-white z-10">{item.difficulty}</div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 z-10"></div>
                            </div>
                            <div className="p-12 space-y-6">
                                <span className="font-mono text-[11px] text-primary-container uppercase tracking-[0.3em] font-black">{item.category} // TECH_v4</span>
                                <h3 className="font-headline-md text-white text-3xl font-black uppercase tracking-tight group-hover:text-primary-container transition-colors leading-tight">{item.title}</h3>
                                <p className="text-on-surface-variant text-[14px] leading-relaxed font-light line-clamp-2 italic opacity-60">"{item.desc}"</p>
                                <div className="pt-10 flex justify-between items-center border-t border-white/10 mt-6 translate-y-2 group-hover:translate-y-0 transition-transform">
                                    <span className="flex items-center gap-3 text-[11px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                                        <span className="material-symbols-outlined text-lg text-primary-container animate-pulse">{item.icon}</span>
                                        {item.stats}
                                    </span>
                                    <span className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary-container group-hover:text-black transition-all">
                                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                    </span>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </section>

            {/* PROJECT MODAL */}
            <AnimatePresence>
                {selectedProject && (
                    <div className="fixed inset-0 z-[999] backdrop-blur-3xl overflow-hidden bg-black/80 flex items-center justify-center">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="w-[100vw] h-[100vh] overflow-y-auto no-scrollbar relative flex flex-col pt-0"
                        >
                            <div className="h-[60vh] md:h-[70vh] relative overflow-hidden shrink-0 bg-slate-900/50">
                                <SafeImage
                                    src={selectedProject.img}
                                    alt={selectedProject.title}
                                    className="w-full h-full"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c0e] via-black/20 to-transparent"></div>
                                <div className="absolute bottom-12 left-12 md:left-20">
                                    <div className="flex flex-wrap items-center gap-6 mb-8">
                                        <span className="px-5 py-2 bg-primary-container text-black font-black text-xs uppercase tracking-widest rounded-lg shadow-[0_0_20px_rgba(0,255,194,0.3)]">{selectedProject.difficulty}</span>
                                        <span className="font-mono text-[10px] text-primary-container uppercase tracking-[0.3em] bg-white/5 px-5 py-2 border border-primary-container/30 rounded-full backdrop-blur-xl">REQUISITION_ID: {selectedProject.id}</span>
                                    </div>
                                    <h2 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter mb-4 leading-[0.8]">{selectedProject.title}</h2>
                                    <p className="font-mono text-[10px] text-slate-500 uppercase tracking-[0.5em] mt-4 font-bold">COMMUNITY_POSTED_ON: {new Date(selectedProject.date).toLocaleDateString()}</p>
                                </div>
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="absolute top-10 right-10 w-16 h-16 flex items-center justify-center bg-black/80 backdrop-blur-3xl hover:bg-primary-container hover:text-black text-white rounded-full transition-all border border-white/10 group z-50 shadow-2xl"
                                >
                                    <span className="material-symbols-outlined text-3xl group-hover:rotate-180 transition-transform duration-500">close</span>
                                </button>
                            </div>

                            <div className="px-12 md:px-32 py-24 relative z-10 flex-grow">
                                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-24">
                                    <div className="lg:col-span-8 space-y-20">
                                        <div className="space-y-10">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-[2px] bg-primary-container"></div>
                                                <h3 className="text-[12px] font-black text-primary-container uppercase tracking-[0.6em]">SYSTEM_OVERVIEW</h3>
                                            </div>
                                            <p className="text-4xl md:text-5xl font-light text-white italic leading-[1.3] opacity-90 tracking-tight max-w-4xl">"{selectedProject.desc}"</p>
                                        </div>

                                        <div className="space-y-10 group/content">
                                            <div className="flex items-center gap-4">
                                                <div className="w-8 h-[2px] bg-slate-800"></div>
                                                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em]">TECHNICAL_MANIFESTO</h3>
                                            </div>
                                            <div className="prose prose-invert max-w-none">
                                                <p className="text-xl text-slate-400 leading-relaxed font-light">{selectedProject.content}</p>
                                            </div>
                                        </div>

                                        {/* Hardware Manifest */}
                                        <div className="space-y-10 bg-white/[0.01] p-12 rounded-[3.5rem] border border-white/5 relative overflow-hidden group/hw">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/5 blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-0 group-hover/hw:opacity-100 transition-opacity duration-1000"></div>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-8 h-[2px] bg-primary-container"></div>
                                                    <h3 className="text-[10px] font-black text-white uppercase tracking-[0.5em]">BOM_REQUISITION</h3>
                                                </div>
                                                <span className="font-mono text-[10px] text-slate-500 tracking-widest">{selectedProject.hardware?.length || 0} UNITS</span>
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {selectedProject.hardware?.map((item: string, i: number) => (
                                                    <div key={i} className="flex items-center justify-between bg-white/5 px-6 py-4 rounded-xl border border-white/5 hover:border-primary-container/30 transition-all group/item">
                                                        <div className="flex items-center gap-4">
                                                            <span className="text-primary-container/30 font-mono text-[10px] group-hover/item:text-primary-container transition-colors tracking-tighter">[{String(i + 1).padStart(2, '0')}]</span>
                                                            <span className="text-xs font-mono text-white/70 uppercase tracking-widest group-hover/item:text-white transition-colors">{item}</span>
                                                        </div>
                                                        <span className="material-symbols-outlined text-sm text-slate-700 opacity-0 group-hover/item:opacity-100 transition-opacity">shopping_cart</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="lg:col-span-4 space-y-10">
                                        <div className="p-12 bg-white/[0.03] rounded-[3.5rem] border border-white/5 space-y-12 relative overflow-hidden">
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/5 blur-[80px] -translate-y-1/2 translate-x-1/2"></div>

                                            <div className="space-y-4">
                                                <p className="text-[9px] text-slate-500 uppercase font-bold tracking-[0.4em]">Complexity_Profile</p>
                                                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                                                    <span className="material-symbols-outlined text-primary-container text-2xl">monitoring</span>
                                                    <p className="text-xl font-black text-white uppercase tracking-tight">{selectedProject.difficulty}</p>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <p className="text-[9px] text-slate-500 uppercase font-bold tracking-[0.4em]">Kernel_Architecture</p>
                                                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                                                    <span className="material-symbols-outlined text-primary-container text-2xl">account_tree</span>
                                                    <p className="text-xl font-black text-white uppercase tracking-tight">{selectedProject.category}</p>
                                                </div>
                                            </div>

                                            <div className="space-y-6 pt-10 border-t border-white/5">
                                                <div className="flex justify-between items-end">
                                                    <p className="text-[9px] text-slate-500 uppercase font-bold tracking-[0.4em]">Node_Status</p>
                                                    <p className="text-xs font-mono text-primary-container font-black">STABLE_v4</p>
                                                </div>
                                                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                                    <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.5, ease: "circOut" }} className="h-full bg-primary-container shadow-[0_0_20px_#00FFC2]" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-6">
                                            <button
                                                onClick={() => { handleDownload(selectedProject.title); setSelectedProject(null); }}
                                                className="w-full py-8 bg-primary-container text-black rounded-[2.5rem] text-xs font-black uppercase tracking-[0.3em] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-5 shadow-[0_20px_50px_rgba(0,255,194,0.2)] group"
                                            >
                                                <span className="material-symbols-outlined text-2xl group-hover:animate-bounce">download</span>
                                                INITIALIZE_DATA_PULL
                                            </button>
                                            <button className="w-full py-7 bg-white/5 border border-white/10 rounded-[2.5rem] text-[11px] font-black text-white uppercase tracking-[0.3em] hover:bg-white/10 hover:border-primary-container/30 transition-all flex items-center justify-center gap-5 group">
                                                <span className="material-symbols-outlined text-2xl group-hover:rotate-12 transition-transform">article</span>
                                                READ_FULL_WHITE_PAPER
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* MARKET SECTION */}
            <section className="max-w-7xl mx-auto space-y-20 pb-32 px-6">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/5 pb-10">
                    <div>
                        <h2 className="font-headline-xl text-white text-5xl font-black uppercase tracking-tighter leading-none">Hardware Exchange</h2>
                        <p className="text-sm text-primary-container/60 font-mono text-[11px] uppercase tracking-widest mt-4 font-bold">CERTIFIED_OPEN_SOURCE_MODULES</p>
                    </div>
                    <div className="flex items-center gap-4 bg-black/40 px-6 py-3 rounded-full border border-white/10">
                        <span className="w-2 h-2 bg-primary-container animate-pulse rounded-full"></span>
                        <span className="text-[10px] font-mono text-primary-container uppercase tracking-widest font-black text-[9px]">Live_Inventory_Sync</span>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {MARKET_ITEMS.map((item, i) => (
                        <div key={i} className="glass-panel p-12 flex flex-col items-center text-center border-white/5 hover:border-primary-container/40 transition-all group rounded-[3rem] bg-white/[0.01] relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-b from-primary-container/0 to-primary-container/[0.02] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="w-24 h-24 mb-10 bg-primary-container/5 rounded-full flex items-center justify-center border border-primary-container/10 group-hover:bg-primary-container/20 transition-all group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(0,255,194,0.1)] relative z-10">
                                <span className="material-symbols-outlined text-5xl text-primary-container group-hover:rotate-12 transition-transform">{item.icon}</span>
                            </div>
                            <h4 className="font-black text-white text-xl mb-3 uppercase tracking-tight relative z-10">{item.title}</h4>
                            <p className="text-[11px] text-slate-500 font-mono uppercase tracking-widest mb-12 h-8 relative z-10">{item.specs}</p>
                            <button
                                onClick={() => handleAcquisition(item.title)}
                                className="w-full border-2 border-primary-container/30 text-primary-container py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-primary-container hover:text-black transition-all shadow-[0_0_20px_rgba(0,255,194,0.05)] relative z-10"
                            >
                                SECURE_ACQUISITION
                            </button>
                        </div>
                    ))}
                </div>
            </section>
        </motion.div>
    );
}
