import axios from 'axios'
import React, { useEffect, useState } from 'react'

function Profile() {
    const [user, setUser] = useState('')
    const id = localStorage.getItem("userId")
    const [isEditing, setIsEditing] = useState(false)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false)

    const updateddata = { name, email }

    useEffect(() => {
        const res = axios.get(`https://zerodha-iedh.onrender.com/profile/${id}`)
            .then((res) => {
                setUser(res.data.data)
            })
    }, [])

    const handleSave = async(e) => {
        e.preventDefault();
        setLoading(true)

        try {
            await axios.patch(`https://zerodha-iedh.onrender.com/profile/${id}`, updateddata)
            setIsEditing(false);
            alert("Profile updated");
        } catch (error) {
            console.log(error.message)
        } finally {
            setLoading(false)
        }
    }


    return (
        <div>
            <div className="container py-5">
                <div className="row justify-content-center">

                    <div className="col-12 col-md-8 col-lg-6">
                        <div className="card shadow border-0 rounded-4 p-4">

                            <h3 className="text-center mb-4">Profile</h3>

                            <form onSubmit={handleSave}>
                                <div className="mb-3">
                                    <label className="form-label">UserId</label>
                                    <input
                                        type="text"
                                        name="id"
                                        className="form-control"
                                        value={user._id}
                                        disabled
                                        required
                                    />
                                </div>
                                {/* Name */}
                                <div className="mb-3">
                                    <label className="form-label">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        // value={user.name}
                                        onChange={(e) => { setName(e.target.value) }}
                                        disabled={!isEditing}
                                        required
                                        placeholder={user.name}
                                    />
                                </div>

                                {/* Email */}
                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        // value={user.email}
                                        onChange={(e) => { setEmail(e.target.value) }}
                                        disabled={!isEditing}
                                        placeholder={user.email}

                                        required
                                    />
                                </div>

                                {/* Buttons */}
                                <div className="d-flex justify-content-between mt-4">

                                    {isEditing == false ? (
                                        <button
                                            type="button"
                                            className="btn btn-primary w-100"
                                            onClick={() => setIsEditing(true)}
                                        >
                                            Edit Profile
                                        </button>
                                    ) : (
                                        <>
                                            <button
                                                type="submit"
                                                className="btn btn-success w-50 me-2"
                                            >
                                                {
                                                    loading == true ? (

                                                        <div className="fullscreen-loader">
                                                            <div className="spinner-border text-primary" role="status">
                                                                <span className="visually-hidden">Loading...</span>
                                                            </div>
                                                        </div>
                                                    ) :
                                                        'Save'
                                                }
                                            </button>

                                            <button
                                                type="button"
                                                className="btn btn-secondary w-50"
                                                onClick={() => setIsEditing(false)}
                                            >
                                                Cancel
                                            </button>
                                        </>
                                    )}

                                </div>

                            </form>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Profile