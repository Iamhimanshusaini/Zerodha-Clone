import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";

import './login.css'
import Signupform from './Signup'
function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [alertMsg, setAlerthMsg] = useState('')
  const [alertType, setAlertType] = useState('')
  const [loading, setLoading] = useState(false)
  const loginData = { email, password }

  async function onSubmitLogin(e) {
    e.preventDefault();
    setLoading(true)
    try {
      const res = await axios.post('https://zerodha-iedh.onrender.com/login',
        {
          email,
          password
        }
      )

      const token = localStorage.setItem('token', res.data.token)
      localStorage.setItem("userData", res.data.user.name)
      localStorage.setItem("username", res.data.user.email)
      localStorage.setItem("userId", res.data.user._id)


      setAlerthMsg(res.data.msg || "Login Successful ✅")
      setAlertType('success')
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500)

    } catch (error) {
      // alert(error.response?.data?.message || "Something went wrong ❌");
      setAlerthMsg(error.response?.data?.message || 'Something went wrong')
      setAlertType('danger')
    } finally {
      setLoading(false)
    }


  }

  ////// login and signup form swictcher
  const [isswitcher, setIsSwitcher] = useState(false)

  // const switchToLogin = () => {
  //   setIsSwitcher(true)
  //   console.log(isswitcher)
  // }
  return (
    <>
      {
        alertMsg &&
        <div class={`alert alert-${alertType}`} role="alert">
          {alertMsg}
          <button
            type="button"
            className="btn-close"
            onClick={() => setAlerthMsg("")}
          ></button>

        </div>
      }

      <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card shadow p-4 w-100" style={{ maxWidth: "400px" }}>

          <h3 className="text-center mb-4">Login</h3>

          <form onSubmit={onSubmitLogin}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-success w-100">
              {
                loading == true ? (

                  <div className="fullscreen-loader">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) :
                  'Login'
              }
            </button>

          </form>

        </div>
      </div>


    </>

  )
}

export default Login