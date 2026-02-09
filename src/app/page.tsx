import Hero from "@/components/Hero";
import GalleryGrid from "@/components/GalleryGrid";
import TypographySection from "@/components/TypographySection";

export default function Home() {
    return (
        <main className="min-h-screen">
            <Hero />
            <div id="work" className="bg-swiss-cream pb-20">
                <div className="container mx-auto px-4 py-20">
                    <h2 className="text-xl font-bold uppercase tracking-widest mb-10 border-b border-black pb-4">Selected Works</h2>
                    <GalleryGrid />
                </div>
            </div>
            <TypographySection />

            <footer id="contact" className="bg-swiss-black text-swiss-cream py-10 text-center">
                <p className="text-sm uppercase tracking-widest opacity-60">© 2024 Graphic Realism Project</p>
            </footer>
        </main>
    );
}
