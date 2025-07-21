import React from 'react';
import '../App.css'; 
import { Link } from 'react-router-dom';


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
      id : "64bfc8d87d5a2d1234abc004",
      image: "/images/bath_powder.webp",
      name: "Herbal Bath powder (500 gm)",
      description: "help the skin absorb all the herbal and medicinal properties of the herbs present in the bath powder.",
      price:"₹380.00"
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
      id : "64bfc8d87d5a2d1234abc00a",
      image: "/images/Aloe-kunkuma-Gel-1.webp",
      name: "Natural Aloevera Gel",
      description: " soothing sunburns, reducing irritation, promoting wound healing, and moisturizing dry skin.",
      price:"₹180.00"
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
    },
    {
      id : "64bfc8d87d5a2d1234abc00e",
      image: "/images/aleo_soap.webp",
      name: "Aleovera Soap(100gm)",
      description: "Helps replenish moisture levels, leaving skin feeling supple, smooth, and well-nourished.",
      price:"₹120.00"
      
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
    {
      id : "64bfc8d87d5a2d1234abc011",
      image: "/images/rose-kulkand.webp",
      name: "Rose Gulkanth",
      description: "It offers a variety of health benefits, including aiding digestion, relieving acidity, and providing a cooling effect on the body.",
      price:"₹260.00"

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
    {
      id : "64bfc8d87d5a2d1234abc014",
      image: "/images/tooth.webp",
      name: "Herbal Tooth Powder",
      description: "It is a  natural alternative to commercial toothpastes and is made from a combination of organic herbs and minerals. ",
      price:"₹160.00"

    },
  ];

  const Home = ({ searchTerm }) => {
const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );



  return (
    <div className="profiles-container">
      
      {filteredProducts.map((product, index) => (
        <div key={index}  className ="profile">
          <img src={product.image} alt={product.name} width="300" height="300"/>
          <h3>{product.name}</h3>
          <h4>{product.price}</h4>
          <div className='buttons'>
         <button> <Link to={`/product/${product.id}`}className="button">View Details</Link></button>
              
          </div>
        </div>
      ))}
    </div>
  );
};

export default Home;

