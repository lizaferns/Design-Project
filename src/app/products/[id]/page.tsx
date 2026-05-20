"use client";

import Navbar from "@/components/Navbar";
import Image from "next/image";
import { Star, Truck, ShieldCheck, RefreshCw, ShoppingBag, Heart } from "lucide-react";
import { useState } from "react";

export default function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAdding, setIsAdding] = useState(false);

  const product = {
    name: "Aurelia Diamond Necklace",
    price: "₹2,04,500",
    category: "The Diamond Series",
    description: "The Aurelia Diamond Necklace is a masterpiece of light and form. Handcrafted in 18k yellow gold, it features a cascade of ethically sourced brilliant-cut diamonds that catch the light from every angle. A timeless piece designed for the most memorable occasions.",
    details: [
      "18k Solid Yellow Gold",
      "Total Diamond Weight: 2.5 Carats",
      "Diamond Color: F-G | Clarity: VS1",
      "Adjustable 16-18 inch chain",
      "Handcrafted in Italy"
    ],
    images: ["/hero.png", "/hero.png", "/hero.png"]
  };

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => setIsAdding(false), 2000);
  };

  return (
    <main className="min-h-screen bg-white dark:bg-[#0f0f0f]">
      <Navbar />

      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Image Gallery */}
          <div className="space-y-6">
            <div className="relative aspect-[4/5] bg-zinc-50 dark:bg-zinc-900 overflow-hidden rounded-sm group">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative aspect-square bg-zinc-50 dark:bg-zinc-900 overflow-hidden rounded-sm border-2 transition-colors ${
                    selectedImage === idx ? "border-accent" : "border-transparent"
                  }`}
                >
                  <Image src={img} alt={`${product.name} ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold mb-4 block">
                {product.category}
              </span>
              <h1 className="text-4xl font-serif mb-4 tracking-tight leading-tight uppercase">
                {product.name}
              </h1>
              <div className="flex items-center gap-4">
                <p className="text-2xl font-light text-zinc-900 dark:text-zinc-100">{product.price}</p>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-accent text-accent" />
                  ))}
                  <span className="text-[10px] text-zinc-400 uppercase tracking-widest ml-2">(12 Reviews)</span>
                </div>
              </div>
            </div>

            <div className="mb-10 space-y-6">
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                {product.description}
              </p>
              <ul className="space-y-3">
                {product.details.map((detail, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400 uppercase tracking-widest">
                    <div className="w-1 h-1 bg-accent rounded-full" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 mt-auto">
              <button 
                onClick={handleAddToCart}
                disabled={isAdding}
                className="flex-1 bg-foreground text-background py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-accent hover:text-accent-foreground transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50"
              >
                <ShoppingBag size={18} />
                {isAdding ? "Adding to Bag..." : "Add to Shopping Bag"}
              </button>
              <button className="p-5 border border-zinc-200 dark:border-zinc-800 hover:border-accent hover:text-accent transition-colors">
                <Heart size={20} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 grid grid-cols-3 gap-6 pt-12 border-t border-zinc-100 dark:border-zinc-800">
              <div className="flex flex-col items-center text-center gap-3">
                <Truck size={20} className="text-zinc-400" />
                <span className="text-[8px] uppercase tracking-widest font-bold">Free Express Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-3">
                <ShieldCheck size={20} className="text-zinc-400" />
                <span className="text-[8px] uppercase tracking-widest font-bold">2 Year Warranty</span>
              </div>
              <div className="flex flex-col items-center text-center gap-3">
                <RefreshCw size={20} className="text-zinc-400" />
                <span className="text-[8px] uppercase tracking-widest font-bold">30-Day Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Products */}
      <section className="bg-zinc-50 dark:bg-zinc-900/50 py-24 px-6 border-t border-zinc-100 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-serif mb-12 text-center uppercase tracking-tight">You May Also Like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Simple placeholder for related products */}
            {[1, 2, 3, 4].map((id) => (
              <div key={id} className="group cursor-pointer">
                <div className="aspect-[3/4] bg-zinc-200 dark:bg-zinc-800 mb-4 overflow-hidden rounded-sm">
                  <div className="w-full h-full bg-zinc-300 dark:bg-zinc-700 group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-[10px] uppercase tracking-widest font-bold mb-1">Lumina Ring {id}</h3>
                <p className="text-[10px] text-zinc-500 tracking-widest">₹85,000</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Minimal */}
      <footer className="py-20 px-6 border-t border-zinc-100 dark:border-zinc-800 text-[10px] text-center text-zinc-400 uppercase tracking-widest bg-white dark:bg-[#0f0f0f]">
        &copy; 2026 étoile Jewellery. All Rights Reserved.
      </footer>
    </main>
  );
}
