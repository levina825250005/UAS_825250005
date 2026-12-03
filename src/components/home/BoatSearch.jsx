import { useState } from "react";
import "../../styles/durasi.css";

// Kotak pencarian putih yang ada di bawah hero
export default function BoatSearch() {
  // durasi = pilihan yang lagi dipilih, awalnya kosong
  const [durasi, setDurasi] = useState("");

  // daftar pilihan dropdown
  const pilihan = [
    "Half Day (4 jam)",
    "Full Day (8 jam)",
    "Sunset Cruise (3 jam)",
    "Overnight (2 hari)",
  ];

  return (
    <div className="container search-wrap">
      <form className="search-box" onSubmit={(e) => e.preventDefault()}>
        <div className="field">
          <label>Pick - Up Date:</label>
          <input type="date" />
        </div>

        {/* ini yang tadinya Drop - Up Date, sekarang jadi dropdown bootstrap */}
        <div className="field">
          <label>Rental Duration</label>
          <div className="dropdown">
            <button
              className="btn dropdown-toggle tombol-durasi"
              type="button"
              data-bs-toggle="dropdown"
            >
              {durasi === "" ? "Select Duration" : durasi}
            </button>
            <ul className="dropdown-menu">
              {pilihan.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className="dropdown-item"
                    onClick={() => setDurasi(item)}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="field">
          <label>Select Make</label>
          <select defaultValue="">
            <option value="">All Makes</option>
            <option>Sailing Yacht</option>
            <option>Motor Yacht</option>
            <option>Catamaran</option>
          </select>
        </div>
        <button className="btn-blue">Search</button>
      </form>
    </div>
  );
}
