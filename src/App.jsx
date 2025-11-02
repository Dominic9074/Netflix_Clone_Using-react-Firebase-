import Home from "./components/pages/Home/home"
import {Routes,Route, useNavigate} from "react-router-dom"
import Login from "./components/pages/login/login"
import Player from "./components/pages/Player/Player"
import { onAuthStateChanged } from "firebase/auth"
import { useEffect } from "react"
import { auth } from "../src/firebase"


function App() {
 
  const navigate =useNavigate()

  useEffect(()=>{
    onAuthStateChanged(auth,async user=>{
      if(user){
        console.log("log in")
        navigate('/')
      }else{
        console.log("log out")
        navigate('/Login')
    }})
  },[])

  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Login" element={<Login/>}/>
      <Route path="/Player/:id" element={<Player/>} />
    </Routes>
    </>
  )
}

export default App
