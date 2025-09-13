import React, { useState } from "react";

const Login = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData((previousData) => ({ ...previousData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(loginData);
    setLoginData({
      email: "",
      password: "",
    });
  };
  return (
    <>
      <div className="bg-emerald-100 flex justify-center items-center min-h-screen">
        <div className="min-w-md bg-white rounded-2xl shadow py-10 px-4 space-y-10">
          <h1 className="text-2xl text-center font-bold text-[#03391d]">
            Login to Worknest
          </h1>
          <form className="space-y-7 space-x-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="w-1/4 inline-block">
                Email:
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={loginData.email}
                onChange={handleChange}
                className="border rounded p-2 w-3/4  focus:ring-2 focus:outline-none focus:ring-[#03391d]"
                placeholder="your@example.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="w-1/4 inline-block">
                Password:
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={loginData.password}
                onChange={handleChange}
                className="border rounded p-2 w-3/4 focus:ring-2 focus:outline-none focus:ring-[#03391d]"
                placeholder="********"
              />
            </div>
            <div>
              <button className="text-[#03391d] border border-b-[#03391d] hover:bg-[#03391d] hover:text-white w-full rounded-lg p-2 shadow ">
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
