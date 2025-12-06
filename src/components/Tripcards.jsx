import React from "react";

const Tripcards = ({ image, date, title }) => {
  return (
    <div className="trip-card card border-0 shadow rounded-4 overflow-hidden h-100">
      <img src={image} className="card-img-top tripimg" alt="trip" />

      <div className="card-body">
        <h5 className="card-title text-secondary">{date}</h5>
        <p className="card-text mt-2">{title}</p>
      </div>
    </div>
  );
};

export default Tripcards;
