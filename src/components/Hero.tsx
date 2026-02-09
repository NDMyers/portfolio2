"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import InteractiveGrid from "./InteractiveGrid";

export default function Hero() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);

    return (
        <section id="home" className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center items-center pt-20 bg-swiss-cream">
            {/* Grain Texture Overlay */}
            <div className="absolute inset-0 bg-grain opacity-40 pointer-events-none z-10 mix-blend-multiply" />

            {/* Interactive Grid Background - Full Width/Height */}
            <InteractiveGrid />

            {/* Main Typography */}
            <div className="z-20 flex flex-col items-center justify-center mix-blend-difference text-swiss-black pointer-events-none -mt-24">
                <motion.div style={{ y: y1 }} className="relative">
                    <motion.h1
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[12vw] leading-[0.85] font-black tracking-tighter uppercase text-center"
                    >
                        Graphic
                    </motion.h1>
                </motion.div>

                <motion.div style={{ y: y2 }} className="relative z-20" suppressHydrationWarning>
                    <motion.h1
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[12vw] leading-[0.85] font-black tracking-tighter uppercase text-center text-swiss-red"
                    >
                        Realism
                    </motion.h1>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 flex flex-col items-center gap-2 z-30"
            >
                <span className="text-xs font-bold tracking-widest uppercase text-swiss-black">Scroll</span>
                <div className="w-[1px] h-12 bg-swiss-black" />
            </motion.div>
        </section>
    );
}
