"use client";

import "./navbar.css";
import Link from "next/link";
import { useCart } from "../../CartContext";

const Navbar = () => {
const { totalItems } = useCart();

return (
<nav className="navbar">
    <div className="navbar-logo">
    <Link href={`/`}>
        <h1>e-Commerce</h1>
    </Link>
    </div>
    <ul className="navbar-links">
    <Link href={`/`}>Inicio</Link>
    <Link href={`/pages/products`}>Productos</Link>
    <Link href={`/pages/loginForm`}>Iniciar Sesión</Link>
    <Link href={`/pages/sales`}>Ventas</Link>
    {/* nuevo link al carrito */}
    <Link href={`/pages/cart`}>Carrito ({totalItems})</Link>
    </ul>
</nav>
);
};

export default Navbar;
