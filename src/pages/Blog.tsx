import React from 'react';
import './Blog.css';

const Blog: React.FC = () => {
  return (
    <section className="section" id="blog">
      <h2>Latest News & Blog</h2>
      <div className="blog">
        <article>
          <h3>New LED Technology Launch</h3>
          <p>We're excited to announce our latest LED innovations for 2023. These advancements improve safety, reduce energy consumption, and offer longer lifespans. Read more about how they're revolutionizing automotive lighting.</p>
          <a href="#" className="btn">Read More</a>
        </article>
        <article>
          <h3>Tips for Better Automotive Lighting</h3>
          <p>Learn maintenance tips to keep your lights shining bright. Our experts share insights on prolonging lifespan, cleaning techniques, and when to replace bulbs.</p>
          <a href="#" className="btn">Read More</a>
        </article>
        <article>
          <h3>Sustainability in Lighting</h3>
          <p>Discover how LUMOTIX BD is committed to eco-friendly practices. From recyclable materials to energy-efficient designs, we're leading the way in sustainable automotive solutions.</p>
          <a href="#" className="btn">Read More</a>
        </article>
      </div>
    </section>
  );
};

export default Blog;