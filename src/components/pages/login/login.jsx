import React from 'react'
import "./login.css"
import Logo from "../../../assets/logo.png"
import { useState } from 'react'
import {login,signup} from '../../../firebase'
import netflix_spinner from "../../../assets/netflix_spinner.gif"

function Login() {

  const [signInState,setsignInState]=useState("Sign In")
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("");

  const [loading,setloading]=useState(false);

  const user_auth=async ()=>{
    event.preventDefault()
    setloading(true)
    if(signInState==="Sign In"){
      await login(email,password)
    }else{
      await signup(name,email,password)
    }
    setloading(false)
  }

  return (
    loading?<div className="login_spinner">
      <img src={netflix_spinner} alt="" />
    </div>:
    <div className="login">
      <img src={Logo} alt="" className='Login_logo'/>
      <div className="login_form">
        <h1>{signInState}</h1>
        <form action="">
          {signInState!=="Sign In"?<input value={name} onChange={(e)=>{setName(e.target.value)}} type="text" placeholder="Your Name" />:<></>}
          <input value={email} onChange={(e)=>{setEmail(e.target.value)}}
           type="email" placeholder='Email' />
          <input value={password} onChange={(e)=>{setPassword(e.target.value)}} type="password" placeholder='password' />
          <button onClick={user_auth} type='submit' >{signInState}</button>
          <div className="form_help">
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="">Remember Me</label>
            </div>
            <p>Need Help?</p>
          </div>
        </form>
        <div className="form_switch">
          {signInState==="Sign In"?<p>New to Netflix?<span onClick={()=>setsignInState(signInState==="Sign In"?"Sign Up":"Sign In")}>Sign Up Now</span></p>:
           <p>ALready Have a Accound?<span onClick={()=>setsignInState(signInState==="Sign In"?"Sign Up":"Sign In")}>Sign In</span></p>}
        </div>
      </div>
    </div>
  )
}
export default Login;