import React from 'react'
import Hero from './Hero'
import LeftSection from './LeftSection'
import RightSection from './RightSection'

function ProductPage() {
  return (
    <>
      <Hero />
      <LeftSection
        productName="Kite"
        productDesc="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        productImgUrl="assests/images/kite.png"
        googleImgUrl="assests/images/googlePlayBadge.svg"
        appleImgUrl="assests/images/appstoreBadge.svg"
      />
      <RightSection
        productName="Console"
        productDesc="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        productImgUrl="assests/images/console.png"
      />
       <LeftSection
        productName="Coin"
        productDesc="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        productImgUrl="assests/images/coin.png"
        googleImgUrl="assests/images/googlePlayBadge.svg"
        appleImgUrl="assests/images/appstoreBadge.svg"
      />
       <RightSection
        productName="Kite Connect API"
        productDesc="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        productImgUrl="assests/images/kiteconnect.png"
      />
        <LeftSection
        productName="Varsity mobile"
        productDesc="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        productImgUrl="assests/images/varsity.png"
        googleImgUrl="assests/images/googlePlayBadge.svg"
        appleImgUrl="assests/images/appstoreBadge.svg"
      />
    </>
  )
}

export default ProductPage