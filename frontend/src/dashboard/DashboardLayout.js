import React, { useEffect } from "react";
import { Outlet, Route, Routes } from "react-router-dom";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";
import TopBar from './TopBar'
import axios from "axios";
import Menu from "./Menu";

const DashboardLayout = () => {
  let token = localStorage.getItem("token")
  useEffect(() => {
    axios.get('https://zerodha-iedh.onrender.com/dashboard', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
  }, [])
  return (
    <>
      <Menu />
      <div className="dashboard-container">
        <GeneralContextProvider>
          <WatchList />
        </GeneralContextProvider>
        <div className="content">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default DashboardLayout;
