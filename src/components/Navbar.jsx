import React from 'react';
import './Navbar.css';
import logoImage from '../assets/Logo.png';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={logoImage} alt="Peru Logo" className="logo-image" />
      </div>
      <ul className="navbar-links">
        <li><a href="#caracteristicas">Características</a></li>
        <li><a href="#como-funciona">Cómo funciona</a></li>
        <li><a href="#ubicacion">Ubicación</a></li>
        <li><a href="#testimonios">Testimonios</a></li>
      </ul>
      <div className="navbar-cta">
        <button className="btn-reserve">Reservar Mesa</button>
      </div>
    </nav>
  );
};

export default Navbar;
