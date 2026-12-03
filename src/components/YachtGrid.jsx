import Pic from "./Pic.jsx";
import Reveal from "./Reveal.jsx";
import { yachts } from "../data/data.js";

// Kartu yacht 3 kolom: foto di atas, kotak info di bawah
export default function YachtGrid() {
  return (
    <section className="section">
      <div className="container">
        <div className="row gy-4">
          {yachts.map((y, i) => (
            <Reveal key={i} delay={(i % 3) * 120} className="col-lg-4 col-md-6">
              <div className="yacht-card">
                <div className="yacht-img">
                  <Pic name={y.img} alt={y.name} />
                </div>
                <div className="yacht-info">
                  <div className="yacht-top">
                    <small>{y.place}</small>
                    <span>{y.rating}/5</span>
                  </div>
                  <h5>{y.name}</h5>
                  <p>12 Guests . 6 Beds . 2 Cabins . 1 Bathroom</p>
                  <strong className="yacht-price">${y.price} / week</strong>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
