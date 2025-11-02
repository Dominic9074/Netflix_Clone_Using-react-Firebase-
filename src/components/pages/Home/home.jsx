import React from 'react'
import "./home.css"
import Navbar from '../../Navbar/Navbar'
import hero_banner from "../../../assets/hero_banner.jpg"
import hero_title from "../../../assets/hero_title.png"
import play_icon from "../../../assets/play_icon.png"
import info_icon from "../../../assets/info_icon.png"
import TitleCard from '../../TitleCards/TitleCard'
import Footer from '../../Footer/Footer'





function home() {
  return (
    <div className='home'>
        <Navbar/>
        <div className='hero'>
            <img src={hero_banner} alt="" className='bannerImg' />
            <div className='heroCaption'>
                <img src={hero_title} alt="" className='captionImg' />
                <p>Discovering his ties to a secret ancient order, a young man living in modern Istanbul embarks on a quest to save the city from an imortal enemy.</p>
            </div>
            <div className='hero_Btn'>
                <button className='playBtn'><img src={play_icon} alt=""/>play</button>
                <button className='playBtn darkBtn'><img src={info_icon} alt="" />More Info</button>
            </div>
        </div>
        <div>
            <TitleCard/>
        </div>
        <div className="more_cards">
            <TitleCard title={"Blockbuster Movie"} catagory={"popular"} />
            <TitleCard title={"ONly on Netflix"} catagory={"upcoming"} />
            <TitleCard title={"Upcomming"}catagory={"top_rated"} />
            <TitleCard title={"Top Pics for You"} catagory={"now_playing"} />
        </div>
        <div className="footer">
            <Footer/>
        </div>
    </div>
  )
}

export default home