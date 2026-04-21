
"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function Page() {
    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            
<div className="max-w-container-max mx-auto">

<div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
<div className="space-y-2">
<div className="flex items-center gap-2 text-[#00FFC2] font-label-caps uppercase">
<span className="w-8 h-[1px] bg-[#00FFC2]"></span>
                        Signal Contribution Hub
                    </div>
<h1 className="font-headline-xl text-primary uppercase">RADAR_CORE <span className="text-[#00FFC2]">Contribution Portal</span></h1>
<p className="text-on-surface-variant font-body-lg max-w-2xl">A secure vector for technical submission, peer-reviewed DIY signal processing hardware, and open-source intelligence research.</p>
</div>
<div className="flex gap-4">
<button className="bg-primary-container text-on-primary-container font-label-caps px-6 py-3 flex items-center gap-2 hover:opacity-90 transition-all">
<span className="material-symbols-outlined" data-icon="upload_file">upload_file</span> SUBMIT PROJECT
                    </button>
</div>
</div>

<div className="grid grid-cols-12 gap-gutter">

<div className="col-span-12 lg:col-span-8 space-y-6">
<div className="flex items-center justify-between border-b border-[#00FFC2]/10 pb-4">
<h2 className="font-headline-md text-primary uppercase flex items-center gap-2">
<span className="material-symbols-outlined text-[#00FFC2]" data-icon="forum">forum</span> Research Stream
                        </h2>
<div className="flex gap-2">
<button className="text-xs font-label-caps px-3 py-1 bg-surface-container text-[#00FFC2] border border-[#00FFC2]/30">LATEST</button>
<button className="text-xs font-label-caps px-3 py-1 text-slate-500 hover:text-white transition-colors">TRENDING</button>
</div>
</div>

<div className="glass-panel p-6 reticle-border group cursor-pointer hover:border-[#00FFC2]/40 transition-all">
<div className="reticle-tl"></div><div className="reticle-tr"></div><div className="reticle-bl"></div><div className="reticle-br"></div>
<div className="flex gap-4 items-start">
<div className="flex flex-col items-center gap-1 min-w-[40px] pt-1">
<span className="material-symbols-outlined text-[#00FFC2] cursor-pointer" data-icon="arrow_drop_up">arrow_drop_up</span>
<span className="font-mono-data text-xs font-bold">128</span>
<span className="material-symbols-outlined text-slate-500 cursor-pointer" data-icon="arrow_drop_down">arrow_drop_down</span>
</div>
<div className="flex-1 space-y-3">
<div className="flex items-center gap-3 text-[10px] font-label-caps text-slate-500">
<span className="text-[#00FFC2]">SUBMITTED BY: ANALYST_EPSILON</span>
<span>•</span>
<span>2 HOURS AGO</span>
<span>•</span>
<span className="bg-[#00FFC2]/10 px-2 py-0.5 text-[#00FFC2]">PAPER</span>
</div>
<h3 className="font-headline-md text-white group-hover:text-[#00FFC2] transition-colors">Low-Cost S-Band FMCW Radar Implementation for Urban Mapping</h3>
<p className="text-on-surface-variant font-body-md line-clamp-2">This paper outlines a modular architecture for S-band frequency modulated continuous wave (FMCW) radar using commercial off-the-shelf components...</p>
<div className="flex items-center gap-6 pt-2">
<div className="flex items-center gap-1 text-slate-500 text-xs hover:text-white transition-colors">
<span className="material-symbols-outlined text-sm" data-icon="chat_bubble">chat_bubble</span> 24 COMMENTS
                                    </div>
<div className="flex items-center gap-1 text-slate-500 text-xs hover:text-white transition-colors">
<span className="material-symbols-outlined text-sm" data-icon="share">share</span> EXPORT
                                    </div>
<div className="flex items-center gap-1 text-slate-500 text-xs hover:text-white transition-colors">
<span className="material-symbols-outlined text-sm" data-icon="bookmark">bookmark</span> ARCHIVE
                                    </div>
</div>
</div>
</div>
</div>

<div className="glass-panel p-6 reticle-border group cursor-pointer hover:border-[#00FFC2]/40 transition-all">
<div className="reticle-tl"></div><div className="reticle-tr"></div><div className="reticle-bl"></div><div className="reticle-br"></div>
<div className="flex flex-col md:flex-row gap-6">
<div className="w-full md:w-1/3 aspect-[4/3] bg-surface-container-low overflow-hidden relative border border-white/5">
<img className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all group-hover:scale-105 duration-700" data-alt="Close-up of complex green circuit board with glowing LEDs and electronic components in a dark laboratory setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLvvBn4azr9P2_CGtERzSsCygfE2skdqaALLCC-7KmB3M-kM8CoO4k_4XLWg3Moq613LrWSQrQ4Liooo8_8daSYbJHZuDgwTAa_6oqCnkMfVqNSU0UidbnexAWTRkFgUYiBMFinsnzBgzIxyRTYvRUlXqESXqKVU28iXTsCOjR18_JLxWl9m1txbEUbK5cCafQ4WX2s_FWI6QwpZTQSQmvO5p3337qfzsNFgaG5esyQ5Bc_BIMsLGNfW9C3t7RW5XslSfXhEg7rYIp" />
<div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-40"></div>
</div>
<div className="flex-1 space-y-3">
<div className="flex items-center gap-3 text-[10px] font-label-caps text-slate-500">
<span className="text-[#00FFC2]">SUBMITTED BY: VECTOR_ZERO</span>
<span>•</span>
<span>5 HOURS AGO</span>
<span>•</span>
<span className="bg-secondary-container/10 px-2 py-0.5 text-secondary-container border border-secondary-container/30">DIY_BUILD</span>
</div>
<h3 className="font-headline-md text-white group-hover:text-[#00FFC2] transition-colors">Portable Phased Array: 3D Printed Chassis &amp; Interface</h3>
<p className="text-on-surface-variant font-body-md">Sharing the STL files and firmware for a compact 4-element phased array receiver. Successfully tracked civil aviation transponders from 12km.</p>
<div className="flex gap-2 py-1">
<span className="text-[10px] px-2 py-1 bg-surface-container text-slate-400 border border-white/5">#PHASEDARRAY</span>
<span className="text-[10px] px-2 py-1 bg-surface-container text-slate-400 border border-white/5">#3DPRINTING</span>
<span className="text-[10px] px-2 py-1 bg-surface-container text-slate-400 border border-white/5">#SDR</span>
</div>
</div>
</div>
</div>

<div className="glass-panel p-6 reticle-border group cursor-pointer hover:border-[#00FFC2]/40 transition-all">
<div className="reticle-tl"></div><div className="reticle-tr"></div><div className="reticle-bl"></div><div className="reticle-br"></div>
<div className="flex gap-4 items-start">
<div className="flex flex-col items-center gap-1 min-w-[40px] pt-1">
<span className="material-symbols-outlined text-[#00FFC2] cursor-pointer" data-icon="arrow_drop_up">arrow_drop_up</span>
<span className="font-mono-data text-xs font-bold">52</span>
<span className="material-symbols-outlined text-slate-500 cursor-pointer" data-icon="arrow_drop_down">arrow_drop_down</span>
</div>
<div className="flex-1 space-y-3">
<div className="flex items-center gap-3 text-[10px] font-label-caps text-slate-500">
<span className="text-[#00FFC2]">SUBMITTED BY: SPECTRE_ANALYST</span>
<span>•</span>
<span>1 DAY AGO</span>
<span>•</span>
<span className="bg-primary/5 px-2 py-0.5 text-primary border border-primary/20">SIGNAL_INTEL</span>
</div>
<h3 className="font-headline-md text-white group-hover:text-[#00FFC2] transition-colors">Strange Pulse Pattern Detected at 2.445 GHz - Non-Standard Wifi?</h3>
<p className="text-on-surface-variant font-body-md">Captured this burst sequence over 48 hours in a high-density industrial zone. Does not match any standard IEEE signatures.</p>
</div>
</div>
</div>
</div>

<div className="col-span-12 lg:col-span-4 space-y-6">

<div className="glass-panel p-6 relative overflow-hidden">
<div className="scanning-line"></div>
<h3 className="font-headline-md text-primary uppercase mb-6 flex items-center gap-2">
<span className="material-symbols-outlined text-[#00FFC2]" data-icon="add_box">add_box</span> Rapid Entry
                        </h3>
<div className="space-y-4">
<div>
<label className="block text-[10px] font-label-caps text-slate-500 mb-2 uppercase">Project Classification</label>
<select className="w-full bg-surface-container-low border-b border-[#00FFC2]/20 py-2 text-white font-mono-data focus:border-[#00FFC2] focus:ring-0 transition-all outline-none">
<option>Technical Paper</option>
<option>Hardware Build</option>
<option>Signal Analysis</option>
<option>Firmware Patch</option>
</select>
</div>
<div>
<label className="block text-[10px] font-label-caps text-slate-500 mb-2 uppercase">Entry Identifier</label>
<input className="w-full bg-surface-container-low border-b border-[#00FFC2]/20 py-2 text-white font-mono-data focus:border-[#00FFC2] focus:ring-0 transition-all outline-none" placeholder="TITLE_OF_SUBMISSION" type="text" />
</div>
<button className="w-full border border-[#00FFC2] text-[#00FFC2] hover:bg-[#00FFC2]/10 font-label-caps py-3 transition-all">
                                INITIATE SUBMISSION
                            </button>
</div>
</div>

<div className="glass-panel p-6">
<h3 className="font-headline-md text-primary uppercase mb-6 flex items-center gap-2">
<span className="material-symbols-outlined text-[#00FFC2]" data-icon="leaderboard">leaderboard</span> Top Contributors
                        </h3>
<div className="space-y-4">

<div className="flex items-center justify-between group cursor-pointer">
<div className="flex items-center gap-3">
<div className="w-10 h-10 border border-[#00FFC2]/20 p-0.5 group-hover:border-[#00FFC2] transition-all">
<img alt="Top Contributor 1" className="w-full h-full grayscale group-hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaIa2APiFtJNOVDA0tvtewUuG1I43GuNSbyViXrJFK7IKAyDzG4QXWEJU4FzzTTGnID_B3IQ1FPN0-zadzsP3TMw2hsew4UpQBiBhdcqXxnFVfbB9gV67YnP87NjVuVCwiPry7k_QeDJZ2acPYvHDM8HN2ffnRz7XJmmhhLsd_5orB9zEyZxMeMD5S6mVZAGpFvWxmb834aYl84FjanxC46qLOxSa-Qx2bWXwSljbKDiOT5-iMSm95XBJrC4EIbTRjqM4OJYP1mPX-" />
</div>
<div>
<div className="text-white font-mono-data text-sm font-bold group-hover:text-[#00FFC2]">ANALYST_EPSILON</div>
<div className="text-[10px] text-slate-500 font-label-caps">1,240 REPUTATION</div>
</div>
</div>
<div className="text-[#00FFC2] font-mono-data text-xs">#01</div>
</div>

<div className="flex items-center justify-between group cursor-pointer">
<div className="flex items-center gap-3">
<div className="w-10 h-10 border border-white/5 p-0.5 group-hover:border-[#00FFC2] transition-all">
<img alt="Top Contributor 2" className="w-full h-full grayscale group-hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp0uYj4jrwzGVqGWyZxKZNwyMnP9SOUg_BH032lJftsvdk4zbvL0XkFKxg2Jf0QpX8dS2OsNMuH077vD5DdtWFC_OWvvIgqAb8r5AtyGfrLdHzEvev1gfsfS3aFiZxlbHZpmDK4q4yzAcWnAjbndDttyWfDX563Jf-vvameWFB1CWvStqHmMd_nsv7zBdaX9Bmc53oQ2zLJxp-y9hL1IflHvavpWdPbESCnmavtoCbLk5mZWm83Hbw13FXbD2v7QZrk4xrq6bBZqSU" />
</div>
<div>
<div className="text-white font-mono-data text-sm font-bold group-hover:text-[#00FFC2]">VECTOR_ZERO</div>
<div className="text-[10px] text-slate-500 font-label-caps">982 REPUTATION</div>
</div>
</div>
<div className="text-slate-500 font-mono-data text-xs">#02</div>
</div>

<div className="flex items-center justify-between group cursor-pointer">
<div className="flex items-center gap-3">
<div className="w-10 h-10 border border-white/5 p-0.5 group-hover:border-[#00FFC2] transition-all">
<img alt="Top Contributor 3" className="w-full h-full grayscale group-hover:grayscale-0 transition-all" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdSS9T-BMYYKibBh_taXOCPXNenZQk11qXly6pCuCYvr2eAGwAnAB3LOvy6NR51N8hxwGG4_MXeiRBzsSs0nYE1celUN8-16gxDB2D8YTPtjTFUhBSgDbBu2ojDAadNhj-vuIoIs340JsODtN8rziST9Hktbhovo-mThAKq-bAlB3cx-iWOU9gZOKGSoiOnO_z60jI9bfJCl-iyMGCJbRJz8v90--7z8jplPhaF6uR7yc0UuuYt-3W5OXRq5zgk2ljV3ubuCnR_kG_" />
</div>
<div>
<div className="text-white font-mono-data text-sm font-bold group-hover:text-[#00FFC2]">SPECTRE_AN</div>
<div className="text-[10px] text-slate-500 font-label-caps">756 REPUTATION</div>
</div>
</div>
<div className="text-slate-500 font-mono-data text-xs">#03</div>
</div>
</div>
<button className="w-full text-center text-[10px] font-label-caps text-[#00FFC2] mt-6 hover:underline">VIEW FULL DIRECTORY</button>
</div>

<div className="glass-panel p-6 border-l-4 border-[#00FFC2]">
<h4 className="text-[10px] font-label-caps text-[#00FFC2] mb-2">SYSTEM_HEALTH</h4>
<div className="space-y-3">
<div className="flex justify-between items-center">
<span className="text-xs text-slate-500 uppercase">Active Nodes</span>
<span className="text-xs font-mono-data text-white">402</span>
</div>
<div className="w-full h-1 bg-surface-container">
<div className="h-full bg-[#00FFC2] w-[85%]"></div>
</div>
<div className="flex justify-between items-center">
<span className="text-xs text-slate-500 uppercase">Sync Rate</span>
<span className="text-xs font-mono-data text-white">99.8%</span>
</div>
</div>
</div>
</div>
</div>
</div>

        </motion.div>
    );
}
