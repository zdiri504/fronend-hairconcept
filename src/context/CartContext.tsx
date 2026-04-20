import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "@/context/AuthContext";
import {
  addCartItem,
  CartItem,
  clearMyCart,
  getMyCart,
  removeCartItem,
  updateCartItem,
} from "@/services/cartService";
import { Product } from "@/services/mockData";

type CartContextType = {
  items: CartItem[];
  itemCount: number;
  total: number;
  isCartEnabled: boolean;
  addToCart: (product: Product) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const isCartEnabled = user?.role === "client";

  useEffect(() => {
    const loadCart = async () => {
      if (!isCartEnabled) {
        setItems([]);
        return;
      }

      try {
        const data = await getMyCart();
        setItems(data.items);
      } catch {
        setItems([]);
      }
    };

    void loadCart();
  }, [isCartEnabled, user?.id]);

  const addToCart = async (product: Product) => {
    if (!isCartEnabled) {
      throw new Error("Connexion requise pour utiliser le panier.");
    }
    const data = await addCartItem(product.id, 1);
    setItems(data.items);
  };

  const removeFromCart = async (productId: string) => {
    if (!isCartEnabled) {
      return;
    }

    const current = items.find((item) => item.productId === productId);
    if (!current) {
      return;
    }

    if (current.quantity <= 1) {
      const data = await removeCartItem(productId);
      setItems(data.items);
      return;
    }

    const data = await updateCartItem(productId, current.quantity - 1);
    setItems(data.items);
  };

  const clearCart = async () => {
    if (!isCartEnabled) {
      return;
    }
    const data = await clearMyCart();
    setItems(data.items);
  };

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const total = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const value = useMemo(
    () => ({ items, itemCount, total, isCartEnabled, addToCart, removeFromCart, clearCart }),
    [items, itemCount, total, isCartEnabled],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};
