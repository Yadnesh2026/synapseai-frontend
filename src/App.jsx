import './App.css'
import Sidebar from "./Sidebar2.jsx";
import ChatWindow  from './ChatWindow.jsx';
import { MyContext } from './MyContext.jsx';
import {  useState,useEffect } from 'react';
import {v1 as uuidv1} from "uuid";
import Home from "./Home.jsx";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Login from "./Login";
import Signup from "./Signup";
import logo from "/public/Logo.png"
import { apiUrl } from "./api";

function App() {
  const [propmt,setPropmt]=useState("");
  const [replay,setReplay]=useState(null);
  const [currThreadId,setCurrThreadId]=useState(uuidv1());
  const [prevChats,setPrevChats]=useState([]);
  const [newChats,setNewChats]=useState(true);
  const [allthreats,setAllThreats]=useState([]);
  const [user,setUser] = useState(null);
  const [loading,setLoading] = useState(true);
  const [open,setOpen] = useState(false);
  
useEffect(()=>{
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    fetch(apiUrl("/api/current-user"),{
      credentials:"include",
      signal: controller.signal
    })
    .then(res => {
      if (!res.ok) throw new Error(`Session check failed (${res.status})`);
      return res.json();
>>>>>>> 120376e (s)
    })
    .then(data => {
<<<<<<< HEAD
      if(data.loggedIn){
          setUser(data.name);
      }
    })
    .catch(err => {
      console.log(err);
    })
    .finally(() => {
=======
      if(data.loggedIn) setUser(data.name);
    })
    .catch(error => {
      if (error.name !== "AbortError") console.error("Could not restore session:", error);
    })
    .finally(() => {
      clearTimeout(timeout);
      setLoading(false);
    });

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  },[])

   console.log("USER:", user);

if(loading){
    return (
        <div className="appLoader">
            <span>LOADING</span>
        </div>
    )
}



  const providerValue ={
    propmt,setPropmt,
    replay,setReplay,
    currThreadId,setCurrThreadId,
    newChats,setNewChats,
    prevChats,setPrevChats,
    allthreats,setAllThreats,
    user,setUser
  };

return(
  <div className="app">

    <Routes>

      {/* Landing / Login */}
      <Route 
        path="/" 
        element={<Home setUser={setUser} />} 
      />
       {/* Login Page */}
      <Route 
        path="/login" 
        element={<Login setUser={setUser} />} 
      />

      {/* Signup Page */}
      <Route 
        path="/signup" 
        element={<Signup setUser={setUser} />} 
      />

      {/* Chat Page */}
      <Route 
      path="/chat" 
      element={
        <ProtectedRoute user={user}>
          <MyContext.Provider value={providerValue}>

          <div className="chatLayout">
            {/* Humburgur */}
          <button className={`humburger ${open ? 'hide' : ''}`} onClick={() => setOpen(prev => !prev)}><i className="fa-solid fa-bars"></i></button>
          {/* sidebar */}
              <Sidebar user={user} open={open} setOpen={setOpen}/>

              <ChatWindow/>
          </div>
        </MyContext.Provider>
        </ProtectedRoute>
      } 
    />

    </Routes>

  </div>
)}

export default App;
