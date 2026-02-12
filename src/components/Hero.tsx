"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import InteractiveGrid from "./InteractiveGrid";
import TypewriterText from "./TypewriterText";

export default function Hero() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, -200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);

    return (
        <section id="home" data-scroll-section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center items-center pt-20 px-4 bg-swiss-cream">
            {/* Grain Texture Overlay */}
            <div className="absolute inset-0 bg-grain opacity-40 pointer-events-none z-10 mix-blend-multiply" />

            {/* Interactive Grid Background - Full Width/Height */}
            <InteractiveGrid />

            {/* Main Typography */}
            <div className="z-20 flex flex-col items-center justify-center mix-blend-difference text-swiss-cream pointer-events-none -mt-12 md:-mt-24">
                <motion.div style={{ y: y1 }} className="relative">
                    <motion.h1
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="leading-[0.85] font-black tracking-tighter text-center"
                        style={{ fontSize: 'clamp(3rem, 12vw, 12vw)' }}
                    >
                        nick&apos;m
                    </motion.h1>
                </motion.div>

                <motion.div style={{ y: y2 }} className="relative z-20" suppressHydrationWarning>
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="leading-[0.85] pt-6 font-black tracking-tighter text-center text-swiss-red"
                        style={{ fontSize: 'clamp(2rem, 5vw, 5vw)' }}
                    >
                        <TypewriterText />
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-6 md:bottom-8 flex flex-col items-center gap-2 z-30"
            >
                <span className="text-xs font-bold tracking-widest uppercase text-swiss-black">Scroll</span>
                <div className="w-px h-12 bg-swiss-black" />
            </motion.div>
        </section>
    );
}
