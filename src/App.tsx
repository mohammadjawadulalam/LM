// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './contexts/AuthContext';
// import { CartProvider } from './contexts/CartContext';
// import Header from './components/Header';
// import Footer from './components/Footer';
// import Home from './pages/Home';
// import Products from './pages/Products';
// import Cart from './pages/Cart';
// import Checkout from './pages/Checkout';
// import Login from './pages/Login';
// import Signup from './pages/Signup';
// import Testimonials from './pages/Testimonials';
// import Blog from './pages/Blog';
// import Gallery from './pages/Gallery';
// import WatchNow from './pages/WatchNow';
// import About from './pages/About';
// import Contact from './pages/Contact';
// import OrderSuccess from './pages/cart/components/OrderSuccess'; // New import for order success page
// import './App.css';

// const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const { user } = useAuth();
//   return user ? <>{children}</> : <Navigate to="/login" />;
// };

// const App: React.FC = () => {
//   return (
//     <AuthProvider>
//       <CartProvider>
//         <Router>
//           <div className="App">
//             <Header />
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/products" element={<Products />} />
//               <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
//               <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
//               <Route path="/login" element={<Login />} />
//               <Route path="/signup" element={<Signup />} />
//               <Route path="/testimonials" element={<Testimonials />} />
//               <Route path="/blog" element={<Blog />} />
//               <Route path="/gallery" element={<Gallery />} />
//               <Route path="/watch-now" element={<WatchNow />} />
//               <Route path="/about" element={<About />} />
//               <Route path="/contact" element={<Contact />} />
//               <Route path="/order-success" element={<OrderSuccess />} /> {/* New route for order success page */}
//             </Routes>
//             <Footer />
//           </div>
//         </Router>
//       </CartProvider>
//     </AuthProvider>
//   );
// };

// export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Testimonials from './pages/Testimonials';
import Blog from './pages/Blog';
import Gallery from './pages/Gallery';
import WatchNow from './pages/WatchNow';
import About from './pages/About';
import Contact from './pages/Contact';
import OrderSuccess from './pages/cart/components/OrderSuccess'; // Add if missing
import './App.css';

// const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const { user } = useAuth();
//   console.log('ProtectedRoute - User:', user); // Debug log
//   return user ? <>{children}</> : <Navigate to="/login" />;
// };
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  return user ? <>{children}</> : <Navigate to="/login" />;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="App">
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
              <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/watch-now" element={<WatchNow />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/order-success" element={<OrderSuccess />} />
            </Routes>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;