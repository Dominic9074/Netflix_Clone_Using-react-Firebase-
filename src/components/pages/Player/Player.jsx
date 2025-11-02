import React, { useEffect,useState } from "react";
import "./Player.css";
import Backarrow_icon from "../../../assets/back_arrow_icon.png";
import { useParams,useNavigate } from "react-router-dom";

function Player() {

   const {id}=useParams()

   const navigate=useNavigate();


  const [apiData,setapiData]=useState({
    name:"",
    key:"",
    published_at:"",
    type:""
  })

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNDg0Mjc3MzBmYjhjOTE0MDkxYTdlYjBkZDVhZTM0NiIsIm5iZiI6MTc2MTkyNjc5Mi4xMTMsInN1YiI6IjY5MDRkZTg4YjQwMzIyMWJlYTJmZGU1MiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Is4TWgIOZc9kphhU9A5MW37Pw2q5ORVOnSGPVy-UQcA'
  }
};

useEffect(()=>{
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setapiData(res.results[0]))
  .catch(err => console.error(err));
},[])

  return (
    <div className="player">
      <img src={Backarrow_icon} alt="" onClick={()=>navigate(-2)} />
      <iframe src={`https://www.youtube.com/embed/${apiData.key}`} width="100%" height="600" frameBorder="0" allowFullScreen> </iframe>
      <div className="player_info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
}

export default Player;
