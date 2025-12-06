import React from "react";

const Servicecards = ({image,title,info}) => {
  return (
    <>
     <div className="col-12 col-md-4 mb-4">
      <div className=" card border-0 shadow-sm rounded-4 overflow-hidden shadow-lg p-4 servicecard" >
        <img src={image} className="card-img-top  serviceimg" alt=".image" />
        <div className="card-body text-center d-flex flex-column d-inline justify-content-end p-3 ">
          <h5 className="card-title">{title}</h5>
          <p className="card-text text-secondary">
           {info}
          </p>
        </div>
      </div>
      </div>
    </>
  );
};

export default Servicecards;
