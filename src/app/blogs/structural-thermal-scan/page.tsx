"use client";
import React from 'react';
import Link from 'next/link';

export default function BlogPost() {
    return (
        <div className="min-h-screen pt-24 px-6 max-w-3xl mx-auto pb-20">
            <Link href="/home" className="text-[#00FFC2] font-mono text-sm hover:underline mb-8 inline-block">← RETURN</Link>
            <h1 className="text-4xl font-black text-white mb-6 uppercase tracking-tighter">
                Structural Thermal Scan
            </h1>
            <div className="border-l-4 border-[#00FFC2] pl-6 bg-cyan-950/20 py-4 mb-8">
                <p className="text-slate-300 font-serif leading-relaxed text-lg">
                    High peak power causes localized heating on array backing structures, misaligning waveguide lengths by fractions of a millimeter.
                </p>
            </div>
            <div className="prose prose-invert prose-cyan max-w-none">
                <p>Deploying this analytics model accelerates real-time edge responses allowing field units to capture clean signal spectra without off-board computing requirements.</p>
            </div>
        </div>
    );
}