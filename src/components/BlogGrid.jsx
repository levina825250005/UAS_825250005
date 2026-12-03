import Pic from "./Pic.jsx";
import Reveal from "./Reveal.jsx";
import { blogGrid } from "../data/data.js";

export default function BlogGrid() {
  return (
    <section className="section">
      <div className="container">
        <div className="row gy-4 align-items-start">
          {blogGrid.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 120} className="col-lg-4 col-md-6">
              <article className="bgrid-card">
                <div className="bgrid-img" style={{ height: b.h }}>
                  <Pic name={b.img} alt={b.title} />
                </div>
                <div className="bgrid-body">
                  <span className="bgrid-tag">tripzap</span>
                  <h5>{b.title}</h5>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Read More <i className="fa-solid fa-arrow-right" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
