import React from "react";
import "../css/gallary.css";

const images = [
  "/cake.jpg",
  "/gift.webp",
  "/ballon.png",
  "/cake1.png",
  "/cake.jpg",
  "/ballon.png",
  "/cake1.png",
  "/cake.jpg",
  "/ballon.png",
  
];


function Gallery() {
  return (
    <div className="gallery-page">
      <h1 className="gallery-title">HEY SWEETY</h1>

      <div className="gallery-grid">
        {images.map((src, i) => (
          <div key={i} className={`gallery-item delay-${i}`}>
            <img src={src} alt="memory" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;


