import React from "react";
import DestinationCard from "./DestinationCard";
import { data } from "../data";

const Destination = () => {
  return (
    <>
      <div className="container-fluid pb-5 ">
        <div className="row">
          <div className=" destination-sec col-12 col-md-12 ">
            <h1 className="fw-normal destination text-center pt-2">
              Popular Destination
            </h1>
            <p className="fw-lighter w-50 m-auto text-center fs-5">
              Step Into a World Full of Beauty and Culture With Our Top Popular
              Destinations
            </p>
          </div>
        </div>
      </div>

      <div className="row justify-content-center mx-auto g-4 ">
        {data.map((item) => (
          <div
            key={item.id}
            className="col-12 col-sm-6 col-md-4 col-lg-4 d-flex  justify-content-center"
          >
            <DestinationCard
              image={item.image}
              title={item.title}
              places={item.places}
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default Destination;
