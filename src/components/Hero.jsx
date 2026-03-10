import React from 'react';
import './Hero.css';
import heroImg from '../assets/hero-image.png';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Reserva fácil. <br />
          <span className="hero-title-highlight">Come increíble.</span>
        </h1>
        <p className="hero-description">
          Evita las colas y las esperas innecesarias. Consulta la disponibilidad de mesas al
          instante y asegura tu lugar en Foodie, ya que tu tiempo es tan importante como tu
          apetito. Por ello, hemos simplificado el proceso para que solo te preocupes por
          disfrutar.
        </p>
        <div className="hero-cta">
          <button className="btn-reserve-hero">Reservar Mesa</button>
        </div>
      </div>
      <div className="hero-image-container">
        <img 
          src={heroImg} 
          alt="Reserva de mesa" 
          className="hero-image"
        />
      </div>
    </section>
  );
};

export default Hero;
