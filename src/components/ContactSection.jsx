import { useState } from "react";
import Reveal from "./Reveal.jsx";
import SectionTitle from "./SectionTitle.jsx";

// Form kontak (kiri) + Google Maps (kanan)
export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <SectionTitle script="Contact" title="Send Your Message" />
        </Reveal>

        <div className="row gy-4 align-items-center contact-row">
          <Reveal dir="left" className="col-lg-6">
            <form className="contact-form" onSubmit={onSubmit}>
              <h3>Contact form</h3>
              <div className="row g-3">
                <div className="col-md-6">
                  <input name="name" value={form.name} onChange={onChange} placeholder="Name" required />
                </div>
                <div className="col-md-6">
                  <input type="email" name="email" value={form.email} onChange={onChange} placeholder="Email" required />
                </div>
                <div className="col-12">
                  <input name="subject" value={form.subject} onChange={onChange} placeholder="Subject" />
                </div>
                <div className="col-12">
                  <textarea name="message" rows="3" value={form.message} onChange={onChange} placeholder="Message" required />
                </div>
                <div className="col-12">
                  <button type="submit" className="contact-submit">
                    {sent ? "Message Sent ✓" : "Submit Message"}
                  </button>
                </div>
              </div>
            </form>
          </Reveal>

          <Reveal dir="right" delay={150} className="col-lg-6">
            <div className="contact-map">
              <iframe
                title="London Eye"
                src="https://www.google.com/maps?q=London+Eye&output=embed"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
