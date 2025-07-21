import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; 

  // Product data
  export const products = [
   
    {
      id : "64bfc8d87d5a2d1234abc014",
      image: "/images/tooth.webp",
      name: "Herbal Tooth Powder",
      description: "It is a  natural alternative to commercial toothpastes and is made from a combination of organic herbs and minerals. ",
      price:"₹160.00"

    },
  ];

  const Home = () => {
  return (
    <div className="profiles-container">
      <img src="/images/Skin_care.jpg" alt="haircare" width="1200" height="400"></img>

      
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

