"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function SignalProcessingBlog() {
    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto pt-20 px-8 pb-12">
            <h1 className="font-headline-xl text-primary mb-4">Signal Processing in Python</h1>
            <p className="text-on-surface-variant mb-8 font-mono-data">Published: 2024-05-10 | Read time: 10 mins</p>

            <div className="glass-panel p-8 space-y-6">
                <p className="font-body-lg">Leveraging Python's NumPy and SciPy ecosystems provides a powerful, flexible, and efficient framework for radar and radio signal processing. These libraries offer the foundational mathematical operations required for digital filtering, spectral analysis, and correlation.</p>

                <h3 className="font-headline-md text-primary-container">Key Tools and Libraries</h3>
                <ul className="list-disc pl-6 space-y-2 text-on-surface-variant font-body-md">
                    <li><strong>NumPy:</strong> Essential for high-performance N-dimensional array manipulation (e.g., I/Q samples).</li>
                    <li><strong>SciPy (scipy.signal):</strong> Digital filter design, Fast Fourier Transforms (FFTs), Collision & Convolution for pulse compression.</li>
                    <li><strong>RadarSimPy:</strong> A simulator designed to model radar systems, waveforms, and advanced processing techniques like CFAR.</li>
                    <li><strong>xwr:</strong> specifically for capturing and processing raw data from TI mmWave radar development boards.</li>
                </ul>

                <h3 className="font-headline-md text-primary-container">Standard Radar Pipeline</h3>

                <h4 className="font-bold text-secondary">1. Data Ingestion/Capture</h4>
                <p className="text-on-surface-variant">Importing raw I/Q (In-phase/Quadrature) data, often from SDRs or raw radar ADC data.</p>

                <h4 className="font-bold text-secondary">2. Filtering & Detrending</h4>
                <p className="text-on-surface-variant">Removing DC offset using scipy.signal.detrend, and designing bandpass filters to isolate signals and remove out-of-band noise.</p>

                <h4 className="font-bold text-secondary">3. Pulse Compression</h4>
                <p className="text-on-surface-variant">Using cross-correlation to match the received signal with the known transmitted pulse.</p>

                <h4 className="font-bold text-secondary">4. Spectral Analysis</h4>
                <p className="text-on-surface-variant">Using numpy.fft to transform time-domain data into the range-Doppler domain.</p>

                <div className="bg-black/50 p-4 border border-outline-variant font-mono text-sm text-primary-container mt-4 rounded-md">
                    {'import numpy as np\nfrom scipy import signal\n\nfs = 1000\nt = np.linspace(0, 1, fs)\npure_sig = np.sin(2 * np.pi * 50 * t)\nnoisy_sig = pure_sig + 0.5 * np.random.randn(len(t))\n\nb, a = signal.butter(4, 100, btype="low", fs=fs)\nfiltered_sig = signal.filtfilt(b, a, noisy_sig)\n\nfft_result = np.fft.fft(filtered_sig)'}
                </div>
            </div>
        </motion.div>
    );
}
