import React from 'react'
import imagea from "../assests/corousel01.png"
import imageb from "../assests/corousel2.png"

const Dashinfo = () => {
  return (


    <div style={{width:"100vw"}}>
      <h3 className='text-center  mt-4'>build portfolio's qucikly</h3>
      <div className='container mt-4 mb-4'>
        <div id="carouselExample" className="carousel slide" style={{maxWidth:"900px",margin:"auto"}}>
  <div className="carousel-inner">
    <div className="carousel-item active" style={{height:"50vh"}}>
      <img src={imagea} className="d-block w-100" alt="..." style={{objectFit:"cover",borderRadius:"12px",boxShadow:"0 10px 25px rgba(0,0,0,0.3)"}}/>
    </div>
    <div className="carousel-item" style={{height:"50vh"}}>
      <img src={imageb} className="d-block w-100" alt="..." style={{objectFit:"cover",borderRadius:"12px",boxShadow:"0 10px 25px rgba(0,0,0,0.3)"}}/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div></div>
      <h5 className='text-center'>use in pc for better expericence</h5>
      <h5>why choose codefolio?</h5>
      <ul className='m-5'>
        <li className='mt-3'>fast and easy portfolio creations</li>
        <li className='mt-3'>Fully responsive design</li>
        <li className='mt-3'>Designed for students & developers</li>
        <li className='mt-3'>Get your link in inspect at portfolio page</li>
        <li className='mt-3'>share your portfolio anywhere</li>
      </ul>

      <h5 className='m-3 text-center'>GET YOUR PORT-FOLIO -- BUILD YOUR CARRIER</h5>
    </div>
  )
}

export default Dashinfo
