import { ShoppingCart } from "lucide-react";
import productPomade from "@/assets/product-pomade.jpg";
import productBeardOil from "@/assets/product-beard-oil.jpg";
import productShavingCream from "@/assets/product-shaving-cream.jpg";

const products = [
  { image: productPomade, name: "Premium Hair Pomade", price: "$24.99" },
  { image: productBeardOil, name: "Beard Oil", price: "$19.99" },
  { image: productShavingCream, name: "Shaving Cream", price: "$14.99" },
];

const Products = () => {
  return (
    <section id="shop" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Premium Products</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Our Shop</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {products.map((p) => (
            <div key={p.name} className="group bg-card rounded-2xl border border-border overflow-hidden hover-card-effect">
              <div className="aspect-square overflow-hidden bg-secondary">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  width={512}
                  height={512}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-serif font-bold text-foreground text-lg">{p.name}</h3>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xl font-bold text-primary">{p.price}</span>
                  <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
