import React, { useContext } from 'react'
import { AdminContext } from '../context/AdminContext';
import { useNavigate } from 'react-router-dom';
import {assets} from "../assets/assets";
import { DoctorContext } from '../context/DoctorContext';

function Navbar() {
    const {aToken,setAToken}=useContext(AdminContext);
    const {dToken,setDToken} = useContext(DoctorContext);
    const navigate=useNavigate();
    const logout=()=>{
        navigate("/");   //since login was hidden but after logging out now no routing would be done and thus / will be our login page as we have described in app.jsx
        aToken && setAToken("")
        aToken && localStorage.removeItem("aToken");
        dToken && setDToken("");
        dToken && localStorage.removeItem("dToken");
    }
  return (
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
        <div className='flex items-center gap-2 text-xs'>
            <img className="w-36 sm:w-50 cursor-pointer" src={assets.admin_logo} alt="" />
            <p className="border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600">{aToken?"Admin":"Doctor"}</p>
        </div>
        <button className="bg-blue-600 text-white text-sm px-10 py-2 text-center rounded-full cursor-pointer" onClick={logout}>Logout</button>
    </div>
  )
}

export default Navbar