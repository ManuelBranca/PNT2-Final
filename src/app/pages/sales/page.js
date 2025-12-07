"use client";

import SalesList from "./SalesList";
import { useSales } from "@/app/SalesContext";

const SalesPage = () => {
  const { sales } = useSales();

  return (
    <div>
      <SalesList sales={sales} />
    </div>
  );
};

export default SalesPage;
