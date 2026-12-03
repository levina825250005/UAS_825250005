import { useState } from "react";
import { Modal } from "bootstrap";

const kosong = { nama: "", email: "", pesan: "" };

export default function ChatWidget() {
  const [form, setForm] = useState(kosong);
  const [terkirim, setTerkirim] = useState(false);

  const ubah = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const kirim = (e) => {
    e.preventDefault();
    setTerkirim(true);
    setForm(kosong);
    // tutup modal setelah pesan terkirim
    setTimeout(() => {
      const el = document.getElementById("chatModal");
      const inst = el && Modal.getInstance(el);
      if (inst) inst.hide();
      setTerkirim(false);
    }, 1400);
  };

  return (
    <>
      <button
        type="button"
        className="chat-fab"
        data-bs-toggle="modal"
        data-bs-target="#chatModal"
        aria-label="Chat"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 1-2zm3 5v2h10V8H7zm0 4v2h7v-2H7z" />
        </svg>
      </button>

      {/* Modal diletakkan di luar tombol agar tidak tertutup backdrop */}
      <div className="modal fade" id="chatModal" tabIndex="-1" aria-labelledby="chatModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <form className="modal-content" onSubmit={kirim}>
            <div className="modal-header">
              <h5 className="modal-title fs-6" id="chatModalLabel">
                Silakan berikan pesan disini!
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Tutup" />
            </div>

            <div className="modal-body">
              {terkirim && (
                <div className="alert alert-success py-2" role="alert">
                  Pesan berhasil dikirim. Terima kasih!
                </div>
              )}
              <div className="mb-3">
                <label htmlFor="chatNama" className="form-label">Nama</label>
                <input
                  id="chatNama"
                  name="nama"
                  type="text"
                  className="form-control"
                  placeholder="Masukkan nama Anda"
                  value={form.nama}
                  onChange={ubah}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="chatEmail" className="form-label">Email</label>
                <input
                  id="chatEmail"
                  name="email"
                  type="email"
                  className="form-control"
                  placeholder="nama@example.com"
                  value={form.email}
                  onChange={ubah}
                  required
                />
              </div>
              <div className="mb-1">
                <label htmlFor="chatPesan" className="form-label">Isi Pesan</label>
                <textarea
                  id="chatPesan"
                  name="pesan"
                  rows="4"
                  className="form-control"
                  placeholder="Tuliskan pesan Anda di sini..."
                  value={form.pesan}
                  onChange={ubah}
                  required
                />
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary btn-sm" data-bs-dismiss="modal">
                Batal
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                kirim pesan
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
