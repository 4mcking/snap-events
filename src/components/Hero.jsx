import React from "react";
import "./Hero.css";
import image from "../assets/movie-image.png";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-image">
          <img src={image} alt="preview" />
        </div>

        <div className="hero-content">
          <h1 className="hero-title">
            <span className="line">Imagine if</span>
            <span className="line highlight">Snapchat</span>
            <span className="line">had events.</span>
          </h1>

          <p className="hero-desc">
            Easily host and share events with your friends across any social media.
          </p>

          <div className="hero-cta">
            <button className="btn">🎉 Create my event</button>
          </div>
        </div>
      </div>
    </section>
  );
}
