import React, { useState } from "react";
import toast from "react-hot-toast";

const Register = () => {
  const [registerData, setRegisterData] = useState({
    Username: "",
    email: "",
    password: "",
    confirmpassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegisterData((previous) => ({ ...previous, [name]: value }));
  };

  const validate = () => {
    let isvalid = true;
    const err = {};

    if (registerData.Username.length < 3) {
      err.Username = "Name should be atleast of 3 letters";
      isvalid = false;
    }

    if (!/^[A-Za-z ]+$/.test(registerData.Username)) {
      err.Username = "Only alphabets are allowed";
      isvalid = false;
    }

    if (
      !/^[A-Za-z\d._]+@gmail.com$/.test(registerData.email) ||
      registerData.email.length < 10
    ) {
      err.email = "Please enter a Valid Email";
      isvalid = false;
    }

    if (
       !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/.test(
        registerData.password
      )
    ) {
      err.password = "please enter a strong password";
      isvalid = false;
    }

    if (registerData.password !== registerData.confirmpassword) {
      err.confirmpassword = "Password not match";
      isvalid = false;
    }

    setError(err);
    return isvalid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError({});

    if (!validate()) {
      setLoading(false);
      toast.error("please solve the error");
      return;
    }

    setTimeout(() => {
      console.log(registerData);
      setRegisterData({
        Username: "",
        email: "",
        password: "",
        confirmpassword: "",
      });
      setLoading(false);
      toast.success("Registration Successful");
    }, 2000);
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-emerald-100">
        <div className="w-full max-w-md bg-white rounded-lg p-8 shadow mt-5">
          <h2 className="text-2xl font-bold mb-6 text-center text-[#03391d]">
            Register
          </h2>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-gray-700 mb-1" htmlFor="username">
                Username:
              </label>
              <input
                id="username"
                type="text"
                name="Username"
                value={registerData.Username}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#03391d]"
                placeholder="Enter your username"
              />
              {error.Username && (
                <p className="text-center text-red-600 text-sm">
                  {error.Username}
                </p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 mb-1" htmlFor="email">
                Email:
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={registerData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#03391d]"
                placeholder="Enter your email"
              />
              {error.email && (
                <p className="text-center text-red-600 text-sm">
                  {error.email}
                </p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 mb-1" htmlFor="password">
                Password:
              </label>
              <input
                id="password"
                type="password"
                name="password"
                value={registerData.password}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#03391d]"
                placeholder="Enter your password"
              />
              {error.password && (
                <p className="text-center text-red-600 text-sm">
                  {error.password}
                </p>
              )}
            </div>

            <div>
              <label
                className="block text-gray-700 mb-1"
                htmlFor="confirmPassword"
              >
                Confirm Password:
              </label>
              <input
                id="confirmPassword"
                type="password"
                name="confirmpassword"
                value={registerData.confirmpassword}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-[#03391d]"
                placeholder="Enter your password"
              />
              {error.confirmpassword && (
                <p className="text-center text-red-600 text-sm">
                  {error.confirmpassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full border-[#03391d] border text-[#03391d] py-2 rounded hover:bg-[#03391d] transition hover:text-white"
            >
              {loading ? "Registering Data..." : "Register"}
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <a href="/login" className="text-blue-500 hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;
