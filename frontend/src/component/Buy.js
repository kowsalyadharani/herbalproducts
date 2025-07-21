// import React,{useContext} from 'react';
// import { useParams, useLocation, Link } from 'react-router-dom';
// import { products } from './Products';
// import { CartContext } from '../CartContext';

// const Buy = () => {
//   const { id } = useParams(); // Get product ID from URL
//   const {state} = useLocation();
// const { removeFromCart } = useContext(CartContext);

//   const product = products.find(p => p.id === id);

//   if (!product) {
//     return <h2>Product not found.</h2>;
//   }

// const handleBuyClick = () => {
//   removeFromCart(product.id);
//     alert(`Order placed for ${product.name}, Quantity: ${state?.quantity}, Total: ₹ ${state?.total}. Thank you for your purchase!`);
//   };



//   return (
//     <div>
//       <h1>Order Confirmation</h1>
//       <h2>{product.name}</h2>
//       <img src={product.image} alt={product.name} width="300" />
//       <h3>{product.description}</h3>
//       <h2><strong>Price:</strong> ₹{product.price}</h2>
//       <h4>Quantity : {state?.quantity}</h4>
//       <h3><strong>Total: ₹ {state?.total}</strong></h3>
//        <button onClick={handleBuyClick}>PAY</button>
//       <h4><strong>Payment Method:</strong> Cash on Delivery</h4>

//       <h4>🎉 Thank you for your order!</h4>
//       <Link to="/">Continue Shopping</Link>
//     </div>
//   );
// };

// export default Buy;




import React, { useContext } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { products } from './Products';
import { CartContext } from '../CartContext';
import axios from 'axios'; // Make sure this is imported
import { useUser } from '../context/UserContext';

const Buy = () => {
  const { id } = useParams(); // Get product ID from URL
  const { state } = useLocation(); // Location state contains quantity and total
  const { removeFromCart } = useContext(CartContext);
  const { userId } = useUser();

  const product = products.find(p => p.id === id);

  if (!product) {
    return <h2>Product not found.</h2>;
  }

  const handleBuyClick = async () => {
    try {
      console.log("Sending order:", {
       userId: userId,
       productId: product.id,
       quantity: state?.quantity,
       total: state?.total
});



      // Send order data to backend
      await axios.post('http://localhost:4000/api/orders/add-to-cart', {
        userId: userId,  
        productId: product.id,
        quantity: state?.quantity,
        total: state?.total
        
      });

      
      // Remove item from cart and show success alert
      removeFromCart(product.id);
      alert(`Order placed for ${product.name}, Quantity: ${state?.quantity}, Total: ₹ ${state?.total}. Thank you for your purchase!`);
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    }
  };

  return (
    <div>
      <h1>Order Confirmation</h1>
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} width="300" />
      <h3>{product.description}</h3>
      <h2><strong>Price:</strong> ₹{product.price}</h2>
      <h4>Quantity : {state?.quantity}</h4>
      <h3><strong>Total: ₹ {state?.total}</strong></h3>

      <button onClick={handleBuyClick}>PAY</button>

      <h4><strong>Payment Method:</strong> Cash on Delivery</h4>
      <h4>🎉 Thank you for your order!</h4>
      <Link to="/">Continue Shopping</Link>
    </div>
  );
};

export default Buy;