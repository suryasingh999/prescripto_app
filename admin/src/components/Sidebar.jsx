import { useContext } from 'react';
import { AdminContext } from '../context/AdminContext';
import { DoctorContext } from '../context/DoctorContext';
import { NavLink } from 'react-router-dom';
import { assets } from "../assets/assets";

function SideBar() {
    const { aToken } = useContext(AdminContext);
    const { dToken } = useContext(DoctorContext);
  return (
    <div className='min-h-screen bg-white border-r'>
        {
            aToken && (
                <ul className="text-[#515151] mt-5 flex flex-col gap-5">
                    <NavLink to={"/admin-dashboard"}>
                       <img className='m-auto' src={assets.home_icon} alt="" />  
                       <p className="text-center hidden md:block">Dashboard</p>
                    </NavLink>

                    <NavLink to={"/all-appointments"}>
                       <img className='m-auto' src={assets.appointments_icon} alt="" />  
                       <p className="text-center  hidden md:block">Appointments</p>
                    </NavLink>

                    <NavLink to={"/add-doctor"}>
                       <img className='m-auto' src={assets.add_icon} alt="" />  
                       <p className="text-center hidden md:block">Add Doctor</p>
                    </NavLink>

                    <NavLink to={"/doctor-list"}>
                       <img className='m-auto' src={assets.list_icon} alt="" />  
                       <p className="text-center hidden md:block">Doctors List</p>
                    </NavLink>
                </ul>
            )
        }



        {
            dToken && (
                <ul className="text-[#515151] mt-5">
                    <NavLink to={"/doctor-dashboard"}>
                       <img className='m-auto' src={assets.home_icon} alt="" />  
                       <p className="text-center hidden md:block">Dashboard</p>
                    </NavLink>

                    <NavLink to={"/doctor-appointments"}>
                       <img className='m-auto' src={assets.appointments_icon} alt="" />  
                       <p className="text-center hidden md:block">Appointments</p>
                    </NavLink>

                    <NavLink to={"/doctor-profile"}>
                       <img className='m-auto' src={assets.doctor_icon} alt="" />  
                       <p className="text-center hidden md:block">Profile</p>
                    </NavLink>
                </ul>
            )
        }

    </div>
  )
}

export default SideBar