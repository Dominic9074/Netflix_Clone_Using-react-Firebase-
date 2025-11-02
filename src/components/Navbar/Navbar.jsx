import React, { useEffect,useRef } from 'react'
import "./Navbar.css"
import logo from "../../assets/logo.png"
import search_icon from "../../assets/search_icon.svg"
import Bell_icon from "../../assets/bell_icon.svg"
import profile_img from "../../assets/profile_img.png"
import caret_icon from "../../assets/caret_icon.svg"
import { logout } from '../../firebase'

function Navbar() {

    const navRef=useRef();

    useEffect(()=>{
        window.addEventListener("scroll",()=>{
            if(window.scrollY >=80){
                navRef.current.classList.add("nav_dark")
            }else{
                navRef.current.classList.remove("nav_dark")
            }
        })
    },[])

  return (
    <div ref={navRef} className="navbar">
            <div className='navbarLeft'>
                <img src={logo} alt="" />
                <ul>
                    <li>Home</li>
                    <li>TV Shows</li>
                    <li>Movies</li>
                    <li>New & Popular</li>
                    <li>My List</li>
                    <li>Browse by language</li>
                </ul>
            </div>
            <div className='navbarRight'>
                <img src={search_icon} alt="" className='icons' />
                <p>children</p>
                <img src={Bell_icon} alt="" className='icons' />
                <div className='navbarProfile'>
                    <img src={profile_img} alt="" className='Profile' />
                    <img src={caret_icon} alt="" />
                    <div className='dropdown'>
                        <p onClick={()=>{logout()}} >SignOut</p>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default Navbar