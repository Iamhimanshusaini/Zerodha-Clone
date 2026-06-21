import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './landing_page/home/HomePage';
import AboutPage from './landing_page/about/AboutPage.js'
import Register from './landing_page/signup/Signup.js'
import Login from './landing_page/signup/Login.js';
import PricingPage from './landing_page/pricing/PricingPage';
import SupportPage from './landing_page/support/SupportPage';
import ProductPage from './landing_page/products/ProductPage';
import Err404 from './dashboard/errorfound.js'
import Orders from './landing_page/Orders.js'
import Summary from './dashboard/Summary.js';
import Positions from './dashboard/Positions.js';
import Holdings from './dashboard/Holdings.js';
import Apps from "./dashboard/App";
import Funds from "./dashboard/Funds";
import DashboardLayout from './dashboard/DashboardLayout.js';
import FrontendLayout from './frontendLayout.js';
import AuthPage from './landing_page/AuthPage.js'
import Profile from './dashboard/Profile.js';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<FrontendLayout />}>
        <Route path='/' element={<HomePage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/register' element={<Register />} />
        <Route path='/product' element={<ProductPage />} />
        <Route path='/pricing' element={<PricingPage />} />
        <Route path='/support' element={<SupportPage />} />
        <Route path='/test' element={<AuthPage />} />
        <Route path='/login' element={<Login />} />
        <Route path='/*' element={<Err404 />} />




      </Route>
      {/* dashboard route  start here */}

      <Route path='/dashboard' element={<DashboardLayout />}>
        <Route path='/dashboard' element={<Summary />} />
        <Route path='/dashboard/orders' element={<Orders />} />
        <Route path='/dashboard/holdings' element={<Holdings />} />
        <Route path='/dashboard/positions' element={<Positions />} />
        <Route path='/dashboard/funds' element={<Funds />} />
        <Route path='/dashboard/apps' element={<Apps />} />
        <Route path='/dashboard/profile' element={<Profile />} />



      </Route>
    </Routes>

  </BrowserRouter>
);

