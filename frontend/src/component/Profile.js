
import React from 'react';
import './Account.css';
import { Link } from 'react-router-dom';



const Profile = () => {
  return (
    <div className="account-container">
      <h1>Welcome to the profile page</h1><br/>
      <form className="account-form">
        <div className="form-box">
        <label>First Name </label>
        <input type="text" placeholder="Enter your First Name" />
        <label>Last Name </label>
        <input type="text" placeholder="Enter your Last Name" />
        <label>Phone Number</label>
        <input type="number" placeholder="Enter your Phone Number" />
        <label>Email </label>
        <input type="text"  placeholder="Enter your Email" />
        <label>Address</label>
        <input type="text" placeholder="Enter your Address" />
        
         <Link to="/" className="link-button">Submit</Link><br/>
        
        
        
        </div>
      </form>
    </div>
  );
};

export default Profile;
