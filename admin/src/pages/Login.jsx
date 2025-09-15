import React, { useContext, useState } from 'react'
import { AdminContext } from '../context/AdminContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { DoctorContext } from '../context/DoctorContext';

function Login() {
    const [state, setState] = useState("Admin");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { setAToken, backendUrl } = useContext(AdminContext);
    const { setDToken } = useContext(DoctorContext);

    const onSubmitHandler = async (e) => {
        e.preventDefault()
        console.log("submit clicked");

        try {
            if (state === 'Admin') {
                const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
                if (data.success) {
                    localStorage.setItem("aToken", data.token);
                    setAToken(data.token);
                    //toast.success("Admin logged in successfully");
                } else {
                    toast.error(data.message);
                }
            } else {

                const { data } = await axios.post(backendUrl + "/api/doctor/login", {
                    email,
                    password,
                });
                if (data.success) {
                    localStorage.setItem("dToken", data.token);
                    setDToken(data.token);
                    console.log(data.token);

                } else {
                    toast.error(data.message);
                }
            }
        } catch (error) {
            console.error("Login error:", error.response ? error.response.data : error.message);
        }
    }




        return (
            <form onSubmit={onSubmitHandler} className='flex items-center min-h-[80vh]' >
                <div className='flex flex-col items-start gap-3 m-auto p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
                    <p className='text-2xl font-semibold m-auto '><span className='text-blue-700'>{state}</span> Login</p>
                    <div className='w-full'>
                        <p>Email</p>
                        <input className='border border-[#c5bbbb] rounded w-full p-2 mt-1' type="email" required onChange={(e) => setEmail(e.target.value)} value={email} />
                    </div>
                    <div className='w-full'>
                        <p>Password</p>
                        <input className='border border-[#bdb2b2] rounded w-full p-2 mt-1' type="password" required onChange={(e) => setPassword(e.target.value)} value={password} />
                    </div>
                    <button type="submit" className='bg-blue-600 text-white w-full py-2 rounded-md text-base hover:cursor-pointer hover:scale-106 duration-400 transition-all '>Login</button>
                    {
                        state === 'Admin'
                            ? <p>Doctor Login?  <span className='text-blue-700 underline cursor-pointer' onClick={() => setState('Doctor')}> Click here </span></p>
                            : <p>Admin Login? <span className='text-blue-700 underline cursor-pointer' onClick={() => setState('Admin')}>Click here </span></p>
                    }
                </div>
            </form>
        )
    }

    export default Login