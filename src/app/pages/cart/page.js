"use client";

import { useCart } from "@/app/CartContext";
import { useSales } from "@/app/SalesContext";
import { useRouter } from "next/navigation";

export default function CartPage() {
const {
items,
totalItems,
totalPrice,
removeFromCart,
clearCart,
removeOneFromCart,
addToCart,
} = useCart();
const { sales, addSale } = useSales();
const router = useRouter();

if (items.length === 0) {
return (
    <main style={{ padding: "20px" }}>
    <h2>Tu carrito está vacío</h2>
    <p>Agregá productos desde la sección de Productos.</p>
    </main>
);
}

const handleFinalizePurchase = () => {
if (items.length === 0) return;

const now = new Date();
const internalId = now.getTime().toString(); // _id interno para la ruta

// calcular el próximo saleId "lindo"
const existingSaleIds = sales
    .map((s) => Number(s.saleId))
    .filter((n) => !Number.isNaN(n));

const nextSaleIdNumber =
    existingSaleIds.length > 0 ? Math.max(...existingSaleIds) + 1 : 1001;

// guardar detalle de items de la compra
const saleItems = items.map((item) => ({
    _id: item._id,
    name: item.name,
    price: item.price,
    quantity: item.quantity,
    subtotal: item.price * item.quantity,
}));

const newSale = {
    _id: internalId,
    saleId: nextSaleIdNumber.toString(), // número de venta que se muestra
    productName:
    items.length === 1
        ? items[0].name
        : `Carrito (${items.length} productos)`,
    customerName: "Cliente anónimo",
    saleDate: now.toISOString().slice(0, 10), // YYYY-MM-DD
    totalAmount: totalPrice,
    customerId: "anon",
    items: saleItems, // 👈 AHORA TIENE DETALLE DE PRODUCTOS
};

addSale(newSale);
clearCart();
router.push("/pages/sales");
};

return (
<main style={{ padding: "20px" }}>
    <header
    style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "16px",
    }}
    >
    <h2>Carrito de compras</h2>
    <button
        onClick={clearCart}
        style={{
        padding: "6px 12px",
        borderRadius: "999px",
        border: "1px solid #64748b",
        background: "#0f172a",
        color: "#e5e7eb",
        cursor: "pointer",
        }}
    >
        Vaciar carrito
    </button>
    </header>

    <section
    style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)",
        gap: "16px",
    }}
    >
    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {items.map((item) => (
        <li
            key={item._id}
            style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px",
            padding: "10px",
            borderRadius: "12px",
            background: "#020617",
            border: "1px solid #1e293b",
            }}
        >
            <div>
            <h3 style={{ margin: 0 }}>{item.name}</h3>
            <p style={{ margin: "4px 0" }}>Cantidad: {item.quantity}</p>
            <p style={{ margin: "4px 0" }}>
                Precio: ${item.price.toLocaleString("es-AR")}
            </p>
            <p style={{ margin: "4px 0", fontWeight: "600" }}>
                Subtotal:{" "}
                {(item.price * item.quantity).toLocaleString("es-AR")}
            </p>
            </div>

            <div
            style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                alignItems: "flex-end",
            }}
            >
            <button
                onClick={() => removeOneFromCart(item._id)}
                style={{
                border: "none",
                background: "#475569",
                color: "white",
                cursor: "pointer",
                borderRadius: "4px",
                padding: "4px 8px",
                }}
            >
                -1
            </button>

            <button
                onClick={() => addToCart(item)}
                style={{
                border: "none",
                background: "#22c55e",
                color: "white",
                cursor: "pointer",
                borderRadius: "4px",
                padding: "4px 8px",
                }}
            >
                +1
            </button>

            <button
                onClick={() => removeFromCart(item._id)}
                style={{
                border: "none",
                background: "transparent",
                color: "#f97316",
                cursor: "pointer",
                textDecoration: "underline",
                }}
            >
                Quitar todo
            </button>
            </div>
        </li>
        ))}
    </ul>

    <aside
        style={{
        padding: "12px",
        borderRadius: "12px",
        background: "#020617",
        border: "1px solid #1e293b",
        }}
    >
        <h3>Resumen</h3>
        <p>Productos: {totalItems}</p>
        <p style={{ fontWeight: "700", marginTop: "8px" }}>
        Total: ${totalPrice.toLocaleString("es-AR")}
        </p>
        <button
        onClick={handleFinalizePurchase}
        style={{
            marginTop: "12px",
            width: "100%",
            padding: "8px 12px",
            borderRadius: "999px",
            border: "none",
            background: "linear-gradient(135deg, #0ea5e9, #22c55e)",
            color: "#f9fafb",
            fontWeight: "600",
            cursor: "pointer",
        }}
        >
        Finalizar compra
        </button>
    </aside>
    </section>
</main>
);
}
