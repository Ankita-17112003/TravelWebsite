import React from 'react'

const Location = () => {
  return (
   <>
    <div className=' container-fluid p-5 findlocation text-light'>  
       <div className="row">
        <div className="col-12 col-md-4">
             <p className='fs-2 fw-semibold'>Where you want to go ? </p>
        </div>
        <div className="col-12 col-md-2">
             <p className=''>
                <input type="text" placeholder='Where to go ?' className='border-none w-75 p-2 text-light rounded inputtext'/> </p>
        </div>
         <div className="col-12 col-md-2">
             <p className=''>
                <input type="date" placeholder='Where to go ?' className='border-none w-75 text-light p-2 rounded inputtext'/> </p>
        </div>
         <div className="col-12 col-md-2">
             <p className=''>
                <input type="text" placeholder='Where to go ?' className='border-none w-75 text-light p-2 rounded inputtext'/> </p>
        </div>
         <div className="col-12 col-md-2">
             
                <button type="button" className="btn btn-danger ">Search</button>
            
        </div>
        
       </div>
    </div>
   </>
  )
}

export default Location