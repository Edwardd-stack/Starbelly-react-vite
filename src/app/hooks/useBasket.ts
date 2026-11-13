import { useState } from "react";
import type { CartItem } from "../../lib/types/search";

const STORAGE_KEY = "cartData";

const readCart = (): CartItem[] => {
  try {
    const json = localStorage.getItem(STORAGE_KEY);
    return json ? (JSON.parse(json) as CartItem[]) : [];
  } catch {
    return [];
  }
};

/** Savatcha: holat + localStorage (sahifa yangilansa ham saqlanadi) */
const useBasket = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>(readCart);

  const save = (items: CartItem[]) => {
    setCartItems(items);
    if (items.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const onAdd = (input: CartItem) => {
    const exist = cartItems.find((item) => item._id === input._id);
    save(
      exist
        ? cartItems.map((item) =>
            item._id === input._id ? { ...item, quantity: item.quantity + input.quantity } : item,
          )
        : [...cartItems, input],
    );
  };

  const onRemove = (input: CartItem) => {
    const exist = cartItems.find((item) => item._id === input._id);
    if (!exist) return;
    save(
      exist.quantity <= 1
        ? cartItems.filter((item) => item._id !== input._id)
        : cartItems.map((item) =>
            item._id === input._id ? { ...item, quantity: item.quantity - 1 } : item,
          ),
    );
  };

  const onDelete = (input: CartItem) => save(cartItems.filter((item) => item._id !== input._id));

  const onDeleteAll = () => save([]);

  return { cartItems, onAdd, onRemove, onDelete, onDeleteAll };
};

export type BasketHandlers = ReturnType<typeof useBasket>;

export default useBasket;
