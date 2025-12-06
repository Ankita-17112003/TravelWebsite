import React from "react";

const Contact = () => {
  return (
    <div className="container py-5">
      
      <div className="row justify-content-center ">
        <div className="col-lg-8 text-center">
          <h2 className="fw-bold">Contact Us</h2>
          <p className="text-muted fs-5 mt-3">
            Have questions or need help planning your next trip? 
            We're here to help! Send us a message and we'll get back to you soon.
          </p>
        </div>
      </div>

      <div className="row justify-content-center mt-4 ">
        <div className="col-lg-8">
          <form className="p-5 rounded shadow-lg bg-white ">

            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-control" placeholder="Enter your name" />
            </div>

            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-control" placeholder="Enter your email" />
            </div>

            <div className="mb-3">
              <label className="form-label">Subject</label>
              <input type="text" className="form-control" placeholder="Message subject" />
            </div>

            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea 
                className="form-control" 
                rows="5" 
                placeholder="Write your message here..."
              ></textarea>
            </div>

            <button className="btn btn-primary w-100 py-2 fs-5">
              Send Message
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
