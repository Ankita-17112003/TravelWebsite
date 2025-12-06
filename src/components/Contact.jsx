import React from "react";

const Contact = () => {
  return (
    <div className="container py-5">

      <div className="text-center mb-5">
        <h2 className="fw-bold">Get in Touch</h2>
        <p className="text-muted fs-5 mt-2">
          We'd love to hear from you! Reach out for any travel assistance.
        </p>
      </div>

      <div className="row g-4">

        <div className="col-lg-4">
          <div className="p-4 rounded shadow bg-white h-100">

            <h4 className="fw-bold mb-3">Contact Information</h4>

            <p className="mb-2">
              <strong>Email:</strong>  
              <br /> support@travelgo.com
            </p>

            <p className="mb-2">
              <strong>Phone:</strong>  
              <br /> +91 98765 43210
            </p>

            <p className="mb-2">
              <strong>Office Address:</strong>
              <br /> Pune, Maharashtra — 411001
            </p>

            <hr />

            <p className="text-muted small">
              Our team usually replies within 24 hours.  
              Feel free to message us anytime!
            </p>

          </div>
        </div>

        <div className="col-lg-8">
          <div className="p-4 rounded shadow bg-white">

            <form>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Enter your name" 
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="Enter your email" 
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Subject</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Message subject" 
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea 
                  className="form-control" 
                  rows="5" 
                  placeholder="Write your message..."
                ></textarea>
              </div>

              <button className="btn btn-primary w-100 py-2 fs-5">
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
