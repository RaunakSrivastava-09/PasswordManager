import React from 'react';

const Footer = () => {
  return (
    <div className='bg-slate-950  bottom-0 w-full text-white flex justify-center items-center flex-col'>
     <div className="logo font-bold text-white font-2xl ">
            <span className='text-green-500'>&lt;</span>
       
             <span>Pass</span>
             <span className='text-green-500'>OP/&gt;</span>
           
             
             </div>
    <div className='flex justify-center items-center'>
   
      Created with <img className="h-6 mx-2" src="heart.png"alt=""/> by Raunak
    </div>
     </div>
  );
}

export default Footer;
