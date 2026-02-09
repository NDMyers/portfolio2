import Hero from "@/components/Hero";
import GalleryGrid from "@/components/GalleryGrid";
import TypographySection from "@/components/TypographySection";
import TopographyBackground from "@/components/TopographyBackground";
import SpotifyEmbed from "@/components/SpotifyEmbed";

export default function Home() {
    return (
        <main className="min-h-screen">
            <Hero />
            <div id="work" className="bg-swiss-cream pb-16 md:pb-20 relative overflow-hidden">
                <TopographyBackground />
                <div className="container mx-auto px-4 sm:px-6 md:px-8 pt-10 pb-16 md:pb-20 relative z-10">
                    <h2 className="relative text-xl font-bold uppercase tracking-widest mb-12 border-b border-black pb-4 flex justify-between items-end">
                        <span>Selected Works</span>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute -right-4 top-7" style={{ transform: 'scaleY(-1)' }}>
                            <path d="M24 0V24H0" stroke="currentColor" strokeWidth="2" />
                        </svg>
                    </h2>
                    <GalleryGrid />
                </div>
            </div>
            <TypographySection />

            <footer id="contact" className="bg-swiss-black text-swiss-cream py-12 md:py-16 px-4 text-center">
                <SpotifyEmbed />
                <p className="text-sm uppercase tracking-widest opacity-60">© 2024 Graphic Realism Project</p>
            </footer>
        </main>
    );
}
