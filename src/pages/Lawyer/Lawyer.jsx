import React, { use, } from 'react';
import { Link } from 'react-router';

const Lawyer = ({singleLawyer}) => {
 

    const {
      name,
      id,
      image_url,
      specialization,
      available,
      experience,
      license_no
      } = singleLawyer;

    // console.log(singleLawyer)

    return (
      <div className="card border border-[#0F0F0F20]">
  <div className="flex">
    <figure className="p-5">
      <div className="aspect-[3/3] w-full max-w-[176px] rounded-xl overflow-hidden">
        <img
          src={image_url}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
    </figure>

    <div className="space-y-4 py-2">
      <div className="flex gap-5 pt-1 mr-1 whitespace-nowrap">
        <p className="text-[#09982F] bg-[#09982F10] px-1 rounded-full">
          {available ? "available" : "not available"}
        </p>
        <p className="bg-[#176AE510] text-[#176AE5] px-1 rounded-full">
          {experience}
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl md:text-2xl font-bold">{name}</h2>
        <h4 className="text-[15px] text-[#0F0F0F90]">{specialization}</h4>
        <p className="text-[#0F0F0F90]">License No: {license_no}</p>
        <Link to={`/lawyerDetails/${id}`}><button className="btn btn-wide rounded-full bg-white text-[#176AE5]">
          View Details
        </button></Link>
      </div>
    </div>
  </div>
</div>

    
    );
};

export default Lawyer;