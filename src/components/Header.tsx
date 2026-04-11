import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import CartModal from './CartModal';
import './Header.css';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { cart, showCartModal, closeCartModal, isModalOpen } = useCart();

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <header>
        <Link to="/" className="logo-link">
          <img src="/logo.jpeg" alt="LMLogo" className="logo-img" />
        </Link>
        <h1>LUMOTIX <span className="blue">BD</span></h1>

        <div id="cart-icon" onClick={showCartModal} style={{ cursor: 'pointer', position: 'relative' }}>
          🛒 Cart
          {totalItems > 0 && (
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '-12px',
              backgroundColor: '#ffcc00',
              color: '#004080',
              borderRadius: '50%',
              width: '20px',
              height: '20px',
              fontSize: '12px',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {totalItems}
            </span>
          )}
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
              <Link to="/dashboard" style={{ color: '#ffcc00', marginLeft: '10px', textDecoration: 'none' }}>
  Hi, {user.name}! 👤
</Link>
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
      <CartModal isOpen={isModalOpen} onClose={closeCartModal} />
    </>
  );
};

export default Header;
