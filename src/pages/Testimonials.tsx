import React from 'react';
import './Testimonials.css';

const Testimonials: React.FC = () => {
  return (
    <section className="section" id="testimonials">
      <h2>What Our Customers Say</h2>
      <div className="testimonials">
        <div className="testimonial">
          <img src="https://via.placeholder.com/60x60/cccccc/000000?text=A" alt="Customer A" loading="lazy" />
          <p>"LUMOTIX BD's headlights transformed my driving experience. Highly recommend!"</p>
          <cite>- Customer A</cite>
        </div>
        <div className="testimonial">
          <img src="https://via.placeholder.com/60x60/cccccc/000000?text=B" alt="Customer B" loading="lazy" />
          <p>"Excellent quality and fast delivery. Their team is top-notch."</p>
          <cite>- Customer B</cite>
        </div>
        <div className="testimonial">
          <img src="https://via.placeholder.com/60x60/cccccc/000000?text=C" alt="Customer C" loading="lazy" />
          <p>"Affordable and reliable lighting solutions for my fleet."</p>
          <cite>- Customer C</cite>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;