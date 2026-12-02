
import { useState, useEffect } from "react";
import CartContext from "./CartContext";

function CartProvider({ children }) {
  // Load cart from localStorage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Save cart whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add food to cart
  const addToCart = (food) => {
    setCart((previousCart) => {
      const foodId = food._id || food.id;

      const existingFood = previousCart.find(
        (item) => (item._id || item.id) === foodId
      );

      if (existingFood) {
        return previousCart.map((item) =>
          (item._id || item.id) === foodId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...food, quantity: 1 }];
    });
  };

  // Remove food
  const removeFromCart = (foodId) => {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => (item._id || item.id) !== foodId
      )
    );
  };

  // Increase quantity
  const increaseQuantity = (foodId) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        (item._id || item.id) === foodId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (foodId) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          (item._id || item.id) === foodId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  // Total quantity of items
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total cart price
  const cartTotal = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
