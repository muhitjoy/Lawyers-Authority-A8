
import { useEffect, useState } from 'react';
import {getStoredLawyer, removeFromStoreDb} from '../../Utility/addToDB.js';
import { useLoaderData } from 'react-router';
import { ToastContainer, toast } from 'react-toastify';

const AppointList = () => {
    
    const data = useLoaderData();
    
    const [appointments, setAppointMents] = useState([]);

    useEffect(()=>{
        const appointData = getStoredLawyer();
    const result = appointData.map(appointID =>
        data.find(singleData => singleData.id==appointID))
        .filter(item => item)
        setAppointMents(result);
    },[data])


    const handleCancel = (id) => {
        removeFromStoreDb(id);
        setAppointMents(back => back.filter(item => item.id !== id));
        toast.error("Appointment Cancel Successfully");
    };
      
    return (
        <div>
           <div className='text-center mt-4'>
           <h1 className='text-3xl'>My Today Appointments</h1>
           <p className=''>Our platform connects you with verified, experienced lawyers across various specialties — all at your convenience.</p>
           </div>
           
            <div>
            <ul className='mt-5 space-y-5 '>
             {
                appointments.map((single)=> <li key={single.id} >  
                <div className='shadow-xl rounded-xl p-5'>
 
  <div className='flex justify-between items-start border-b border-dashed pb-3'>
    <div>
      <h1 className='font-bold'>{single.name}</h1>
      <p className='text-gray-500'>{single.specialization}</p>
    </div>

    <div className='text-right'>
      <p className='whitespace-nowrap text-gray-700'>Appointment Fee: ${single.fee_tk}</p>
    </div>
  </div>


  <div className='mt-3 flex justify-center'>
    <button onClick={()=>handleCancel(single.id)} className='bg-red-500 w-8/12 text-white px-4 py-1 rounded-xl hover:bg-red-600'>
      Cancel Appointment
    </button>
  </div>
</div>                
                </li>)
             }   
              
            </ul>
            </div>
        </div>
    );
};

export default AppointList;