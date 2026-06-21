import React, { useState } from "react";

const AuthPage = () => {
  const [user, setUser] = useState({
    name: "Himanshu Saini",
    email: "himanshu@gmail.com"
  });

  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleSave = (e) => {
    e.preventDefault();
    // setIsEditing(false);
    // alert("Profile updated (UI only)");
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">

        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow border-0 rounded-4 p-4">

            <h3 className="text-center mb-4">Profile</h3>

            <form onSubmit={handleSave}>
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
                      Save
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
  );
};

export default AuthPage;