import React from "react";

const Tripcards = ({ image, date, title }) => {
  return (
    <>
      <div className=" col-12 col-md-4   ">
        <div className="card  border-0 shadow h-75 rounded-4 overflow-hidden shadow-lg  m-auto" >
          <img src={image} className="card-img-top tripimg " alt="..." />
          {/* <div className="card-body h-50 d-flex flex-column d-inline justify-content-end"> */}
            <h5 className="card-title p-2   text-secondary">{date}</h5>
            <p className="card-text p-3">{title}</p>
          {/* </div> */}
        </div>
      </div>
    </>
  );
};

export default Tripcards;
