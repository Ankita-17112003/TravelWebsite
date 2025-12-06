import React from 'react';

const Location = () => {
  return (
    <>
      <div className='container-fluid p-5 findlocation text-light'>
        <div className="row align-items-center">

          {/* Heading */}
          <div className="col-12 col-md-4 mb-3 mb-md-0">
            <p className='fs-2 fw-semibold'>Where you want to go?</p>
          </div>

          {/* Destination Input */}
          <div className="col-12 col-md-2 mb-3 mb-md-0 text-light">
            <input type="text" placeholder='Where to go?' className='form-control form-control-dark '
            />
          </div>

          {/* Start Date */}
          <div className="col-12 col-md-2 mb-3 mb-md-0">
            <input
              type="date"
              className='form-control text-dark bg-light border-none rounded '
            />
          </div>

          {/* Travel Type Dropdown */}
          <div className="col-12 col-md-2 mb-3 mb-md-0">
            <select className='form-select text-dark bg-light border-none rounded'>
              <option value="">Travel Type?</option>
              <option value="adventure">Adventure</option>
              <option value="leisure">Leisure</option>
              <option value="family">Family</option>
              <option value="business">Business</option>
            </select>
          </div>

          {/* Search Button */}
          <div className="col-12 col-md-2 d-grid">
            <button type="button" className="btn btn-danger w-100">Search</button>
          </div>

        </div>
      </div>
    </>
  );
};

export default Location;
