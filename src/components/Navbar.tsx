"use client";

import Link from "next/link";
import { ShoppingBag, Search, Menu, User } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 dark:bg-black/80 backdrop-blur-md py-4 border-b border-zinc-200 dark:border-zinc-800"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-6 lg:flex-1">
          <button className="lg:hidden text-foreground">
            <Menu size={20} />
          </button>
          <div className="hidden lg:flex items-center gap-8 text-sm uppercase tracking-widest font-medium">
            <Link href="/" className="hover:text-accent transition-colors">Shop</Link>
            <Link href="/" className="hover:text-accent transition-colors">Collections</Link>
            <Link href="/story" className="hover:text-accent transition-colors">About</Link>
          </div>
        </div>

        <Link href="/" className="text-3xl font-serif tracking-tighter text-foreground hover:opacity-80 transition-opacity">
          étoile
        </Link>

        <div className="flex items-center justify-end gap-5 lg:flex-1">
          <button className="text-foreground hover:text-accent transition-colors">
            <Search size={20} />
          </button>
          <Link href="/account" className="text-foreground hover:text-accent transition-colors hidden sm:block">
            <User size={20} />
          </Link>
          <Link href="/cart" className="text-foreground hover:text-accent transition-colors relative">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
