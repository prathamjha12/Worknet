import React, { useState } from "react";
import contact from "../picture/contact.png";

const Contact = () => {
  const [contactData, setContactData] = useState({
    fullname: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
  };

  setTimeout(() => {
    console.log(contactData);
    setContactData({
      fullname: "",
      email: "",
      subject: "",
      message: "",
    });
    setLoading(false);
  }, 2000);
// };

  return (
    <>
      <div className="bg-emerald-100 min-h-screen">
        <div className="flex justify-center item-center">
          <div className="flex m-5">
            <div>
              <img src={contact} alt="" className=" w-3xl h-full " />
            </div>
            <div className=" grid justify-center item-center w-md  shadow bg-[#03391d]">
              <div className="bg-white mt-3 mb-3 p-5 space-y-3 rounded-lg shadow ">
                <h1 className="text-center font-bold text-2xl text-[#03391d]">
                  Contact Us
                </h1>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="space-x-4">
                    <label htmlFor="text" className="">
                      Full Name:
                    </label>
                    <input
                      type="text"
                      placeholder="Your Full Name"
                      className="border p-2 rounded w-3/3 focus:outline-none focus:ring-2 focus:ring-[#03391d]"
                      onChange={handleChange}
                      value={contactData.fullname}
                    />
                  </div>
                  <div className="space-x-4">
                    <label htmlFor="email">Email:</label>
                    <input
                      type="email"
                      placeholder="Your email"
                      className="border p-2 rounded w-3/3 focus:outline-none focus:ring-2 focus:ring-[#03391d]"
                      onChange={handleChange}
                      value={contactData.email}
                    />
                  </div>
                  <div className="space-x-4">
                    <label htmlFor="email">Subject:</label>
                    <input
                      type="email"
                      placeholder="Your Objective"
                      className="border p-2 rounded w-3/3 focus:outline-none focus:ring-2 focus:ring-[#03391d]"
                      onChange={handleChange}
                      value={contactData.subject}
                    />
                  </div>
                  <div className="space-x-4">
                    <label htmlFor="text">Message:</label>
                    <textarea
                      name="message"
                      id="message"
                      className="border p-2 rounded w-3/3 focus:outline-none focus:ring-2 focus:ring-[#03391d]"
                      onChange={handleChange}
                      value={contactData.message}
                    ></textarea>
                  </div>
                  <div className="border h-10 hover:text-white border-[#03391d] text-[#03391d] hover:bg-[#03391d] p-2 rounded text-center">
                    <button>Contact Us</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
