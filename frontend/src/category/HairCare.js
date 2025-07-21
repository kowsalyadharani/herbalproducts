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
      id : "64bfc8d87d5a2d1234abc007",
      image: "/images/hair-oil.webp",
      name: "Hair Oil-100% Natural product",
      description:" it can help promote longer and healthier hair by reducing breakage, moisturizing the hair, and protecting it from damage.",
      price: "₹240.00"
    },
    {
      id : "64bfc8d87d5a2d1234abc008",
      image: "/images/Shikakai-Powder.webp",
      name: "Shikakai powder for hair ",
      description: "Shikakai powder offers numerous benefits for hair, including promoting growth, preventing dandruff, strengthening hair, and adding shine.",
      price: "₹180.00"
    },
    
    {
      id : "64bfc8d87d5a2d1234abc009",
      image: "/images/hairkit.webp",
      name: "Hair care kit",
      description:"It reducing hair fall, promoting faster growth, and preventing split ends. ",
      price:  "₹570.00"
    },
    
    
    
    {
      id : "64bfc8d87d5a2d1234abc00c",
      image: "/images/moringa-anna-podi.webp",
      name: "Drumstick leaf powder",
      description: "contain important antioxidants, among which beta-carotene is essential in maintaining and promoting good eye health by preventing early macular degeneration along with other eye problems.",
      price:"₹220.00"
    }
   
    
  ];

  const Home = () => {
  return (
    <div className="profiles-container">
      <img src="/images/Hair_care.jpg" alt="haircare" width="1200" height="400"></img>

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

