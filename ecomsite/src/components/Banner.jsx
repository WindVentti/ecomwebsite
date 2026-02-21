import React, { useState, useEffect } from "react";
import "../components/Banner.css";

import img1 from "../images/high_grade.jpg";
import img2 from "../images/ibanner.webp";
import img3 from "../images/ark.webp";

const slides = [
  { img: img1, title: "High Grade", price: "From ₹999" },
  { img: img2, title: "bandai", price: "Up to 40% Off" },
  { img: img3, title: "figurine", price: "Flat 50% Sale" }
];

export default function Banner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="banner-wrapper">
      <div
        className="banner-slider"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div className="banner-slide" key={i}>
            <img src={slide.img} alt="" />
            <div className="banner-text">
              <h2>{slide.title}</h2>
              <p>{slide.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
