import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import CartModal from './CartModal'; // Add this import
import './Header.css';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { cart, showCartModal, closeCartModal, isModalOpen } = useCart(); // Add closeCartModal and isModalOpen

  return (
    <>
      <header>
        <Link to="/" className="logo-link">
          <img src="/logo.jpeg" alt="LMLogo" className="logo-img" />
        </Link>
        <h1>LUMOTIX <span className="blue">BD</span></h1>
        <div id="cart-icon" onClick={showCartModal} style={{ cursor: 'pointer' }}>
          🛒 Cart ({cart.length})
        </div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/testimonials">Testimonials</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/watch-now">Watch Now</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          {user ? (
            <>
              <span>Welcome, {user.name}!</span>
              <button onClick={logout} className="logout-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          )}
        </nav>
      </header>
      <CartModal isOpen={isModalOpen} onClose={closeCartModal} /> {/* Add this to render the modal */}
    </>
  );
};

export default Header;