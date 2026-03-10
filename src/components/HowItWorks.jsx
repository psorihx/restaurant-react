import React from 'react';
import './HowItWorks.css';

const stepsData = [
  {
    number: '1',
    title: 'Explora el Menú',
    description: 'Visualiza nuestra carta digital con fotos reales y precios actualizados. La tecnología de Foodie te ayuda a decidir tu plato desde antes de llegar.'
  },
  {
    number: '2',
    title: 'Reserva tu Mesa',
    description: 'Selecciona la fecha, hora y el número de personas. Por ello, evitas colas y aseguras el mejor lugar en Foodie.'
  },
  {
    number: '3',
    title: '¡Buen provecho!',
    description: 'Recibe tu QR de reserva al instante. Solo llega, menciona tu nombre y vive una cena perfecta.'
  }
];

const HowItWorks = () => {
  return (
    <section className="how-it-works" id="como-funciona">
      <div className="how-it-works-header">
        <h2 className="how-it-works-title">Haz tu reserva en 3 simples pasos</h2>
        <p className="how-it-works-subtitle">
          Olvídate de las llamadas y las esperas. Hemos simplificado nuestro proceso para que asegures tu lugar favorito al instante.
        </p>
      </div>
      <div className="how-it-works-steps">
        {stepsData.map((step) => (
          <div key={step.number} className="step-card">
            <div className="step-number-container">
              <div className="step-number">{step.number}</div>
            </div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-description">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
