"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function SDRRadarBlog() {
    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto pt-20 px-8 pb-12">
            <h1 className="font-headline-xl text-primary mb-4">Budget SDR Radar Setup</h1>
            <p className="text-on-surface-variant mb-8 font-mono-data">Published: 2024-05-08 | Read time: 6 mins</p>

            <div className="glass-panel p-8 space-y-6">
                <p className="font-body-lg">Building a radar system with an RTL-SDR dongle generally refers to converting sub-$50 SDR dongles into functional Doppler radar systems. There are two primary passive approaches you can replicate at home.</p>

                <h3 className="font-headline-md text-primary-container">1. Passive Radar (Detecting Echoes)</h3>
                <p className="text-on-surface-variant">This works by listening for signals (like FM radio or TV broadcasts) that "bounce" off objects such as aircraft or meteors. Because the RTL-SDR cannot transmit, it relies on existing high-power transmitters ("illuminators of opportunity").</p>
                <ul className="list-disc pl-6 space-y-2 text-on-surface-variant font-body-md mt-2">
                    <li><strong>Hardware:</strong> Requires two antennas and two RTL-SDR dongles. One acts as the standard reference, while the second parses the delayed doppler reflection.</li>
                    <li><strong>Clock Sync:</strong> Crucially, both dongles must share a clock signal so their oscillators are phase-coherent.</li>
                </ul>

                <h3 className="font-headline-md text-primary-container mt-6">2. ADS-B "Radar" (Tracking Aircraft)</h3>
                <p className="text-on-surface-variant">This is technically an ADS-B receiver, not a radar in the traditional sense, but provides real-time tracking of aircraft.</p>
                <ul className="list-disc pl-6 space-y-2 text-on-surface-variant font-body-md mt-2">
                    <li><strong>How it works:</strong> Aircraft actively broadcast their position via 1090 MHz signals. Support can be captured by standard RTL-SDR V3 or V4 dongles coupled with a 1090 MHz tuned antenna.</li>
                    <li><strong>Software:</strong> dump1090 is the standard C decoder for parsing raw RF into vector matrices compatible with UI like Virtual Radar Server.</li>
                </ul>
            </div>
        </motion.div>
    );
}
