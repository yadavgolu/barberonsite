import React,{ useEffect } from "react";
import { Link } from "react-router-dom";
import heroimg from "../assets/images/hero.jpg";
import { FaHeadphones, FaHeadSideCough, FaLocationDot } from "react-icons/fa6";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { MdEmail } from "react-icons/md";
import sissor from "../assets/images/sissor.png";
import menshair from "../assets/images/menshair.png";
import trimmer from "../assets/images/trimmer.png";
import womenhair from "../assets/images/womenhair.png";
import AOS from "aos";
import "aos/dist/aos.css";
const Hero = () => {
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
        id="hero"
        className="w-full md:px-[120px] px-10 flex flex-col md:flex-row justify-center items-center gap-20"
      >
        <div
          id="content-box"
          className="flex flex-col justify-center items-start gap-10"
        >
          <h1 data-aos="zoom-in" className="text-2xl text-black font-semibold">
            Welcome to
          </h1>
          <h1 data-aos="zoom-in" className="text-6xl text-black font-bold">
           Luxury Grooming Experience <br></br>in Varanasi <br></br>INDIA
          </h1>
          <div
            data-aos="slide-up"
            id="icon-list"
            className="flex flex-col justify-center items-start gap-6"
          >
            <div
              id="icon-box"
              className="flex justify-center item-center gap-3"
            >
              <FaLocationDot className=" text-black size-6" />
              <h1 className="text-xl text-gray-800 font-semibold">
                Ganpati Complex (Shop No. C 32/3-1-G-F-12), Vidyapeeth Road, Varanasi, UP – 221010
              </h1>
            </div>
            <div
              id="icon-box"
              className="flex justify-center item-center gap-3"
            >
              <MdOutlinePhoneAndroid className=" text-black size-6" />
              <h1 className="text-xl text-gray-800 font-semibold">
               <a href="tel:+919721334576">+91 97217 334576</a> /
               <a href="tel:+917683924739">+91 76839 24739</a>
              </h1>
            </div>
            <div
              id="icon-box"
              className="flex justify-center item-center gap-3"
            >
              <MdEmail className=" text-black size-6" />
               <h1 className="text-xl text-gray-800 font-semibold">
                <a href="mailto:premiumbarbers.varanasi@gmail.com" className="hover:bg-blue-100 transition-colors duration-300">
                   premiumbarbers.varanasi@gmail.com
                </a> / 
                <a href="mailto:varanasi.grooming@gmail.com" className="hover:bg-blue-100 transition-colors duration-300">
                    varanasi.grooming@gmail.com
                </a>
               </h1>
            </div>
            <div
              id="icon-box"
              className="flex justify-center item-center gap-3"
            >
              <FaHeadphones className=" text-black size-6" />
              <h1 className="text-xl text-gray-800 font-semibold">
                barberofficial@gmail.com
              </h1>
            </div>
          </div>
          <Link to="/signup">
          <button
            data-aos="zoom-in"
            className="px-10 py-4 rounded-xl border-2 border-black text-black font-semibold text-lg hover:bg-black hover:text-white cursor-pointer"
            >
            Book Online
          </button>
            </Link>
        </div>
        <div data-aos="zoom-in" id="image-box" className="md:w-[50%] w-full">
          <img
            src={heroimg}
            alt=""
            className="rounded-xl w-full md:h-[700px] h-[500px]"
          />
        </div>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-4 justify-center items-start w-full md:px-[120] px-10 py-10 gap-10">
        <div
          data-aos="zoom-in"
          data-aos-delay="200"
          className="justify-center items-center flex flex-col gap-4"
        >
          <img
            src={sissor}
            alt=""
            className="size-16 transform hover:scale-110 transition-transform duration-300 cursor-pointer"
          />
          <h1 className="text-2xl text-black font-semibold">Regular Haircut</h1>
          <button className="px-10 py-3 bg-black text-white text-md font-semibold rounded-xl hover:bg-[#b8b089] hover:text-black cursor-pointer">
            More
          </button>
        </div>
        <div
          data-aos="zoom-in"
          data-aos-delay="200"
          className="justify-center items-center flex flex-col gap-4"
        >
          <img
            src={menshair}
            alt=""
            className="size-16 transform hover:scale-110 transition-transform duration-300 cursor-pointer"
          />
          <h1 className="text-2xl text-black font-semibold">Regular Haircut</h1>
          <button className="px-10 py-3 bg-black text-white text-md font-semibold rounded-xl hover:bg-[#b8b089] hover:text-black cursor-pointer">
            More
          </button>
        </div>
        <div
          data-aos="zoom-in"
          data-aos-delay="200"
          className="justify-center items-center flex flex-col gap-4"
        >
          <img
            src={trimmer}
            alt=""
            className="size-16 transform hover:scale-110 transition-transform duration-300 cursor-pointer"
          />
          <h1 className="text-2xl text-black font-semibold">Regular Haircut</h1>
          <button className="px-10 py-3 bg-black text-white text-md font-semibold rounded-xl hover:bg-[#b8b089] hover:text-black cursor-pointer">
            More
          </button>
        </div>
        <div
          data-aos="zoom-in"
          data-aos-delay="200"
          className="justify-center items-center flex flex-col gap-4"
        >
          <img
            src={womenhair}
            alt=""
            className="size-16 transform hover:scale-110 transition-transform duration-300 cursor-pointer"
          />
          <h1 className="text-2xl text-black font-semibold">Regular Haircut</h1>
          <button className="px-10 py-3 bg-black text-white text-md font-semibold rounded-xl hover:bg-[#b8b089] hover:text-black cursor-pointer">
            More
          </button>
        </div>
      </section>
    </>
  );
};

export default Hero;
