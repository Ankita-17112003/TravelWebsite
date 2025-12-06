import React from "react";

const TourCard = ({ item }) => {
  return (
    <div className="tour-card">
      <div className="img-box">
        <img src={item.image} alt="" />
        <span className="price-tag">{item.price}</span>
      </div>

      <div className="content">
        <h4 className="title">{item.title}</h4>
        <p className="location">{item.location}</p>

        <div className="ratings">
          ⭐⭐⭐⭐⭐ <span>{item.reviews}</span>
        </div>

        <div className="days">⏱ {item.days}</div>
      </div>
    </div>
  );
};

export default TourCard;
