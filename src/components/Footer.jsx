import React from "react";

const Footer = () => {
  return (
    <>
      <div className="container-fluid bg-light text-dark py-5 mt-5">

        <div className="row text-center text-md-start">

          {/* Logo Section */}
          <div className="col-12 col-md-4 mb-4 d-flex flex-column align-items-center align-items-md-start">
            <img
              src="/assets/logo.png.webp"
              alt="logo"
              className="img-fluid mb-3"
              style={{ maxWidth: "180px" }}
            />
            <p className="text-muted small">
              Explore the world with us — plan your next adventure today!
            </p>

            {/* Social Icons */}
            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-dark fs-4">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-dark fs-4">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-dark fs-4">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="text-dark fs-4">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="col-12 col-md-4 mb-4">
            <h4 className="fw-bold">Company</h4>
            <ul className="list-unstyled mt-3">
              <li className="mb-2 companylist">Pricing</li>
              <li className="mb-2 companylist">About</li>
              <li className="mb-2 companylist">Gallery</li>
              <li className="mb-2 companylist">Contact</li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="col-12 col-md-4 mb-4">
            <h4 className="fw-bold text-center text-md-start">Popular Destinations</h4>

            <div className="row mt-3 text-center text-md-start">
              <div className="col-6">
                <ul className="list-unstyled">
                  <li className="mb-2 companylist">Indonesia</li>
                  <li className="mb-2 companylist">India</li>
                  <li className="mb-2 companylist">Italy</li>
                  <li className="mb-2 companylist">France</li>
                </ul>
              </div>

              <div className="col-6">
                <ul className="list-unstyled">
                  <li className="mb-2 companylist">America</li>
                  <li className="mb-2 companylist">Switzerland</li>
                  <li className="mb-2 companylist">Canada</li>
                  <li className="mb-2 companylist">England</li>
                </ul>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="text-center mt-4 pt-3 border-top border-secondary">
          <p className="mb-0 text-muted small">
            © 2024 TravelGo. All Rights Reserved.
          </p>
        </div>

      </div>
    </>
  );
};

export default Footer;
