import { createContext, useEffect, useState } from 'react'   //You're importing the createContext function from React.This is used to create a Context — a way to share state/data globally across components.
import axios from "axios";
import { toast } from "react-toastify";
import { doctors } from '../assets/assets'  //not being used now , since now we r using doctor data from backend
const AppContext = createContext()  //import it in component where u want to use lobal memory //  You create a Context object and export it so that other components can access it using useContext(AppContext).

const AppContextProvider = (props) => { //import it in main.jsx so that whaole app and eventually all componnts wrap in it  //You define a Provider component named AppContextProvider.This component wraps other components and provides them with data.

    const currencysymbol = "$"
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const [doctors, setDoctors] = useState([]);
    const [token, setToken] = useState(localStorage.getItem("token") ? localStorage.getItem("token") : false);
    const [userData, setUserData] = useState(false);

    const getDoctorsData = async () => {
        try {
            const { data } = await axios.get(backendUrl + "/api/doctor/list");
            if (data.success) {
                setDoctors(data.doctors);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    const loadUserProfileData = async () => {
        try {
            const { data } = await axios.get(backendUrl + "/api/user/get-profile", { headers: { token } })
            if (data.success) {
                setUserData(data.userData);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    const value = {  //This is the value you're passing to the context.  
        doctors,    //Any component using this context will have access to this doctors data.
        currencysymbol,
        getDoctorsData,
        token,
        setToken,
        backendUrl,
        userData,
        setUserData,
        loadUserProfileData,
    }

    useEffect(() => {
        getDoctorsData();
    }, []);

    useEffect(() => {
        if (token) {
            loadUserProfileData();
        } else {
            setUserData(false);
        }

    }, [token])




    return (
        <AppContext.Provider value={value}> {/*  You’re saying:“Wrap all my child components (props.children) inside this provider.”“And make the value (the doctors data) available to them.”*/}
            {props.children} {/*/*is whatever is placed inside this provider when used — typically your whole app.jsx.*\ */}
        </AppContext.Provider>
    )
}
export default AppContextProvider;
export { AppContext };