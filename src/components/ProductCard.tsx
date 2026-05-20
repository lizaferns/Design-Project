"use client";

import Image from "next/image";
import { Plus, Check } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

interface ProductCardProps {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
}

export default function ProductCard({ id, name, price, image, category }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({ id, name, price, image, category });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="group relative flex flex-col gap-4">
      <Link href={`/products/${id}`} className="relative aspect-[4/5] overflow-hidden bg-zinc-100 dark:bg-zinc-900 rounded-sm block">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        
        <button 
          onClick={handleAddToCart}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white dark:bg-zinc-900 text-foreground py-3 px-6 text-xs uppercase tracking-widest font-semibold opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 flex items-center gap-2 hover:bg-accent hover:text-accent-foreground z-10"
        >
          {added ? <Check size={14} /> : <Plus size={14} />}
          {added ? "Added" : "Add to Bag"}
        </button>
      </Link>

      <div className="flex flex-col items-center text-center gap-1">
        <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-medium">
          {category}
        </span>
        <Link href={`/products/${id}`}>
          <h3 className="text-sm font-serif tracking-tight text-foreground group-hover:text-accent transition-colors uppercase">
            {name}
          </h3>
        </Link>
        <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {price}
        </p>
      </div>
    </div>
  );
}
