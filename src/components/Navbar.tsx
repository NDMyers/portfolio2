"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { useLenis } from "@/components/SmoothScroll";

export default function Navbar() {
    const { scrollY } = useScroll();
    const lenis = useLenis();
    const [isVisible, setIsVisible] = useState(true);

    useMotionValueEvent(scrollY, "change", (latest) => {
        // Show navbar only when at the very top (or very close to it)
        const threshold = typeof window !== "undefined" ? window.innerHeight * 0.8 : 800;
        setIsVisible(latest < threshold);
    });

    const links = [
        { name: "Home", href: "#home" },
        { name: "Work", href: "#work" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <motion.header
            initial={{ y: 0, opacity: 1 }}
            animate={{
                y: isVisible ? 0 : -100,
                opacity: isVisible ? 1 : 0
            }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-10 py-6"
        >
            <Link href="/" className="z-50 mix-blend-difference text-swiss-black">
                <span className="text-xl font-black tracking-tighter uppercase">
                    G<span className="text-swiss-red">/</span>R
                </span>
            </Link>

            <nav className="flex items-center gap-8">
                {links.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        onClick={(e) => {
                            e.preventDefault();
                            lenis?.scrollTo(link.href);
                        }}
                        className="group relative hidden md:block"
                    >
                        <span className="text-sm font-bold uppercase tracking-widest text-swiss-black mix-blend-difference transition-colors duration-300">
                            {link.name}
                        </span>
                        <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-swiss-red scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                    </Link>
                ))}

                <button className="md:hidden flex flex-col gap-1.5 z-50 mix-blend-difference text-swiss-black min-w-[44px] min-h-[44px] items-center justify-center">
                    <div className="w-6 h-[2px] bg-current" />
                    <div className="w-6 h-[2px] bg-current" />
                </button>
            </nav>
        </motion.header>
    );
}
