import React from 'react'

function RightSection({productName ,productDesc,productImgUrl}) {
    return (
        <div className="container-lg my-5">
            <div className="row p-3">
                <div className="col-lg-6 mt-5 p-3">
                    <h1 className='fs-4'>{productName}</h1>
                    <p className='mt-5'>{productDesc}</p>
                    <div className='mt-6'>
                        <a href="">  Learn more →</a>
                    </div>
                </div>
                <div className="col-lg-6">
                    <img src={productImgUrl} alt="" style={{width:"70%"}}/>
                </div>
                
            </div>
        </div>
    )
}

export default RightSection