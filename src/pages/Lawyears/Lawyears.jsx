import React, { Suspense,  useEffect,  useState } from 'react';
import Lawyer from '../Lawyer/Lawyer';

const Lawyears = ({data}) => {

    const [displayLawyers, setDisplayLawyers] = useState([]);
    const [showAll, setShowAll] = useState(false);

    useEffect(()=>{
      if(showAll){
         setDisplayLawyers(data)
      }
      else{
         setDisplayLawyers(data.slice(0, 6))
      }
    },[data, showAll])

    return (
       <div>
         <div className='text-center mt-10 space-y-3'>
            <h1 className='text-3xl font-bold'>Our Best Lawyers</h1>
            <p className='text-[#0F0F0F]'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. Whether it's a routine <br /> checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
        </div>
        
        <Suspense>
           <div className='grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-12 mt-5 mx-auto'>
           {
                displayLawyers.map((singleLawyer)=> <Lawyer key={singleLawyer.id} singleLawyer={singleLawyer} ></Lawyer>)
            }
           </div>   
        </Suspense>

        <div className='text-center items-center pt-5 '>
        <button onClick={()=> {
         setShowAll(prev => !prev)
         if(showAll) window.scrollTo(0,600);

        }} className='bg-[#0EA106] text-[#FFFFFF] p-1 px-2 h-10 w-35 rounded-full cursor-pointer'>{showAll ? "Show Less" : "Show All Lawyer"}</button>
        </div>
       </div>
    );
};

export default Lawyears;