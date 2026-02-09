import React from "react";

export const SwissGrid = ({ className }: { className?: string }) => (
    <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <defs>
            <pattern
                id="grid-pattern"
                x="0"
                y="0"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
            >
                <path
                    d="M10 0V20 M0 10H20"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.5"
                />
            </pattern>
        </defs>
        <rect width="200" height="200" fill="url(#grid-pattern)" />
    </svg>
);

export const ConcentricArcs = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="2" />
        <path
            d="M100 100 L100 20 A80 80 0 0 1 180 100 Z"
            fill="currentColor"
            opacity="0.2"
        />
        <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="8" />
        <circle cx="100" cy="100" r="30" stroke="currentColor" strokeWidth="15" />
        <path d="M100 100 L100 100 A10 10 0 0 1 100 100" fill="currentColor" />
    </svg>
);

export const HalftoneWave = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 200 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        {Array.from({ length: 10 }).map((_, row) =>
            Array.from({ length: 20 }).map((_, col) => {
                const x = col * 10 + 5;
                const y = row * 10 + 5;
                // CREATE A WAVE EFFECT BY VARYING RADIUS BASED ON SINE OF X
                const radius = (Math.abs(Math.sin(x / 30) * 4) + 1).toFixed(3);
                return (
                    <circle
                        key={`${row}-${col}`}
                        cx={x}
                        cy={y}
                        r={radius}
                        fill="currentColor"
                    />
                );
            })
        )}
    </svg>
);

export const TypographyFragment = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 100 100"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        {/* Abstract representation of a cropped 'g' or 'a' */}
        <path d="M50 0 C77.6142 0 100 22.3858 100 50 H70 C70 38.9543 61.0457 30 50 30 C38.9543 30 30 38.9543 30 50 C30 61.0457 38.9543 70 50 70 V100 C22.3858 100 0 77.6142 0 50 C0 22.3858 22.3858 0 50 0 Z" />
        <rect x="60" y="60" width="40" height="40" />
    </svg>
);

export const Cross = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
        <rect x="35" y="0" width="30" height="100" />
        <rect x="0" y="35" width="100" height="30" />
    </svg>
);
