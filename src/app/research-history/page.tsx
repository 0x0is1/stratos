
"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function Page() {
    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>


            <header className="mb-16 max-w-4xl">
                <div className="mb-4 inline-block px-3 py-1 border border-[#00FFC2]/30 rounded-full">
                    <span className="font-label-caps text-primary-container text-label-caps">ARCHIVE_ACCESS: GRANTED</span>
                </div>
                <h1 className="font-headline-xl text-headline-xl text-on-surface mb-6">Historical Signal Analysis &amp; Chronology</h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                    Exploring the evolution of Radio Detection and Ranging from the first sparks of electromagnetic theory to the sophisticated digital phased arrays of the modern era.
                </p>
            </header>

            <section className="mb-24">
                <div className="flex items-center gap-4 mb-12">
                    <h2 className="font-headline-lg text-primary-container uppercase tracking-tight">Timeline of Innovation</h2>
                    <div className="h-px flex-grow bg-outline-variant"></div>
                </div>
                <div className="relative pl-8 md:pl-12">
                    <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#00FFC2] via-[#00FFC2]/20 to-transparent"></div>

                    {[
                        {
                            year: '1904.04.30',
                            tag: 'INITIAL_DETECTION',
                            title: "Hülsmeyer's Telemobiloscope",
                            desc: "Christian Hülsmeyer receives a patent for a device using spark-gap radio waves to detect metallic objects. Demonstrated on the Rhine, it marks the first practical application of radio echoes for collision avoidance.",
                            stats: ["Patent No: 165546", "Range: 5.0 KM"],
                            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCH_UPXeLF5MBfm5ReFcrL4LiD1r0txz1FHK3_utA8FtT5cMhTSernNpdYyNBuv3Tds7qBE0cjQv01Mx8FYMrwofDCNMbkcoIVY7y_00_epwUQrZBOqLSnZmFB2jZ7DMBBtA7vTfUNEaCq4hV7hJ8k_GAyRK3vCV_S4Si9XjquaAFv83pPkK5qmaAoaHzvn_SashvDLzfNTfQSvwslHW5Fw0l4is-Yg9TBuTxZvOxmUfIsLwCFKnfZDdf7LonsUecBxWM0tgN0JZZQn",
                            fig: "FIG_01: SPARK_GAP_TRANSMITTER"
                        },
                        {
                            year: '1935.02.26',
                            tag: 'DEFENSE_NETWORK',
                            title: "Chain Home & RDF",
                            desc: "Led by Robert Watson-Watt, the UK develops the first early warning radar network. Standing 350 feet tall, these massive towers formed a continuous 'radio fence' that proved decisive during the Battle of Britain.",
                            stats: ["Freq: 20-30 MHZ", "Boulton Paul Defiant"],
                            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgR8pEtV7RFRr_FJJvBBCovVYlizVsaodA66-f7ooxeFhK7SBR4mKS78KAKT4dxzWqwgfO3wy35APS8rD5Xg7-aaZf-cjS4EIyS2_w0KDEYO23hvpPDzb8jlLh2YDT6KHPFIxWr0zYqvQ8HMEBo_3ECAaXcm29Ia-C7Sh2LsKreTuX7QBR-RCxwX2OzA-vTXkROLnBL5O9_yQVBKS69fSVFqwFderlW3dRoyMB6UEy348fjbgZt2hJrrGT1w55U7mDrXTKambLNfiZ",
                            fig: "FIG_02: CHAIN_HOME_ARRAY"
                        },
                        {
                            year: '1970 - PRES',
                            tag: 'SOLID_STATE',
                            title: "Phased Array Evolution",
                            desc: "The shift from mechanically scanned dishes to electronically steered beams allows for instantaneous tracking of hundreds of targets. Modern AESA systems represent the pinnacle of current radar tech.",
                            stats: ["Beam Steering: < 1MS", "GaN Technology"],
                            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcOYqu8P_3sW8MjvSBYKNlVisvHTusTY54S8MWVgX9mt3hC50zsspRgU45QjG5nm8XPP1bREt7M4LLPwl2a-OSveTgZPpDGrVwMOi6m_Ng3-YewKildsN1mkGFfhtnldBqMk_31D1mXePqu9z4yQsmm4WQoTr5WJagXJzceQJS_Z0SV9dUOB60OyweOTHJ_fhd0_f0LvV0zG-gTuvdzjIN4LmjMMZiBME6AettmKWg1UiwCro3CuVGfjaj52mG38CQ6gOEB-SxUDEr",
                            fig: "FIG_03: AESA_RADOME_INTERNAL"
                        }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="relative mb-20 group"
                        >
                            <div className="absolute -left-[33px] md:-left-[49px] top-0 w-4 h-4 bg-background border-2 border-[#00FFC2] rounded-full z-10 group-hover:scale-125 transition-all shadow-[0_0_10px_#00FFC2]"></div>
                            <div className="grid md:grid-cols-2 gap-12">
                                <div className={i % 2 !== 0 ? 'md:order-2' : ''}>
                                    <div className="font-mono-data text-primary-container text-xs mb-2">{item.year} // {item.tag}</div>
                                    <h3 className="font-headline-md text-on-surface mb-4">{item.title}</h3>
                                    <p className="text-on-surface-variant mb-6 text-sm leading-relaxed">{item.desc}</p>
                                    <div className="flex gap-4">
                                        {item.stats.map(s => (
                                            <span key={s} className="px-2 py-1 bg-surface-container-high border border-outline-variant text-[10px] font-mono-data uppercase text-primary-container/80">{s}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className={`glass-panel overflow-hidden p-1 rounded-lg border border-primary-container/10 group-hover:border-primary-container/30 transition-all ${i % 2 !== 0 ? 'md:order-1' : ''}`}>
                                    <img className="w-full aspect-[16/9] object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" src={item.img} alt={item.title} />
                                    <div className="p-3 flex justify-between items-center bg-black/40">
                                        <span className="font-label-caps text-on-surface-variant text-[10px]">{item.fig}</span>
                                        <span className="material-symbols-outlined text-[#00FFC2] text-sm">view_in_ar</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            <section className="mb-24">
                <div className="flex items-center gap-4 mb-12">
                    <h2 className="font-headline-lg text-headline-lg text-primary-container uppercase tracking-tight">Research Spotlight</h2>
                    <div className="h-px flex-grow bg-outline-variant"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <div className="md:col-span-2 glass-panel p-8 rounded-lg flex flex-col md:flex-row gap-8 items-center border-l-4 border-l-[#00FFC2]">
                        <div className="w-48 h-48 rounded-full overflow-hidden border-2 border-[#00FFC2]/20 flex-shrink-0">
                            <img className="w-full h-full object-cover grayscale" data-alt="Portrait of an intellectual man in a mid-20th century suit with a focused, analytical expression" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6eHUmRHXYPANwkgWQIYkwlyMrjQISgjtYKvt0mGX82dhYKTn5wiF3lxb0CvOzyvtZZbp7E3ZGI16KiaCRGJB9P29l0SAUaSE7qgkPsgvckiZ-q_LKUv9WyrP8rJoeUuH_jjt3amOUeP9RB4h49t1m43A5zAZf9WXxgaSnnES02MIu9Cgyf3iS-nrDJ2CL61d39F_YiwltCW4xeCRtqVXHJQe-Otxkn76RdIF1bxyyQCzqjT_PhjT7DPYUEoVVVuzOY9ykIGyLrpj3" />
                        </div>
                        <div>
                            <span className="font-label-caps text-primary-container text-label-caps mb-2 block">PIONEER_01</span>
                            <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Sir Robert Watson-Watt</h3>
                            <p className="font-body-md text-on-surface-variant mb-4 italic">
                                "The pioneer of the pulse technique."
                            </p>
                            <p className="font-body-md text-on-surface-variant text-sm">
                                His 1935 memo 'Detection and Location of Aircraft by Radio Methods' turned the tide of military strategy. Watson-Watt’s work focused on non-optical detection, laying the groundwork for the modern integrated defense system.
                            </p>
                        </div>
                    </div>

                    <div className="glass-panel p-8 rounded-lg flex flex-col border-b-4 border-b-[#00FFC2]/30">
                        <div className="mb-6">
                            <span className="font-label-caps text-primary-container text-label-caps mb-2 block">PIONEER_02</span>
                            <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Christian Hülsmeyer</h3>
                        </div>
                        <p className="font-body-md text-on-surface-variant text-sm mb-6">
                            Often called the 'Father of Radar', Hülsmeyer’s genius was in seeing the commercial and safety potential of radio echoes decades before the military took interest.
                        </p>
                        <div className="mt-auto pt-6 border-t border-outline-variant flex justify-between items-center">
                            <span className="text-xs font-mono text-slate-500">DOSSIER_RE-1904</span>
                            <span className="material-symbols-outlined text-[#00FFC2]">arrow_forward</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mb-24">
                <div className="flex items-center gap-4 mb-12">
                    <h2 className="font-headline-lg text-headline-lg text-primary-container uppercase tracking-tight">Technical deep_dives</h2>
                    <div className="h-px flex-grow bg-outline-variant"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    <a className="group glass-panel p-6 rounded-lg hover:bg-slate-800/40 transition-all duration-300" href="/signal-processing-lab">
                        <div className="flex justify-between items-start mb-4">
                            <span className="material-symbols-outlined text-primary-container text-3xl">psychology</span>
                            <span className="font-mono text-[10px] text-slate-500">MODULE_001</span>
                        </div>
                        <h4 className="font-headline-md text-on-surface group-hover:text-primary-container transition-colors mb-2">Signal Processing</h4>
                        <p className="text-sm text-on-surface-variant mb-6">
                            Algorithms for noise reduction, pulse compression, and target classification.
                        </p>
                        <div className="flex items-center gap-2 text-xs font-mono text-primary-container">
                            <span>LEARN_MORE</span>
                            <span className="material-symbols-outlined text-xs">trending_flat</span>
                        </div>
                    </a>

                    <a className="group glass-panel p-6 rounded-lg hover:bg-slate-800/40 transition-all duration-300" href="/antenna-wave-lab">
                        <div className="flex justify-between items-start mb-4">
                            <span className="material-symbols-outlined text-primary-container text-3xl">settings_input_antenna</span>
                            <span className="font-mono text-[10px] text-slate-500">MODULE_002</span>
                        </div>
                        <h4 className="font-headline-md text-on-surface group-hover:text-primary-container transition-colors mb-2">Electromagnetics</h4>
                        <p className="text-sm text-on-surface-variant mb-6">
                            The fundamental physics of wave propagation, Maxwell's equations, and polarization.
                        </p>
                        <div className="flex items-center gap-2 text-xs font-mono text-primary-container">
                            <span>LEARN_MORE</span>
                            <span className="material-symbols-outlined text-xs">trending_flat</span>
                        </div>
                    </a>

                    <a className="group glass-panel p-6 rounded-lg hover:bg-slate-800/40 transition-all duration-300" href="/math-foundations">
                        <div className="flex justify-between items-start mb-4">
                            <span className="material-symbols-outlined text-primary-container text-3xl">waves</span>
                            <span className="font-mono text-[10px] text-slate-500">MODULE_003</span>
                        </div>
                        <h4 className="font-headline-md text-on-surface group-hover:text-primary-container transition-colors mb-2">Doppler Effect</h4>
                        <p className="text-sm text-on-surface-variant mb-6">
                            Measuring velocity through frequency shifts—the foundation of weather radar and speed detection.
                        </p>
                        <div className="flex items-center gap-2 text-xs font-mono text-primary-container">
                            <span>LEARN_MORE</span>
                            <span className="material-symbols-outlined text-xs">trending_flat</span>
                        </div>
                    </a>
                </div>
            </section>

        </motion.div>
    );
}
