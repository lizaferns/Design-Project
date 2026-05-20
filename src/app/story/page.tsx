import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function StoryPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#0f0f0f]">
      <Navbar />

      <section className="pt-40 pb-20 px-6 max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-serif tracking-tighter uppercase mb-6">
          Our Story
        </h1>
        <div className="w-16 h-[1px] bg-accent mx-auto mb-12" />
        
        <div className="prose prose-zinc dark:prose-invert mx-auto text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 font-light space-y-8">
          <p>
            It all started in the year <strong className="text-accent font-serif text-2xl italic">2025</strong>. 
            At a time when mass production was at its peak, our founders envisioned a return to the 
            pinnacle of artisanal craftsmanship. étoile was born not just as a brand, but as a commitment 
            to timeless elegance and meticulous detail.
          </p>
          <p>
            In a small, sunlit studio, we crafted our very first collection. Each piece was designed 
            with the belief that jewelry should be more than an accessory—it should be an heirlooms, 
            a memory, and an expression of one's deepest radiance. Our dedication to ethically sourced 
            materials and sustainable practices has been at our core from day one.
          </p>
          <p>
            Today, étoile stands as a beacon of luxury and authenticity. We continue to blend 
            traditional techniques with avant-garde design, creating pieces that resonate with the 
            modern individual while honoring the legacy of classic jewelry making.
          </p>
        </div>
      </section>

      <section className="relative h-[60vh] w-full mt-10">
        <Image 
          src="/hero.png" 
          alt="Artisanal Jewelry Craftsmanship" 
          fill 
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h2 className="text-3xl md:text-5xl font-serif text-white italic tracking-widest text-center px-4">
            "Every facet tells a story of passion."
          </h2>
        </div>
      </section>

      {/* Footer Minimal */}
      <footer className="py-20 px-6 border-t border-zinc-100 dark:border-zinc-800 text-[10px] text-center text-zinc-400 uppercase tracking-widest bg-white dark:bg-[#0f0f0f]">
        &copy; 2026 étoile Jewellery. All Rights Reserved.
      </footer>
    </main>
  );
}
