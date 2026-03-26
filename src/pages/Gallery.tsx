import React, { useState } from 'react';
import './Gallery.css';

const Gallery: React.FC = () => {
  const [modalImage, setModalImage] = useState<string | null>(null);

  const openModal = (src: string) => setModalImage(src);
  const closeModal = () => setModalImage(null);

  // Array of your JPEG image paths (update with your file names)
  const imagePaths = [
    '/gallery1.jpeg',  // Replace with your actual file names
    '/gallery2.jpeg',
    '/gallery3.jpeg',
    '/gallery4.jpeg',
    '/gallery5.jpeg',
    '/gallery6.jpeg',
    '/gallery7.jpeg',
    '/gallery8.jpeg',
  ];

  return (
    <section className="section" id="gallery">
      <h2>Photo Gallery</h2>
      <div className="gallery">
        {imagePaths.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Gallery Image ${index + 1}`}
            loading="lazy"
            onClick={() => openModal(src)}  // Opens the clicked image in modal
          />
        ))}
      </div>
      {modalImage && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            cursor: 'pointer',
          }}
          onClick={closeModal}
        >
          <img src={modalImage} style={{ maxWidth: '90%', maxHeight: '90%', borderRadius: '8px' }} />
        </div>
      )}
    </section>
  );
};

export default Gallery;