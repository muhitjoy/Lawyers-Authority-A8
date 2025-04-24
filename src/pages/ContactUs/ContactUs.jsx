import React from 'react';
import { Link } from 'react-router';

const ContactUs = () => {
    return (
        <div className='mt-8'>
            <div className='flex flex-col justify-center items-center space-y-3'>
                <img className='h-[350px] w-[350px]' src="/public/error.png" alt="" />
                <h1 className='text-xl text-purple-700'>404 Page Not Found</h1>
                <p>Oops!!! The apge you are llokng for does not exist</p>
                <Link to='/'><button className="btn btn-secondary">Go Back Home</button></Link>
            </div>
        </div>
    );
};

export default ContactUs;