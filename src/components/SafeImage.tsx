"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SafeImageProps {
    src: string;
    alt: string;
    className?: string;
    fallbackSrc?: string;
}

export function SafeImage({ src, alt, className = "", fallbackSrc = "https://images.unsplash.com/photo-1551703599-6b3e8c7e9992?auto=format&fit=crop&q=80&w=1600" }: SafeImageProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(false);

    return (
        <div className={`relative overflow-hidden bg-slate-900/50 ${className}`}>
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0c0e] z-10"
                    >
                        <div className="w-12 h-12 border-2 border-primary-container/20 border-t-primary-container rounded-full animate-spin"></div>
                        <span className="mt-4 text-[9px] font-mono text-primary-container uppercase tracking-[0.4em] animate-pulse">Loading_Asset...</span>
                    </motion.div>
                )}
            </AnimatePresence>

            <img
                src={error ? fallbackSrc : src}
                alt={alt}
                className={`w-full h-full object-cover transition-all duration-1000 ${isLoading ? 'scale-110 blur-2xl opacity-0' : 'scale-100 blur-0 opacity-100'}`}
                onLoad={() => setIsLoading(false)}
                onError={() => {
                    setError(true);
                    setIsLoading(false);
                }}
            />
        </div>
    );
}
