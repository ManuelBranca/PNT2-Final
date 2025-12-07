"use client";

import Link from "next/link";

function Sale(props) {
  const isAnonymous = props.customerId === "anon";

  return (
    <li>
      <div>
        <h1 style={{ fontWeight: "bold" }}>Venta: {props.saleId}</h1>
        <p>
          <strong>Producto:</strong> {props.productName}
        </p>
        <p>
          <strong>Comprador:</strong> {props.customerName}
        </p>
        <p>
          <strong>Fecha:</strong> {props.saleDate}
        </p>
        <p>
          <strong>Total:</strong> ${props.totalAmount}
        </p>
      </div>

      <div>
        {/* Ver detalles de la venta: ahora la URL usa saleId */}
        <Link
          href={`/pages/sales/${props.saleId}`}
          style={{ color: "blueviolet", fontWeight: "bold", marginRight: "10px" }}
        >
          Ver Detalles
        </Link>

        {/* Ver comprador solo si NO es anónimo */}
        {!isAnonymous ? (
          <Link
            href={`/pages/users/${props._id}`} // para comprador podemos seguir usando _id
            style={{ color: "greenyellow", fontWeight: "bold" }}
          >
            Ver Comprador
          </Link>
        ) : (
          <span style={{ color: "gray", fontStyle: "italic" }}>
            Comprador anónimo
          </span>
        )}
      </div>
    </li>
  );
}

export default Sale;
