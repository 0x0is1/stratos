"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function DiagnosticPage() {
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState('IDLE');
    const [logs, setLogs] = useState<string[]>([]);

    const runDiagnostic = () => {
        setStatus('RUNNING');
        setProgress(0);
        setLogs(['[SYSTEM] Initializing sector scan...', '[KERNEL] Checking memory buffers...', '[SENSORS] Calibrating LNA units...']);
    };

    useEffect(() => {
        if (status === 'RUNNING') {
            const timer = setInterval(() => {
                setProgress((oldProgress) => {
                    if (oldProgress >= 100) {
                        clearInterval(timer);
                        setStatus('COMPLETE');
                        return 100;
                    }
                    const diff = Math.random() * 10;
                    return Math.min(oldProgress + diff, 100);
                });
            }, 200);
            return () => clearInterval(timer);
        }
    }, [status]);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12 max-w-5xl mx-auto p-8">
            <header>
                <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">System Diagnostics</h1>
                <p className="text-on-surface-variant text-sm font-light">Hardware health monitoring and real-time signal integrity verification.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-panel p-8 rounded-3xl border border-white/5 bg-white/[0.01]">
                    <h3 className="text-primary-container font-mono text-xs uppercase tracking-widest mb-8">Scan_Operation</h3>
                    <div className="space-y-8">
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <motion.div animate={{ width: `${progress}%` }} className="h-full bg-primary-container shadow-[0_0_15px_#00FFC2]" />
                        </div>
                        <div className="flex justify-between items-center text-xs font-mono">
                            <span className="text-slate-500">Integrity Check</span>
                            <span className="text-white">{Math.floor(progress)}%</span>
                        </div>
                        <button
                            onClick={runDiagnostic}
                            disabled={status === 'RUNNING'}
                            className="w-full py-4 bg-primary-container text-black font-black uppercase text-[10px] tracking-widest rounded-xl hover:brightness-110 disabled:opacity-50 transition-all"
                        >
                            {status === 'IDLE' ? 'Enter Diagnostic Mode' : status === 'RUNNING' ? 'Scanning...' : 'Rerun Diagnostic'}
                        </button>
                    </div>
                </div>

                <div className="glass-panel p-8 rounded-3xl border border-white/5 bg-black/40 font-mono text-[11px] h-[300px] overflow-y-auto custom-scrollbar">
                    <div className="text-primary-container/40 mb-4 uppercase tracking-widest">Diagnostic_Console</div>
                    {logs.map((log, i) => (
                        <div key={i} className="text-slate-400 mb-2">
                            <span className="text-primary-container/60 mr-2">[{new Date().toLocaleTimeString()}]</span>
                            {log}
                        </div>
                    ))}
                    {status === 'RUNNING' && <div className="text-primary-container animate-pulse">Scanning sector {Math.floor(progress / 10)}...</div>}
                    {status === 'COMPLETE' && <div className="text-green-400 mt-4 font-bold border-t border-white/5 pt-4">SCAN COMPLETE. SYSTEM NOMINAL. ALL SECTORS SECURED.</div>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Thermal_Envelope', value: '42.5°C', status: 'OPTIMAL' },
                    { label: 'Voltage_Rail', value: '28.02V', status: 'STABLE' },
                    { label: 'Packets_Dropped', value: '0.001%', status: 'NOMINAL' }
                ].map((stat, i) => (
                    <div key={i} className="glass-panel p-6 rounded-2xl border border-white/5 bg-white/[0.01]">
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                        <p className="text-xl font-black text-white">{stat.value}</p>
                        <p className="text-[9px] text-primary-container font-mono mt-2">{stat.status}</p>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
