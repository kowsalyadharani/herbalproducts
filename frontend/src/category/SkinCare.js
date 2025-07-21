import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; 

  // Product data
  export const products = [
    { 
      id : "64bfc8d87d5a2d1234abc001",
      image: "/images/honey-amla-1.webp",
      name: "Honey Amla(Immunity Booster) (250gm)",
      description: "It's often used in Ayurveda for weight loss and boosting metabolism.",
      price:"₹480.00"
      
    },
    
    {
      id : "64bfc8d87d5a2d1234abc002",
      image: "/images/hibiscus.webp",
      name: "Hibiscus Flower Tea/Drink (250gm)",
      description: "Hibiscus powder is rich in antioxidants, which help to protect the skin from free radical damage.",
       price:"₹210.00"
    },
    
    {
      id : "64bfc8d87d5a2d1234abc004",
      image: "/images/bath_powder.webp",
      name: "Herbal Bath powder (500 gm)",
      description: "help the skin absorb all the herbal and medicinal properties of the herbs present in the bath powder.",
      price:"₹380.00"
    },
   
    
    {
      id : "64bfc8d87d5a2d1234abc00a",
      image: "/images/Aloe-kunkuma-Gel-1.webp",
      name: "Natural Aloevera Gel",
      description: " soothing sunburns, reducing irritation, promoting wound healing, and moisturizing dry skin.",
      price:"₹180.00"
    },
   
    {
      id : "64bfc8d87d5a2d1234abc00c",
      image: "/images/moringa-anna-podi.webp",
      name: "Drumstick leaf powder",
      description: "contain important antioxidants, among which beta-carotene is essential in maintaining and promoting good eye health by preventing early macular degeneration along with other eye problems.",
      price:"₹220.00"
    },
   
    {
      id : "64bfc8d87d5a2d1234abc00f",
      image: "/images/pirandai-powder-annapodi.webp",
      name: "Cissus Quadrangularis",
      description: "The vitamin C and antioxidants in Pirandai contribute to healthy skin by combating free radicals and promoting collagen production.",
      price:" ₹320.00"
    },
    {
      id : "64bfc8d87d5a2d1234abc010",
      image: "/images/rose-2.webp",
      name: "Rose Hydrosol",
      description: "It helps balance skin's pH, control oil production, hydrate and soothe irritated skin, and even reduce the appearance of fine lines and wrinkles. ",
      price:"₹140.00"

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

