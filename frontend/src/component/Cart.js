// import React, { useContext } from 'react'
// import { CartContext } from '../CartContext'

// const Cart = () => {
//   const {cart, updatequantity} = useContext(CartContext);
//   console.log("cart", cart);
//   return (
//     <div className='cartContainer'>
//       <h1>Cart component</h1>
//       {cart.length > 0 &&
//         cart.map((item,index) => (
//         <div key={index}>
//           <h3>{item.title}</h3>
//           <p>{item.description}</p>
//           <h5>Quantity: {item.quantity}</h5>
//           <button onClick={() => updatequantity(item.id,item.quantity + 1)}>+</button>
//           <button onClick={() =>
//             item.quantity > 1 && updatequantity(item.id,item.quantity - 1)}>-</button>
//         </div>
//        ))}



      
//     </div>
//   )
// }

// export default Cart




import React, { useContext } from 'react';
import { CartContext } from '../CartContext';
import { products } from './Products'; 
import { Link } from 'react-router-dom';
import '../App.css'; 

const Cart = () => {
  const { cart, updatequantity } = useContext(CartContext);

  return (
    <div>
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        cart.map(item => {
          // Find the product based on the item's id
          const product = products.find(p => p.id === item.id);
          
          if (!product) {
            return null; // If product is not found, skip this item
          }
          const price = Number(product.price); // assume product.price is numeric
          const total = price * item.quantity;

          return (
            <div key={item.id}>
              <h3>{product.name}</h3>
              <img src={product.image} alt={product.name} width="300" />
              <h3>{product.description}</h3>
              <h2>Price : ₹{product.price}</h2>
              <h4>Quantity : {item.quantity}</h4>
              
              <button onClick={() => updatequantity(item.id, item.quantity + 1)}>+</button>
              <button onClick={() => updatequantity(item.id, item.quantity - 1)}>-</button>
              <button onClick={() => updatequantity(item.id, 0 )}>Remove</button>
              <p><strong>Total: ₹{total}</strong></p>
               <button> <Link to={`/buy/${item.id}`} state={{ quantity: item.quantity, total: price * item.quantity }} className="button">Buy</Link></button>
               
            </div>
          );
        })
      )}
    </div>
  );
};

export default Cart;