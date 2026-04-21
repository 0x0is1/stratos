"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Icosahedron, MeshWobbleMaterial } from '@react-three/drei';

function TargetVisual({ range }: { range: number }) {
    const meshRef = useRef<any>(null);
    useFrame((state) => {
        if (meshRef.current) {
            // Scale object movement for better visibility within the grid
            meshRef.current.position.z = Math.min(20, Math.max(-20, -range / 10));
            meshRef.current.rotation.y += 0.01;
            meshRef.current.rotation.x += 0.005;
        }
    });
    return (
        <Float speed={3} rotationIntensity={1} floatIntensity={1}>
            <mesh ref={meshRef}>
                <icosahedronGeometry args={[2, 15]} />
                <MeshDistortMaterial
                    color="#00FFC2"
                    speed={4}
                    distort={0.4}
                    radius={1}
                    wireframe
                />
            </mesh>
            <mesh position={meshRef.current?.position}>
                <icosahedronGeometry args={[2.1, 1]} />
                <meshBasicMaterial color="#00FFC2" wireframe opacity={0.1} transparent />
            </mesh>
        </Float>
    );
}

export default function Page() {
    const [prf, setPrf] = useState(1250); // Hz
    const [power, setPower] = useState(500); // kW
    const [rcs, setRcs] = useState(1.0); // m^2
    const [range, setRange] = useState(150); // km
    const [noiseFloor, setNoiseFloor] = useState(-110); // dBm

    // Physics Constants
    const c = 299792458; // m/s
    const freq = 10e9; // 10GHz X-band
    const lambda = c / freq;

    // Calculations
    const unambiguousRange = (c / (2 * prf)) / 1000; // km

    // Simplified Radar Range Equation (Signal Power in dBm)
    // Pr = (Pt * G^2 * lambda^2 * sigma) / ((4pi)^3 * R^4)
    const gainDB = 35;
    const ptDBm = 10 * Math.log10(power * 1000) + 30;
    const pathLoss = 4 * 10 * Math.log10(range * 1000) + 10 * Math.log10(Math.pow(4 * Math.PI, 3));
    const sigmaDB = 10 * Math.log10(rcs);
    const lambdaSqDB = 10 * Math.log10(Math.pow(lambda, 2));
    const gainTotalDB = 2 * gainDB;

    const signalPowerDBm = ptDBm + gainTotalDB + lambdaSqDB + sigmaDB - pathLoss;
    const snr = +(signalPowerDBm - noiseFloor).toFixed(2);

    // Detection Logic
    const probDetection = Math.max(0, Math.min(100, snr > 10 ? 99.9 : (snr + 10) * 5)).toFixed(1);
    const dopplerShift = (2 * 300 * freq / c).toFixed(0); // Assuming 300m/s target

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 p-4">

            <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 border-b border-outline-variant/30 pb-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="w-2 h-2 bg-[#00FFC2] animate-pulse"></span>
                        <span className="text-[10px] font-mono text-[#00FFC2]">CORE_ENGINE // PHYS_SIM_01</span>
                    </div>
                    <h1 className="font-headline-xl text-white text-5xl font-black uppercase">Simulation Environment</h1>
                </div>
                <div className="flex gap-4">
                    <div className="text-right">
                        <p className="text-[10px] text-slate-500 uppercase">System Status</p>
                        <p className="text-xs font-mono text-[#00FFC2]">READY_FOR_EXECUTION</p>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* 3D RENDERER */}
                <div className="lg:col-span-8 glass-panel h-[600px] rounded-3xl relative overflow-hidden group border-2 border-white/5">
                    <div className="absolute inset-0 bg-[#0A0B0D]">
                        <React.Suspense fallback={
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/50">
                                <div className="w-24 h-24 border-2 border-primary-container/10 border-t-primary-container rounded-full animate-spin"></div>
                                <p className="mt-8 text-[10px] font-mono text-primary-container uppercase tracking-[0.5em] animate-pulse">Initializing_3D_Engine...</p>
                            </div>
                        }>
                            <Canvas camera={{ position: [0, 5, 15] }}>
                                <ambientLight intensity={0.2} />
                                <pointLight position={[10, 10, 10]} color="#00FFC2" intensity={2} />
                                <TargetVisual range={range} />
                                <gridHelper args={[100, 20, "#1A1B1E", "#2A2B2E"]} position={[0, -2, 0]} />
                                <OrbitControls enableZoom={false} makeDefault />
                            </Canvas>
                        </React.Suspense>
                    </div>

                    {/* HUD OVERLAY */}
                    <div className="absolute inset-x-8 top-8 flex justify-between pointer-events-none">
                        <div className="glass-panel p-4 backdrop-blur-md">
                            <p className="text-[9px] text-slate-500 uppercase font-black">Target Profile</p>
                            <p className="text-xl font-mono text-white">X-TRK // {range.toFixed(1)}km</p>
                        </div>
                        <div className="glass-panel p-4 backdrop-blur-md text-right">
                            <p className="text-[9px] text-slate-500 uppercase font-black">Detection Prob</p>
                            <p className={`text-xl font-mono ${+probDetection > 80 ? 'text-[#00FFC2]' : 'text-error'}`}>{probDetection}%</p>
                        </div>
                    </div>

                    <div className="absolute inset-x-8 bottom-8 grid grid-cols-4 gap-4 pointer-events-none">
                        <div className="glass-panel p-3 border-l-2 border-primary-container">
                            <p className="text-[8px] text-slate-500 uppercase">SNR</p>
                            <p className="text-lg font-mono text-white">{snr} dB</p>
                        </div>
                        <div className="glass-panel p-3 border-l-2 border-secondary">
                            <p className="text-[8px] text-slate-500 uppercase">Unambig_Rng</p>
                            <p className="text-lg font-mono text-white">{unambiguousRange.toFixed(0)} km</p>
                        </div>
                        <div className="glass-panel p-3 border-l-2 border-primary-container">
                            <p className="text-[8px] text-slate-500 uppercase">Doppler</p>
                            <p className="text-lg font-mono text-white">±{dopplerShift} Hz</p>
                        </div>
                        <div className="glass-panel p-3 border-l-2 border-error">
                            <p className="text-[8px] text-slate-500 uppercase">Ambiguity</p>
                            <p className="text-lg font-mono text-white">{range > unambiguousRange ? 'HIGH' : 'LOW'}</p>
                        </div>
                    </div>
                </div>

                {/* CONTROLS */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="glass-panel p-6 rounded-3xl">
                        <h3 className="font-headline-sm text-[#00FFC2] mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined">radar</span>
                            Emitter Parameters
                        </h3>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <div className="flex justify-between font-mono text-[10px]">
                                    <span className="text-slate-500">PEAK_POWER</span>
                                    <span className="text-white">{power} kW</span>
                                </div>
                                <input type="range" min="10" max="2000" value={power} onChange={e => setPower(+e.target.value)} className="w-full h-1 bg-slate-800 accent-primary-container" />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between font-mono text-[10px]">
                                    <span className="text-slate-500">PRF (REP_FREQ)</span>
                                    <span className="text-white">{prf} Hz</span>
                                </div>
                                <input type="range" min="100" max="5000" value={prf} onChange={e => setPrf(+e.target.value)} className="w-full h-1 bg-slate-800 accent-primary-container" />
                            </div>
                        </div>
                    </div>

                    <div className="glass-panel p-6 rounded-3xl">
                        <h3 className="font-headline-sm text-secondary mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined">target</span>
                            Target Scenario
                        </h3>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <div className="flex justify-between font-mono text-[10px]">
                                    <span className="text-slate-500">RANGE_OFFSET</span>
                                    <span className="text-white">{range} km</span>
                                </div>
                                <input type="range" min="10" max="500" value={range} onChange={e => setRange(+e.target.value)} className="w-full h-1 bg-slate-800 accent-secondary" />
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between font-mono text-[10px]">
                                    <span className="text-slate-500">CROSS_SECTION (RCS)</span>
                                    <span className="text-white">{rcs.toFixed(2)} m²</span>
                                </div>
                                <input type="range" min="0.01" max="10" step="0.01" value={rcs} onChange={e => setRcs(+e.target.value)} className="w-full h-1 bg-slate-800 accent-secondary" />
                            </div>
                        </div>
                    </div>

                    <div className="glass-panel p-4 rounded-2xl bg-primary-container/10 border border-primary-container/20">
                        <div className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-primary-container mt-0.5">info</span>
                            <p className="text-[10px] text-slate-300 leading-relaxed">
                                <span className="font-bold text-white block mb-1">SIMULATION_ADVISORY:</span>
                                Target range ({range}km) {range > unambiguousRange ? 'exceeds' : 'falls within'} the maximum unambiguous range ({unambiguousRange.toFixed(0)}km).
                                {range > unambiguousRange && ' Secondary pulses may cause ghosting or distance ambiguity.'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* LOG FEED */}
            <div className="glass-panel p-6 rounded-3xl">
                <h3 className="font-headline-sm text-white mb-6 uppercase text-xs tracking-widest font-black flex items-center gap-2">
                    <span className="w-1 h-3 bg-primary-container"></span>
                    Simulation_Telemetry_Stack
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                        <p className="text-[10px] text-slate-500 uppercase mb-1">Wave_Lambda</p>
                        <p className="text-xl font-mono text-white">{(lambda * 100).toFixed(2)} cm</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                        <p className="text-[10px] text-slate-500 uppercase mb-1">Noise_Floor</p>
                        <p className="text-xl font-mono text-white">{noiseFloor} dBm</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                        <p className="text-[10px] text-slate-500 uppercase mb-1">Pt_Effective</p>
                        <p className="text-xl font-mono text-white">{ptDBm.toFixed(1)} dBm</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                        <p className="text-[10px] text-slate-500 uppercase mb-1">Path_Loss</p>
                        <p className="text-xl font-mono text-white">-{pathLoss.toFixed(1)} dB</p>
                    </div>
                </div>
            </div>

        </motion.div>
    );
}
