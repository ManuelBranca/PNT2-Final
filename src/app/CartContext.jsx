"use client";

import { createContext, useContext, useState, useMemo } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
const [items, setItems] = useState([]);

const addToCart = (product) => {
setItems((current) => {
    const existing = current.find((item) => item._id === product._id);
    if (existing) {
    return current.map((item) =>
        item._id === product._id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    }
    return [...current, { ...product, quantity: 1 }];
});
};

const removeOneFromCart = (_id) => {
setItems((current) => {
    return current
    .map((item) =>
        item._id === _id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    )
    .filter((item) => item.quantity > 0); // elimina si llega a 0
});
};

const removeFromCart = (_id) => {
setItems((current) => current.filter((item) => item._id !== _id));
};

const clearCart = () => setItems([]);

const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
const totalPrice = items.reduce(
(acc, item) => acc + item.price * item.quantity,
0
);

const value = useMemo(
() => ({
    items,
    addToCart,
    removeOneFromCart,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
}),
[items, totalItems, totalPrice]
);

return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
const ctx = useContext(CartContext);
if (!ctx) throw new Error("useCart debe usarse dentro de un CartProvider");
return ctx;
}
