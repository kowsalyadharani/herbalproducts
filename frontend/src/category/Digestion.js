import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; 

  // Product data
  export const products = [
   
    {
      id : "64bfc8d87d5a2d1234abc006",
      image: "/images/ginger-juice.webp",
      name: "Ginger Plus-Heartburn & indigestion Relief",
      description: "With a powerful blend of ginger, garlic, lemon, honey, apple vinegar, and sarpagandha, it offers fast relief and supports digestive and liver health",
      price:"₹370.00"
    },
   
    
    {
      id : "64bfc8d87d5a2d1234abc00b",
      image: "/images/Nannari-Sarbath.webp",
      name: "Nannari fruit juice",
      description: "cooling effect, blood purification properties, and digestive support.",
      price:"₹140.00"

    },
   
    {
      id : "64bfc8d87d5a2d1234abc011",
      image: "/images/rose-kulkand.webp",
      name: "Rose Gulkanth",
      description: "It offers a variety of health benefits, including aiding digestion, relieving acidity, and providing a cooling effect on the body.",
      price:"₹260.00"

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

