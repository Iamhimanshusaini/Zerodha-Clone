import React from 'react';

function Education() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-lg-6 text-center">
          <img className='' src="assests/images/education.svg" alt="" style={{width:"70%"}} />
        </div>
        <div className="col-lg-6 p-5">
          <div className='justify'>
            <h1 className='fs-4 mb-5 mt-lg-5'>Free and open market education</h1>
            <p className="">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
            <a href="" className='textDe fs-5'>Varsity  <i class="fa-solid fa-arrow-right-long" style={{ color: "rgb(13, 53, 237)" }}></i></a>

            <p className='mt-5'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
            <a href="" className='textDe fs-5'>TradingQ&A  <i class="fa-solid fa-arrow-right-long" style={{ color: "rgb(13, 53, 237)" }}></i></a>

          </div>

        </div>
      </div>
    </div>
  )
}

export default Education