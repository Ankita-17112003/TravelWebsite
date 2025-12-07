import React from "react";

const Contact = () => {
  return (
    <div className="container py-5">

      {/* Heading Section */}
      <div className="text-center mb-5">
        <h1 className="fw-bold display-5">Contact Us</h1>
        <p className="text-muted fs-5 mt-2 w-75 mx-auto">
          Have questions about your next trip? Our team is here to help you with travel plans,
          destinations, and booking assistance.
        </p>
      </div>

      <div className="row g-5">

        {/* Contact Info Card */}
        <div className="col-lg-4">
          <div className="p-4 p-lg-5 rounded shadow bg-white h-100">

            <h4 className="fw-bold mb-4">Reach Us At</h4>

            <div className="mb-3">
              <h6 className="fw-bold mb-1">📧 Email</h6>
              <p className="text-muted mb-0">support@travelgo.com</p>
            </div>

            <div className="mb-3">
              <h6 className="fw-bold mb-1">📞 Phone</h6>
              <p className="text-muted mb-0">+91 98765 43210</p>
            </div>

            <div className="mb-4">
              <h6 className="fw-bold mb-1">📍 Office Address</h6>
              <p className="text-muted mb-0">
                2nd Floor, MG Road  
                <br /> Pune, Maharashtra – 411001
              </p>
            </div>

            <hr />

            <p className="text-muted small mt-3">
              We typically respond within 24 hours.  
              Drop a message anytime — we’re excited to help you plan your journey!
            </p>

          </div>
        </div>

        {/* Contact Form */}
        <div className="col-lg-8">
          <div className="p-4 p-lg-5 rounded shadow bg-white">

            <h4 className="fw-bold mb-4">Send Us a Message</h4>

            <form>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input 
                    type="text" 
                    className="form-control form-control-lg" 
                    placeholder="Your full name" 
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold">Email Address</label>
                  <input 
                    type="email" 
                    className="form-control form-control-lg" 
                    placeholder="example@mail.com" 
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Subject</label>
                <input 
                  type="text" 
                  className="form-control form-control-lg" 
                  placeholder="What is this about?" 
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">Message</label>
                <textarea 
                  className="form-control form-control-lg" 
                  rows="6" 
                  placeholder="Type your message here..."
                ></textarea>
              </div>

              <button className="btn btn-primary w-100 py-2 fs-5 rounded-pill">
                Send Message
              </button>
            </form>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
