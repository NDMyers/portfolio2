"use client";

import { useMemo, useEffect, useState } from "react";

export default function InteractiveGrid() {
    const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 });

    useEffect(() => {
        setDimensions({
            width: window.innerWidth,
            height: window.innerHeight,
        });

        const handleResize = () => {
            setDimensions({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Generate grid lines
    const gridSpacing = 80; // spacing between lines
    const { verticalLines, horizontalLines } = useMemo(() => {
        const vLines = [];
        const hLines = [];

        // Vertical lines
        for (let x = 0; x <= dimensions.width; x += gridSpacing) {
            vLines.push({ x, y1: 0, y2: dimensions.height });
        }

        // Horizontal lines
        for (let y = 0; y <= dimensions.height; y += gridSpacing) {
            hLines.push({ y, x1: 0, x2: dimensions.width });
        }

        return { verticalLines: vLines, horizontalLines: hLines };
    }, [dimensions]);

    return (
        <div className="absolute inset-0 w-full h-full z-0">
            <svg
                width={dimensions.width}
                height={dimensions.height}
                className="absolute inset-0"
            >
                {/* Vertical lines */}
                {verticalLines.map((line, i) => (
                    <line
                        key={`v-${i}`}
                        x1={line.x}
                        y1={line.y1}
                        x2={line.x}
                        y2={line.y2}
                        stroke="rgba(17, 17, 17, 0.05)"
                        strokeWidth={0.5}
                    />
                ))}

                {/* Horizontal lines */}
                {horizontalLines.map((line, i) => (
                    <line
                        key={`h-${i}`}
                        x1={line.x1}
                        y1={line.y}
                        x2={line.x2}
                        y2={line.y}
                        stroke="rgba(17, 17, 17, 0.05)"
                        strokeWidth={0.5}
                    />
                ))}
            </svg>
        </div>
    );
}

