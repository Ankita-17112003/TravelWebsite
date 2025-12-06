import React from 'react'

const Hero = () => {
  return (
   <>
   
   <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="/assets/indonesia.jpg" className="d-block  img-slide" alt="..."/>
      <div className="carousel-caption d-none d-md-block">
        <h5 className='text-capitalize'>indonesia</h5>
        <p>Indonesia is a stunning travel destination known for its beautiful beaches, lush rainforests, volcanoes, and rich cultural heritage.</p>
       <button type="button" className="btn explore">Explore Now</button>
      </div>
    </div>
    <div className="carousel-item">
      <img src="/assets/australiaa.jpg" className="d-block  img-slide" alt="..."/>
      <div className="carousel-caption d-none d-md-block">
        <h5 className='text-capitalize' >australia</h5>
        <p>Australia is a vibrant travel destination famous for its iconic landmarks, unique wildlife, stunning beaches, and adventurous outdoor experiences.</p>
        <button type="button" className="btn  explore">Explore Now</button>
        
      </div>
    </div>
    <div className="carousel-item">
      <img src="/assets/switzerland2.jpg" className="d-block img-slide" alt="..."/>
      <div className="carousel-caption d-none d-md-block">
        <h5 className='text-capitalize'>switzerland</h5>
        <p className='text-dark'>Switzerland is a breathtaking travel destination knowFn for its majestic Alps, crystal-clear lakes, charming towns, and world-className scenic train journeys.</p>
        <button type="button" className="btn explore">Explore Now</button>

       
      </div>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
   </>
  )
}

export default Hero