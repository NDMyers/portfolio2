"use client";

import { motion } from "framer-motion";

/**
 * ContactTopography Component
 * Renders animated organic contour lines for the contact footer section.
 * Swiss International style with subtle depth animation.
 */
export default function ContactTopography() {
    // Organic flowing contour paths inspired by topographic elevation maps
    const contourPaths = [
        // Primary contour shapes - outer rings
        "M-50,100 Q100,20 250,80 T500,60 T750,120 T1000,80 T1250,140 T1500,100",
        "M-50,180 Q80,100 220,160 T480,140 T720,200 T980,160 T1220,220 T1500,180",
        "M-50,260 Q120,180 280,240 T540,220 T800,280 T1060,240 T1320,300 T1500,260",

        // Nested inner contours - creating depth illusion
        "M100,300 Q200,240 350,280 T550,260 T750,320 T950,280 T1150,340 T1400,300",
        "M150,380 Q250,320 400,360 T600,340 T800,400 T1000,360 T1200,420 T1350,380",

        // Secondary floating contours
        "M200,450 Q300,390 450,430 T650,410 T850,470 T1050,430 T1250,490 T1400,450",
        "M-50,520 Q100,460 250,500 T500,480 T750,540 T1000,500 T1250,560 T1500,520",

        // Bottom layer contours
        "M50,600 Q150,540 300,580 T550,560 T800,620 T1050,580 T1300,640 T1450,600",
        "M-50,680 Q100,620 250,660 T500,640 T750,700 T1000,660 T1250,720 T1500,680",

        // Organic blob-like nested contours for focal points
        "M400,150 Q480,100 560,140 Q640,180 620,260 Q600,340 520,360 Q440,380 380,320 Q320,260 360,180 Q380,120 400,150",
        "M420,170 Q480,130 540,160 Q600,190 590,250 Q580,310 520,330 Q460,350 410,310 Q360,270 390,200 Q405,145 420,170",

        // Right side organic shape
        "M900,350 Q980,300 1060,340 Q1140,380 1120,460 Q1100,540 1020,560 Q940,580 880,520 Q820,460 860,380 Q880,320 900,350",
        "M920,370 Q980,330 1040,360 Q1100,390 1090,450 Q1080,510 1020,530 Q960,550 910,500 Q860,450 890,390 Q905,350 920,370",
    ];

    // Depth layers with varying opacity for visual hierarchy
    const depthLayers = [
        { paths: contourPaths.slice(0, 3), opacity: 0.08, strokeWidth: 1.5, delay: 0 },
        { paths: contourPaths.slice(3, 7), opacity: 0.12, strokeWidth: 1.2, delay: 0.5 },
        { paths: contourPaths.slice(7, 9), opacity: 0.06, strokeWidth: 1, delay: 1 },
        { paths: contourPaths.slice(9, 11), opacity: 0.15, strokeWidth: 1, delay: 1.5 },
        { paths: contourPaths.slice(11, 13), opacity: 0.10, strokeWidth: 0.8, delay: 2 },
    ];

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.svg
                viewBox="0 0 1400 750"
                className="w-[140%] h-[140%] -left-[20%] -top-[20%] absolute"
                preserveAspectRatio="xMidYMid slice"
                initial={{ rotate: 0, x: 0, y: 0 }}
                animate={{
                    rotate: [0, 0.5, 0, -0.5, 0],
                    x: [0, 15, 0, -15, 0],
                    y: [0, -10, 0, 10, 0],
                }}
                transition={{
                    duration: 60,
                    repeat: Infinity,
                    ease: "linear",
                }}
            >
                {depthLayers.map((layer, layerIndex) => (
                    <motion.g
                        key={`layer-${layerIndex}`}
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: layer.opacity,
                            x: [0, 8 * (layerIndex % 2 === 0 ? 1 : -1), 0],
                            y: [0, 5 * (layerIndex % 2 === 0 ? -1 : 1), 0],
                        }}
                        transition={{
                            opacity: { duration: 2, delay: layer.delay },
                            x: { duration: 45 + layerIndex * 10, repeat: Infinity, ease: "easeInOut" },
                            y: { duration: 40 + layerIndex * 8, repeat: Infinity, ease: "easeInOut" },
                        }}
                    >
                        {layer.paths.map((d, pathIndex) => (
                            <motion.path
                                key={`path-${layerIndex}-${pathIndex}`}
                                d={d}
                                stroke="var(--color-swiss-white)"
                                strokeWidth={layer.strokeWidth}
                                fill="transparent"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{
                                    duration: 4,
                                    delay: layer.delay + pathIndex * 0.15,
                                    ease: "easeOut",
                                }}
                            />
                        ))}
                    </motion.g>
                ))}

                {/* Additional subtle animated drift layer */}
                <motion.g
                    animate={{
                        x: [0, -20, 0, 20, 0],
                        y: [0, 12, 0, -12, 0],
                        scale: [1, 1.02, 1, 0.98, 1],
                    }}
                    transition={{
                        duration: 80,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    style={{ opacity: 0.05 }}
                >
                    {contourPaths.slice(0, 5).map((d, i) => (
                        <path
                            key={`drift-${i}`}
                            d={d}
                            stroke="var(--color-swiss-white)"
                            strokeWidth="0.5"
                            fill="transparent"
                            transform={`translate(${30 + i * 15}, ${40 + i * 20})`}
                        />
                    ))}
                </motion.g>
            </motion.svg>
        </div>
    );
}
