import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../Components/Project.css';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const navigate = useNavigate(); 

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log('Logging in with', formData);

    navigate('/project');
  };

  return (
    <div className="login-background">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login to AgriConnect</h2>
        <input
          type="text"
          name="username"
          placeholder="Username or Email"
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
        <p>
          Don't have an account? <Link to="/signup" className="signup-link">Sign up here</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
