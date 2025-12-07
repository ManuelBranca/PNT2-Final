import Sale from "./Sale";

const SalesList = (props) => {
  return (
    <ul className="sales-list">
      {props.sales.map((sale) => (
        <Sale
          key={sale._id}               // ID interno para React
          _id={sale._id}               // interno (por si lo necesitás)
          saleId={sale.saleId}         // NÚMERO DE VENTA
          productName={sale.productName}
          customerName={sale.customerName}
          saleDate={sale.saleDate}
          totalAmount={sale.totalAmount}
          customerId={sale.customerId}
        />
      ))}
    </ul>
  );
};

export default SalesList;
