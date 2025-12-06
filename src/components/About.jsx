import React from "react";
import Services from "./Services";
// import TourList from "./TourList";
import Trips from "./Trips";



const About = () => {
  return (
    <>
      <div className="container-fluid ">
        <div className="image-container">
          <img
            src="/assets/aboutimg.jpg"
            alt=""
            className="w-100 bg-img "
            style={{ height: "800px" }}
          />
          <div className="text-box">
            <h1 className="aboutheading ">About Us</h1>
            <p>Find your next adventure with the best places to visit.</p>
          </div>
        </div>

        <div className=" container-fluid story">
          <div className="row">
            <h1 className="p-5 mt-5">Our Story</h1>
           <div className="container storysec">
             <p className="mt-5 mb-5 text-secondary">
              Every journey begins with a dream — and ours started with the
              desire to explore the unexplored. We are a team of passionate
              travelers who believe that every destination has a heartbeat,
              every culture has a story, and every trip has the power to change
              us. What began as a small idea to collect travel memories has
              grown into a platform that inspires thousands of travelers to see
              the world differently. From hidden waterfalls to iconic cities,
              from peaceful nature escapes to thrilling adventures — we help you
              experience places the way locals do. Our mission is simple: Make
              travel easier, richer, and unforgettable. <br /> <br /> We curate the best
              destinations, offer handpicked experiences, and guide you with
              practical tips that turn your travel dreams into reality. Whether
              you're a solo explorer, a couple seeking romance, or a family on
              vacation — we’re here to be a part of your story. Because for us,
              Travel isn’t just about places… it’s about moments that stay with
              you forever.
            </p>
           
           </div>
          </div>
        </div>
      </div>

       <h1 className="text-center py-4 ">Services</h1>
        <Services/>
      <Trips/>
     
    </>
  );
};

export default About;
