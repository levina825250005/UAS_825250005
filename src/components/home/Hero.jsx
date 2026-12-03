import Pic from "../Pic.jsx";
import { heroSlides } from "../../data/data.js";

export default function Hero() {
  return (
    <section className="hero">
      <div id="heroCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="6000">
        <div className="carousel-indicators">
          {heroSlides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to={i}
              className={i === 0 ? "active" : ""}
              aria-current={i === 0 ? "true" : undefined}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <div className="carousel-inner">
          {heroSlides.map((s, i) => (
            <div key={s.title} className={`carousel-item ${i === 0 ? "active" : ""}`}>
              <Pic name={s.img} className="hero-bg" />
              <div className="hero-overlay" />
              <div className="hero-content">
                <h1>{s.title}</h1>
                <p>{s.text}</p>
                <a href="#" className="btn-outline-light-x" onClick={(e) => e.preventDefault()}>
                  Discover More
                </a>
              </div>
            </div>
          ))}
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Sebelumnya</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Berikutnya</span>
        </button>
      </div>
    </section>
  );
}
