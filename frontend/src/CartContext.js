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





//this code is for only frontend cardcontext

// import { createContext, useState } from "react";

// export const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cart, setCart] = useState([]);

//   const addToCart = (product) => {
//     const existing = cart.find(item => item.id === product.id);
//     console.log(product.id)
//     if (existing) {
//       setCart(
//         cart.map(item =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         )
//       );
//     } else {
//       setCart([...cart, { ...product, quantity: 1 }]);
//     }
//   };

//   const updatequantity = (id, newQuantity) => {
//     if (newQuantity <= 0) {
//       setCart(cart.filter(item => item.id !== id));
//     } else {
//       setCart(
//         cart.map(item =>
//           item.id === id ? { ...item, quantity: newQuantity } : item
//         )
//       );
//     }
//   };

//   const removeFromCart = (id) => {
//     setCart(cart.filter(item => item.id !== id));
//   };

//   return (
//     <CartContext.Provider value={{ cart, addToCart, updatequantity,removeFromCart }}>
//       {children}
//     </CartContext.Provider>
//   );
// };





import { createContext, useState, useEffect } from "react";
import { useUser } from "./context/UserContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { userId } = useUser();

  //  LOAD CART FROM BACKEND
  useEffect(() => {
    if (!userId){
      setCart([]);   
       return;
      }

    fetch(`/api/cart/${userId}`)
      .then(res => res.json())
      .then(data => {
        const formattedCart = data.map(item => ({
          ...item.productId,
          id: item.productId._id,
          quantity: item.quantity,
        }));
        setCart(formattedCart);
      })
      .catch(err => console.error("Fetch cart failed", err));
  }, [userId]);

  //  ADD TO CART
  const addToCart = async (product) => {
    console.log(" addToCart clicked");
  console.log("PRODUCT:", product);
  console.log("product.id:", product.id);
  console.log("userId:", userId);




    if (!userId) {
      alert("Please login first");
      return;
    }

    try {
      await fetch("/api/cart/add-to-cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          productId: product.id,
          quantity: 1,
        }),
      });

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
    } catch (error) {
      console.error("Add to cart failed", error);
    }
  };

  //  UPDATE QUANTITY
  const updatequantity = async (id, newQuantity) => {
    if (!userId) return;

    try {
      await fetch("/api/cart/update-cart", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          productId: id,
          quantity: newQuantity,
        }),
      });

      if (newQuantity <= 0) {
        setCart(cart.filter(item => item.id !== id));
      } else {
        setCart(
          cart.map(item =>
            item.id === id ? { ...item, quantity: newQuantity } : item
          )
        );
      }
    } catch (error) {
      console.error("Update quantity failed", error);
    }
  };

  //  REMOVE FROM CART
  const removeFromCart = async (id) => {
    if (!userId) return;

    try {
      await fetch("/api/cart/remove", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          productId: id,
        }),
      });

      setCart(cart.filter(item => item.id !== id));
    } catch (error) {
      console.error("Remove from cart failed", error);
    }
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, updatequantity, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
