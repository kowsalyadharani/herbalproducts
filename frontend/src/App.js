
import React, { useState } from 'react';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import Navbar from './Navbar';
import './App.css';
import ProductDetails from './component/ProductDetails';
import Cart from './component/Cart';
import Home from './component/Home';
import Account from './component/Account';
import Profile from './component/Profile';



import Register from './component/Register';

import HairCare from './category/HairCare';
import SkinCare from './category/SkinCare';
import Soap from './category/Soap';
import ToothCare from './category/ToothCare';
import Digestion from './category/Digestion';
import DiabetesCare from './category/DiabetesCare';
import Blood from './category/Blood';
import Heart from './category/Heart';
import Buy from './component/Buy';


function App() {
  
  const [searchTerm, setSearchTerm] = useState('');
  return (
    <div className="App">
      <div className='title1'>
      <img src='/images/herbal.jpg' alt="wellbeing logo"/>
      </div>
      <div className='title2'>
      <h1>Wellbeing Nature's basket </h1>
      </div>
             
       <Router>
      <div >
      
     <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
     </div>
     <Routes>
       <Route path="/" element={<Home searchTerm={searchTerm} />} />
       <Route path="/" element={<Home  />}></Route>
      <Route path="/cart" element={<Cart/>}></Route>
      <Route path="/product/:id" element={<ProductDetails  />} />
       <Route path="/account" element={<Account/>}></Route>
       <Route path="/profile" element={<Profile/>}></Route>
     <Route path="/HairCare" element={<HairCare/>}></Route>
     <Route path="/SkinCare" element={<SkinCare/>}></Route>
     <Route path="/Soap" element={<Soap/>}></Route>
     <Route path="/ToothCare" element={<ToothCare/>}></Route>
     <Route path="/Digestion" element={<Digestion/>}></Route>
     <Route path="/DiabetesCare" element={<DiabetesCare/>}></Route>
     <Route path="/Blood" element={<Blood/>}></Route>
     <Route path="/Heart" element={<Heart/>}></Route>
      <Route path="/buy/:id" element={<Buy/>}></Route>

      <Route path="/register" element={<Register />}></Route>
     
     
     </Routes>
    
    </Router>

    </div>
  );
}

export default App;
