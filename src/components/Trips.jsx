import React from "react";
import Tripcards from "./Tripcards";
import { tripData } from "../data";

const Trips = () => {
  return (
    <>
      <div className="container py-5">
        <div className="row">
          <h1 className="text-center fw-normal py-5 mb-4">Recent Trips</h1>
        </div>
        <div className="row">
          {tripData.map((item) => (
            <Tripcards
              key={item.id}
              image={item.image}
              date={item.date}
              title={item.title}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Trips;
