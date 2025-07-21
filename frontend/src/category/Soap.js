import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; 

  // Product data
  export const products = [
   
    {
      id : "64bfc8d87d5a2d1234abc00e",
      image: "/images/aleo_soap.webp",
      name: "Aleovera Soap(100gm)",
      description: "Helps replenish moisture levels, leaving skin feeling supple, smooth, and well-nourished.",
      price:"₹120.00"
      
    },
   
    
    {
      id : "64bfc8d87d5a2d1234abc012",
      image: "/images/soap_termeric.webp",
      name: "Termeric Soap(100gm)",
      description: "Turmeric soap offers several benefits for the skin, including anti-inflammatory, antibacterial, and antioxidant properties.",
      price: "₹120.00"

    },
    
    {
      id : "64bfc8d87d5a2d1234abc013",
      image: "/images/red-sandlesoap.webp",
      name: "Red Sandle Soap(100gm)",
      description: "It provides exfoliation while also controlling breakouts in oily skin. It helps make the skin even-toned and healthy. ",
      price:"₹120.00"

      
    },
    
  ];

  const Home = () => {
  return (
    <div className="profiles-container">
      <img src="/images/haircare1.jpg" alt="haircare" width="1200" height="300"></img>

      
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

