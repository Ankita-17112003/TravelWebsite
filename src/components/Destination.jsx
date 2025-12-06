import React from "react";
import DestinationCard from "./DestinationCard";
import { data } from "../data";


const Destination = () => {
  return (
    <>
      <div className="container-fluid pt-2">
        <div className="row">
          <div className=" destination-sec col-12 col-md-12 ">
            <h1 className="fw-normal destination text-center pt-5">
              Popular Destination
            </h1>
            <p className="fw-lighter w-50 m-auto text-center fs-5">
              Step Into a World Full of Beauty and Culture
With Our Top Popular Destinations
            </p>
          </div>
        </div>
      </div>

      <div className="container py-5">
        <div className="row">
          {data.map((item) => (
            <DestinationCard
              key={item.id}
              image={item.image}
              title={item.title}
              places={item.places}
            />
          ))}
        </div>
      </div>

      
    </>
  );
};

export default Destination;
