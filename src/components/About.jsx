import React from "react";
import Services from "./Services";
import Trips from "./Trips";

const About = () => {
  return (
    <>
      <div className="container-fluid p-0">
        {/* ---------- HERO SECTION ---------- */}
        <div className="position-relative">
          <img
            src="/assets/aboutimg.jpg"
            alt="about"
            className="w-100"
            style={{
              height: "60vh",
              objectFit: "cover",
            }}
          />

          <div
            className="position-absolute top-50 start-50 translate-middle text-center text-white px-2 px-md-3"
            style={{ textShadow: "2px 2px 6px rgba(0,0,0,0.6)" }}
          >
            <h1 className="fw-bold display-6 display-md-4">About Us</h1>
            <p className="fs-6 fs-md-5">
              Find your next adventure with the best places to visit.
            </p>
          </div>
        </div>

        {/* ---------- OUR STORY SECTION ---------- */}
        <div className="container py-4 py-md-5">
          <div className="row justify-content-center">
            <div className="col-12 text-center mb-3">
              <h1 className="fw-bold fs-2 fs-md-1">Our Story</h1>
            </div>

            <div className="col-12 col-md-10 col-lg-8">
              <p className="text-secondary fs-6 fs-md-5 lh-base lh-md-lg px-2 px-md-0 text-justify">
                Every journey begins with a dream — and ours started with the
                desire to explore the unexplored. We are a team of passionate
                travelers who believe that every destination has a heartbeat,
                every culture has a story, and every trip has the power to
                change us.
                <br />
                <br />
                What began as a small idea to collect travel memories has grown
                into a platform that inspires thousands of travelers to see the
                world differently. From hidden waterfalls to iconic cities, from
                peaceful nature escapes to thrilling adventures — we help you
                experience places the way locals do.
                <br />
                <br />
                Our mission is simple: Make travel easier, richer, and
                unforgettable. Whether you're a solo explorer, a couple seeking
                romance, or a family on vacation — we’re here to be a part of
                your story. Because for us, travel isn’t just about places… it’s
                about moments that stay with you forever.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- SERVICES SECTION ---------- */}
      <h1 className="text-center py-3 fs-2 fs-md-1">Services</h1>
      <Services />

      {/* ---------- TRIPS SECTION ---------- */}
      <Trips />
    </>
  );
};

export default About;
