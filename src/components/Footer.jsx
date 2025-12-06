import React from "react";

const Footer = () => {
  return (
    <>
      <div className=" footer-fix container-fluid footersec ">
        <div className="row footer text-light">
          <div className="col-12 col-md-4 text-center pt-5 ">
            <img src="/assets/logo.png.webp" alt="logo" />
          </div>

          <div className="col-12 col-md-4  ">
            <h3>Company</h3>
            <ul>
              <li className="companylist">pricing</li>
              <li className="companylist"> about</li>
              <li className="companylist">gallary</li>
              <li className="companylist">contact</li>
            </ul>
          </div>

          <div className="col-12 col-md-4  ">
            <h3 className="text-center">Popular Destination</h3>
            <div class="row text-center">
              <div className="col-12 col-md-6">
                <ul>
                  <li className="companylist">indonesia</li>
                  <li className="companylist"> india</li>
                  <li className="companylist">itali</li>
                  <li className="companylist">franch</li>
                </ul>
              </div>

              <div className="col-12 col-md-6">
                <ul>
                  <li className="companylist">america</li>
                  <li className="companylist"> switzerland</li>
                  <li className="companylist">canada</li>
                  <li className="companylist">england</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
