import React from "react";

const Contact = () => {
  return (
    <div className="bg-gray-100 py-10 px-4 sm:px-6 lg:px-20 min-h-screen">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">

        {/* LEFT SIDE */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            GET IN TOUCH
          </h1>
          <div className="w-16 sm:w-20 h-1 bg-yellow-500 mb-6"></div>

          {/* Email */}
          <div className="mb-5">
            <p className="font-semibold text-sm sm:text-base">EMAIL</p>
            <p className="text-gray-600 text-sm sm:text-base break-all">
              info@ridakashafgmail.com
            </p>
          </div>

          {/* Phone */}
          <div className="mb-5">
            <p className="font-semibold text-sm sm:text-base">PHONE</p>
            <p className="text-gray-600 text-sm sm:text-base">
              03298986786 | 03160210464
            </p>
          </div>

          {/* Business Hours */}
          <div className="bg-yellow-100 p-4 sm:p-5 rounded-xl">
            <p className="font-semibold mb-2 text-sm sm:text-base">
              Business Hours:
            </p>
            <p className="text-sm sm:text-base">
              Monday - Friday: 9:00 AM - 6:00 PM
            </p>
            <p className="text-sm sm:text-base">
              Saturday: 10:00 AM - 4:00 PM
            </p>
            <p className="text-sm sm:text-base">Sunday: Closed</p>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            SEND US A MESSAGE
          </h1>
          <div className="w-16 sm:w-20 h-1 bg-yellow-500 mb-6"></div>

          <form className="space-y-4 sm:space-y-5">

            {/* Name */}
            <div>
              <label className="block mb-1 font-semibold text-sm">
                Full Name *
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full border p-2.5 sm:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1 font-semibold text-sm">
                Email Address *
              </label>
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full border p-2.5 sm:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block mb-1 font-semibold text-sm">
                Phone Number
              </label>
              <input
                type="text"
                placeholder="Enter your phone number (optional)"
                className="w-full border p-2.5 sm:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block mb-1 font-semibold text-sm">
                Subject *
              </label>
              <select className="w-full border p-2.5 sm:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base">
                <option>Select a subject</option>
                <option>Feedback</option>
                <option>Complaint</option>
                <option>Order Tracking</option>
                <option>Return</option>
                <option>Exchange</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block mb-1 font-semibold text-sm">
                Message *
              </label>
              <textarea
                rows="4"
                placeholder="Enter your message here..."
                className="w-full border p-2.5 sm:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm sm:text-base resize-none"
              ></textarea>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-yellow-500 text-white py-2.5 sm:py-3 rounded-lg hover:bg-yellow-600 transition font-semibold text-sm sm:text-base"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;