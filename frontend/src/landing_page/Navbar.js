import React, { useState } from 'react'
import { Link } from 'react-router'

function Navbar() {
  const [openNav, setOpenNav] = useState()
  const openCloseNav = () => {

  }
  return (
    <>
      <nav class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid">
          <a class="navbar-brand" href="#"><img src="assests/images/logo.svg" alt="" width={100} /></a>          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item">
                <Link to="/" class="nav-link active" aria-current="page">Home</Link>
              </li>
              <li class="nav-item">
                <Link to='register' class="nav-link active" aria-current="page" >Signup</Link>
              </li>
              <li class="nav-item">
                <Link to="/about" class="nav-link active" aria-current="page">About</Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active" aria-current="page" >product</Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active" aria-current="page" >pricing</Link>
              </li>
               <li class="nav-item">
                <Link to="/support" class="nav-link active" aria-current="page" >support</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>

  )
}

export default Navbar
