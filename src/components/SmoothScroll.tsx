"use client";

import { useEffect, useState, createContext, useContext } from "react";
import Lenis from "lenis";

const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    const [lenis, setLenis] = useState<Lenis | null>(null);

    useEffect(() => {
        const lenisInstance = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
        });

        setLenis(lenisInstance);

        function raf(time: number) {
            lenisInstance.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Magnetic Scroll Logic
        let scrollTimeout: NodeJS.Timeout;

        const handleScroll = () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                // Check if we are near a section top
                const sections = document.querySelectorAll<HTMLElement>("section, #work, footer");
                const scrollY = window.scrollY;
                const viewportHeight = window.innerHeight;

                let closestSection: HTMLElement | null = null;
                let minDistance = Infinity;

                sections.forEach((section) => {
                    const offsetTop = section.offsetTop;
                    // Calculate distance from top of viewport to top of section
                    const distance = Math.abs(scrollY - offsetTop);

                    if (distance < minDistance) {
                        minDistance = distance;
                        closestSection = section;
                    }
                });

                // If we are within a reasonable "magnetic field" (e.g., 15% of viewport height)
                // and not already perfectly aligned (tolerance of 2px)
                const threshold = viewportHeight * 0.15;

                if (closestSection && minDistance < threshold && minDistance > 2) {
                    // Smoothly scroll to the section top using Lenis
                    lenisInstance.scrollTo(closestSection, {
                        lock: true, // Prevent user interaction during snap? Maybe too aggressive. Let's try false first.
                        duration: 1.5,
                        easing: (t) => 1 === t ? 1 : 1 - Math.pow(2, -10 * t), // Exponential easing
                    });
                }

            }, 150); // Debounce time - wait 150ms after scroll stops
        };

        // Lenis emits 'scroll' event
        lenisInstance.on('scroll', handleScroll);

        return () => {
            lenisInstance.destroy();
            setLenis(null);
            clearTimeout(scrollTimeout);
        };
    }, []);

    return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
