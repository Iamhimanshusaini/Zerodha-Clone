import { useEffect } from "react";
import React, { useState } from "react";
import TopBar from "./TopBar";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const navigate = useNavigate()
  const handleMenuClick = (index) => {
    setSelectedMenu(index);

  };

  const [islogin, setIsLogin] = useState(false)
  const togglePopup = () => {
    setIsLogin(!islogin)
  }
  const uName = localStorage.getItem('userData')
  const userName = localStorage.getItem('username')
  const firstLatter = uName.charAt(0).toUpperCase();
  const token = localStorage.getItem('token')
  const logouthandle = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userData')
    localStorage.removeItem('username')
  }
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/register");
    }
  }, []);
  const active = 'menuSelected'

  return (
    // <div className="menu-container">
    //   <img src="logo.png" style={{ width: "50px" }} />
    //   <div className="menus">
    //     <ul>
    //       <li>
    //         <Link
    //           style={{ textDecoration: "none" }}
    //           to="/dashboard"
    //           onClick={() => handleMenuClick(0)}
    //         >
    //           <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
    //             Dashboard
    //           </p>
    //         </Link>
    //       </li>
    //       <li>
    //         <Link
    //           style={{ textDecoration: "none" }}
    //           to="/dashboard/orders"
    //           onClick={() => handleMenuClick(1)}
    //         >
    //           <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
    //             Orders
    //           </p>
    //         </Link>
    //       </li>
    //       <li>
    //         <Link
    //           style={{ textDecoration: "none" }}
    //           to="/dashboard/holdings"
    //           onClick={() => handleMenuClick(2)}
    //         >
    //           <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
    //             Holdings
    //           </p>
    //         </Link>
    //       </li>
    //       <li>
    //         <Link
    //           style={{ textDecoration: "none" }}
    //           to="/dashboard/positions"
    //           onClick={() => handleMenuClick(3)}
    //         >
    //           <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
    //             Positions
    //           </p>
    //         </Link>
    //       </li>
    //       <li>
    //         <Link
    //           style={{ textDecoration: "none" }}
    //           to="/dashboard/funds"
    //           onClick={() => handleMenuClick(4)}
    //         >
    //           <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
    //             Funds
    //           </p>
    //         </Link>
    //       </li>
    //       <li>
    //         <Link
    //           style={{ textDecoration: "none" }}
    //           to="/dashboard/apps"
    //           onClick={() => handleMenuClick(6)}
    //         >
    //           <p className={selectedMenu === 6 ? activeMenuClass : menuClass}>
    //             Apps
    //           </p>
    //         </Link>
    //       </li>
    //     </ul>
    //     <hr />
    //     <div className="profile" onClick={togglePopup}>
    //       <div className="avatar">{firstLatter}</div>
    //       <p className="username">{userName}</p>
    //     </div>
    //     {
    //       islogin &&
    //       <Link to='/' onClick={logouthandle}>LogOut</Link>
    //     }
    //   </div>
    // </div>
    <div className="container-fluid">
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <TopBar />
        {/* Logo */}
        <Link className="navbar-brand" to="/dashboard">
          <img src="https://zerodha.com/static/images/products/kite-logo.svg" style={{ width: "50px" }} alt="logo" />
        </Link>

        {/* Toggle Button (Mobile) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Items */}
        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link
                className={`nav-link ${selectedMenu === 0 ? active : ""}`}
                to="/dashboard"
                onClick={() => handleMenuClick(0)}
              >
                Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${selectedMenu === 1 ? "active" : ""}`}
                to="/dashboard/orders"
                onClick={() => handleMenuClick(1)}
              >
                Orders
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${selectedMenu === 2 ? "active" : ""}`}
                to="/dashboard/holdings"
                onClick={() => handleMenuClick(2)}
              >
                Holdings
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${selectedMenu === 3 ? "active" : ""}`}
                to="/dashboard/positions"
                onClick={() => handleMenuClick(3)}
              >
                Positions
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${selectedMenu === 4 ? "active" : ""}`}
                to="/dashboard/funds"
                onClick={() => handleMenuClick(4)}
              >
                Funds
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${selectedMenu === 6 ? "active" : ""}`}
                to="/dashboard/apps"
                onClick={() => handleMenuClick(6)}
              >
                Apps
              </Link>
            </li>

          </ul>

          {/* Right Side (Profile + Logout) */}
          <div className="d-flex align-items-center">
            <div className="me-3" onClick={togglePopup} style={{ cursor: "pointer" }}>
              <span className="badge bg-primary rounded-circle p-3">
                {firstLatter}
              </span>
            </div>

            <span className="me-3">Hi, {uName}</span>

            {islogin && (
              <>
                <div className="collapse show">
                  <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                      <Link to="/dashboard/profile" className="nav-link active">
                        Profile
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link to="/dashboard/help"  className="nav-link active">
                        Help
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link to="/" onClick={logouthandle} className="nav-link active">
                        LogOut
                      </Link>
                    </li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Menu;