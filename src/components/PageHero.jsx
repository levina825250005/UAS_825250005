import { Link } from "react-router-dom";
import Pic from "./Pic.jsx";

export default function PageHero({ title, img = "hero-two-1", short = false }) {
  return (
    <section className={`page-hero ${short ? "short" : ""}`}>
      <Pic name={img} className="page-hero-bg" />
      <div className="page-hero-overlay" />
      <div className="page-hero-content">
        <h1>{title}</h1>
        <ul className="breadcrumb-x">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <i className="fa-solid fa-angle-right" />
          </li>
          <li>{title}</li>
        </ul>
      </div>
    </section>
  );
}
