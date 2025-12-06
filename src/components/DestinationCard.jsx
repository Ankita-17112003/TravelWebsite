import React from "react";

const DestinationCard = ({ image, title, places }) => {
  return (
    <div className="col-12 col-md-4 mb-4 py-1">
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden desticard">
        <img src={image} className="card-img-top " alt={title} />

        <div className="card-img-overlay d-flex flex-column d-inline justify-content-end p-3 cardtext">
          <h4 className="text-white mb-2 ">{title}</h4>
          <span className="badge bg-info   py-2 w-25 fw-semibold">
            {places} Places
          </span>
        </div>
      </div>
      
    </div>
  );
};

export default DestinationCard;
