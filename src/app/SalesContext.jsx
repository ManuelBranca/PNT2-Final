"use client";

import { createContext, useContext, useState, useMemo } from "react";
import mockSales from "./pages/sales/mockSales";

const SalesContext = createContext(null);

export function SalesProvider({ children }) {

const [sales, setSales] = useState(mockSales);

const addSale = (sale) => {
setSales((current) => [...current, sale]);
};

const value = useMemo(
() => ({
    sales,
    addSale,
}),
[sales]
);

return (
<SalesContext.Provider value={value}>{children}</SalesContext.Provider>
);
}

export function useSales() {
const ctx = useContext(SalesContext);
if (!ctx) throw new Error("useSales debe usarse dentro de un SalesProvider");
return ctx;
}
