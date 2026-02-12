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
                        Contact Contact Contact
                    </h2>
                </motion.div>

                <div className="w-full h-px bg-swiss-cream/30" />

                <motion.div style={{ x: x2 }} className="whitespace-nowrap">
                    <h2 className="font-black leading-none uppercase tracking-tighter text-swiss-black opacity-80" style={{ fontSize: 'clamp(1.75rem, 12vw, 15vw)', WebkitTextStroke: "3px #F1FAEE", paintOrder: "stroke fill" }}>
                        CONTACT CONTACT CONTACT
                    </h2>
                </motion.div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto mt-24 md:mt-32 px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-12">
                <a
                    href="mailto:ndm81001@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex flex-col items-center text-center md:items-start md:text-left pt-6 border-t border-swiss-cream/20 hover:border-swiss-cream transition-all duration-500 scale-90 sm:scale-100 md:scale-100 w-fit mx-auto md:w-full md:mx-0"
                >
                    <div className="flex flex-row items-center justify-center md:justify-between w-full mb-2 md:mb-4 px-2 gap-3 md:gap-0">
                        <span className="text-[10px] font-mono tracking-[0.3em] opacity-40 group-hover:opacity-100 transition-opacity duration-500 text-center md:text-left whitespace-nowrap">
                            01 — DIRECT CONNECTION
                        </span>
                        <div className="opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="md:w-[18px] md:h-[18px]">
                                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
                            </svg>
                        </div>
                    </div>

                    <span className="block font-black tracking-tighter leading-none uppercase transition-colors duration-500 text-swiss-cream group-hover:text-swiss-red w-full" style={{ fontSize: 'clamp(2rem, 8vw, 4.5rem)' }}>
                        Email
                    </span>
                </a>

                <a
                    href="https://www.linkedin.com/in/nicholas-myers-b87244246/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex flex-col items-center text-center md:items-start md:text-left pt-6 border-t border-swiss-cream/20 hover:border-swiss-cream transition-all duration-500 scale-90 sm:scale-100 md:scale-100 w-fit mx-auto md:w-full md:mx-0"
                >
                    <div className="flex flex-row items-center justify-center md:justify-between w-full mb-2 md:mb-4 px-2 gap-3 md:gap-0">
                        <span className="text-[10px] font-mono tracking-[0.3em] opacity-40 group-hover:opacity-100 transition-opacity duration-500 text-center md:text-left whitespace-nowrap">
                            02 — PROFESSIONAL NETWORK
                        </span>
                        <div className="opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="md:w-[18px] md:h-[18px]">
                                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
                            </svg>
                        </div>
                    </div>

                    <span className="block font-black tracking-tighter leading-none uppercase transition-colors duration-500 text-swiss-cream group-hover:text-swiss-red w-full" style={{ fontSize: 'clamp(2rem, 8vw, 4.5rem)' }}>
                        LinkedIn
                    </span>
                </a>

                <a
                    href="/Nicholas_Myers_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex flex-col items-center text-center md:items-start md:text-left pt-6 border-t border-swiss-cream/20 hover:border-swiss-cream transition-all duration-500 scale-90 sm:scale-100 md:scale-100 w-fit mx-auto md:w-full md:mx-0"
                >
                    <div className="flex flex-row items-center justify-center md:justify-between w-full mb-2 md:mb-4 px-2 gap-3 md:gap-0">
                        <span className="text-[10px] font-mono tracking-[0.3em] opacity-40 group-hover:opacity-100 transition-opacity duration-500 text-center md:text-left whitespace-nowrap">
                            03 — FULL CREDENTIALS
                        </span>
                        <div className="opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="md:w-[18px] md:h-[18px]">
                                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
                            </svg>
                        </div>
                    </div>

                    <span className="block font-black tracking-tighter leading-none uppercase transition-colors duration-500 text-swiss-cream group-hover:text-swiss-red w-full" style={{ fontSize: 'clamp(2rem, 8vw, 4.5rem)' }}>
                        Resume
                    </span>
                </a>
            </div>
        </section>
    );
}
