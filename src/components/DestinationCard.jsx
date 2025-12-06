import React from "react";

const DestinationCard = ({ image, title, places }) => {
  return (
    <div className="d-flex w-100">
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden w-100 desticard position-relative">

        <img
          src={image}
          className="card-img-top"
          alt={title}
          style={{ height: "220px", objectFit: "cover" }}
        />

        <div className="card-img-overlay d-flex flex-column justify-content-end p-3 overlay-text">
          <h4 className="text-white mb-2 fs-5">{title}</h4>
          <span className="badge bg-info py-1 px-2 fw-semibold">
            {places} Places
          </span>
        </div>

      </div>
    </div>
  );
};

export default DestinationCard;
