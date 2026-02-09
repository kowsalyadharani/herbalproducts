// import React from 'react';
// import { useParams } from 'react-router-dom';
// import { products } from './Home'; // or from './products.js' if you’ve separated it

// const ProductDetails = () => {
//   const { id } = useParams();
//   const product = products.find(p => p.id === id);

//   if (!product) {
//     return <h2>Product not found</h2>;
//   }

//   return (
//     <div>
//       <h1>{product.name}</h1>
//       <img src={product.image} alt={product.name} width="300" />
//       <h3>{product.description}</h3>
//       <h2>{product.price}</h2>
//       <button>Add to Cart</button>
//     </div>
//   );
// };

// export default ProductDetails;







 import React, { useContext } from 'react';
 import { useParams, useNavigate } from 'react-router-dom';
 import { products } from './Home'; 
 import { CartContext } from '../CartContext'; 

 const ProductDetails = () => {
   const { id } = useParams();
  const navigate = useNavigate();
   const { addToCart } = useContext(CartContext);

  const product = products.find(p => p.id === id); // IDs are strings in your data

   if (!product) {
    return <h2>Product not found</h2>;
  }

   const handleAddToCart = () => {
    addToCart(product);
     navigate('/cart'); 
  };

   return (
     <div>
       <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} width="300" />
      <h3>{product.description}</h3>
      <h2>{product.price}</h2>
      <button onClick={handleAddToCart}>Add to Cart</button>
     </div>
   );
 };

 export default ProductDetails;



