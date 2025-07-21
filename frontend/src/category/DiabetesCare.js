import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; 

  // Product data
  export const products = [
   
    {
      id : "64bfc8d87d5a2d1234abc003",
      image: "/images/Avarampoo.webp",
      name: "Tanner's Cassia Drink-Healthy tea",
      description: "improved skin health, potential for weight loss, and support for diabetes management.",
      price:"₹199.00"
    },
    
    {
      id : "64bfc8d87d5a2d1234abc005",
      image: "/images/Butterfly-Pea-Flower-drink.webp",
      name: "Butterfly pea flower Tea/Drink",
      description:"Butterfly pea flower is rich in antioxidants and linked to several health benefits, including weight loss, blood sugar control, and hair and skin health." ,
      price:"₹270.00"
    },
   
    {
      id : "64bfc8d87d5a2d1234abc00d",
      image: "/images/Naval-Manapagu.webp",
      name: "Java Plum fruite drink",
      description: "Java Plum has been studied for its potential to regulate blood sugar levels, making it beneficial for individuals with diabetes.",
      price:"₹160.00"
    },
   
   
    
   
  ];

  const Home = () => {
  return (
    <div className="profiles-container">
      <img src="/images/haircare1.jpg" alt="haircare" width="1200" height="400"></img>

      
      {products.map((product, index) => (
        <div key={index}  className ="profile">
          <img src={product.image} alt={product.name} width="300" height="300"/>
          <h3>{product.name}</h3>
          <h4>{product.price}</h4>
          <div className='buttons'>
         <button> <Link to={`/product/${product.id}`}className="button">View Details</Link></button>
               {/* <button>View Details</button>
               <button>Add to Cart</button> */}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Home;

