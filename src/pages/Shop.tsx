import { ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { getProducts } from "@/services/shopService";
import { Product } from "@/services/mockData";

const Shop = () => {
  const { items, itemCount, total, isCartEnabled, addToCart, removeFromCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const loadProducts = async () => {
      const data = await getProducts();
      setProducts(data);
    };
    void loadProducts();
  }, []);

  const getQuantity = (productId: string) =>
    items.find((item) => item.productId === productId)?.quantity ?? 0;

  const handleAddToCart = async (product: Product) => {
    try {
      await addToCart(product);
    } catch {
    }
  };

  return (
    <main className="section-padding pt-28 pb-16">
      <div className="mb-10 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl space-y-4">
        <h1 className="text-4xl font-bold">Shop</h1>
        <p className="text-muted-foreground">
          Produits sélectionnés pour maintenir votre style à la maison avec la qualité salon.
        </p>
        </div>
        {isCartEnabled ? (
          <div className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
            Panier: <span className="font-semibold text-foreground">{itemCount}</span> articles •
            Total: <span className="font-semibold text-foreground"> €{total.toFixed(2)}</span>
          </div>
        ) : (
          <div className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
            Connectez-vous pour activer le panier. {" "}
            <Link to="/auth/login" className="text-primary hover:underline">
              Se connecter
            </Link>
          </div>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.id}
            className="group overflow-hidden rounded-xl border border-border bg-card"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="space-y-3 p-5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold">{product.name}</h2>
                <span className="text-primary font-bold">{product.price}</span>
              </div>
              <p className="text-sm text-muted-foreground">{product.description}</p>
              <button
                onClick={() => void handleAddToCart(product)}
                disabled={!isCartEnabled}
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingBag className="h-4 w-4" />
                Ajouter au panier
              </button>
              {isCartEnabled && getQuantity(String(product.id)) > 0 && (
                <div className="flex items-center gap-3 text-xs text-primary">
                  <p>Dans le panier: {getQuantity(String(product.id))}</p>
                  <button
                    onClick={() => void removeFromCart(String(product.id))}
                    className="rounded border border-border px-2 py-1 text-muted-foreground transition hover:text-foreground"
                  >
                    Retirer 1
                  </button>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Shop;
