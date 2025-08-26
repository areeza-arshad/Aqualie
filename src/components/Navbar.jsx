import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='flex items-center justify-end lg:gap-10 gap-4 py-2 lg:py-5 lg:px-[2vw] text-xs lg:text-xl capitalize font-ubuntu font-bold text-white lg:text-textColor'>
      <Link to="/">
        <div>products</div>
      </Link>
      <Link to="/">
        <div>about</div>

      </Link>
      <Link to="/">
        <div><i className="fi fi-rr-shopping-bag"></i></div>
      </Link>
    </div>
  )
}

export default Navbar;
