"use client";

import { motion } from "framer-motion";

const items = [
    { id: 1, title: "Form", color: "bg-swiss-red", span: "col-span-1 md:col-span-2 row-span-2" },
    { id: 2, title: "Function", color: "bg-swiss-blue", span: "col-span-1 row-span-1" },
    { id: 3, title: "Grid", color: "bg-black", span: "col-span-1 md:col-span-1 row-span-1" },
    { id: 4, title: "Type", color: "bg-gray-200", text: "text-black", span: "col-span-2 row-span-1" },
    { id: 5, title: "Space", color: "bg-swiss-red", span: "col-span-1 row-span-1" },
    { id: 6, title: "Structure", color: "bg-swiss-blue", span: "col-span-1 row-span-2" },
];

export default function GalleryGrid() {
    return (
        <section className="py-20 px-4 md:px-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
                {items.map((item, i) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
                        whileHover={{ scale: 0.95, rotate: Math.random() * 2 - 1 }}
                        className={`relative p-8 flex flex-col justify-between ${item.color} ${item.span} group overflow-hidden cursor-pointer`}
                    >
                        <h3 className={`text-4xl font-bold tracking-tighter uppercase ${item.text || "text-swiss-cream"} z-10`}>
                            {item.title}
                        </h3>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute top-4 right-4">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={item.text || "text-swiss-cream"}>
                                <path d="M7 17L17 7M17 7H7M17 7V17" />
                            </svg>
                        </div>

                        {/* Geometric Decoration */}
                        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full" />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
