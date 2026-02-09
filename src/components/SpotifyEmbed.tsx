"use client";

import { motion } from "framer-motion";

interface SpotifyEmbedProps {
    /** Spotify playlist/track/album URI (the ID portion of the URL) */
    playlistId?: string;
}

/**
 * A stylistically cohesive Spotify embed player
 * following the Swiss Style / Graphic Realism design system.
 */
export default function SpotifyEmbed({
    playlistId = "3mAE6Gc7w92GBgqxglgqDe"
}: SpotifyEmbedProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full max-w-2xl mx-auto mb-10"
        >
            {/* Geometric container with Swiss Style accents */}
            <div className="relative group">
                {/* Corner accents */}
                <div className="absolute -top-1 -left-1 w-4 h-4 border-l-2 border-t-2 border-swiss-red" />
                <div className="absolute -top-1 -right-1 w-4 h-4 border-r-2 border-t-2 border-swiss-red" />
                <div className="absolute -bottom-1 -left-1 w-4 h-4 border-l-2 border-b-2 border-swiss-red" />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 border-r-2 border-b-2 border-swiss-red" />

                {/* Label */}
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-2 h-2 bg-swiss-red rounded-full animate-pulse" />
                    <span className="text-xs uppercase tracking-[0.3em] text-swiss-cream/60 font-medium">
                        Now Playing
                    </span>
                </div>

                {/* Spotify Embed */}
                <div className="bg-swiss-black/50 backdrop-blur-sm rounded-xl overflow-hidden border border-swiss-cream/10">
                    <iframe
                        data-testid="spotify-embed"
                        style={{ borderRadius: "12px" }}
                        src={`https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator&theme=0`}
                        width="100%"
                        height="152"
                        frameBorder="0"
                        allowFullScreen
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                        title="Spotify Playlist"
                    />
                </div>
            </div>
        </motion.div>
    );
}
