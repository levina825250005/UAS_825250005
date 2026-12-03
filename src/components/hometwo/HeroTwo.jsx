import Pic from "../Pic.jsx";
import { heroTwoSlides } from "../../data/data.js";

export default function HeroTwo() {
  return (
    <section className="hero hero-two">
      <div id="heroTwoCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="6000">
        <div className="carousel-indicators">
          {heroTwoSlides.map((s, i) => (
            <button
              key={s.img}
              type="button"
              data-bs-target="#heroTwoCarousel"
              data-bs-slide-to={i}
              className={i === 0 ? "active" : ""}
              aria-current={i === 0 ? "true" : undefined}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <div className="carousel-inner">
          {heroTwoSlides.map((s, i) => (
            <div key={s.img} className={`carousel-item ${i === 0 ? "active" : ""}`}>
              <Pic name={s.img} className="hero-bg" />
              <div className="hero-overlay soft" />
              <div className="container hero-two-content">
                <h1>{s.title}</h1>
                <p>
                  Yachting is one of life's greatest pleasures! We help create unforgettable yacht charters from start
                  to finish.
                </p>
                <div className="hero-two-actions">
                  <a href="#" className="btn-ghost" onClick={(e) => e.preventDefault()}>
                    Discover More
                  </a>
                  <button className="dash-play" aria-label="Play video">
                    <i className="fa-solid fa-play" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#heroTwoCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Sebelumnya</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroTwoCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Berikutnya</span>
        </button>
      </div>
    </section>
  );
}
