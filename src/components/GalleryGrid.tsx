"use client";

import { motion } from "framer-motion";
import { Github } from "lucide-react";

const items = [
    {
        id: 1,
        title: "Corpay",
        subtitle: "Software Engineer",
        rightMeta: "2024 - Current",
        description: [
            "Refactored infra: 96% faster reports",
            "Architected AI assistance and company MCP server",
            "Built dynamic cross-software (ERP) metadata sync infrastructure",
            "Automated data transfer APIs",
            "Engineered complex financial UI",
            "Stabilized AI image processing pipelines"
        ],
        color: "bg-swiss-red",
        github: "https://github.com/NicholasAccrualify"
    },
    {
        id: 2,
        title: "FoodFinder",
        subtitle: "PROJECT",
        description: [
            "Built radius-based restaurant randomizer",
            "Integrated Google Maps API for suggestions",
            "Responsive seamless navigation interface"
        ],
        color: "bg-swiss-blue",
        link: "https://foodfinder-ten.vercel.app/"
    },
    {
        id: 3,
        title: "UC DAVIS",
        subtitle: "B.S. Computer Science",
        rightMeta: "2019 - 2023",
        color: "bg-black",
        disableHover: true
    },
    { id: 4, title: "Type", color: "bg-gray-200", text: "text-black" },
    { id: 5, title: "Space", color: "bg-swiss-red" },
    { id: 6, title: "Structure", color: "bg-swiss-blue" },
];

export default function GalleryGrid() {
    const renderItem = (item: (typeof items)[number], i: number) => {
        const Component = item.link ? motion.a : motion.div;
        const linkProps = item.link ? { href: item.link, target: "_blank", rel: "noopener noreferrer" } : {};
        const shouldShowArrow = !item.github && !item.disableHover;
        const hoverRotation = ((item.id % 3) - 1) * 1.2;

        return (
            <Component
                // @ts-expect-error Dynamic component type is selected from link presence.
                key={item.id}
                {...linkProps}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
                whileHover={item.github || item.disableHover ? {} : { scale: 0.95, rotate: hoverRotation }}
                className={`relative w-full p-6 sm:p-8 flex flex-col justify-start ${item.color} ${item.className || ""} group overflow-hidden ${(item.github || item.disableHover) ? "" : "cursor-pointer"}`}
            >
                <div className="z-10 flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                        <h3 className={`text-2xl md:text-4xl font-bold tracking-tighter uppercase ${item.text || "text-swiss-cream"}`}>
                            {item.title}
                        </h3>
                        {item.github && (
                            <motion.a
                                href={item.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${item.text || "text-swiss-cream"} hover:text-white transition-colors`}
                                whileHover={{ scale: 1.2, rotate: 12 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <Github size={28} strokeWidth={2.5} />
                            </motion.a>
                        )}
                    </div>
                    {item.subtitle && (
                        <div className="flex items-baseline justify-between gap-4">
                            <span className={`text-sm md:text-base font-mono tracking-widest uppercase opacity-80 ${item.text || "text-swiss-cream"}`}>
                                {item.subtitle}
                            </span>
                            {item.rightMeta && (
                                <span className={`text-xs md:text-sm font-mono tracking-wider uppercase opacity-70 text-right ${item.text || "text-swiss-cream"}`}>
                                    {item.rightMeta}
                                </span>
                            )}
                        </div>
                    )}
                    {item.description && (
                        <ul className={`mt-4 space-y-3 text-xs md:text-sm font-medium leading-tight ${item.text || "text-swiss-cream"}`}>
                            {item.description.map((point, index) => (
                                <li key={index} className="flex gap-3 items-start">
                                    <span className="font-mono text-[10px] opacity-60 pt-0.5">
                                        {(index + 1).toString().padStart(2, '0')}
                                    </span>
                                    <span className="opacity-90">{point}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                {shouldShowArrow && (
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute top-4 right-4">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={item.text || "text-swiss-cream"}>
                            <path d="M7 17L17 7M17 7H7M17 7V17" />
                        </svg>
                    </div>
                )}

                {/* Geometric Decoration */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full" />
            </Component>
        );
    };

    const leftColumnItems = items.filter((_, index) => index % 2 === 0);
    const rightColumnItems = items.filter((_, index) => index % 2 === 1);

    return (
        <section className="pt-0 pb-20 px-4 md:px-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 gap-3 sm:gap-4 md:hidden">
                {items.map((item, i) => renderItem(item, i))}
            </div>
            <div className="hidden md:grid md:grid-cols-2 md:gap-4">
                <div className="flex flex-col gap-4">
                    {leftColumnItems.map((item, i) => renderItem(item, i * 2))}
                </div>
                <div className="flex flex-col gap-4">
                    {rightColumnItems.map((item, i) => renderItem(item, i * 2 + 1))}
                </div>
            </div>
        </section>
    );
}
