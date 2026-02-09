"use client";

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useLenis } from "@/components/SmoothScroll";

/**
 * Navbar component with a responsive navigation and a high-aesthetic mobile menu.
 * Adheres to Swiss International and Graphic Realism design principles.
 */
export default function Navbar() {
    const { scrollY } = useScroll();
    const lenis = useLenis();
    const [isVisible, setIsVisible] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        // Show navbar only when at the very top (or very close to it)
        const threshold = 20;
        // Don't hide navbar if menu is open
        if (!isMenuOpen) {
            setIsVisible(latest < threshold);
        }
    });

    // Lock scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            lenis?.stop();
            document.body.style.overflow = "hidden";
        } else {
            lenis?.start();
            document.body.style.overflow = "";
        }
    }, [isMenuOpen, lenis]);

    const links = [
        { name: "Home", href: "#home", number: "01" },
        { name: "Work", href: "#work", number: "02" },
        { name: "Contact", href: "#contact", number: "03" },
    ];

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const menuVariants = {
        closed: {
            clipPath: "inset(0% 0% 100% 0%)",
            transition: {
                duration: 0.6,
                ease: [0.76, 0, 0.24, 1] as any,
            }
        },
        open: {
            clipPath: "inset(0% 0% 0% 0%)",
            transition: {
                duration: 0.6,
                ease: [0.76, 0, 0.24, 1] as any,
            }
        }
    };

    const linkVariants = {
        initial: { y: 100, opacity: 0 },
        enter: (i: number) => ({
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: [0.76, 0, 0.24, 1] as any,
                delay: 0.2 + (i * 0.08),
            }
        }),
        exit: (i: number) => ({
            y: 50,
            opacity: 0,
            transition: {
                duration: 0.4,
                ease: [0.76, 0, 0.24, 1] as any,
                delay: i * 0.04,
            }
        })
    };

    return (
        <>
            <motion.header
                initial={{ y: 0, opacity: 1 }}
                animate={{
                    y: isVisible || isMenuOpen ? 0 : -100,
                    opacity: isVisible || isMenuOpen ? 1 : 0
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-0 left-0 right-0 z-100 flex items-center justify-between px-4 sm:px-6 md:px-10 py-6"
            >
                <Link
                    href="#home"
                    onClick={(e) => {
                        e.preventDefault();
                        setIsMenuOpen(false);
                        lenis?.scrollTo("#home");
                    }}
                    className="z-101 mix-blend-difference text-swiss-black"
                >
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

                    <button
                        onClick={toggleMenu}
                        className="md:hidden flex flex-col gap-1.5 z-101 mix-blend-difference text-swiss-black min-w-[44px] min-h-[44px] items-center justify-center focus:outline-none"
                    >
                        <motion.div
                            animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 4 : 0 }}
                            className="w-8 h-[2px] bg-current"
                        />
                        <motion.div
                            animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? -4 : 0 }}
                            className="w-8 h-[2px] bg-current"
                        />
                    </button>
                </nav>
            </motion.header>

            <AnimatePresence mode="wait">
                {isMenuOpen && (
                    <motion.div
                        variants={menuVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className="fixed inset-0 z-90 bg-swiss-cream flex flex-col justify-center px-6 sm:px-12 bg-grain"
                    >
                        {/* Glassmorphism Background Layer */}
                        <div className="absolute inset-0 bg-white/30 backdrop-blur-xl pointer-events-none" />

                        <div className="relative z-10 flex flex-col gap-8">
                            <div className="overflow-hidden">
                                <motion.p
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-xs font-bold uppercase tracking-[0.2em] text-swiss-black/40 mb-4"
                                >
                                    Navigation
                                </motion.p>
                            </div>

                            <div className="flex flex-col">
                                {links.map((link, i) => (
                                    <div key={link.name} className="overflow-hidden py-1 border-b border-swiss-black/5 last:border-0">
                                        <motion.div
                                            custom={i}
                                            variants={linkVariants}
                                            initial="initial"
                                            animate="enter"
                                            exit="exit"
                                        >
                                            <Link
                                                href={link.href}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setIsMenuOpen(false);
                                                    lenis?.scrollTo(link.href);
                                                }}
                                                className="flex items-baseline justify-between group py-4"
                                            >
                                                <span className="text-5xl sm:text-7xl font-black uppercase tracking-tighter text-swiss-black hover:text-swiss-red transition-colors duration-300">
                                                    {link.name}
                                                </span>
                                                <span className="text-sm font-mono font-bold text-swiss-red">
                                                    {link.number}
                                                </span>
                                            </Link>
                                        </motion.div>
                                    </div>
                                ))}
                            </div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                className="mt-12 flex flex-col gap-2"
                            >
                                <p className="text-[10px] font-bold uppercase tracking-widest text-swiss-black/30">Based in Berlin / Global</p>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-swiss-black/30">© 2026 Graphic Realism</p>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
