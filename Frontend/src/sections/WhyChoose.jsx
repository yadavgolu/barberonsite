import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import whyimg from "../assets/images/why3.webp";
import { FaAngleDoubleRight } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const WhyChoose = () => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
      once: true,
    });
  }, []);
  return (
    <>
      <section
        id="about"
        className="w-full md:px-20 px-10 md:py-20 py-10 flex flex-col md:flex-row justify-center items-center gap-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${whyimg})` }}
      >
        <div
          data-aos="zoom-in"
          className="flex flex-col justify-center items-center gap-10 bg-white p-10 rounded-xl md:w-[40%] w-full"
        >
          <h1 className="text-[#b8b089] text-4xl font-bold ">WORKING HOURS</h1>
          <div className="flex flex-col justify-center item-center gap-4">
            <p className="text-xl text-black font-lg">SUNDAY 10AM- 8PM</p>
            <p className="text-xl text-black font-lg">MONDAY 10AM- 8PM</p>
            <p className="text-xl text-black font-lg">TUESDAY 10AM- 8PM</p>
            <p className="text-xl text-black font-lg">WEDNESDAY 10AM- 8PM</p>
            <p className="text-xl text-black font-lg">THURSDAY 10AM- 8PM</p>
            <p className="text-xl text-black font-lg">FRIDAY 10AM- 8PM</p>
            <p className="text-xl text-black font-lg">SATURDAY 10AM- 8PM</p>
          </div>
          <Link to="/signup">
          <button className="px-10 py-4 rounded-xl border-2 border-black text-black font-semibold text-lg hover:bg-black hover:text-white mt-6 cursor-pointer">
            {" "}
            BOOK ONLINE
          </button>
          </Link>
        </div>
        <div
          data-aos="slide-up"
          data-aos-delay="200"
          className="md:w-[40%] w-full flex flex-col justify-center items-start gap-6 h-fit"
        >
          <h1 className="text-6xl text-white font bold text center">
            Why Choose Us
          </h1>
          <p className="text-2xl font-semibold md:text-start text-white text-center ">
            Where timeless tradition meets modern mastery. Our barbers are dedicated to the craft of exceptional grooming, ensuring you always look your sharpest
          </p>
          <div
            id="icon-list"
            className="flex flex-col justify-center items-start gap-4"
          >
            <div
              id="icon-box"
              className="flex justify-center items-center gap-3"
            >
              <FaAngleDoubleRight className="text-white size-6" />
              <h1 className="text-xl text-white font-semibold">
                Exceptional grooming experience tailored to you
              </h1>
            </div>
            <div
              id="icon-box"
              className="flex justify-center items-center gap-3"
            >
              <FaAngleDoubleRight className="text-white size-6" />
              <h1 className="text-xl text-white font-semibold">
                Skilled barbers using premium products and tools
              </h1>
            </div>
            <div
              id="icon-box"
              className="flex justify-center items-center gap-3"
            >
              <FaAngleDoubleRight className="text-white size-6" />
              <h1 className="text-xl text-white font-semibold">
                Luxurious and hygienic environment
              </h1>
            </div>
            <div
              id="icon-box"
              className="flex justify-center items-center gap-3"
            >
              <FaAngleDoubleRight className="text-white size-6" />
              <h1 className="text-xl text-white font-semibold">
                Personalized services that make you look and feel your best
              </h1>
            </div>
            <Link to="/signup">
            <button className="text-black px-10 py-4 bg-white hover:bg-[#b8b089] hover:text-black rounded-xl font-semibold cursor-pointer">
              BOOK NOW
            </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyChoose;
