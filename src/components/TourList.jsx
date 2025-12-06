import React from "react";
import { tourData } from "../data";
import TourCard from "./TourCard";

const TourList = () => {
  return (
    <div className="container">
      <div className="row place-section">
        <div className="col text-center">
          <h1>Popular Places</h1>
          <p className="fs-5 w-50 m-auto text-secondary">
            Experience the Wonder of Incredible Places Chosen to Make Your Trips
            Extraordinary
          </p>
        </div>
      </div>

      <div className="row g-4 mt-5">
        {tourData.map((item) => (
          <div key={item.id} className="col-md-4">
            <TourCard item={item} />
          </div>
        ))}
      </div>

      <div className="row mt-5  text-center">
        <div className="col">
          <button
            type="button"
            className="btn btn-danger p-2 px-3 fw-semibold mb-5 subscribe-btn "
          >
            More Places
          </button>
        </div>
      </div>
    </div>
  );
};

export default TourList;
