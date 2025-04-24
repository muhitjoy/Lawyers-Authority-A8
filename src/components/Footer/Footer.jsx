import React from 'react';
import { FaFacebook } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoLinkedin } from "react-icons/io5";
import { IoLogoYoutube } from "react-icons/io5";
import { Link } from 'react-router';

const Footer = () => {
    return (
        <footer className="footer footer-horizontal footer-center mt-10 bg-black text-base-content rounded p-10">
        <nav className="flex ">
         <img src="/public/logo-footer.png" alt="" />
         <h1 className='text-2xl font-bold text-white'>Law.BD</h1>
        </nav>
        <nav>
     
     <nav className="grid grid-flow-col gap-4 border-b border-dashed pb-3 max-w-full">
    <Link to='/'><a className="link link-hover text-white">Home</a></Link>
    <Link to='/appointList'><a className="link link-hover text-white">My-Bookings</a></Link>
   <Link to='/blogs'><a className="link link-hover text-white">Blogs</a></Link>
    <Link to='/contact-us'><a className="link link-hover text-white">Contact Us</a></Link>
  </nav>
    
        </nav>
        <nav>
    <div className="grid grid-flow-col gap-4">
      <a href='https://www.facebook.com/' className='text-white'>
      <FaFacebook size={25}/>
      </a>
      <a href='https://x.com/' className='text-white'>
      <FaXTwitter size={25}/>
      </a>
      <a href='https://www.linkedin.com/' className='text-white'>
      <IoLogoLinkedin size={25}/>
      </a>
      <a href='https://www.youtube.com/' className='text-white'>
      <IoLogoYoutube size={25}/>
      </a>
    </div>
  </nav>
      </footer>
    );
};

export default Footer;