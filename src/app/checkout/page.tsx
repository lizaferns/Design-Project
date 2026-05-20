"use client";

import Navbar from "@/components/Navbar";
import { CreditCard, Truck, ShieldCheck, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#0f0f0f]">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16">
          {/* Left Column: Form */}
          <div className="flex-1">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-zinc-400 mb-8">
              <Link href="/" className="hover:text-accent transition-colors">Bag</Link>
              <ChevronRight size={10} />
              <span className="text-foreground font-bold">Checkout</span>
              <ChevronRight size={10} />
              <span>Confirmation</span>
            </div>

            <h1 className="text-4xl font-serif mb-12 tracking-tight">Checkout</h1>

            <form className="space-y-12">
              {/* Shipping Section */}
              <section>
                <div className="flex items-center gap-3 mb-8 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  <Truck size={20} className="text-accent" />
                  <h2 className="text-xs uppercase tracking-[0.2em] font-bold">Shipping Information</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 col-span-full">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Liza Doe"
                      className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-3 focus:outline-none focus:border-accent transition-colors text-sm"
                    />
                  </div>
                  <div className="space-y-2 col-span-full">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Shipping Address</label>
                    <input 
                      type="text" 
                      placeholder="123 Fashion Ave, Paris"
                      className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-3 focus:outline-none focus:border-accent transition-colors text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">PIN Code</label>
                    <input 
                      type="text" 
                      placeholder="75001"
                      className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-3 focus:outline-none focus:border-accent transition-colors text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Phone Number</label>
                    <input 
                      type="text" 
                      placeholder="+33 1 23 45 67 89"
                      className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-3 focus:outline-none focus:border-accent transition-colors text-sm"
                    />
                  </div>
                </div>
              </section>

              {/* Payment Section */}
              <section>
                <div className="flex items-center gap-3 mb-8 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  <CreditCard size={20} className="text-accent" />
                  <h2 className="text-xs uppercase tracking-[0.2em] font-bold">Payment Method</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 col-span-full">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Card Number</label>
                    <input 
                      type="text" 
                      placeholder="XXXX XXXX XXXX 1234"
                      className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-3 focus:outline-none focus:border-accent transition-colors text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Expiry Date</label>
                    <input 
                      type="text" 
                      placeholder="MM/YY"
                      className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-3 focus:outline-none focus:border-accent transition-colors text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">CVV</label>
                    <input 
                      type="password" 
                      placeholder="•••"
                      className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 py-3 focus:outline-none focus:border-accent transition-colors text-sm"
                    />
                  </div>
                </div>
              </section>

              <div className="pt-8">
                <button 
                  type="submit" 
                  className="w-full bg-foreground text-background py-5 uppercase tracking-[0.3em] text-xs font-bold hover:bg-accent hover:text-accent-foreground transition-all duration-300 flex items-center justify-center gap-3 group"
                >
                  <ShieldCheck size={18} className="group-hover:scale-110 transition-transform" />
                  Complete Secure Payment
                </button>
                <p className="text-[10px] text-zinc-400 text-center mt-4 uppercase tracking-widest">
                  Secure encrypted checkout. Your data is safe with étoile.
                </p>
              </div>
            </form>
          </div>

          {/* Right Column: Order Summary */}
          <div className="w-full md:w-[400px]">
            <div className="bg-zinc-50 dark:bg-zinc-900 p-10 rounded-sm sticky top-32">
              <h2 className="text-xs uppercase tracking-[0.2em] font-bold mb-10 border-b border-zinc-200 dark:border-zinc-800 pb-4">
                Order Summary
              </h2>
              
              <div className="space-y-6 mb-10">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500">Subtotal</span>
                  <span className="font-medium">₹24,500.00</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500">Shipping</span>
                  <span className="text-accent uppercase tracking-widest text-[10px] font-bold">Complementary</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-500">Estimated Tax</span>
                  <span className="font-medium">₹4,297.00</span>
                </div>
              </div>

              <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6 flex justify-between items-center mb-10">
                <span className="text-sm font-bold uppercase tracking-widest">Total</span>
                <span className="text-2xl font-serif">₹28,797.00</span>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4 p-4 border border-zinc-200 dark:border-zinc-800 rounded-sm group hover:border-accent transition-colors cursor-pointer">
                  <div className="w-12 h-16 bg-zinc-200 dark:bg-zinc-800 flex-shrink-0" />
                  <div className="flex flex-col justify-center gap-1">
                    <span className="text-xs font-bold uppercase tracking-tight">Aurelia Necklace</span>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Qty: 1</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Minimal */}
      <footer className="py-10 px-6 border-t border-zinc-100 dark:border-zinc-800 text-[10px] text-center text-zinc-400 uppercase tracking-widest">
        &copy; 2026 étoile Jewellery. All Rights Reserved.
      </footer>
    </main>
  );
}
