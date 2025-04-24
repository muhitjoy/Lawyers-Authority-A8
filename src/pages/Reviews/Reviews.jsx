import React from 'react';
import CountUp from 'react-countup';

const Reviews = () => {
    return (
        <div className='p-14 space-y-2'>
            <h1 className='text-2xl font-bold text-center'>We Provide Best Law Services</h1>
            <p className='text-center'>
                Our platform connects you with verified, experienced Lawyers across various specialities — all at your convenience.
            </p>

            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mx-auto pt-5'>
                <div className="bg-[#555A6D30] p-6 space-y-2 rounded-lg text-center">
                    <img src="/public/success-doctor.png" alt="Lawyer Icon" className='mx-auto' />
                    <h1 className='text-3xl font-bold'>
                        <CountUp end={199} duration={2} />+
                    </h1>
                    <p className='text-[#0F0F0F90]'>Total Lawyer</p>
                </div>

                <div className="bg-[#555A6D30] p-6 space-y-2 rounded-lg text-center">
                    <img src="/public/success-review.png" alt="Review Icon" className='mx-auto' />
                    <h1 className='text-3xl font-bold'>
                        <CountUp end={467} duration={2.5} />+
                    </h1>
                    <p className='text-[#0F0F0F90]'>Total Reviews</p>
                </div>

                <div className="bg-[#555A6D30] p-6 space-y-2 rounded-lg text-center">
                    <img src="/public/success-patients.png" alt="Cases Icon" className='mx-auto' />
                    <h1 className='text-3xl font-bold'>
                        <CountUp end={1900} duration={3} />+
                    </h1>
                    <p className='text-[#0F0F0F90]'>Cases Initiated</p>
                </div>

                <div className="bg-[#555A6D30] p-6 space-y-2 rounded-lg text-center">
                    <img src="/public/success-staffs.png" alt="Staff Icon" className='mx-auto' />
                    <h1 className='text-3xl font-bold'>
                        <CountUp end={300} duration={2.5} />+
                    </h1>
                    <p className='text-[#0F0F0F90]'>Total Staffs</p>
                </div>
            </div>
        </div>
    );
};

export default Reviews;
