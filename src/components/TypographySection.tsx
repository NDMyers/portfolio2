"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function TypographySection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
    const x2 = useTransform(scrollYProgress, [0, 1], ["-20%", "10%"]);

    return (
        <section ref={containerRef} id="typography" data-scroll-section className="relative py-20 md:py-32 overflow-hidden text-swiss-cream">
            <div className="relative z-10 flex flex-col gap-4 md:gap-8">
                <motion.div style={{ x: x1 }} className="whitespace-nowrap">
                    <h2 className="font-black leading-none uppercase tracking-tighter opacity-80" style={{ fontSize: 'clamp(1.75rem, 12vw, 15vw)' }}>
                        International Typographic Style
                    </h2>
                </motion.div>

                <div className="w-full h-px bg-swiss-cream/30" />

                <motion.div style={{ x: x2 }} className="whitespace-nowrap">
                    <h2 className="font-black leading-none uppercase tracking-tighter text-transparent opacity-80" style={{ fontSize: 'clamp(1.75rem, 12vw, 15vw)', WebkitTextStroke: "2px #F1FAEE" }}>
                        Form Follows Function
                    </h2>
                </motion.div>
            </div>

            <div className="relative z-10 max-w-4xl mx-auto mt-16 md:mt-24 px-4 sm:px-6 text-center">
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium leading-relaxed">
                    Objective photography, sans-serif typography, and mathematical grids.
                    The essence of the Swiss Style lies in its <span className="text-swiss-red">clarity</span>, <span className="text-swiss-blue">legibility</span>, and <span className="text-swiss-cream border-b border-white">objectivity</span>.
                </p>
            </div>
        </section>
    );
}
