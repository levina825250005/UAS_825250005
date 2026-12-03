import Reveal from "../Reveal.jsx";
import SectionTitle from "../SectionTitle.jsx";
import { plans, planFeatures } from "../../data/data.js";
import "../../styles/pricingtable.css";

// Pricing Plan yang tadinya kartu, sekarang jadi tabel bootstrap
export default function Pricing() {
  return (
    <section className="section bg-grey">
      <div className="container">
        <Reveal>
          <SectionTitle script="Pricing Plan" title="Choose Your Pricing Plan" />
        </Reveal>

        {/* table-responsive biar tabelnya bisa digeser di HP */}
        <div className="table-responsive">
          <table className="table table-bordered table-striped table-hover text-center tabel-harga">
            {/* kepala tabel: nama paket */}
            <thead className="table-dark">
              <tr>
                <th>Features</th>
                {plans.map((paket) => (
                  <th key={paket.name}>{paket.name}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {/* baris harga */}
              <tr>
                <td>Price</td>
                {plans.map((paket) => (
                  <td key={paket.name} className="harga">
                    ${paket.price} <small>/ Week</small>
                  </td>
                ))}
              </tr>

              {/* satu baris buat satu fitur */}
              {planFeatures.map((fitur, index) => (
                <tr key={fitur}>
                  <td>{fitur}</td>
                  {plans.map((paket) => (
                    <td key={paket.name}>
                      {/* kalau index fitur ada di paket.off berarti nggak dapet (silang) */}
                      {paket.off.includes(index) ? "❌" : "✅"}
                    </td>
                  ))}
                </tr>
              ))}

              {/* baris tombol */}
              <tr>
                <td></td>
                {plans.map((paket) => (
                  <td key={paket.name}>
                    <button className="btn btn-primary btn-sm">Choose Plan</button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
