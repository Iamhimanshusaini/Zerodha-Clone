import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import axios from 'axios'
import { useNavigate } from "react-router-dom";
function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [alertMsg, setAlerthMsg] = useState('')
  const [alertType, setAlertType] = useState('')
  const [loading, setLoading] = useState(false)
  const formData = { name, email, password }
  const navigate = useNavigate();
  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    try {
      const res = await axios.post(
        "https://zerodha-iedh.onrender.com/register",
        formData)
      console.log("Response:", res.data);
      console.log('hoga kaam')
      setAlerthMsg(res.data.message || 'user created');
      setAlertType('success')
      setTimeout(() => {
        navigate("/login");
      }, 1500)


    } catch (error) {
      setAlerthMsg(error.response?.data?.message || "Something went wrong ❌");
      setAlertType('danger')
    } finally {
      setLoading(false)
    }

  }

  return (
    <>
      {
        alertMsg &&
        <div class={`alert alert-${alertType}`} role="alert">
          {alertMsg}
          <button
            type="button"
            className=""
            onClick={() => setAlerthMsg("")}
          ></button>
        </div>
      }

      <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card shadow p-4 w-100" style={{ maxWidth: "400px" }}>

          <h3 className="text-center mb-4">Register</h3>

          <form onSubmit={onSubmit}>

            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter name"
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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
                loading ? (
                  <div className="fullscreen-loader">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) :
                  'Register'
              }

            </button>
            <p className="text-center mt-3">
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </form>

        </div>
      </div>
    </>


  )
}

export default Signup