import { useState } from "react";
import SectionTitle from "../SectionTitle.jsx";
import "../../styles/location.css";

function GoogleMaps() {
  // satu state buat satu kolom form
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [telepon, setTelepon] = useState("");
  const [pesan, setPesan] = useState("");

  // errors = nyimpen pesan error tiap kolom
  const [errors, setErrors] = useState({});
  // alertBox = isi alert (sukses / gagal), awalnya kosong
  const [alertBox, setAlertBox] = useState(null);

  // dipanggil pas tombol Send Message diklik
  function kirimPesan(e) {
    e.preventDefault(); // biar halaman nggak reload
    const err = {};

    // cek nama
    if (nama.trim() === "") {
      err.nama = "Nama jangan kosong ya";
    } else if (!/^[A-Za-z ]+$/.test(nama)) {
      err.nama = "Nama cuma boleh huruf";
    }

    // cek email
    if (email.trim() === "") {
      err.email = "Email jangan kosong ya";
    } else if (!email.includes("@") || !email.includes(".")) {
      err.email = "Format email salah, contoh: nama@gmail.com";
    }

    // cek telepon (harus angka semua)
    if (telepon.trim() === "") {
      err.telepon = "Nomor telepon jangan kosong ya";
    } else if (!/^[0-9]+$/.test(telepon)) {
      err.telepon = "Nomor telepon harus angka";
    } else if (telepon.length < 10) {
      err.telepon = "Nomor telepon minimal 10 angka";
    }

    // cek pesan
    if (pesan.trim() === "") {
      err.pesan = "Pesannya diisi dulu ya";
    }

    setErrors(err);

    // kalau ada error -> alert gagal
    if (Object.keys(err).length > 0) {
      setAlertBox({ warna: "danger", teks: "Yah, pesan gagal dikirim. Cek lagi isian yang merah ya!" });
      return;
    }

    // kalau semua bener -> alert sukses terus kosongin form
    setAlertBox({ warna: "success", teks: "Yeay, pesan kamu berhasil dikirim!" });
    setNama("");
    setEmail("");
    setTelepon("");
    setPesan("");
  }

  return (
    <section className="lokasi-section">
      <div className="container">
        <SectionTitle script="Find Us" title="Our Location" />

        <div className="lokasi-card">
          <div className="row g-0">
            {/* bagian kiri = peta */}
            <div className="col-lg-6 peta-kiri">
              <h4>Universitas Tarumanagara</h4>
              <p>
                Letjen S. Parman St No.1, RT.6/RW.16, Tomang, Grogol Petamburan,
                West Jakarta City, Jakarta 11440
              </p>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d15866.728278940667!2d106.68641195!3d-6.173303799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sid!4v1796285935595!5m2!1sen!2sid"
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Peta Untar"
              ></iframe>
              <a
                href="https://maps.app.goo.gl/jAb6E21snfjFEpZu7"
                target="_blank"
                rel="noreferrer"
                className="tombol-maps"
              >
                Open in Maps
              </a>
            </div>

            {/* bagian kanan = form */}
            <div className="col-lg-6 form-kanan">
              <h5>Send us a message</h5>

              {/* alert bootstrap, cuma muncul kalau alertBox ada isinya */}
              {alertBox && (
                <div className={"alert alert-" + alertBox.warna + " alert-dismissible"}>
                  {alertBox.teks}
                  <button type="button" className="btn-close" onClick={() => setAlertBox(null)}></button>
                </div>
              )}

              <form onSubmit={kirimPesan} noValidate>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className={"form-control " + (errors.nama ? "is-invalid" : "")}
                    placeholder="Enter your full name"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                  />
                  <div className="invalid-feedback">{errors.nama}</div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className={"form-control " + (errors.email ? "is-invalid" : "")}
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <div className="invalid-feedback">{errors.email}</div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    className={"form-control " + (errors.telepon ? "is-invalid" : "")}
                    placeholder="Enter your phone number"
                    value={telepon}
                    onChange={(e) => setTelepon(e.target.value)}
                  />
                  <div className="invalid-feedback">{errors.telepon}</div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    rows="4"
                    className={"form-control " + (errors.pesan ? "is-invalid" : "")}
                    placeholder="Enter your message"
                    value={pesan}
                    onChange={(e) => setPesan(e.target.value)}
                  ></textarea>
                  <div className="invalid-feedback">{errors.pesan}</div>
                </div>

                <button type="submit" className="tombol-kirim">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GoogleMaps;
