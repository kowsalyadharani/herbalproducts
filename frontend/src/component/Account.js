// import React from 'react';
// import './Account.css';
// import { Link } from 'react-router-dom';


// const Account = () => {
//   return (
//     <div className="account-container">
//       <h1>Welcome to the login page</h1><br/>
//       <form className="account-form">
//         <div className="form-box">
//         <label> Email</label>
//         <input type="text"  placeholder="Enter your Email"/>
//         <label>Password</label>
//         <input type="password" placeholder="Enter your Password" />
        

//         <Link to="/" className="link-button">Login</Link><br/>
//         <h4>or</h4>
        
//         <Link to="/register" className="link-button">Create an Account</Link> 
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Account;


import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useUser } from '../context/UserContext';
import './Account.css';

const Account = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setUserId } = useUser();

  const handleSubmit = (e) => {
     e.preventDefault();
   // axios.post(`${import.meta.env.REACT_APP_API_URL}/auth/login`, { email, password })
   axios.post("/auth/login", { email, password })
      .then((result) => {
        if (result.data.token && result.data.user) {
          localStorage.setItem('authToken', result.data.token);
           localStorage.setItem('userId', result.data.user._id); 
          localStorage.setItem('username', result.data.user.username);
          setUserId(result.data.user._id);
          navigate('/');
          alert('Login sucessfully');
        } else {
          setError('Invalid email or password. Please try again.');
        }
      })
      .catch((err) => {
        const errorMessage = err.response?.data?.message || 'Login failed';
        setError(errorMessage);
        console.log(err.response.data.error);
      });
  };

  return (
    <div className="account-container">
      <h1>Welcome to the login page</h1><br />
      <form className="account-form" onSubmit={handleSubmit}>
        <div className="form-box">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="link-button">
            Login
          </button><br />
          <h4>or</h4>
          <Link to="/register" className="link-button">Create an Account</Link>

          {error && <div className="error-message">{error}</div>}
        </div>
      </form>
    </div>
  );
};

export default Account;