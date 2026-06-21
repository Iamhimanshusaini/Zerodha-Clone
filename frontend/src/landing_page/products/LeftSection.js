import React from 'react'

function LeftSection({productName ,productDesc,productImgUrl,googleImgUrl,appleImgUrl}) {
    return (
        <div className="container-lg">
            <div className="row p-3">
                <div className="col-lg-6">
                    <img src={productImgUrl} alt="" style={{width:"70%"}}/>
                </div>
                <div className="col-lg-6">
                    <h1 className='fs-4'>{productName}</h1>
                    <p className='mt-5'>{productDesc}</p>
                    <div className='mt-6'>
                        <a href="">Try demo →</a>
                        <a href="" style={{marginLeft:"50px"}}>  Learn more →</a>
                    </div>
                    <div className='mt-4'>
                        <a href=""><img src={googleImgUrl} alt="" /></a>
                        <a href="" style={{marginLeft:"50px"}}><img src={appleImgUrl} alt="" /></a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LeftSection