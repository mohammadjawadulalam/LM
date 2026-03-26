import React from 'react';
import { useCart } from '../contexts/CartContext'; // Ensure this path matches your source/ structure
import './Products.css';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

const products: Product[] = [
  { id: 1, name: 'LED Headlights', description: 'High-performance LED headlights for superior visibility and energy efficiency.', price: 50, image: '/C13.jpeg' },
  { id: 2, name: 'Tail Lights', description: 'Durable and stylish tail lights for enhanced safety on the road.', price: 40, image: '/C14.jpeg' },
  { id: 3, name: 'Interior Lighting', description: 'Custom interior lighting solutions for a comfortable driving experience.', price: 30, image: '/S16.jpeg' },
  { id: 4, name: 'Fog Lights', description: 'Reliable fog lights designed for adverse weather conditions.', price: 35, image: '/M9p.jpeg' },
  { id: 5, name: 'Signal Lights', description: 'Bright and efficient signal lights for clear communication on the road.', price: 25, image: '/bike.jpeg' },
  { id: 6, name: 'Custom Kits', description: 'Tailored lighting kits for OEM and aftermarket installations.', price: 60, image: '/C13 (2).jpeg' },
  { id: 7, name: 'Off-Road Lights', description: 'Rugged lights for adventure and off-road driving.', price: 55, image: '/C14(2).jpeg' },
  { id: 8, name: 'Accessories', description: 'Additional parts and accessories for complete lighting setups.', price: 20, image: '/M7.jpeg' },
];

const Products: React.FC = () => {
  const { addToCart, buyNow } = useCart(); // Destructures the functions from context

  return (
    <section className="section" id="products">
      <h2>Our Products</h2>
      <p>We offer a wide variety of automotive lighting solutions to meet all your needs.</p>
      <div className="products">
        {products.map((product) => (
          <div key={product.id} className="product">
            <img src={product.image} alt={product.name} loading="lazy" />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p className="price">${product.price}</p>
            <button className="add-to-cart-btn" onClick={() => addToCart(product.name, product.price)}>Add to Cart</button>
            <button className="buy-now-btn" onClick={() => buyNow(product.name, product.price)}>Buy Now</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;