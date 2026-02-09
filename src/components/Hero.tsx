"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);
    const rotate = useTransform(scrollY, [0, 500], [0, 45]);
    const scale = useTransform(scrollY, [0, 500], [1, 1.2]);

    return (
        <section id="home" className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center items-center pt-20">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-10 pointer-events-none">
                {Array.from({ length: 36 }).map((_, i) => (
                    <div key={i} className="border-[0.5px] border-swiss-black/50" />
                ))}
            </div>

            {/* Main Typography */}
            <div className="z-10 flex flex-col items-center justify-center mix-blend-difference text-swiss-black pointer-events-none">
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

                <motion.div style={{ y: y2 }} className="relative z-20">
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

            {/* Geometric Shapes */}
            <motion.div
                style={{ y: y2, scale }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, delay: 0.2, ease: "circOut" }}
                className="absolute bottom-10 left-10 w-32 h-32 bg-swiss-blue rounded-full mix-blend-multiply opacity-80"
            />
            <motion.div
                style={{ y: y1, rotate }}
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="absolute top-20 right-20 w-48 h-48 bg-swiss-red mix-blend-multiply opacity-80"
            />
            <motion.div
                style={{ y: y1 }}
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute top-1/2 left-20 w-8 h-64 bg-black"
            />

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 flex flex-col items-center gap-2"
            >
                <span className="text-xs font-bold tracking-widest uppercase">Scroll</span>
                <div className="w-[1px] h-12 bg-swiss-black" />
            </motion.div>
        </section>
    );
}
