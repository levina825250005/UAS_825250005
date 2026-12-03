import React from 'react';

function GoogleMaps() {
    return (
        <section className="py-5">
            <div className="container">
                <h2 className="text-center mb-4">
                    Our Location
                </h2>

                <div className="card-shadow-sm">
                    <div className="card-body">
                        <h5 className="card-title mb-3">
                            Central Park Mall</h5>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31733.64158729294!2d106.7876352!3d-6.1702144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f6f5802f381d%3A0xe816d65037c3207a!2sCentral%20Park%20Mall!5e0!3m2!1sen!2sid!4v1794884751972!5m2!1sen!2sid"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            loading="lazy"
                            allowFullScreen
                            title="Our Location"
                        >
                        </iframe>
                        <hr className="my-4" />
                        <h5 className="mb-3">Send us a message</h5>

                        <div className="mb-3">
                            <label className="form-label">Full Name</label>
                            <input type="text" className="form-control" placeholder="Enter your full name" />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Email Address</label>
                            <input type="email" className="form-control" placeholder="Enter your email address" />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Phone Number</label>
                            <input type="tel" className="form-control" placeholder="Enter your phone number" />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Message</label>
                            <textarea className="form-control" rows="4" placeholder="Enter your message"></textarea>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default GoogleMaps;