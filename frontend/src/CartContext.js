// // create context
// import { createContext, useState } from "react";

// export const CartContext = createContext();

// //provide context ----> it is a function
// export const CartProvider = ({children}) => {
//     const [cart,setCart] =useState([]);

//     const addToCart = (product) => {
//         const existingProduct = cart.find((item) => item.id === product.id);
//         if (existingProduct) {
//           return setCart(
//             cart.map((item) =>
//               item.id === product.id
//                 ? { ...item, quantity: item.quantity + 1 }
//                 : item
//             )
//           );
//         } else {
//           setCart([...cart, { ...product, quantity: 1 }]);
//         }
//       };

//       const updatequantity = (id, newQuantity) => {
//         setCart(
//        cart.map((item) => 
//         item.id === id ?{...item, quantity: newQuantity} : item
//        )
//     )
//       }


//     return(
//         <CartContext.Provider value={{addToCart,cart, updatequantity}}>
//             {children}
//         </CartContext.Provider>
//     )
// }



// //consume value in application



// this code is for only frontend cardcontext

import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updatequantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      setCart(cart.filter(item => item.id !== id));
    } else {
      setCart(
        cart.map(item =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, updatequantity,removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

