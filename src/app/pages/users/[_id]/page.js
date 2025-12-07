"use client";

import { useParams } from "next/navigation";
import { useSales } from "@/app/SalesContext";
import Link from "next/link";

export default function UserDetailPage() {
  const params = useParams();
  const id = params?.id || params?.Id || params?._id;   // soporta [Id], [id] o [_id]
  const { sales } = useSales();

  console.log("User params:", params);
  console.log("User id:", id);

  // buscamos la venta por _id (el que mandamos en el link)
  const sale = sales.find((s) => s._id === id);

  if (!sale) {
    return (
      <main style={{ padding: "20px" }}>
        <h2>Comprador no encontrado</h2>
        <p><strong>Debug id:</strong> {String(id)}</p>
        <pre style={{ fontSize: 10 }}>
          {JSON.stringify(params, null, 2)}
        </pre>
        <Link href="/pages/sales" style={{ color: "blueviolet" }}>
          Volver a Ventas
        </Link>
      </main>
    );
  }

  // por si alguien entra a mano a una venta anónima:
  if (sale.customerId === "anon") {
    return (
      <main style={{ padding: "20px" }}>
        <h2>Comprador anónimo</h2>
        <p>No hay información disponible sobre el comprador.</p>
        <Link href="/pages/sales" style={{ color: "blueviolet" }}>
          Volver a Ventas
        </Link>
      </main>
    );
  }

  return (
    <main style={{ padding: "20px" }}>
      <h1>Detalles del Comprador</h1>

      <p><strong>Nombre:</strong> {sale.customerName}</p>
      <p><strong>ID Cliente:</strong> {sale.customerId}</p>
      <p><strong>Fecha de compra:</strong> {sale.saleDate}</p>
      <p><strong>Total de la venta:</strong> ${sale.totalAmount}</p>

      <Link href="/pages/sales" style={{ color: "blueviolet" }}>
        Volver a Ventas
      </Link>
    </main>
  );
}
