"use client";

import { useSales } from "@/app/SalesContext";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function SaleDetailPage() {
const params = useParams();
const id = params?._id; 
const { sales } = useSales();

console.log("params:", params);
console.log("id:", id);
console.log("sales:", sales);


const sale = sales.find((s) => s.saleId === id);

if (!sale) {
  return (
    <main style={{ padding: "20px" }}>
      <h2>Venta no encontrada</h2>
      <p>
        <strong>Debug – id:</strong> {String(id)}
      </p>
      <pre style={{ fontSize: 10 }}>
        {JSON.stringify(params, null, 2)}
      </pre>
      <Link href="/pages/sales" style={{ color: "blueviolet" }}>
        Volver a Ventas
      </Link>
    </main>
  );
}

return (
  <main style={{ padding: "20px" }}>
    <h1 style={{ fontWeight: "bold" }}>Detalles de la Venta</h1>

    <p>
      <strong>N° de venta:</strong> {sale.saleId}
    </p>
    <p>
      <strong>Comprador:</strong> {sale.customerName}
    </p>
    <p>
      <strong>Fecha:</strong> {sale.saleDate}
    </p>
    <p>
      <strong>Total:</strong> ${sale.totalAmount}
    </p>

    {sale.items && sale.items.length > 0 ? (
      <>
        <h2 style={{ marginTop: "20px" }}>Productos de la compra</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {sale.items.map((item) => (
            <li
              key={item._id}
              style={{
                padding: "8px 0",
                borderBottom: "1px solid #1e293b",
              }}
            >
              <p>
                <strong>Producto:</strong> {item.name}
              </p>
              <p>
                <strong>Cantidad:</strong> {item.quantity}</p>
              <p>
                <strong>Precio unitario:</strong>{" "}
                ${item.price.toLocaleString("es-AR")}
              </p>
              <p>
                <strong>Subtotal:</strong>{" "}
                {item.subtotal.toLocaleString("es-AR")}
              </p>
            </li>
          ))}
        </ul>
      </>
    ) : (
      <p style={{ marginTop: "16px" }}>
        <strong>Producto:</strong> {sale.productName}
      </p>
    )}

    <Link href="/pages/sales" style={{ color: "blueviolet" }}>
      Volver a Ventas
    </Link>
  </main>
);
}
