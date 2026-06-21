import React from 'react'
import '../../index.css'

function Stats() {
  return (
    <div className="container mt-5">
      <div className="row between">
        <div className="col-lg-6 p-5">
          <h1 className='mb-5 fs-4'>Trust with confidence</h1>
          <div className="content  justify">
            <h1 className='fs-4'>Customer-first always</h1>
            <p className="" style={{ lineHeight: "2" }}>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
          </div>
          <div className="content justify">
            <h1 className='fs-4'>No spam or gimmicks</h1>
            <p className="" style={{ lineHeight: "2" }}>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>
          </div>
          <div className="content justify">
            <h1 className='fs-4'>The Zerodha universe</h1>
            <p className="" style={{ lineHeight: "2" }}>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
          </div>
          <div className="content justify">
            <h1 className='fs-4'>Do better with money</h1>
            <p className="" style={{ lineHeight: "2" }}>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
          </div>
        </div>
        <div className="col-lg-6 p-5">
          <img src="assests/images/ecosystem.png" alt="" style={{ width: "100%" }} />
          <a href="#" className='textDe fs-5 my-5'>Explore our products<i class="fa-solid fa-arrow-right-long" style={{ color: "rgb(13, 53, 237)" }}></i></a>
          <a href="#" className='textDe fs-5 mx-5'>Try Kite demo <i class="fa-solid fa-arrow-right-long" style={{ color: "rgb(13, 53, 237)" }}></i></a>

        </div>
      </div>
    </div>

  )
}

export default Stats