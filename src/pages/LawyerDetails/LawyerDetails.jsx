import React from 'react';
import { Link, useLoaderData, useNavigate, useParams } from 'react-router';
import { IoWarning } from "react-icons/io5";
import { addToStoredDb, getStoredLawyer } from '../../Utility/addToDB';
import { ToastContainer, toast } from 'react-toastify';


const LawyerDetails = () => {
    const {id} = useParams();
    const lawyerId = parseInt(id);
    const data = useLoaderData();
    const singleLawyer = data.find(lawyer=>  lawyer.id === lawyerId);

    const {
        name,
        description,
        image_url,
        experience,
        specialization,
        license_no,
        available_day,
        fee_tk} = singleLawyer ;

        const navigate = useNavigate();

        const handleBookAppoint = (id) => {
            const lawyerId = parseInt(id);
            const storedAppointments = getStoredLawyer();
        
            if (storedAppointments.includes(lawyerId)) {
                toast.info("You already booked this lawyer.");
                return;
            }
        
            toast.success("Appointment booked successfully");
            addToStoredDb(lawyerId);
            navigate('/appointList');
        };
          

    return (
        <div>
           <div className=' p-2 h-40 bg-purple-100 text-center mt-5 md:p-8 md:space-y-3 rounded-lg'>
            <h1 className='text-4xl text-black'>Lawyer’s Profile Details</h1>
            <p>{description}</p>
           </div>

           <div className='flex flex-col md:flex-row gap-10 mt-10 p-5 border border-[#14141430] rounded-xl '>
            <figure className='object-cover shadow-md  rounded-xl overflow-hidden'>
                <img className='md:w-60 h-60 w-full' src={image_url} alt="" />
            </figure>
            <div className='space-y-6'>
            <p className="bg-[#176AE510] text-[#176AE5] px-1 w-2/6 rounded-full">
          {experience}
           </p>
            <h2 className="text-xl md:text-2xl font-bold">{name}</h2>
            <div className='flex gap-7'>
            <p>{specialization}</p>
            <p className='flex gap-1 justify-center items-center'><span><img src="/public/Group (2).png" alt="" /></span>License No: {license_no}</p>
            </div>
            <div className='flex gap-3'>
                <p>Availability</p>
            {
                available_day.map((day, index)=> <p key={index} className='bg-[#FFA00020] text-[#FFA000] px-1 rounded-full'> {day}</p>)
            }
            </div>
            <p>Consultation Fee: <span className='text-[#0EA106] font-bold'>Taka:  {fee_tk}</span></p>
            </div>

           </div>
           <div className='mt-7 h-full bg-gray-50 p-5 rounded-lg'>
            <h1 className='border-b border-[#14141460] border-dashed pb-4 text-2xl text-center'>Book an Appointment</h1>
            <div className='flex justify-between p-7'>
            <p>Availability</p>
            <p className='px-2 bg-purple-300 rounded-lg'>Lawyer Available Today</p>
            </div>
            <p className='text-amber-400 ml-5 gap-1 flex items-center'><IoWarning size={20} /> Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</p>
            <div onClick={()=>handleBookAppoint(id)} className='cursor-pointer w-6/12 mx-auto mt-5 p-2 bg-[#0EA106] text-white text-center rounded-full '>
            <button className=''>Book Appointment Now</button>
            </div>
            
           </div>
            <div>

            </div>
            
        </div>
    );
};

export default LawyerDetails;