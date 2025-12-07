// import "./product.css";
// import Product from "./Product";

// const ProductsList = (props) => {
//     return (
//         <ul>
//             {props.products.map((producto) => (
//                 <Product
//                     key={producto._id}
//                     _id={producto._id}
//                     image={producto.image}
//                     name={producto.name}
//                     description={producto.description}
//                     price={producto.price}
//                 />
//             ))}
//         </ul>
//     );
// };

// export default ProductsList;

import "./product.css";
import Product from "./Product";

const ProductsList = (props) => {
  const { products, onAddToCart } = props;

  return (
    <ul>
      {products.map((producto) => (
        <Product
          key={producto._id}
          _id={producto._id}
          image={producto.image}
          name={producto.name}
          description={producto.description}
          price={producto.price}
          onAddToCart={onAddToCart}
        />
      ))}
    </ul>
  );
};

export default ProductsList;
