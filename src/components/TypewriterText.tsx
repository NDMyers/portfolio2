"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function TypewriterText({ className }: { className?: string }) {
    const [text, setText] = useState("software engineer");
    const [isFinished, setIsFinished] = useState(false);
    const [isStarted, setIsStarted] = useState(false);

    useEffect(() => {
        let mounted = true;

        const typeRole = async (role: string) => {
            for (let i = 0; i <= role.length; i++) {
                if (!mounted) return;
                setText(role.substring(0, i));
                // Randomize typing speed slightly for realism
                await new Promise((r) => setTimeout(r, 50 + Math.random() * 30));
            }
        };

        const deleteRole = async (role: string) => {
            for (let i = role.length; i >= 0; i--) {
                if (!mounted) return;
                setText(role.substring(0, i));
                await new Promise((r) => setTimeout(r, 30));
            }
        };

        const runSequence = async () => {
            // Wait 1 second before showing the cursor (terminal line)
            await new Promise((r) => setTimeout(r, 1000));
            if (mounted) setIsStarted(true);

            // Wait another 1 second before starting the animation (deletion)
            await new Promise((r) => setTimeout(r, 1000));

            // Delete "software engineer"
            await deleteRole("software engineer");
            await new Promise((r) => setTimeout(r, 300));

            // Type "musician"
            await typeRole("musician");
            await new Promise((r) => setTimeout(r, 1500));

            // Delete "musician"
            await deleteRole("musician");
            await new Promise((r) => setTimeout(r, 300));

            // Type "pickleball player"
            await typeRole("pickleball player");
            await new Promise((r) => setTimeout(r, 1500));

            // Delete "pickleball player"
            await deleteRole("pickleball player");
            await new Promise((r) => setTimeout(r, 300));

            // Type "software engineer" (final)
            await typeRole("software engineer");

            // Allow cursor to blink for a moment before disappearing
            await new Promise((r) => setTimeout(r, 1000));

            if (mounted) setIsFinished(true);
        };

        runSequence();

        return () => {
            mounted = false;
        };
    }, []);

    return (
        <span className={className}>
            a {text}
            <motion.span
                animate={isStarted && !isFinished ? { opacity: [1, 0] } : { opacity: 0 }}
                transition={isStarted && !isFinished ? {
                    duration: 0.8,
                    repeat: Infinity,
                    ease: "linear",
                } : { duration: 0 }}
                className="inline-block w-[2px] h-[0.8em] bg-swiss-red ml-1 align-middle"
            />
        </span>
    );
}
