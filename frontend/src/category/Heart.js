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
      id : "64bfc8d87d5a2d1234abc00c",
      image: "/images/moringa-anna-podi.webp",
      name: "Drumstick leaf powder",
      description: "contain important antioxidants, among which beta-carotene is essential in maintaining and promoting good eye health by preventing early macular degeneration along with other eye problems.",
      price:"₹220.00"
    },
    {
      id : "64bfc8d87d5a2d1234abc00d",
      image: "/images/Naval-Manapagu.webp",
      name: "Java Plum fruite drink",
      description: "Java Plum has been studied for its potential to regulate blood sugar levels, making it beneficial for individuals with diabetes.",
      price:"₹160.00"
    }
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

