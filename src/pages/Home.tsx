import React, { useEffect, useRef } from 'react';
import Hero from '../components/Hero';
import Products from './Products';
import Testimonials from './Testimonials';
import Blog from './Blog';
import Gallery from './Gallery';
import WatchNow from './WatchNow';
import About from './About';
import Contact from './Contact';
import './Home.css';

const Home: React.FC = () => {
  const sectionsRef = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = sectionsRef.current[hash.substring(1)];
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const setRef = (key: string) => (el: HTMLElement | null) => {
    sectionsRef.current[key] = el;
  };

  return (
    <div className="home">
      <Hero />
      <div className="container">
        <div ref={setRef('products')} id="products">
          <Products />
        </div>
        <div ref={setRef('testimonials')} id="testimonials">
          <Testimonials />
        </div>
        <div ref={setRef('blog')} id="blog">
          <Blog />
        </div>
        <div ref={setRef('gallery')} id="gallery">
          <Gallery />
        </div>
        <div ref={setRef('watchnow')} id="watchnow">
          <WatchNow />
        </div>
        <div ref={setRef('about')} id="about">
          <About />
        </div>
        <div ref={setRef('contact')} id="contact">
          <Contact />
        </div>
      </div>
    </div>
  );
};

export default Home;