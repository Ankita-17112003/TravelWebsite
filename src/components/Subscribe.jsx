import React from "react";

const Subscribe = () => {
  return (
    <>
      <div className="container-fluid  subscribe-section">
        <div className="row p-5">
          <div className="col-12 col-md-6 text-light ">
            <h2>Subscribe Our Newsletter</h2>
            <p>
              Subscribe newsletter to get offers and about new places to
              discover.
            </p>
          </div>

          <div className="col-12 col-md-4">
            <input type="text" placeholder="Your mail"className="p-2 w-100 mailip mb-4" />
          </div>
           <div className="col-12 col-md-1 ">
            <button type="button" className="btn btn-danger  subscribe-btn border-none">Subscribe</button>
          </div>
         
        </div>
      </div>
    </>
  );
};

export default Subscribe;
