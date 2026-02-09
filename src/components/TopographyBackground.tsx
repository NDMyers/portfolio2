"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ConcentricArcs, HalftoneWave } from "./HeroShapes";

/**
 * TopographyBackground Component
 * Renders animated elevation lines for a "Graphic Realism" aesthetic.
 * Now also includes dispersed geometric shapes (Arcs, Halftones) moved from the Hero section.
 */
export default function TopographyBackground() {
    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const rotate = useTransform(scrollYProgress, [0, 1], [0, 20]);

    // Generate a set of path strings for topography lines
    const paths = [
        "M-100,200 Q150,50 400,200 T900,150 T1400,300",
        "M-100,500 Q200,350 450,500 T950,450 T1450,600",
        "M-100,800 Q250,650 500,800 T1000,750 T1500,900",
        "M200,-100 Q50,150 200,400 T150,900 T300,1400",
        "M600,-100 Q450,150 600,400 T550,900 T700,1400",
        "M1000,-100 Q850,150 1000,400 T950,900 T1100,1400",
        // Additional nested contour lines
        "M300,300 C400,100 600,100 700,300 S1000,500 1100,300",
        "M320,320 C420,120 620,120 720,320 S1020,520 1120,320",
        "M340,340 C440,140 640,140 740,340 S1040,540 1140,340",
    ];

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
            {/* Added Shapes from Hero Section */}
            <motion.div
                style={{ y, rotate }}
                className="absolute top-20 right-[-10%] w-[600px] h-[600px] text-swiss-blue opacity-10 z-0"
                suppressHydrationWarning
            >
                <ConcentricArcs className="w-full h-full" />
            </motion.div>

            <motion.div
                style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
                className="absolute bottom-20 left-[-5%] w-[400px] text-swiss-red opacity-10 mix-blend-multiply z-0"
                suppressHydrationWarning
            >
                <HalftoneWave className="w-full h-full" />
            </motion.div>

            <motion.svg
                viewBox="0 0 1400 1000"
                className="w-[120%] h-[120%] -left-[10%] -top-[10%] relative"
                initial={{ rotate: 0 }}
                animate={{
                    rotate: [0, 2, 0, -2, 0],
                    x: [0, 20, 0, -20, 0],
                    y: [0, -20, 0, 20, 0]
                }}
                transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear"
                }}
            >
                {paths.map((d, i) => (
                    <motion.path
                        key={i}
                        d={d}
                        stroke="currentColor"
                        strokeWidth="1"
                        fill="transparent"
                        className="text-swiss-red/30"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{
                            duration: 3,
                            delay: i * 0.2,
                            ease: "easeInOut"
                        }}
                    />
                ))}

                {/* Secondary drift layer */}
                <motion.g
                    animate={{
                        x: [0, -30, 0],
                        y: [0, 30, 0],
                        scale: [1, 1.05, 1]
                    }}
                    transition={{
                        duration: 60,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                >
                    {paths.slice(0, 4).map((d, i) => (
                        <path
                            key={`layer2-${i}`}
                            d={d}
                            stroke="currentColor"
                            strokeWidth="0.5"
                            fill="transparent"
                            className="text-swiss-black/10"
                            transform={`translate(${50 + i * 20}, ${50 + i * 20})`}
                        />
                    ))}
                </motion.g>
            </motion.svg>
        </div>
    );
}
