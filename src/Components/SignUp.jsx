import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const SignUp = () => {

  let [signUpData, setsignUpData] = useState({});
  let [error, setError] = useState({});

  let handleChange = (e) => {
    let { name, value } = e.target;

    setsignUpData((prev) => ({
      ...prev,
      [name]: value
    }));

  };

  let handleValidate = (signUpData) => {
    let formError = {};

    if (!signUpData.fullName) {
      formError.fullName = "Full Name is Required";
    }

    if (!signUpData.email) {
      formError.email = "Email is Required";
    }

    if (!signUpData.password) {
      formError.password = "Password is Required";
    }

    if (!signUpData.confirmPassword) {
      formError.confirmPassword = "Confirm Password is Required";
    }

    else {
      console.log("Api Data", signUpData);
    }
    setError(formError);

  }

  let handleClick = () => {
    handleValidate(signUpData);
    console.log(signUpData);


  };

  console.log(error);;

  return (
    <div>
      <div className="grid grid-cols-3 gap-4">
        <div></div>

        <div className="m-auto mt-5">
          <div className="card w-100 h-auto border border-gray-300 rounded-md shadow-xl p-5">

            <h1 className="text-center font-bold text-xl font-serif">
              Sign Up Page
            </h1>

            <div className="w-80 m-auto mt-5">
              <div className="flex flex-col gap-3">

                {/* Name */}
                <div>
                  <label className="font-bold text-sm font-serif">
                    Full Name
                  </label>
                  <input
                    name="fullName"
                    className="w-full border border-gray-300 h-8 rounded-md px-2"
                    type="text"
                    placeholder="Enter your name"
                    onChange={handleChange}
                  />
                  <p className="text-red-500 text-sm">{error.fullName}</p>
                </div>

                {/* Email */}
                <div>
                  <label className="font-bold text-sm font-serif">
                    Email
                  </label>
                  <input
                    name="email"
                    className="w-full border border-gray-300 h-8 rounded-md px-2"
                    type="email"
                    placeholder="Enter your email"
                    onChange={handleChange}
                  />
                  <p className="text-red-500 text-sm">{error.email}</p>
                </div>

                {/* Password */}
                <div>
                  <label className="font-bold text-sm font-serif">
                    Password
                  </label>
                  <input
                    name="password"
                    className="w-full border border-gray-300 h-8 rounded-md px-2"
                    type="password"
                    placeholder="Enter password"
                    onChange={handleChange}
                  />
                  <p className="text-red-500 text-sm">{error.password}</p>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="font-bold text-sm font-serif">
                    Confirm Password
                  </label>
                  <input
                    name="confirmPassword"
                    className="w-full border border-gray-300 h-8 rounded-md px-2"
                    type="password"
                    placeholder="Confirm password"
                    onChange={handleChange}
                  />
                  <p className="text-red-500 text-sm">{error.confirmPassword}</p>
                </div>

                {/* Sign Up Button */}
                <div className="mt-4">
                  <button
                    onClick={handleClick}
                    className="w-full bg-blue-500 text-white h-9 rounded-md"
                  >
                    Sign Up
                  </button>
                </div>

                {/* Login Link */}
                <div className="mt-4 text-center text-blue-600">
                  <Link to="/">
                    Already have an account? Login
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>

        <div></div>
      </div>
    </div>
  )
}

export default SignUp