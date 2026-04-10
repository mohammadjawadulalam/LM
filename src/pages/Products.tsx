// import React, { useState, useMemo } from 'react';
// import { useCart } from '../contexts/CartContext';
// import './Products.css';

// interface Product {
//   id: number;
//   name: string;
//   description: string;
//   price: number;
//   originalPrice?: number;
//   image: string;
//   category: string;
//   badge?: 'NEW' | 'HOT' | 'SALE';
//   rating: number;
//   reviews: number;
//   inStock: boolean;
// }

// const products: Product[] = [
//   {
//     id: 1,
//     name: 'LED Headlights',
//     description: 'High-performance LED headlights for superior visibility and energy efficiency.',
//     price: 50,
//     image: '/C13.jpeg',
//     category: 'Headlights',
//     badge: 'HOT',
//     rating: 4.8,
//     reviews: 124,
//     inStock: true,
//   },
//   {
//     id: 2,
//     name: 'Tail Lights',
//     description: 'Durable and stylish tail lights for enhanced safety on the road.',
//     price: 40,
//     image: '/C14.jpeg',
//     category: 'Tail Lights',
//     badge: 'NEW',
//     rating: 4.6,
//     reviews: 89,
//     inStock: true,
//   },
//   {
//     id: 3,
//     name: 'Interior Lighting',
//     description: 'Custom interior lighting solutions for a comfortable driving experience.',
//     price: 30,
//     image: '/S16.jpeg',
//     category: 'Interior',
//     rating: 4.5,
//     reviews: 67,
//     inStock: true,
//   },
//   {
//     id: 4,
//     name: 'Fog Lights',
//     description: 'Reliable fog lights designed for adverse weather conditions.',
//     price: 35,
//     originalPrice: 45,
//     image: '/M9p.jpeg',
//     category: 'Fog Lights',
//     badge: 'SALE',
//     rating: 4.7,
//     reviews: 53,
//     inStock: true,
//   },
//   {
//     id: 5,
//     name: 'Signal Lights',
//     description: 'Bright and efficient signal lights for clear communication on the road.',
//     price: 25,
//     image: '/bike.jpeg',
//     category: 'Signal Lights',
//     rating: 4.4,
//     reviews: 41,
//     inStock: true,
//   },
//   {
//     id: 6,
//     name: 'Custom Kits',
//     description: 'Tailored lighting kits for OEM and aftermarket installations.',
//     price: 60,
//     image: '/C13 (2).jpeg',
//     category: 'Custom',
//     badge: 'HOT',
//     rating: 4.9,
//     reviews: 98,
//     inStock: true,
//   },
//   {
//     id: 7,
//     name: 'Off-Road Lights',
//     description: 'Rugged lights for adventure and off-road driving.',
//     price: 55,
//     image: '/C14(2).jpeg',
//     category: 'Off-Road',
//     badge: 'NEW',
//     rating: 4.7,
//     reviews: 36,
//     inStock: true,
//   },
//   {
//     id: 8,
//     name: 'Accessories',
//     description: 'Additional parts and accessories for complete lighting setups.',
//     price: 20,
//     image: '/M7.jpeg',
//     category: 'Accessories',
//     rating: 4.3,
//     reviews: 78,
//     inStock: false,
//   },
// ];

// const CATEGORIES = ['All', 'Headlights', 'Tail Lights', 'Interior', 'Fog Lights', 'Signal Lights', 'Custom', 'Off-Road', 'Accessories'];

// interface StarRatingProps {
//   rating: number;
//   reviews: number;
// }

// const StarRating: React.FC<StarRatingProps> = ({ rating, reviews }) => {
//   const fullStars = Math.floor(rating);
//   const hasHalf = rating % 1 >= 0.5;
//   return (
//     <div className="product-rating">
//       <div className="stars">
//         {Array.from({ length: 5 }, (_, i) => (
//           <span
//             key={i}
//             className={`star ${i < fullStars ? 'star-full' : i === fullStars && hasHalf ? 'star-half' : 'star-empty'}`}
//           >
//             ★
//           </span>
//         ))}
//       </div>
//       <span className="reviews-count">({reviews})</span>
//     </div>
//   );
// };

// const Products: React.FC = () => {
//   const { addToCart, buyNow } = useCart();
//   const [activeCategory, setActiveCategory] = useState<string>('All');
//   const [searchQuery, setSearchQuery] = useState<string>('');
//   const [sortBy, setSortBy] = useState<string>('default');
//   const [addedId, setAddedId] = useState<number | null>(null);

//   const filteredProducts = useMemo(() => {
//     let result = products.filter((p) => {
//       const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
//       const matchesSearch =
//         p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         p.description.toLowerCase().includes(searchQuery.toLowerCase());
//       return matchesCategory && matchesSearch;
//     });

//     if (sortBy === 'price-asc') result = [...result].sort((a, b) => a.price - b.price);
//     else if (sortBy === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
//     else if (sortBy === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);

//     return result;
//   }, [activeCategory, searchQuery, sortBy]);

//   const handleAddToCart = (product: Product) => {
//     addToCart(product.name, product.price);
//     setAddedId(product.id);
//     setTimeout(() => setAddedId(null), 1500);
//   };

//   return (
//     <section className="products-section" id="products">
//       {/* Section Header */}
//       <div className="products-header">
//         <span className="products-label">OUR COLLECTION</span>
//         <h2 className="products-title">
//           Premium <span className="highlight">Lighting</span> Solutions
//         </h2>
//         <p className="products-subtitle">
//           Engineered for performance. Designed for style. Built to last.
//         </p>
//       </div>

//       {/* Controls */}
//       <div className="products-controls">
//         <div className="search-wrapper">
//           <span className="search-icon">🔍</span>
//           <input
//             type="text"
//             className="search-input"
//             placeholder="Search products..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//           />
//           {searchQuery && (
//             <button className="search-clear" onClick={() => setSearchQuery('')}>✕</button>
//           )}
//         </div>
//         <select
//           className="sort-select"
//           value={sortBy}
//           onChange={(e) => setSortBy(e.target.value)}
//         >
//           <option value="default">Sort: Default</option>
//           <option value="price-asc">Price: Low → High</option>
//           <option value="price-desc">Price: High → Low</option>
//           <option value="rating">Top Rated</option>
//         </select>
//       </div>

//       {/* Category Tabs */}
//       <div className="category-tabs">
//         {CATEGORIES.map((cat) => (
//           <button
//             key={cat}
//             className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
//             onClick={() => setActiveCategory(cat)}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       {/* Results count */}
//       <div className="results-info">
//         Showing <strong>{filteredProducts.length}</strong> product{filteredProducts.length !== 1 ? 's' : ''}
//         {activeCategory !== 'All' && <> in <span className="highlight">{activeCategory}</span></>}
//       </div>

//       {/* Products Grid */}
//       {filteredProducts.length > 0 ? (
//         <div className="products-grid">
//           {filteredProducts.map((product) => (
//             <div key={product.id} className={`product-card ${!product.inStock ? 'out-of-stock' : ''}`}>
//               {/* Badge */}
//               {product.badge && (
//                 <span className={`product-badge badge-${product.badge.toLowerCase()}`}>
//                   {product.badge}
//                 </span>
//               )}

//               {/* Out of stock overlay */}
//               {!product.inStock && (
//                 <div className="stock-overlay">
//                   <span>Out of Stock</span>
//                 </div>
//               )}

//               {/* Image */}
//               <div className="product-image-wrapper">
//                 <img
//                   src={product.image}
//                   alt={product.name}
//                   loading="lazy"
//                   className="product-image"
//                 />
//                 <div className="image-overlay">
//                   <span className="category-chip">{product.category}</span>
//                 </div>
//               </div>

//               {/* Content */}
//               <div className="product-content">
//                 <h3 className="product-name">{product.name}</h3>
//                 <p className="product-description">{product.description}</p>

//                 <StarRating rating={product.rating} reviews={product.reviews} />

//                 {/* Price */}
//                 <div className="product-price-row">
//                   <span className="product-price">${product.price}</span>
//                   {product.originalPrice && (
//                     <span className="product-original-price">${product.originalPrice}</span>
//                   )}
//                   {product.originalPrice && (
//                     <span className="discount-badge">
//                       -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
//                     </span>
//                   )}
//                 </div>

//                 {/* Stock indicator */}
//                 <div className="stock-status">
//                   <span className={`stock-dot ${product.inStock ? 'in-stock' : 'no-stock'}`}></span>
//                   <span className="stock-label">{product.inStock ? 'In Stock' : 'Out of Stock'}</span>
//                 </div>

//                 {/* Actions */}
//                 <div className="product-actions">
//                   <button
//                     className={`btn-add-cart ${addedId === product.id ? 'added' : ''}`}
//                     onClick={() => handleAddToCart(product)}
//                     disabled={!product.inStock}
//                   >
//                     {addedId === product.id ? '✓ Added!' : '🛒 Add to Cart'}
//                   </button>
//                   <button
//                     className="btn-buy-now"
//                     onClick={() => buyNow(product.name, product.price)}
//                     disabled={!product.inStock}
//                   >
//                     Buy Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <div className="no-results">
//           <span className="no-results-icon">🔦</span>
//           <h3>No products found</h3>
//           <p>Try a different search term or category.</p>
//           <button
//             className="btn-reset"
//             onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
//           >
//             Reset Filters
//           </button>
//         </div>
//       )}
//     </section>
//   );
// };

// export default Products;




import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import './Products.css';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  badge?: 'NEW' | 'HOT' | 'SALE';
  rating: number;
  reviews: number;
  inStock: boolean;
}

const products: Product[] = [
  {
    id: 1,
    name: 'LED Headlights',
    description: 'High-performance LED headlights for superior visibility and energy efficiency.',
    price: 50,
    image: '/C13.jpeg',
    category: 'Headlights',
    badge: 'HOT',
    rating: 4.8,
    reviews: 124,
    inStock: true,
  },
  {
    id: 2,
    name: 'Tail Lights',
    description: 'Durable and stylish tail lights for enhanced safety on the road.',
    price: 40,
    image: '/C14.jpeg',
    category: 'Tail Lights',
    badge: 'NEW',
    rating: 4.6,
    reviews: 89,
    inStock: true,
  },
  {
    id: 3,
    name: 'Interior Lighting',
    description: 'Custom interior lighting solutions for a comfortable driving experience.',
    price: 30,
    image: '/S16.jpeg',
    category: 'Interior',
    rating: 4.5,
    reviews: 67,
    inStock: true,
  },
  {
    id: 4,
    name: 'Fog Lights',
    description: 'Reliable fog lights designed for adverse weather conditions.',
    price: 35,
    originalPrice: 45,
    image: '/M9p.jpeg',
    category: 'Fog Lights',
    badge: 'SALE',
    rating: 4.7,
    reviews: 53,
    inStock: true,
  },
  {
    id: 5,
    name: 'Signal Lights',
    description: 'Bright and efficient signal lights for clear communication on the road.',
    price: 25,
    image: '/bike.jpeg',
    category: 'Signal Lights',
    rating: 4.4,
    reviews: 41,
    inStock: true,
  },
  {
    id: 6,
    name: 'Custom Kits',
    description: 'Tailored lighting kits for OEM and aftermarket installations.',
    price: 60,
    image: '/C13 (2).jpeg',
    category: 'Custom',
    badge: 'HOT',
    rating: 4.9,
    reviews: 98,
    inStock: true,
  },
  {
    id: 7,
    name: 'Off-Road Lights',
    description: 'Rugged lights for adventure and off-road driving.',
    price: 55,
    image: '/C14(2).jpeg',
    category: 'Off-Road',
    badge: 'NEW',
    rating: 4.7,
    reviews: 36,
    inStock: true,
  },
  {
    id: 8,
    name: 'Accessories',
    description: 'Additional parts and accessories for complete lighting setups.',
    price: 20,
    image: '/M7.jpeg',
    category: 'Accessories',
    rating: 4.3,
    reviews: 78,
    inStock: false,
  },
];

const CATEGORIES = [
  'All', 'Headlights', 'Tail Lights', 'Interior',
  'Fog Lights', 'Signal Lights', 'Custom', 'Off-Road', 'Accessories',
];

interface StarRatingProps {
  rating: number;
  reviews: number;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, reviews }) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <div className="product-rating">
      <div className="stars">
        {Array.from({ length: 5 }, (_, i) => (
          <span
            key={i}
            className={`star ${
              i < fullStars ? 'star-full' : i === fullStars && hasHalf ? 'star-half' : 'star-empty'
            }`}
          >
            ★
          </span>
        ))}
      </div>
      <span className="reviews-count">({reviews})</span>
    </div>
  );
};

const Products: React.FC = () => {
  const { addToCart, buyNow } = useCart();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('default');
  const [addedId, setAddedId] = useState<number | null>(null);

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'price-asc') result = [...result].sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  const handleAddToCart = (product: Product) => {
    addToCart(product.name, product.price);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <section className="products-section" id="products">
      <div className="products-header">
        <span className="products-label">OUR COLLECTION</span>
        <h2 className="products-title">
          Premium <span className="highlight">Lighting</span> Solutions
        </h2>
        <p className="products-subtitle">
          Engineered for performance. Designed for style. Built to last.
        </p>
      </div>

      <div className="products-controls">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery('')}>✕</button>
          )}
        </div>
        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      <div className="category-tabs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="results-info">
        Showing <strong>{filteredProducts.length}</strong> product{filteredProducts.length !== 1 ? 's' : ''}
        {activeCategory !== 'All' && <> in <span className="highlight">{activeCategory}</span></>}
      </div>

      {filteredProducts.length > 0 ? (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className={`product-card ${!product.inStock ? 'out-of-stock' : ''}`}>
              {product.badge && (
                <span className={`product-badge badge-${product.badge.toLowerCase()}`}>
                  {product.badge}
                </span>
              )}

              {!product.inStock && (
                <div className="stock-overlay">
                  <span>Out of Stock</span>
                </div>
              )}

              <div className="product-image-wrapper">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="product-image"
                />
                <div className="image-overlay">
                  <span className="category-chip">{product.category}</span>
                </div>
              </div>

              <div className="product-content">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>

                <StarRating rating={product.rating} reviews={product.reviews} />

                <div className="product-price-row">
                  <span className="product-price">৳ {product.price}</span>
                  {product.originalPrice && (
                    <span className="product-original-price">৳ {product.originalPrice}</span>
                  )}
                  {product.originalPrice && (
                    <span className="discount-badge">
                      -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </span>
                  )}
                </div>

                <div className="stock-status">
                  <span className={`stock-dot ${product.inStock ? 'in-stock' : 'no-stock'}`}></span>
                  <span className="stock-label">{product.inStock ? 'In Stock' : 'Out of Stock'}</span>
                </div>

                <div className="product-actions">
                  <button
                    className={`btn-add-cart ${addedId === product.id ? 'added' : ''}`}
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.inStock}
                  >
                    {addedId === product.id ? '✓ Added!' : '🛒 Add to Cart'}
                  </button>
                  <button
                    className="btn-buy-now"
                    onClick={() => buyNow(product.name, product.price, navigate)}
                    disabled={!product.inStock}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-results">
          <span className="no-results-icon">🔦</span>
          <h3>No products found</h3>
          <p>Try a different search term or category.</p>
          <button
            className="btn-reset"
            onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};

export default Products;