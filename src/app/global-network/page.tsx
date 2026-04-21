"use client";
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const STATIONS = [
    { name: 'NORTH_ATLANTIC_ALPHA', pos: [20, 25], freq: '124.5 MHz', status: 'ACTIVE' },
    { name: 'PACIFIC_HUB_SECTOR', pos: [75, 45], freq: '108.2 MHz', status: 'STANDBY' },
    { name: 'EUROPE_RECON_NODE', pos: [48, 22], freq: '133.1 MHz', status: 'ACTIVE' },
    { name: 'SOUTH_POLE_ARRAY', pos: [50, 85], freq: '98.7 MHz', status: 'ACTIVE' }
];

const INITIAL_LOGS = [
    { time: '08:44:12', type: 'SIGNAL LOCK', msg: 'Carrier detected at FL450. Cross-referencing civilian flight logs...', color: 'border-primary-container', textColor: 'text-primary-container' },
    { time: '08:44:05', type: 'WEATHER CELL', msg: 'Intense storm pattern forming at 14.55N / 121.03E. Red alert precipitation.', color: 'border-secondary-container', textColor: 'text-secondary-container' },
    { time: '08:43:58', type: 'HARDWARE SYNC', msg: 'Sector 7G ground array synchronized with orbital satellite SIG-9.', color: 'border-slate-700', textColor: 'text-slate-500' }
];

function TacticalGlobe() {
    const pointsRef = useRef<THREE.Points>(null);

    const particlesCount = 2000;
    const positions = useMemo(() => {
        const pos = new Float32Array(particlesCount * 3);
        for (let i = 0; i < particlesCount; i++) {
            const phi = Math.acos(-1 + (2 * i) / particlesCount);
            const theta = Math.sqrt(particlesCount * Math.PI) * phi;
            const r = 2;
            pos[i * 3] = r * Math.cos(theta) * Math.sin(phi);
            pos[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
            pos[i * 3 + 2] = r * Math.cos(phi);
        }
        return pos;
    }, []);

    useFrame((state) => {
        if (pointsRef.current) {
            pointsRef.current.rotation.y += 0.002;
            pointsRef.current.rotation.x += 0.001;
        }
    });

    return (
        <group>
            <Points ref={pointsRef} positions={positions} stride={3}>
                <PointMaterial transparent color="#00FFC2" size={0.05} sizeAttenuation={true} depthWrite={false} blending={THREE.AdditiveBlending} />
            </Points>
            <Sphere args={[1.9, 32, 32]}>
                <meshBasicMaterial color="#00FFC2" wireframe transparent opacity={0.05} />
            </Sphere>
        </group>
    );
}

export default function Page() {
    const [logs, setLogs] = useState(INITIAL_LOGS);
    const [selectedStation, setSelectedStation] = useState(STATIONS[0]);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const interval = setInterval(() => {
            const types = ['SIGNAL LOCK', 'ANOMALY', 'ENCRYPTED', 'PING', 'TRACE'];
            const msgs = [
                'New satellite handshake initiated: SAT-X12.',
                'Unrecognized spectral peak at 12.4GHz.',
                'Relaying orbital telemetry to sector 4.',
                'Sub-aquatic acoustic sensor triggered.',
                'Ionospheric disturbance detected in Arctic.'
            ];
            const colors = ['border-primary-container', 'border-error', 'border-secondary-container', 'border-slate-500'];
            const textColors = ['text-primary-container', 'text-error', 'text-secondary-container', 'text-slate-500'];

            const newLog = {
                time: new Date().toLocaleTimeString([], { hour12: false }),
                type: types[Math.floor(Math.random() * types.length)],
                msg: msgs[Math.floor(Math.random() * msgs.length)],
                color: colors[Math.floor(Math.random() * colors.length)],
                textColor: textColors[Math.floor(Math.random() * textColors.length)]
            };
            setLogs(prev => [newLog, ...prev.slice(0, 10)]);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full relative overflow-hidden bg-[#0c0e11]">

            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,194,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,194,0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent:80%)]"></div>
                <Canvas camera={{ position: [0, 0, 5] }}>
                    <ambientLight intensity={0.5} />
                    <TacticalGlobe />
                    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
                </Canvas>
            </div>

            <div className="relative z-10 p-8 grid grid-cols-12 gap-6 h-full pointer-events-none">

                <div className="col-span-3 flex flex-col gap-4 pointer-events-auto">
                    <div className="bg-surface-container-low/60 backdrop-blur-md border border-outline-variant/30 p-4 rounded-lg flex flex-col gap-4">
                        <div className="flex items-center justify-between border-b border-outline-variant/20 pb-2">
                            <span className="font-label-caps text-primary-container">LIVE SIGNAL FEED</span>
                            <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
                        </div>
                        <div ref={scrollRef} className="space-y-4 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                            {logs.map((log, i) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    key={i}
                                    className={`p-3 bg-black/30 border-l-2 ${log.color}`}
                                >
                                    <div className={`font-mono-data text-xs ${log.textColor} mb-1`}>{log.time} - {log.type}</div>
                                    <p className="text-xs text-slate-300">{log.msg}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-surface-container-low/60 backdrop-blur-md border border-outline-variant/30 p-4 rounded-lg">
                        <span className="font-label-caps text-primary-container block mb-3">SECTOR METRICS</span>
                        <div className="space-y-3">
                            {['CPU LOAD', 'SIGNAL NOISE', 'BUFFER'].map((metric, i) => (
                                <div key={metric}>
                                    <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                                        <span>{metric}</span>
                                        <span>{Math.floor(Math.random() * 40) + 20}%</span>
                                    </div>
                                    <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${Math.floor(Math.random() * 40) + 20}%` }}
                                            className={`h-full ${i === 1 ? 'bg-secondary-container' : 'bg-primary-container'}`}
                                        ></motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="col-start-4 col-span-6 mt-auto pointer-events-auto">
                    <div className="bg-surface-container-low/80 backdrop-blur-xl border border-[#00FFC2]/30 p-4 rounded-t-xl flex items-center justify-between shadow-2xl">
                        <div className="flex items-center gap-6">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-500 font-bold tracking-tighter uppercase">Viewport Angle</span>
                                <div className="flex items-center gap-2">
                                    <button className="w-8 h-8 flex items-center justify-center border border-outline-variant hover:bg-primary-container/10 text-primary-container">
                                        <span className="material-symbols-outlined text-sm">3d_rotation</span>
                                    </button>
                                    <span className="text-mono-data text-xs">DYNAMIC_TRACKING</span>
                                </div>
                            </div>
                            <div className="w-px h-8 bg-outline-variant/30"></div>
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-500 font-bold tracking-tighter uppercase">Source Selection</span>
                                <div className="flex gap-1">
                                    {STATIONS.map(s => (
                                        <span
                                            key={s.name}
                                            onClick={() => setSelectedStation(s)}
                                            className={`px-2 py-0.5 border cursor-pointer transition-all text-[10px] font-bold rounded-sm ${selectedStation.name === s.name ? 'bg-primary-container text-black border-primary-container' : 'border-outline-variant text-slate-400 hover:border-primary-container/50'}`}
                                        >
                                            {s.name.split('_')[0]}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <button className="bg-primary-container text-black px-6 py-2 rounded font-label-caps text-xs flex items-center gap-2 hover:brightness-110 active:scale-95 transition-all">
                            <span className="material-symbols-outlined text-sm">send</span>
                            EXPORT SIGNAL_LOG
                        </button>
                    </div>
                </div>

                <div className="col-span-3 flex flex-col gap-4 pointer-events-auto">
                    <div className="bg-surface-container-low/60 backdrop-blur-md border border-outline-variant/30 p-4 rounded-lg h-full">
                        <div className="font-label-caps text-primary-container mb-4 border-b border-outline-variant/20 pb-2">STATION TELEMETRY</div>

                        <div className="h-32 mb-6 relative bg-black/40 rounded border border-outline-variant/20 overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-around px-4">
                                {[...Array(12)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{ height: [`${Math.random() * 80}%`, `${Math.random() * 80}%`] }}
                                        transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                                        className="w-1 bg-primary-container"
                                    ></motion.div>
                                ))}
                            </div>
                            <span className="text-[9px] text-primary-container/50 absolute top-1 left-2">FREQ_ANALYSIS: {selectedStation.freq}</span>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-2">
                                <div className="bg-black/20 p-2 rounded">
                                    <div className="text-[9px] text-slate-500 uppercase">Status</div>
                                    <div className="text-mono-data text-xs text-primary-container">{selectedStation.status}</div>
                                </div>
                                <div className="bg-black/20 p-2 rounded">
                                    <div className="text-[9px] text-slate-500 uppercase">Frequency</div>
                                    <div className="text-mono-data text-xs text-secondary-container">{selectedStation.freq}</div>
                                </div>
                                <div className="bg-black/20 p-2 rounded col-span-2">
                                    <div className="text-[9px] text-slate-500 uppercase">Identifier</div>
                                    <div className="text-mono-data text-xs text-white truncate">{selectedStation.name}</div>
                                </div>
                            </div>
                            <div className="p-3 border border-primary-container/30 bg-primary-container/5 rounded flex flex-col gap-1">
                                <div className="flex items-center gap-2 text-primary-container text-[10px] font-bold">
                                    <span className="material-symbols-outlined text-[14px]">sensors</span>
                                    SIGNAL LOCK ACQUIRED
                                </div>
                                <p className="text-[10px] text-slate-400">Stable connection maintained with {selectedStation.name.toLowerCase()}.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <button className="fixed bottom-24 right-8 z-50 w-14 h-14 bg-primary-container text-black rounded-full shadow-lg shadow-primary-container/20 flex items-center justify-center hover:scale-110 active:scale-95 transition-all pointer-events-auto">
                <span className="material-symbols-outlined text-3xl">add_location_alt</span>
            </button>

        </motion.div>
    );
}
