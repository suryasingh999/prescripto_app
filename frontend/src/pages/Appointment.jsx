import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'
import { toast } from "react-toastify";
import axios from "axios";


function Appointment() {
  const { docId } = useParams()
  const { doctors, currencysymbol, backendUrl, token, getDoctorsData } = useContext(AppContext);
  const daysofweek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

  const navigate = useNavigate();

  const [docInfo, setDocInfo] = useState(null)
  const [docSlots, setdocSlots] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState("")

  const fetchDocInfo = async () => {
    const docInfo = doctors.find(doc => doc._id === docId)
    setDocInfo(docInfo)
  }
  //console.log(docInfo)
  useEffect(() => {
    fetchDocInfo()
  }, [doctors, docId])



  const getAvailableSlots = async () => {
    setdocSlots([]);
    let today = new Date() //getting current date, this gives of fucntionality of today.getFullYear(),today.getMonth(),today.getDate(),today.getDay() in getday 0 represents sunday
    for (let i = 0; i < 7; i++) {
      //getting date with index
      let currentdate = new Date(today);
      currentdate.setDate(today.getDate() + i)

      //setting end time of the date with index
      let endtime = new Date()
      endtime.setDate(today.getDate() + i)
      endtime.setHours(21, 0, 0, 0)

      //setting hours
      if (today.getDate() === currentdate.getDate()) {
        currentdate.setHours(currentdate.getHours() > 10 ? currentdate.getHours() + 1 : 10)
        currentdate.setMinutes(currentdate.getMinutes() > 30 ? 30 : 0)
      } else {
        currentdate.setHours(10)
        currentdate.setMinutes(0)
      }

      let timeslots = []
      while (currentdate < endtime) {
        let formattedtime = currentdate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })


        let day = currentdate.getDate();
        let month = currentdate.getMonth() + 1;
        let year = currentdate.getFullYear();

        const slotDate = day + "_" + month + "_" + year;
        const slotTime = formattedtime;

        const isSlotAvailable = docInfo.slots_booked && docInfo.slots_booked[slotDate] && docInfo.slots_booked[slotDate].includes(slotTime) ? false : true;
        //add timeslots to array
        if (isSlotAvailable) {
          // add slot to array
          timeslots.push({
            datetime: new Date(currentdate),
            time: formattedtime,
          });
        }

        //increment current time by 30 minutes
        currentdate.setMinutes(currentdate.getMinutes() + 30)  //house will automatically get incremented
      }
      setdocSlots(prev => ([...prev, timeslots]))
    }
  }
  useEffect(() => {
    getAvailableSlots()
  }, [docInfo])

  useEffect(() => {
    console.log(docSlots);
  }, [docSlots])

  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Login to book appointment");
      return navigate("/login");
    }

    try {
      if (!docSlots[slotIndex] || docSlots[slotIndex].length === 0) {
        toast.error("No slots available for this day");
        return;
      }
      const date = docSlots[slotIndex][0].datetime;

      let day = date.getDate();
      let month = date.getMonth() + 1;
      let year = date.getFullYear();

      const slotDate = day + "_" + month + "_" + year;

      if (!slotTime) {
        toast.error("Please select a time slot first");
        return;
      }
      const { data } = await axios.post(backendUrl + "/api/user/book-appointment", { docId, slotDate, slotTime }, { headers: { token } });
      if (data.success) {
        toast.success(data.message);
        getDoctorsData();
        navigate("/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return docInfo && (    //{/*show only when docInfo is present  */}
    <div>
      {/* -----------------doctor details---------------- */}
      <div className='flex flex-col sm:flex-row gap-4'>
        <div>
          <img className='bg-blue-400 w-full sm:max-w-72 rounded-lg' src={docInfo.image} alt="" />
        </div>
        {/* -----name degree exp---- */}
        <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0'>
          <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>
            {docInfo.name}
            <img className='w-5' src={assets.verified_icon} alt="" />
          </p>
          <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
            <p>{docInfo.degree} - {docInfo.speciality}</p>
            <button className='py-0.5 px-2 border text-xs rounded-full '>{docInfo.experience}</button>
          </div>

          {/* ----------doctor about--------- */}
          <div>
            <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3'>About <img src={assets.info_icon} alt="" /></p>
            <p className='text-sm text-gray-500 max-w-[700px] mt-1'>{docInfo.about}</p>
          </div>
          <p className='text-gray-500 font-medium mt-4'>Appointment fee: <span className='text-gray-600'>{currencysymbol}{docInfo.fees}</span></p>
        </div>
      </div>
      {/* -------booking slots------- */}
      <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700'>
        <p>Booking slots</p>
        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4 hide-scrollbar'>
          {
            docSlots.length && docSlots.map((item, index) => (
              <div className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-blue-600 text-white' : 'border border-gray-400'}`} onClick={() => setSlotIndex(index)} key={index}>
                <p>{item[0] && daysofweek[item[0].datetime.getDay()]}</p>
                <p>{item[0] && item[0].datetime.getDate()}</p>
              </div>
            ))
          }
        </div>
        <div className='flex items-center gap-3 w-full overflow-x-scroll hide-scrollbar mt-4'>
          {
            docSlots.length > 0 && docSlots[slotIndex] && docSlots[slotIndex].map((item, index) => (
              <p onClick={() => setSlotTime(item.time)} className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'bg-blue-600 text-white' : 'text-gray-400 border border-gray-400'}`} key={index}>{item.time.toLowerCase()} </p>
            ))
          }
        </div>
        <button className='bg-blue-600 text-white text-sm font-light px-14 py-3 rounded-full my-6 cursor-pointer hover:translate-y-[-1px] duration-400 transition-all' onClick={bookAppointment}>Book an Appointment</button>
      </div>

      {/* -----listing related doctors----- */}
      <RelatedDoctors docId={docId} speciality={docInfo.speciality} />

    </div>
  )
}

export default Appointment