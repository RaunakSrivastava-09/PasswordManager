import React, { useState, useEffect, useRef } from "react";
import { v4 as uuidv4 } from "uuid";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Manager = () => {
  const ref = useRef(null);
  const passwordRef = useRef(null);
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);

    useEffect(() => {
     let passwords=localStorage.getItem("passwords");
  let passwordArray;
  if(passwords){
    setpasswordArray(JSON.parse(passwords))
  
  }
    }, []);
const copyText=(text)=>{
   toast('Copied to clipboard',{
    position:"top-right",
    autoClose:5000,
    hideProgressBar:false,
    closeOnClick:true,
    pauseOnHover:true,
    draggable:true,
    progress:undefined,
    theme:'dark',
    
   });
   navigator.clipboard.writeText(text)
  }
 const showPassword =()=>{
      passwordRef.current.type="text"
      if(ref.current.src.includes("hide.png")){
        
      ref.current.src="eye.png";
       passwordRef.current.type="password"
      }else{
      ref.current.src="hide.png";
       passwordRef.current.type="text"
      }



    };



    const savePassword=()=>{
      if(form.site.length>3&&form.username.length>3&&form.password.length>3){
console.log(form);
      setpasswordArray([...passwordArray,{...form,id:uuidv4()}])
localStorage.setItem("passwords",JSON.stringify([...passwordArray,{...form,id:uuidv4()}]))
console.log([...passwordArray,form])
setform({ site: "", username: "", password: "" })
 toast('Password saved ',{
    position:"top-right",
    autoClose:5000,
    hideProgressBar:false,
    closeOnClick:true,
    pauseOnHover:true,
    draggable:true,
    progress:undefined,
    theme:'dark',
    
   });
  }else{
    toast('Error:Password not saved ',
    );
  }
    }

    const deletePassword=(id)=>{
        console.log("Deleting password with id",id)
        let c=confirm("Do you really want to delete this password?")
        if(c){

         setpasswordArray(passwordArray.filter(item=>item.id!==id));
localStorage.setItem("passwords",JSON.stringify(passwordArray.filter(item=>item.id!==id)))
 toast('Password Deleted',{
    position:"top-right",
    autoClose:5000,
    hideProgressBar:false,
    closeOnClick:true,
    pauseOnHover:true,
    draggable:true,
    progress:undefined,
    theme:'dark',
    
   });
 
    }
  }

  const editPassword=(id)=>{
    
        console.log("Editing password with id",id)
        setform(passwordArray.filter(i=>i.id===id)[0])
        setpasswordArray(passwordArray.filter(item=>item.id!==id))

    }

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

 return (
     <>
     <ToastContainer
     position='top-right'
     autoClose={5000}
     hideProgressBar={false}
     newestOnTop={false}
     closeOnClick
     rtl={false}
     pauseOnFocusLoss
     draggable
     pauseOnHover
     theme="light"
     transition="bounce"
     />
    <div className="absolute top-0 z-[-2] h-full w-full rotate-180 transform bg-green-100 bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]"></div>
    <div className="  p-3 md: mycontainer min-h-[79vh]">
     <h1 className='text-4xl font-bold text-center'>
          <span className='text-green-500'>&lt;</span>
        
              <span>Pass</span>
              <span className='text-green-500'>OP/&gt;</span>
            
     </h1>
     <p className='text-green-900 text-lg text-center'>Your own password Manager</p>
    <div className='text-black flex flex-col p-4 gap-8  items-center'>
     <input value={form.site} onChange={handleChange} placeholder="Enter website url" className="rounded-full border border-green-500 w-full text-black p-4 py-1"type='text'name='site'id='site'/>
     <div className="flex flex-col md:flex-row w-full justify-between gap-8">
            <input  value={form.username} onChange={handleChange} placeholder="Enter username" className="rounded-full border border-green-500 w-full  text-black p-4 py-1"type="text"name='username'id='username'/>
            <div className="relative">
                <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder="Enter password" className="rounded-full border border-green-500 w-full text-black p-4 py-1"type='password'name='password'id='password'/>
                <span  className="absolute right-[3px] top-[2px] cursor-pointer"onClick={showPassword} >
        <img ref={ref} className='p-1' width={26} src=""alt=""/>
                </span>
                </div>
     </div>
     <button onClick={savePassword} className='flex justify-center gap-2 item-center px-5 py-2 bg-green-500 rounded-full w-fit hover:bg-green-400 border-2 border-green-900'>
       <lord-icon
     src="https://cdn.lordicon.com/ueoydrft.json"
     trigger="hover"
     stroke="bold">
 </lord-icon>
         Save </button>
    </div>
    <div className="passwords">
     <h2 className='font-bold text-2xl py-4'>
       Your Passwords
       </h2>
       {passwordArray.length===0&& <div>No passwords to show</div>}
         {passwordArray.length!=0&&<table className="table-auto w-full mb-8 rounded-md overflow-hidden">
   <thead className=' bg-green-800 text-white'>
     <tr>
       <th className='py-2'>Site</th>
       <th className='py-2'>Username</th>
       <th className='py-2'>Passwords</th>
       <th className='py-2'>Actions</th>
     </tr>
   </thead>
   <tbody className='bg-green-200'>
     {passwordArray.map((item,index)=>{
 return<tr key={index}>
       <td className='py-2 text-center w-32 border border-white'>
       <div className=' flex items-center justify-center'>
       <a href={item.site} target="_blank">{item.site}</a>
        <div className='iconcopy' >
      
       <img className="h-4 w-4 mx-2 cursor-pointer"src="copy.png" onClick={()=>{copyText(item.site)}}></img>
       </div>
       </div>
       </td >
       <td className='py-2 text-center w-32 border border-white '>
       <div className='flex items-center justify-center'>
         <span>{item.username}</span>
         <div className='iconcopy' >
        <img className="h-4 w-4 mx-2 cursor-pointer" src="copy.png" onClick={()=>{copyText(item.username)}}></img>
        </div>
        </div></td>
 
       <td className='py-2 text-center w-32 border border-white '>
       <div className='flex items-center justify-center'>
         <span>{item.password}</span>
            <div className='iconcopy'>
        <img className="h-4 w-4 mx-2 cursor-pointer"src="copy.png"  onClick={()=>{copyText(item.password)}}></img>
        </div>
        </div></td>
 
         <td className='py-2 text-center w-32 border border-white '>
     <span className='cursor-pointer mx-1' onClick={()=>editPassword(item.id)}>
     
 <lord-icon
     src="https://cdn.lordicon.com/exymduqj.json"
     trigger="hover"
     style={{"width":"25px","height":"25px"}}>
 </lord-icon>
     </span>
     
 
           
     <span className='cursor-pointer mx-1 'onClick={()=>deletePassword(item.id)}>
     
 <lord-icon
     src="https://cdn.lordicon.com/jzinekkv.json"
     trigger="hover"
     style={{"width":"25px","height":"25px"}}>
 </lord-icon>
 </span>
        </td>
     </tr>
     })}
    
   </tbody>
 </table>
 }
    
 
    </div>
    </div>
    </>
   );
 }
 
 
 export default Manager;
 