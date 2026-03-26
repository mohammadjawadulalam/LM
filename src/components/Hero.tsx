import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero" id="home">
      <h2>Road Ready with LUMOTIX BD</h2>
      <p>Leading automotive lighting solutions for safety, style, and innovation in Bangladesh. Discover our extensive range of high-quality products designed for every vehicle and driver.</p>
      <Link to="/products" className="btn">Explore Our Products</Link>
    </section>
  );
};

export default Hero;