import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../Components/Project.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    username: '',
    password: ''
  });

  const navigate = useNavigate(); // ✅ Get navigation function

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log('Signing up with', formData);

    // Optional: Add actual signup logic here (e.g., API call)

    // ✅ Redirect to /project after successful signup
    navigate('/project');
  };

  return (
    <div className="signup-background">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Create AgriConnect Account</h2>
        <input
          type="text"
          name="fullname"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="username"
          placeholder="Username"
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
        <button type="submit">Sign Up</button>
        <p>Already have an account? <Link to="/">Login here</Link></p>
      </form>
    </div>
  );
};

export default Signup;
