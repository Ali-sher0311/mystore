import React from "react";
import about from "../imgs/aboutimage.webp";
import { Sparkles } from 'lucide-react';
import { ChevronRight } from 'lucide-react';

const About = () => {
  return (
    <>
      <div className="bg-[#0f172a] w-full border-t-4 border-amber-400">
        <div className="flex flex-col md:flex-row min-h-[600px]">
          {/* LEFT SIDE */}
          <div className="w-full md:w-1/2 flex justify-center items-center px-6 md:px-12 py-10 md:py-0">
            <div className="text-center md:text-left max-w-xl space-y-5 md:space-y-6">
              <h1
                className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-wider 
            bg-gradient-to-r from-[#fef3c7] via-[#fde68a] to-[#fef9c3] 
            bg-clip-text text-transparent"
              >
                About Rida & Kashaf
              </h1>

              <h2 className="text-lg sm:text-xl text-amber-200 tracking-wide">
                Crafting Fashion Excellence
              </h2>

              <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                Welcome to Rida & Kashaf Signature Wear. We bring you timeless
                elegance blended with modern style, designed to make every
                moment unforgettable.
              </p>

              <button className="mt-4 px-5 py-2.5 sm:px-6 sm:py-3 bg-white text-amber-800 font-semibold rounded-full hover:bg-amber-200 transition duration-300">
                Explore Collection
              </button>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="w-full md:w-1/2 flex justify-center items-center pb-10 md:pb-0">
            <img
              src={about}
              alt="About"
              className="w-[90%] h-[250px] sm:h-[350px] md:h-[90%] object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* second section */}
<div className="bg-white w-full py-24 px-6 md:px-16">
  
  {/* Center Container */}
  <div className="max-w-4xl mx-auto text-center">
    
    {/* Heading */}
    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
      Our Story
    </h1>

    {/* Line */}
    <div className="w-24 h-[3px] bg-amber-400 rounded-full mx-auto mb-8"></div>

    {/* Paragraph */}
    <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
      Rida & Kashaf began with a simple passion: to bring elegant, traditional 
      and contemporary fashion to every wardrobe. What started as a small venture 
      has grown into a beloved destination for sarees, kurtas, scarfs, jackets, 
      and frocks. We work closely with skilled artisans and use quality fabrics 
      to create pieces that celebrate both heritage and modern style. Every 
      collection is designed to make you feel confident and beautiful, whether 
      for everyday wear or special occasions.
    </p>

  </div>

</div>

      {/* thrid  section */}
      <div className="bg-white w-full py-24 px-6 md:px-16">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
          Our Mission & Vision
        </h1>

        {/* Center Line */}
        <div className="w-24 h-[3px] bg-amber-400 rounded-full mb-12 mx-auto"></div>

        {/* Cards */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Mission Card */}
          <div
            className="w-full md:w-1/2 p-[2px] rounded-xl 
        bg-gradient-to-r from-transparent to-transparent
        hover:from-amber-300 hover:via-yellow-400 hover:to-amber-400
        transition duration-300"
          >
            <div
              className="bg-white rounded-xl p-6 md:p-8 h-full
          border-l-4 border-amber-400
          shadow-sm hover:shadow-xl hover:translate-x-2
          transition duration-300 flex flex-col justify-center"
            >
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
                Our Mission
              </h2>

              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                To offer premium, thoughtfully designed clothing that blends
                tradition with contemporary fashion. We aim to make quality
                ethnic and fusion wear accessible while supporting craftsmanship
                and sustainable practices.
              </p>
            </div>
          </div>

          {/* Vision Card */}
          <div
            className="w-full md:w-1/2 p-[2px] rounded-xl 
        bg-gradient-to-r from-transparent to-transparent
        hover:from-amber-300 hover:via-yellow-400 hover:to-amber-400
        transition duration-300"
          >
            <div
              className="bg-white rounded-xl p-6 md:p-8 h-full
          border-l-4 border-amber-400
          shadow-sm hover:shadow-xl hover:translate-x-2
          transition duration-300 flex flex-col justify-center"
            >
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
                Our Vision
              </h2>

              <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                To be the go-to brand for women who love timeless elegance and
                comfort. We envision a world where everyone can express their
                style through our sarees, kurtas, scarfs, jackets, and
                frocks—with confidence and pride.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* fourth   section */}
      <div className="bg-[#f9fafb] w-full py-28 px-6 md:px-16">
      
  {/* Heading */}
  <h1 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-6">
    Our Core Values
  </h1>

  {/* Line */}
  <div className="w-24 h-[3px] bg-amber-400 mx-auto rounded-full mb-16"></div>

  {/* Cards */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
    
    {/* Card */}
    <div className="bg-white p-10 md:p-12 rounded-2xl shadow-md 
    hover:shadow-2xl hover:-translate-y-3 
    transition duration-300 group cursor-pointer
    flex flex-col items-center text-center min-h-[320px]">
      
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">
        Quality
      </h2>

      <p className="text-gray-600 text-lg leading-relaxed mb-8">
        We use fine fabrics and careful stitching so every piece lasts and looks beautiful.
      </p>

      {/* Arrows */}
      <div className="flex gap-1">
        <ChevronRight className="text-amber-400 transition duration-300 group-hover:translate-x-1" />
        <ChevronRight className="text-amber-400 transition duration-300 group-hover:translate-x-2" />
        <ChevronRight className="text-amber-400 transition duration-300 group-hover:translate-x-3" />
      </div>
    </div>

    {/* Card */}
    <div className="bg-white p-10 md:p-12 rounded-2xl shadow-md 
    hover:shadow-2xl hover:-translate-y-3 
    transition duration-300 group cursor-pointer
    flex flex-col items-center text-center min-h-[320px]">
      
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">
        Authenticity
      </h2>

      <p className="text-gray-600 text-lg leading-relaxed mb-8">
        Our designs stay true to traditional aesthetics while embracing modern trends that our customers love.
      </p>

      <div className="flex gap-1">
        <ChevronRight className="text-amber-400 transition duration-300 group-hover:translate-x-1" />
        <ChevronRight className="text-amber-400 transition duration-300 group-hover:translate-x-2" />
        <ChevronRight className="text-amber-400 transition duration-300 group-hover:translate-x-3" />
      </div>
    </div>

    {/* Card */}
    <div className="bg-white p-10 md:p-12 rounded-2xl shadow-md 
    hover:shadow-2xl hover:-translate-y-3 
    transition duration-300 group cursor-pointer
    flex flex-col items-center text-center min-h-[320px]">
      
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">
        Customer First
      </h2>

      <p className="text-gray-600 text-lg leading-relaxed mb-8">
        Your satisfaction and trust drive every decision we make, from design to delivery.
      </p>

      <div className="flex gap-1">
        <ChevronRight className="text-amber-400 transition duration-300 group-hover:translate-x-1" />
        <ChevronRight className="text-amber-400 transition duration-300 group-hover:translate-x-2" />
        <ChevronRight className="text-amber-400 transition duration-300 group-hover:translate-x-3" />
      </div>
    </div>

  </div>

</div>
    </>
  );
};

export default About;
