import React from 'react'

// import { BrowserRouter, Link } from "react-router-dom";
function Pricing() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row between">
        <div className="col-lg-6 p-5">
          <h1 className="fs-3 mb-5">Unbeatable pricing</h1>
          <p className='justify'>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
          <a href="/" className='fs-5 mt-2 textDe'>See pricing </a>  <span><i class="fa-solid fa-arrow-right-long" style={{color: "rgb(13, 53, 237)"}}></i></span>
        </div>
        <div className="col-lg-6 p-5">
          <img style={{ width: '30%' }} src="assests/images/pricingEquity.svg" alt="" />
          <img style={{ width: '30%' }} src="assests/images/pricingEquity.svg" alt="" />
          <img style={{ width: '30%' }} src="assests/images/intradayTrades.svg" alt="" />
        </div>
      </div>
    </div>
  )
}

export default Pricing