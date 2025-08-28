import React, { useState } from 'react';
import { Link as ScrollLink } from 'react-scroll'; // for scrolling
import { Link } from 'react-router-dom'; // for route navigation
import { FaBars, FaXmark } from 'react-icons/fa6';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navItems = [
    { link: 'Home', path: 'hero' },
    { link: 'About', path: 'about' },
    { link: 'Pricing', path: 'pricing' },
    { link: 'Services', path: 'services' },
    { link: 'Testimonial', path: 'testimonial' },
    { link: 'Contact', path: 'contact' },
  ];

  return (
    <nav className='flex justify-between items-center gap-4 bg-black lg:px-10 px-4 py-6 sticky top-0 z-30 border-[8px] border-[#a39446]'>
      {/* Logo */}
      <div id='logo'>
        <h1 className='text-white text-5xl font-bold'>
          Barber <span className='italic text-[#b8b089]'>Shop</span>
        </h1>
      </div>

      {/* Desktop nav */}
      <ul className='lg:flex justify-center items-center gap-6 hidden'>
        {navItems.map(({ link, path }) => (
          <ScrollLink
            key={path}
            className='text-white uppercase font-semibold cursor-pointer p-3 rounded-lg hover:bg-[#b8b089] hover:text-black'
            to={path}
            spy={true}
            offset={-100}
            smooth={true}
          >
            {link}
          </ScrollLink>
        ))}
      </ul>

      {/* Mobile menu toggle */}
      <div className='lg:hidden flex justify-center items-center' onClick={toggleMenu}>
        {isMenuOpen ? (
          <FaXmark className='text-white text-3xl cursor-pointer' />
        ) : (
          <FaBars className='text-white text-3xl cursor-pointer' />
        )}
      </div>

      {/* Mobile menu */}
      <div
        className={`${
          isMenuOpen ? 'flex' : 'hidden'
        } w-full h-fit bg-slate-800 p-4 absolute top-[80px] left-0 flex-col items-center`}
      >
        <ul className='flex flex-col gap-2 w-full items-center'>
          {navItems.map(({ link, path }) => (
            <ScrollLink
              key={path}
              className='text-white uppercase font-semibold cursor-pointer p-3 rounded-lg hover:bg-[#b8b089] hover:text-black'
              to={path}
              spy={true}
              offset={-100}
              smooth={true}
              onClick={closeMenu} // close menu after click
            >
              {link}
            </ScrollLink>
          ))}
        </ul>
      </div>

      {/* Book Now button */}
      <Link to='/signup'>
        <button className='bg-[#b8b089] px-8 py-3 rounded-full hover:bg-white hover:text-black font-bold hidden lg:flex transform hover:scale-110 transition-transform duration-300 cursor-pointer'>
          Book Now
        </button>
      </Link>
    </nav>
  );
};

export default Header;
