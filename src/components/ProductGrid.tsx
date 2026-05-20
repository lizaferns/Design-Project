import ProductCard from "./ProductCard";

const PRODUCTS = [
  // Necklaces
  { id: 1, name: "Aurelia Diamond Necklace", price: "₹2,45,000", image: "/hero.png", category: "Necklaces" },
  { id: 2, name: "Lumina Pearl Necklace", price: "₹1,20,000", image: "/hero.png", category: "Necklaces" },
  
  // Chains
  { id: 3, name: "Classic Gold Chain", price: "₹85,000", image: "/hero.png", category: "Chains" },
  { id: 4, name: "Herringbone Silver Chain", price: "₹35,000", image: "/hero.png", category: "Chains" },
  
  // Pendants
  { id: 5, name: "Sapphire Teardrop Pendant", price: "₹95,000", image: "/hero.png", category: "Pendants" },
  { id: 6, name: "Sunburst Diamond Pendant", price: "₹1,50,000", image: "/hero.png", category: "Pendants" },
  
  // Rings
  { id: 7, name: "Emerald Solitaire Ring", price: "₹1,89,000", image: "/ring.png", category: "Rings" },
  { id: 8, name: "Celestial Gold Band", price: "₹1,20,000", image: "/ring.png", category: "Rings" },
  
  // Bracelets
  { id: 9, name: "Eternity Diamond Bracelet", price: "₹3,10,000", image: "/ring.png", category: "Bracelets" },
  { id: 10, name: "Minimalist Silver Cuff", price: "₹45,000", image: "/ring.png", category: "Bracelets" },
];

const CATEGORIES = ["Necklaces", "Chains", "Pendants", "Rings", "Bracelets"];

export default function ProductGrid() {
  return (
    <div className="py-24 px-6 max-w-7xl mx-auto space-y-32">
      {CATEGORIES.map((category) => (
        <section key={category} id={category.toLowerCase()} className="scroll-mt-32">
          <div className="flex flex-col items-center mb-16 text-center">
            <h2 className="text-3xl font-serif mb-4 tracking-tight uppercase">{category}</h2>
            <div className="w-12 h-[1px] bg-accent" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 justify-center">
            {PRODUCTS.filter(p => p.category === category).map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
