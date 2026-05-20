import Navbar from "@/components/Navbar";
import ProductGrid from "@/components/ProductGrid";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#0f0f0f]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero.png"
            alt="Luxury Jewelry Hero"
            fill
            className="object-cover scale-105 animate-slow-zoom"
            priority
          />
          <div className="absolute inset-0 bg-black/30 dark:bg-black/50" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <span className="text-white/80 uppercase tracking-[0.4em] text-xs mb-6 block animate-fade-in-up">
            The Essence of Radiance
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 tracking-tighter leading-tight animate-fade-in-up delay-100">
            Timeless Elegance, <br />
            <span className="italic">Redefined.</span>
          </h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up delay-200">
            <button className="bg-white text-black px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-accent hover:text-white transition-all duration-300 w-full sm:w-auto">
              Shop Collection
            </button>
            <Link href="/story" className="border border-white text-white px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-white hover:text-black transition-all duration-300 w-full sm:w-auto backdrop-blur-sm inline-block text-center">
              Our Story
            </Link>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-bounce opacity-50">
          <div className="w-[1px] h-12 bg-white" />
        </div>
      </section>

      {/* Featured Products */}
      <ProductGrid />

      {/* Brand Ethos */}
      <section className="bg-zinc-50 dark:bg-zinc-900 py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-serif mb-8 italic">"Craftsmanship that speaks through every facet."</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-lg font-light">
            At étoile, we believe that every piece of jewelry tells a story. Our artisans blend traditional techniques with modern design to create pieces that are as unique as the individuals who wear them. 
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-zinc-100 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-serif tracking-tighter mb-6 block">étoile</span>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Exquisite jewelry for those who appreciate the finer things in life.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Collections</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-accent transition-colors">The Diamond Series</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Ethereal Gold</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Silver Luminescence</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><a href="#" className="hover:text-accent transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Jewelry Care</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-zinc-500 mb-6">Join our mailing list for exclusive previews.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-transparent border-b border-zinc-300 dark:border-zinc-700 py-2 text-xs w-full focus:outline-none focus:border-accent transition-colors"
              />
              <button className="ml-4 text-xs uppercase tracking-widest font-bold hover:text-accent transition-colors">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-zinc-100 dark:border-zinc-800 flex flex-col md:row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-zinc-400">
          <span>&copy; 2026 étoile Jewellery. All Rights Reserved.</span>
          <div className="flex gap-8">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
