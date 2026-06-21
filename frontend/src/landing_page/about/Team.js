import React from 'react'

function Team() {
  return (
    <div className="container">
      <div className="row text-center mb-5">
        <h1>People</h1>
      </div>

      <div className="row mt-5 justify-content-center">
        <div className="col-lg-6 text-center p-3">
          <img className='' src="assests/images/nithinkamath.jpg" alt="nithinkamath.jpg" style={{ width: "30%", borderRadius: "100%" }} />
          <h2 className='mt-5 tex-center fs-6'>Nithin Kamath</h2>
          <h6 className='tex-center fontsize'>Founder, CEO</h6>
        </div>
        <div className="col-lg-6 justify p-3" style={{lineHeight:"2", fontSize:"14px"}}>
          <p> Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

          <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

          <p> Playing basketball is his zen.</p>

          <p>  <a href="">Connect on Homepage</a> <a href="">/ TradingQnA</a> <a href="">/ Twitter</a></p>
        </div>
      </div>
    </div>
  )
}

export default Team