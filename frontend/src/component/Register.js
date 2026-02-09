// import React from 'react';
// import './Account.css'; 
// import { Link } from 'react-router-dom';

// const Register = () => {
//   return (
//     <div className="account-container">
//       <h1>Create Your Account</h1><br />
//       <form className="account-form">
//         <div className="form-box">
//           <label>Full Name</label>
//           <input type="text" placeholder="Enter your Full Name" />

//           <label>Email</label>
//           <input type="email" placeholder="Enter your Email" />

//           <label>Password</label>
//           <input type="password" placeholder="Enter a Password" />

          
          
//           <Link to="/" className="link-button">Register</Link><br/>
           
//            <Link to="/account" className="link-button">Back</Link> 
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Register;





import React, { useState } from 'react';
import './Account.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useUser } from "../context/UserContext";

const Register = () => {
    const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [error, setError] = useState('');
   const { setUserId } = useUser();

  const handleSubmit = (e) => {
    e.preventDefault();

    if(!username || !email || !password) {
      setError("Please fill all the fields..")
      return;
    }
    
    //password length validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    //axios.post( `${import.meta.env.REACT_APP_API_URL}/auth/signup`, { username, email, password })
    axios.post( "/auth/signup", { username, email, password })
      // .then((result) => {
      //   console.log('Signup success:', result);
      //   navigate('/')
      //   alert('Login sucessfully');
      // })
       
       .then((result) => {
  const userId =
    result.data?.userId;

  if (!userId) {
    alert("User ID not received");
    return;
  }

  localStorage.setItem("userId", userId);
  setUserId(userId);

  alert("Registered Successfully");

  navigate("/");
})



    .catch((err) =>  {
        setError(err.response?.data?.message || 'Signup failed');
        console.log(err);
      }); 
  }

  return (
    <div className="account-container">
      <h1>Create Your Account</h1><br />
      <form className="account-form" onSubmit={handleSubmit}>
        <div className="form-box">
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your Full Name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter a Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="link-button">
           Register 
          </button><br />

          <Link to="/account" className="link-button">Back</Link>
        </div>
      </form>

      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default Register;