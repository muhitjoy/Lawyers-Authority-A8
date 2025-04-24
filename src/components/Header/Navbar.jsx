import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    const links = <>
    <NavLink className={({isActive})=> isActive ? "text-green-800 && border-b-2" : ""} to='/'><li className='m-3'>Home</li></NavLink>
    <NavLink  className={({isActive})=> isActive ? "text-green-800 && border-b-2" : ""} to="/appointList"><li className='m-3'>My-Bookings</li></NavLink>
    <NavLink  className={({isActive})=> isActive ? "text-green-800 && border-b-2" : ""} to='/blogs'><li className='m-3'>Blogs</li></NavLink>
    <NavLink  className={({isActive})=> isActive ? "text-green-800 && border-b-2" : ""} to='/contact-us'><li className='m-3'>Contact Us</li></NavLink>
    </>
    return (
    <div className='py-5'>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="mr-2 lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {links}
      </ul>
    </div>
    <img className='h-12' src="/src/assets/logo.png" alt="" />
    <a className=" text-2xl font-bold">Law.BD</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {links}
    </ul>
  </div>
  <div className="navbar-end ">
    <a className="btn rounded-4xl bg-[#0EA106] text-[#FFFFFF]">Contact Now</a>
  </div>
</div>
    </div>
    );
};

export default Navbar;