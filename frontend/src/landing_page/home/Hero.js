import React from 'react';

function Hero() {
  return (
    <div className="container mb-5">
      <div className="row  text-center">
       <img src="assests/images/homeHero.png" alt="" />
       <h1 className='mt-5 fs-10'>Invest in everything</h1>
       <p className='mt-3 fs-7'>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
       <button className='mt-4 p-2 btn btn-primary'>Signup for free</button>
      </div>
    </div>
  )
}

export default Hero;