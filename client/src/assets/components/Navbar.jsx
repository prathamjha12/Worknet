import React from "react";
import { Link } from "react-router-dom";
import Worknest from "../picture/Worknest.png";

const Navbar = () => {
  return (
    <>
      <div className="shadow-2xl flex justify-between items-center bg-[#03391d] h-20 mt-0 p-5">
        <div className="w-21">
          <img src={Worknest} alt="" width={100} className="p-1" />
        </div>
        {/* <h1>Worknest</h1> */}
        <div className=" flex justify-between items-center w-3/7">
          <div className="space-x-9">
            <Link to="/" className="text-white hover:text-green-600 hover:border-b-2">
            Home
          </Link>
          <Link to="/Jobs" className="text-white hover:text-green-600 hover:border-b-2 ">
            Jobs
          </Link>
          <Link to="/Contact" className="text-white hover:text-green-600 hover:border-b-2">
            Contact
          </Link>
          <Link to="/About" className="text-white hover:text-green-600 hover:border-b-2">
            About
          </Link>
          </div>
         <div className="space-x-9 w-2/5">
           <Link to="/Login" className="border p-3 max-w-full rounded-3xl bg-white text-[#03391d] hover:text-green-600 hover:border-b-2">
            Login
          </Link>
          <Link to="/Register" className="border p-3 max-w-full rounded-3xl bg-white text-[#03391d] hover:text-green-600 hover:border-b-2">
            Register
          </Link>
         </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
