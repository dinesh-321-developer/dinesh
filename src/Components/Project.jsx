import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Project.css';

function Project() {
  const text = 'Leaf Disease Detection';
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(prev => !prev);
  };

  return (
    <div className="background">
      {/* Menu */}
      <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 1000 }}>
        <button onClick={toggleMenu} className="menu-button">
          &#9776;
        </button>
        {menuOpen && (
          <div className="menu-dropdown">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
            <Link to="/signup" onClick={() => setMenuOpen(false)}>Sign Up</Link>
          </div>
        )}
      </div>

      {/* Animated Heading */}
      <h1 className="wave-text">
        {text.split('').map((char, index) => (
          <span key={index} style={{ animationDelay: `${index * 0.1}s` }}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </h1>

      {/* Description */}
      <p className="description-text">
        Leaf disease detection uses image processing and machine learning to identify and classify diseases in plant leaves. Early detection helps farmers take preventive action and improve crop yield and quality.
      </p>

      
      <div className="image-grid">
        <img src="https://upload.wikimedia.org/wikipedia/commons/7/76/%27Cercospora_capsici.jpg" alt="Disease 1" />
        <img src="https://extension.umn.edu/sites/extension.umn.edu/files/marssonia-leaf-spot-on-euonymus-grabowski.jpg" alt="Disease 2" />
        <img src="https://nwdistrict.ifas.ufl.edu/hort/files/2012/06/cercospora_hydrangea.jpg" alt="Disease 3" />
        <img src="https://www.koppert.in/content/_processed_/e/1/csm_Cercospora_leaf_spot_egg_plant__Cercospora_melongenae__5925d03341.jpeg" alt="Disease 4" />
        <img src="https://www.planetnatural.com/wp-content/uploads/2012/12/leaf-spot-fungus-920x518.jpg" alt="Disease 5" />
      </div>

      
      <div className="enter-button-container">
        <button className="enter-button" onClick={() => navigate('/display')}>
          Enter
        </button>
      </div>
    </div>
  );
}

export default Project;
 