import React from 'react';
import './Testimonials.css';

const Testimonials: React.FC = () => {
  return (
    <section className="section" id="testimonials">
      <h2>What Our Customers Say</h2>
      <div className="testimonials">
        <div className="testimonial">
          <img src="https://i.pinimg.com/736x/49/ef/12/49ef1293531d501154949a9fe1ad4278.jpg" alt="Customer A" loading="lazy" />
          <p>"LUMOTIX BD's headlights transformed my driving experience. Highly recommend!"</p>
          <cite>- Customer A</cite>
        </div>
        <div className="testimonial">
          <img src="https://i.pinimg.com/736x/14/be/91/14be919fa3eb6fac4ec43852c62c7d31.jpg" alt="Customer B" loading="lazy" />
          <p>"Excellent quality and fast delivery. Their team is top-notch."</p>
          <cite>- Customer B</cite>
        </div>
        <div className="testimonial">
          <img src="https://images.unsplash.com/photo-1715734040956-82d388b434fb?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmV3JTIwamVlcHxlbnwwfHwwfHx8MA%3D%3D" alt="Customer C" loading="lazy" />
          <p>"Affordable and reliable lighting solutions for my fleet."</p>
          <cite>- Customer C</cite>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;