"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function CantennaBlog() {
    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto pt-20 px-8 pb-12">
            <h1 className="font-headline-xl text-primary mb-4">How to Build a Wi-Fi Cantenna</h1>
            <p className="text-on-surface-variant mb-8 font-mono-data">Published: 2024-05-12 | Read time: 8 mins</p>

            <div className="glass-panel p-8 space-y-6">
                <p className="font-body-lg">Building a "cantenna" (a directional waveguide antenna made from a metal can) is a popular DIY project to help extend the range of a 2.4 GHz Wi-Fi signal. Because it is a directional antenna, it must be aimed precisely at the signal source.</p>

                <h3 className="font-headline-md text-primary-container">Tools and Materials Needed</h3>
                <ul className="list-disc pl-6 space-y-2 text-on-surface-variant font-body-md">
                    <li><strong>A Metal Can:</strong> Ideal diameter is 3 to 4 inches. Ensure the inside is smooth.</li>
                    <li><strong>N-Type Female Chassis-Mount Connector:</strong> Acts as the mount for your antenna probe.</li>
                    <li><strong>Copper Wire:</strong> 12-gauge solid copper wire (approx. 1.2 inches long).</li>
                    <li><strong>Pigtail Cable:</strong> A low-loss cable to connect the antenna to your wireless device.</li>
                    <li><strong>Tools:</strong> Drill, ruler, marker, file, and a soldering iron.</li>
                </ul>

                <h3 className="font-headline-md text-primary-container">Step-by-Step Guide</h3>

                <h4 className="font-bold text-secondary">1. Prepare the Can</h4>
                <p className="text-on-surface-variant">Find a clean, empty metal can. The diameter is critical for the frequency, a standard 3 to 4-inch diameter is generally suitable for the 2.4 GHz.</p>

                <h4 className="font-bold text-secondary">2. Calculate and Mark the Hole</h4>
                <p className="text-on-surface-variant">The placement of the connector probe is vital for performance. Use an online cantenna calculator to get the exact measurement for your can diameter. Mark the spot.</p>

                <h4 className="font-bold text-secondary">3. Drill the Hole</h4>
                <p className="text-on-surface-variant">Carefully drill the hole for your N-type connector. Use a file to smooth the edges so the connector sits flush.</p>

                <h4 className="font-bold text-secondary">4. Prepare and Install the Probe</h4>
                <p className="text-on-surface-variant">Solder the copper wire into the center pin of the N-type connector. The total length should be approximately 1.21 inches (30.7 mm) for 2.4 GHz. Mount the connector.</p>

                <h4 className="font-bold text-secondary">5. Connect and Test</h4>
                <p className="text-on-surface-variant">Connect the pigtail cable to the N-type connector, and the other end to your Wi-Fi router. Point the can directly toward the target Wi-Fi source.</p>
            </div>
        </motion.div>
    );
}
