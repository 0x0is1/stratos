"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Stars, Float } from '@react-three/drei';
import * as THREE from 'three';

function Satellite({ orbitRadius, speed, offset, color = '#00FFC2' }: { orbitRadius: number; speed: number; offset: number; color?: string }) {
    const mesh = useRef<THREE.Mesh>(null!);
    useFrame(({ clock }) => {
        const t = clock.getElapsedTime() * speed + offset;
        mesh.current.position.x = Math.cos(t) * orbitRadius;
        mesh.current.position.z = Math.sin(t) * orbitRadius;
        mesh.current.position.y = Math.sin(t * 0.5) * (orbitRadius * 0.2);
    });

    return (
        <group>
            <mesh ref={mesh}>
                <boxGeometry args={[0.05, 0.05, 0.05]} />
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
            </mesh>
            {/* Orbital Path */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <ringGeometry args={[orbitRadius - 0.01, orbitRadius + 0.01, 64]} />
                <meshBasicMaterial color={color} transparent opacity={0.1} />
            </mesh>
        </group>
    );
}

function OrbitalScene() {
    return (
        <>
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={1.5} />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                <Sphere args={[1, 64, 64]}>
                    <meshStandardMaterial
                        color="#0a1a2f"
                        emissive="#001f3f"
                        roughness={0.5}
                        metalness={0.8}
                        wireframe
                    />
                </Sphere>
            </Float>

            <Satellite orbitRadius={1.5} speed={0.5} offset={0} />
            <Satellite orbitRadius={2.2} speed={0.3} offset={Math.PI / 3} color="#FFD700" />
            <Satellite orbitRadius={1.8} speed={0.4} offset={Math.PI} color="#FF4500" />

            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </>
    );
}

const IMAGES = [
    {
        id: 'LUNAR-SAR',
        title: 'MOON // TYCHO CRATER',
        band: 'X',
        freq: '9.6 GHZ',
        lat: '-43.3',
        lon: '-11.2',
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZHWsYRku68gdQ0Le7GV7PAXm_qmE2BZzjdeA-iC-o_DC7x_YGekAlcRnf7Z7ng2Idn5cpigiQRiAeZZrOkciqNbywJBQMMpXc8DahR-K_JK8oNiDQOE9_oGKI0FVvDEahgyEcuSqaL1aKBq-3coEUJYlJNL7_wQluRpcKWbVtI8Y_c6JL9V3UnYx2Q0EDjR5Pda_VemeOUdmXPEccQohHocMvX5XAmDWuXBZ9HNm0pdoJlYOhVNtUh4BEnCcI5wYIIBQo9m4kbE2R'
    },
    {
        id: 'MARS-TOP',
        title: 'MARS // VALLES MARINERIS',
        band: 'Ka',
        freq: '35.5 GHZ',
        lat: '-13.9',
        lon: '-59.2',
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOW7QZfy4UWJyB7M5fHryKFV2NKYnWVhGdkUjif9ICqJpGh6yDpLj-RFXReMAY9bjZdX_s925yT2l_80QM2U2bUSDyb26GnD6JdW6LCNVjL8_dlFW92ZaX2TfDp0jmhjHeU3u8eK4fmcsfshQAK83e8klOMI7NmoXsGzmBB-K1_SZ9QNPOEZIVhyW6aKEA9A6smsBhP-beyLshYCYd2jr_G-mt7KyQR7XgXq5OBEq_lW-MU6OGVpWF2MSgJij8qaBufjd-M1fFH91s'
    },
    {
        id: 'TITAN-ATM',
        title: 'TITAN // LIGEIA MARE',
        band: 'L',
        freq: '1.2 GHZ',
        lat: '79.0',
        lon: '248.0',
        img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfKgt0hLMsYhvR7fdy585xHrAXfxgxMdPdigiCSWheqR-ChnD16KxCU0df9CTwsMqtiBcVmB5QdaOt1sykKESfJzmbnaUOowB5Cbe64ow5vvfZDxqGuj7G7mNtfymv5W9Cl0p4G5s44BdbsPgP6-_R8r8YRhtI86cwjhOSVrtwyB-g2rJL2w1-K7tr6_9FDQkREgdX0-mymnWdKS4emLY1_Vtk-XWdPVGA0YlI63f-GBs_kxnBk0XLhNbnWXy9Zs4VBKsRSlgY1WT1'
    }
];

export default function Page() {
    const [selectedImg, setSelectedImg] = useState<typeof IMAGES[0] | null>(null);
    const [telemetry, setTelemetry] = useState({ v: 7.67, a: 540.2, l: 12.4 });

    useEffect(() => {
        const interval = setInterval(() => {
            setTelemetry(prev => ({
                v: +(prev.v + (Math.random() - 0.5) * 0.05).toFixed(2),
                a: +(prev.a + (Math.random() - 0.5) * 1.5).toFixed(1),
                l: +(prev.l + (Math.random() - 0.5) * 0.8).toFixed(1)
            }));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">

            <section className="relative h-[400px] rounded-2xl overflow-hidden glass-panel border border-primary-container/20">
                <div className="absolute inset-0 bg-black/40 z-10"></div>
                <div className="absolute inset-0 z-0">
                    <Canvas camera={{ position: [0, 0, 5] }}>
                        <OrbitalScene />
                    </Canvas>
                </div>
                <div className="absolute inset-0 z-20 p-12 flex flex-col justify-end pointer-events-none">
                    <div className="max-w-2xl bg-black/60 backdrop-blur-md p-6 border-l-2 border-primary-container">
                        <span className="font-mono-data text-primary-container text-xs block mb-2">LIVE_ORBITAL_TELEMETRY // SES-9</span>
                        <h1 className="font-headline-xl text-white mb-2">DEEP SPACE RADAR NETWORK</h1>
                        <p className="text-on-surface-variant text-sm font-light">Synthesizing data from Goldstone GDSCC. Real-time trajectory mapping for SAR orbital arrays and deep planetary imaging.</p>
                    </div>
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 glass-panel p-8 rounded-xl border border-outline-variant/30 flex flex-col justify-between">
                    <div>
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="font-headline-md text-primary-container">ORBITAL_DYNAMICS</h3>
                            <div className="flex gap-4 font-mono-data text-[10px]">
                                <span className="text-green-400">● SYSTEM_IDLE</span>
                                <span className="text-slate-500">REF_ID: GDSCC-DSS_24</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-8">
                            <div className="space-y-1">
                                <p className="text-[10px] text-slate-500 uppercase">Velocity</p>
                                <p className="text-2xl font-mono-data text-white">{telemetry.v} <span className="text-xs text-primary-container">KM/S</span></p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] text-slate-500 uppercase">Altitude</p>
                                <p className="text-2xl font-mono-data text-white">{telemetry.a} <span className="text-xs text-primary-container">KM</span></p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] text-slate-500 uppercase">Latency</p>
                                <p className="text-2xl font-mono-data text-white">{telemetry.l} <span className="text-xs text-primary-container">MS</span></p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 h-px bg-gradient-to-r from-primary-container/0 via-primary-container/30 to-primary-container/0"></div>

                    <div className="mt-8 grid grid-cols-2 gap-4">
                        <div className="bg-black/30 p-4 rounded border border-outline-variant/30">
                            <span className="text-[9px] text-primary-container block mb-3">ATM_DENSITY_SCAN</span>
                            <div className="flex items-end gap-1 h-12">
                                {[30, 60, 45, 80, 50, 70, 40, 90].map((h, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ height: 0 }}
                                        animate={{ height: `${h}%` }}
                                        className="bg-primary-container/40 flex-1"
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="bg-black/30 p-4 rounded border border-outline-variant/30">
                            <span className="text-[9px] text-primary-container block mb-3">THERMAL_THRESHOLD</span>
                            <div className="flex items-end gap-1 h-12">
                                {[40, 30, 70, 50, 60, 40, 80, 50].map((h, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ height: 0 }}
                                        animate={{ height: `${h}%` }}
                                        className="bg-secondary/40 flex-1"
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-6">
                    <div className="glass-panel p-6 rounded-xl border border-outline-variant/30">
                        <h3 className="font-headline-sm mb-6 text-primary-container">SIGNAL_LOCKS</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-3 bg-white/5 rounded">
                                <div className="space-y-1">
                                    <p className="text-xs font-bold">GOLDSTONE GDSCC</p>
                                    <p className="text-[10px] text-slate-500 font-mono-data">DSS 24 // READY</p>
                                </div>
                                <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-white/5 rounded">
                                <div className="space-y-1">
                                    <p className="text-xs font-bold">CANBERRA CDSCC</p>
                                    <p className="text-[10px] text-slate-500 font-mono-data">DSS 43 // ATTEN</p>
                                </div>
                                <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-white/5 rounded">
                                <div className="space-y-1">
                                    <p className="text-xs font-bold">MADRID MDSCC</p>
                                    <p className="text-[10px] text-slate-500 font-mono-data">DSS 63 // OFFLINE</p>
                                </div>
                                <div className="h-2 w-2 rounded-full bg-slate-600"></div>
                            </div>
                        </div>
                        <button className="w-full mt-6 py-3 bg-primary-container text-black font-bold text-xs rounded hover:brightness-110 active:scale-95 transition-all">
                            SYNC_ALL_STATIONS
                        </button>
                    </div>

                    <div className="glass-panel p-6 rounded-xl border border-outline-variant/30 flex-1">
                        <h3 className="text-[10px] font-mono-data text-primary-container mb-4">COMMAND_LINE_IFACE</h3>
                        <div className="font-mono-data text-[10px] space-y-2 opacity-60 overflow-hidden h-32">
                            <p className="text-primary-container">$ orbital_sweep --id SES-9</p>
                            <p>[OK] Calculating vectors...</p>
                            <p>[OK] Calibrating SAR band X</p>
                            <p className="text-yellow-400">[WARN] Minor scintillation</p>
                            <p>$ recv_telem --stream</p>
                            <p className="animate-pulse">_</p>
                        </div>
                    </div>
                </div>
            </div>

            <section className="space-y-8 pb-12">
                <div className="flex items-center justify-between border-b border-outline-variant pb-4">
                    <h2 className="font-headline-lg text-white">PLANETARY_IMAGING</h2>
                    <span className="font-mono-data text-xs text-slate-500">MISSION_LOG-49</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {IMAGES.map((item) => (
                        <motion.div
                            key={item.id}
                            whileHover={{ y: -5 }}
                            onClick={() => setSelectedImg(item)}
                            className="group cursor-pointer space-y-4"
                        >
                            <div className="aspect-[4/3] rounded-lg overflow-hidden relative border border-white/10 group-hover:border-primary-container/50 transition-colors">
                                <img src={item.img} alt={item.title} className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700" />
                                <div className="absolute top-4 left-4 bg-primary-container text-black px-2 py-1 text-[9px] font-bold">BAND: {item.band}</div>
                                <div className="absolute inset-0 bg-primary-container/0 group-hover:bg-primary-container/5 transition-colors"></div>
                            </div>
                            <div className="px-2">
                                <h4 className="text-xs font-bold text-primary-container group-hover:text-white transition-colors">{item.title}</h4>
                                <p className="text-[10px] text-slate-500 font-mono-data mt-1">LAT: {item.lat} // LON: {item.lon}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/90 backdrop-blur-xl"
                        onClick={() => setSelectedImg(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="max-w-4xl w-full glass-panel overflow-hidden rounded-2xl relative"
                            onClick={e => e.stopPropagation()}
                        >
                            <img src={selectedImg.img} alt={selectedImg.title} className="w-full aspect-video object-cover" />
                            <div className="p-8 space-y-4">
                                <div className="flex justify-between items-start">
                                    <h2 className="font-headline-lg text-white">{selectedImg.title}</h2>
                                    <button onClick={() => setSelectedImg(null)} className="material-symbols-outlined text-slate-400 hover:text-white">close</button>
                                </div>
                                <div className="grid grid-cols-4 gap-6 pt-6 border-t border-outline-variant/30">
                                    <div>
                                        <p className="text-[10px] text-slate-500 uppercase">Frequency</p>
                                        <p className="text-sm font-mono-data text-primary-container">{selectedImg.freq}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-slate-500 uppercase">Latitude</p>
                                        <p className="text-sm font-mono-data text-primary-container">{selectedImg.lat}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-slate-500 uppercase">Longitude</p>
                                        <p className="text-sm font-mono-data text-primary-container">{selectedImg.lon}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-slate-500 uppercase">Processing</p>
                                        <p className="text-sm font-mono-data text-green-400">100% COMPLETE</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
