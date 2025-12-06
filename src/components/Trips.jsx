import React from "react";
import Tripcards from "./Tripcards";
import { tripData } from "../data";

const Trips = () => {
  return (
    <div className="container py-5">

      <h1 className="text-center fw-normal mb-5">Recent Trips</h1>

      <div className="row justify-content-center g-4">
        {tripData.map((item) => (
          <div 
            key={item.id} 
            className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex"
          >
            <Tripcards
              image={item.image}
              date={item.date}
              title={item.title}
            />
          </div>
        ))}
      </div>
      
    </div>
  );
};

export default Trips;
