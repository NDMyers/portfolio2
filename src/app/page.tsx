import Hero from "@/components/Hero";
import GalleryGrid from "@/components/GalleryGrid";
import TypographySection from "@/components/TypographySection";
import TopographyBackground from "@/components/TopographyBackground";
import SpotifyEmbed from "@/components/SpotifyEmbed";


export default function Home() {
    return (
        <main className="min-h-screen">
            <Hero />
            <div id="work" data-scroll-section className="bg-swiss-cream pb-16 md:pb-20 relative overflow-hidden">
                <TopographyBackground />
                <div className="container mx-auto px-4 sm:px-6 md:px-8 pt-10 pb-16 md:pb-20 relative z-10">
                    <h2 className="relative text-xl font-bold uppercase tracking-widest mb-12 border-b border-black pb-4 flex justify-between items-end">
                        <span>Selected Works</span>
                    </h2>
                    <GalleryGrid />
                </div>
            </div>

            {/* Unified Dark Sections Container with Shared Topography */}
            <div className="relative bg-swiss-black overflow-hidden">

                <TypographySection />

                <footer id="contact" data-scroll-section className="relative text-swiss-cream pb-2 md:pb-8 px-4 text-center">
                    <div className="relative z-10">
                        <SpotifyEmbed />
                        <p className="text-xs md:text-sm uppercase tracking-widest opacity-60">© 2026 Designed and developed by Nick Myers</p>
                    </div>
                </footer>
            </div>
        </main>
    );
}
