import React from 'react'
import Servicecards from './Servicecards'
import { serviceData } from "../data";

const Services = () => {
  return (
    <div className="container">
        <div className="row">
          {serviceData.map((item) => (
            <Servicecards
              key={item.id}
              image={item.image}
              title={item.title}
              info={item.info}
            />
          ))}
        </div>

    </div>
  )
}

export default Services