import React,{useEffect} from 'react'
import client1 from "../assets/images/client1.png";
import client2 from "../assets/images/client2.png";
import client3 from "../assets/images/client3.png";
import {BiSolidQuoteAltLeft} from "react-icons/bi";
import AOS from "aos";
import "aos/dist/aos.css";
 
const clients=[
  {
    image:client1,
    title:"Arvind Sharma",
    para:"I've been looking for a reliable barber for ages, and I've finally found my spot. The attention to detail is incredible, and I walk out feeling like a new man every single time. True professionals!"
  },
  {
    image:client2,
    title:"Arpita Singh",
    para:"The best barbershop in town, without a doubt. The atmosphere is welcoming, the barbers are masters of their craft, and the service is always top-notch. I wouldn't go anywhere else"
  },
  {
    image:client3,
    title:"Priya Singh",
    para:"I brought my brother here for a complete style change, and the results were amazing! The barber was so skilled and gave him a look that perfectly suited him. He's never looked better. Fantastic service!"  
  }
]
const Testimonial = () => {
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
    <section id="testimonial" className="w-full md:px-20px md:h-[165vh] h-fit px-10 py-20 flex flex-col justify-end items-center gap-6 bg-[#b8b089]">
    <h1 data-aos="zoom-in" className='text-6xl text-white font-bold text-center'>Testimonials</h1>
    <p data-aos="zoom-in" className='text-xl text-white font-semibold text-center'>Don't just take our word for it. See what our valued clients have to say about their experience and why they keep coming back</p>
    <div id='clients' className='grid grid-cols-1 md:grid-cols-3 justify-center items-center gap-6'>
      {
        clients.map((item,index)=>(
          <div data-aos="slide-up" data-aos-delay="200" id='main-box' key={index} className='w-full bg-white p-14 flex flex-col justify-between items-center gap-6 rounded-3xl'>
            <div id='top' className='flex justify-between items-center gap-8 w-full'>
              <div className='flex justify-center items-center gap-4 relative'>
                <BiSolidQuoteAltLeft className='size-20 text-[#1Caf7e] absolute left-0 opacity-20'/>
                 <h1 className='text-2xl text-black font-bold'>{item.title}</h1>
              </div>
              <img src={item.image} alt="" className='w-[100px] hb-[100px] transform hover:scale-110 transition duration-300 cursor-pointer'/>
            </div>
            <div id='bottom' className='w-full '>
              <p className='text-end text-lg text-gray-600 font-medium'>{item.para}</p>
            </div>

          </div>
        ))
      }

    </div>
    </section>
  )
}

export default Testimonial