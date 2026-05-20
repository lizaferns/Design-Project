"use client";

import Navbar from "@/components/Navbar";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function CartPage() {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Aurelia Diamond Necklace",
      price: 204500,
      quantity: 1,
      image: "/hero.png",
      category: "The Diamond Series"
    },
    {
      id: 2,
      name: "Emerald Solitaire Ring",
      price: 158900,
      quantity: 1,
      image: "/ring.png",
      category: "Ethereal Gold"
    }
  ]);

  const updateQuantity = (id: number, delta: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <main className="min-h-screen bg-white dark:bg-[#0f0f0f]">
      <Navbar />

      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <h1 className="text-4xl font-serif mb-12 tracking-tight uppercase">Your Shopping Bag</h1>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-10">
              {items.map((item) => (
                <div key={item.id} className="flex gap-8 pb-10 border-b border-zinc-100 dark:border-zinc-800 group">
                  <div className="relative w-32 h-40 bg-zinc-50 dark:bg-zinc-900 overflow-hidden rounded-sm">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between mb-2">
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-accent font-bold mb-1 block">
                          {item.category}
                        </span>
                        <h3 className="text-sm font-serif uppercase tracking-tight">{item.name}</h3>
                      </div>
                      <p className="text-sm font-medium">₹{item.price.toLocaleString()}</p>
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center border border-zinc-200 dark:border-zinc-800 rounded-sm">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 hover:text-accent transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center text-xs font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 hover:text-accent transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-zinc-400 hover:text-red-500 transition-colors flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold"
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-zinc-50 dark:bg-zinc-900 p-10 rounded-sm sticky top-32">
                <h2 className="text-xs uppercase tracking-[0.2em] font-bold mb-10 border-b border-zinc-200 dark:border-zinc-800 pb-4">
                  Summary
                </h2>
                
                <div className="space-y-6 mb-10">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-500">Subtotal</span>
                    <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-500">Shipping</span>
                    <span className="text-accent uppercase tracking-widest text-[10px] font-bold">Complimentary</span>
                  </div>
                </div>

                <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6 flex justify-between items-center mb-10">
                  <span className="text-sm font-bold uppercase tracking-widest">Total</span>
                  <span className="text-2xl font-serif">₹{subtotal.toLocaleString()}</span>
                </div>

                <Link 
                  href="/checkout"
                  className="w-full bg-foreground text-background py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-accent hover:text-accent-foreground transition-all duration-300 flex items-center justify-center gap-3"
                >
                  Checkout Now
                  <ArrowRight size={16} />
                </Link>
                
                <div className="mt-8 space-y-4">
                  <p className="text-[10px] text-zinc-400 uppercase tracking-widest text-center">
                    Payment Options Available
                  </p>
                  <div className="flex justify-center gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
                    {/* Placeholder for payment icons */}
                    <div className="w-8 h-5 bg-zinc-300 dark:bg-zinc-700 rounded-sm" />
                    <div className="w-8 h-5 bg-zinc-300 dark:bg-zinc-700 rounded-sm" />
                    <div className="w-8 h-5 bg-zinc-300 dark:bg-zinc-700 rounded-sm" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-32 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-sm">
            <ShoppingBag size={48} className="mx-auto text-zinc-200 mb-6" />
            <h2 className="text-xl font-serif mb-4 italic">Your bag is empty.</h2>
            <p className="text-zinc-500 text-xs uppercase tracking-widest mb-10">
              Start your journey through our exquisite collections.
            </p>
            <Link 
              href="/"
              className="inline-block bg-foreground text-background px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            >
              Shop Collections
            </Link>
          </div>
        )}
      </div>

      {/* Footer Minimal */}
      <footer className="py-20 px-6 border-t border-zinc-100 dark:border-zinc-800 text-[10px] text-center text-zinc-400 uppercase tracking-widest">
        &copy; 2026 étoile Jewellery. All Rights Reserved.
      </footer>
    </main>
  );
}
