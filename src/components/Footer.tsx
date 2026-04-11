import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.tsx';

const Footer: React.FC = () => {
  return (
    <footer>
      <p>&copy; 2023 LUMOTIX BD. All rights reserved.</p>
      <Link to="/">Home</Link> | <Link to="/products">Products</Link> | <Link to="/testimonials">Testimonials</Link> | <Link to="/blog">Blog</Link> | <Link to="/gallery">Gallery</Link> | <Link to="/about">About</Link> | <Link to="/contact">Contact</Link>
      <div className="social">
        <a href="https://www.facebook.com/profile.php?id=61553463741419">Facebook</a> | <a href="#">Twitter</a> | <a href="https://www.instagram.com/lumotixbd/reels/">Instagram</a> | <a href="#">LinkedIn</a>
      </div>
    </footer>
  );
};

export default Footer;
//upp