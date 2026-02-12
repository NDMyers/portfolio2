"use client";

import { useEffect, useState, createContext, useContext, useRef } from "react";
import Lenis from "lenis";

interface LenisContextType {
    lenis: Lenis | null;
    scrollTo: (target: string | number | HTMLElement, options?: any) => void;
}

const LenisContext = createContext<LenisContextType>({
    lenis: null,
    scrollTo: () => { },
});

export const useLenis = () => useContext(LenisContext);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
    const [lenis, setLenis] = useState<Lenis | null>(null);
    const isProgrammaticScroll = useRef(false);

    const scrollTo = (target: string | number | HTMLElement, options?: any) => {
        if (!lenis) return;

        isProgrammaticScroll.current = true;
        lenis.scrollTo(target, {
            ...options,
            onComplete: (lenis: any) => {
                isProgrammaticScroll.current = false;
                if (options?.onComplete) options.onComplete(lenis);
            },
        });
    };

    useEffect(() => {
        const lenisInstance = new Lenis({
            duration: 0.9,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 0.78,
            touchMultiplier: 0.9,
        });

        const sectionSelector = "[data-scroll-section]";
        const snapCooldownMs = 360;
        const snapDuration = 0.58;
        const snapPauseMs = 0;
        const baseWheelMultiplier = 0.78;
        const upwardWheelMultiplier = 1;
        const resistanceWheelMultiplier = 0.62;
        const fastScrollVelocityThreshold = 0.14;
        let sectionStarts: number[] = [];
        let isSnapping = false;
        let lastSnapAt = 0;
        let lastScroll = 0;
        let pauseTimeout: number | null = null;
        let fallbackReleaseTimeout: number | null = null;

        const refreshSectionStarts = () => {
            sectionStarts = Array.from(document.querySelectorAll<HTMLElement>(sectionSelector))
                .map((section) => Math.round(section.getBoundingClientRect().top + window.scrollY))
                .sort((a, b) => a - b);
            lastScroll = window.scrollY;
        };

        const getResistanceZonePx = () => {
            const basedOnViewport = window.innerHeight * 0.22;
            return Math.max(120, Math.min(240, basedOnViewport));
        };

        const getSnapZonePx = () => {
            const basedOnViewport = window.innerHeight * 0.11;
            return Math.max(56, Math.min(132, basedOnViewport));
        };

        refreshSectionStarts();
        window.addEventListener("resize", refreshSectionStarts);
        window.addEventListener("load", refreshSectionStarts);

        const releaseSnap = () => {
            if (pauseTimeout !== null) {
                window.clearTimeout(pauseTimeout);
                pauseTimeout = null;
            }
            if (fallbackReleaseTimeout !== null) {
                window.clearTimeout(fallbackReleaseTimeout);
                fallbackReleaseTimeout = null;
            }

            lenisInstance.start();
            lenisInstance.options.wheelMultiplier = baseWheelMultiplier;
            isSnapping = false;
        };

        const snapToSection = (target: number) => {
            isSnapping = true;
            lastSnapAt = Date.now();
            lenisInstance.options.wheelMultiplier = baseWheelMultiplier;

            lenisInstance.scrollTo(target, {
                duration: snapDuration,
                lock: true,
                force: true,
                onComplete: () => {
                    lenisInstance.stop();
                    pauseTimeout = window.setTimeout(releaseSnap, snapPauseMs);
                },
            });

            fallbackReleaseTimeout = window.setTimeout(releaseSnap, snapDuration * 1000 + snapPauseMs + 220);
        };

        lenisInstance.on("scroll", ({ scroll, velocity, direction }) => {
            const previousScroll = lastScroll;
            lastScroll = scroll;

            if (sectionStarts.length < 2) return;
            if (isSnapping || isProgrammaticScroll.current) return;

            if (direction < 0) {
                lenisInstance.options.wheelMultiplier = upwardWheelMultiplier;
                return;
            }

            const nextStart = sectionStarts.find((start) => start > scroll + 1);
            if (!nextStart) return;

            const distanceToNext = nextStart - scroll;
            const resistanceZonePx = getResistanceZonePx();
            const snapZonePx = getSnapZonePx();
            const inResistanceZone = direction > 0 && distanceToNext <= resistanceZonePx;

            lenisInstance.options.wheelMultiplier = inResistanceZone ? resistanceWheelMultiplier : baseWheelMultiplier;

            if (direction <= 0) return;
            if (Math.abs(velocity) < 0.03) return;
            if (Date.now() - lastSnapAt < snapCooldownMs) return;

            const crossedSectionStart = sectionStarts.find(
                (start) => start > previousScroll + 1 && start <= scroll + 1
            );

            if (crossedSectionStart && Math.abs(velocity) >= fastScrollVelocityThreshold) {
                snapToSection(crossedSectionStart);
                return;
            }

            if (distanceToNext <= snapZonePx) {
                snapToSection(nextStart);
            }
        });

        setLenis(lenisInstance);

        function raf(time: number) {
            lenisInstance.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            window.removeEventListener("resize", refreshSectionStarts);
            window.removeEventListener("load", refreshSectionStarts);
            releaseSnap();
            lenisInstance.options.wheelMultiplier = baseWheelMultiplier;
            lenisInstance.destroy();
            setLenis(null);
        };
    }, []);

    return <LenisContext.Provider value={{ lenis, scrollTo }}>{children}</LenisContext.Provider>;
}
