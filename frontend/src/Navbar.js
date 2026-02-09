



// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import './category.css';
// import './App.css';


// const Navbar = () => {
//   const [showMenu, setShowMenu] = useState(false);

//   return (
//     <div className="navComponent">

//       {/* Browse Category Menu */}
//       <div className="category">
//         <ul>
//           <li onClick={() => setShowMenu(!showMenu)} style={{ cursor: 'pointer' }}>
             
//             Browse Category
//           </li>
//           {showMenu && (
//             <ul className="browser">
             
//               <li><Link to="/HairCare">Hair Care</Link></li>
//               <li><Link to="/SkinCare">Skin Care</Link></li>
//               <li><Link to="/Soap">Soap</Link></li>
//               <li><Link to="/ToothCare">Tooth Care</Link></li>
//               <li><Link to="/Digestion">Digestion</Link></li>
//               <li><Link to="/DiabetesCare">Diabetes Care</Link></li>
//               <li><Link to="/Blood">Blood</Link></li>             
//               <li><Link to="/Heart">Heart</Link></li>
              
//             </ul>
//           )}
//         </ul>
//       </div>

//       {/* Search Box */}
//       <div>
//         <label>SEARCH </label>
//         <input type="text" placeholder="Search" />
//       </div>

//       {/* Navigation Links */}
//       <ul className="navbar">
//         <Link to="/"><li className="listItem">Home</li></Link>
//         <Link to="/cart"><li className="listItem">Cart</li></Link>
//         <Link to="/account"><li className="listItem">My Account</li></Link>
//       </ul>
//     </div>
//   );
// };

// export default Navbar;


import React, { useState , useContext} from 'react';
import { Link,useNavigate } from 'react-router-dom';
import './category.css';
import './App.css';
import { CartContext } from './CartContext';
import { useUser } from './context/UserContext';


const Navbar = ({ searchTerm, setSearchTerm }) => {
  const [showMenu, setShowMenu] = useState(false);
  const { cart } = useContext(CartContext);

  const { userId, logout } = useUser();   
  const navigate = useNavigate();  

 const handleLogout = () => {
    logout();               // clears userId
    localStorage.clear();   // removes token & username
    navigate('/account');   // go to login page
  };

  return (
    <div className="navComponent">

      {/* Browse Category Menu */}
      <div className="category">
        <ul>
          <li onClick={() => setShowMenu(!showMenu)} style={{ cursor: 'pointer' }}>
             
            Browse Category
          </li>
          {showMenu && (
            <ul className="browser">
             
              <li><Link to="/HairCare">Hair Care</Link></li>
              <li><Link to="/SkinCare">Skin Care</Link></li>
              <li><Link to="/Soap">Soap</Link></li>
              <li><Link to="/ToothCare">Tooth Care</Link></li>
              <li><Link to="/Digestion">Digestion</Link></li>
              <li><Link to="/DiabetesCare">Diabetes Care</Link></li>
              <li><Link to="/Blood">Blood</Link></li>             
              <li><Link to="/Heart">Heart</Link></li>
              
            </ul>
          )}
        </ul>
      </div>

      {/* Search Box */}
       <div className='search'>
        <input
          type="text"
          placeholder="Search Products...."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Navigation Links */}
      <ul className="navbar">
        <Link to="/"><li className="listItem">Home</li></Link>
        <Link to="/cart"><li className="listItem" style={{ position: 'relative' }}>Cart 
          {cart.length > 0 && (
              <span className="cart-badge">{cart.length}</span> 
            )}</li></Link>

       {/* <Link to="/account"><li className="listItem">Login</li></Link>
        <Link to="/profile"><li className="listItem">My Account</li></Link> */}

   {userId ? (
  <>
    {/* <Link to="/profile">
      <li className="listItem">My Account</li>
    </Link> */}
  <li className="listItem" onClick={handleLogout}  style={{ cursor: 'pointer' }} > {userId} Logout </li>
  </>
) : (
  <Link to="/account"> <li className="listItem">Login</li> </Link>
)}
      </ul>
    </div>
  );
};

export default Navbar;



