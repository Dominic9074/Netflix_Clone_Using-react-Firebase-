import React, { useEffect, useRef,useState } from "react";
import "./TitleCard.css";
import card_data from "../../assets/cards/Cards_data.js";
import {Link} from "react-router-dom"

const TitleCard = ({ title, catagory }) => {
  const cardsRef = useRef();

  

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNDg0Mjc3MzBmYjhjOTE0MDkxYTdlYjBkZDVhZTM0NiIsIm5iZiI6MTc2MTkyNjc5Mi4xMTMsInN1YiI6IjY5MDRkZTg4YjQwMzIyMWJlYTJmZGU1MiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Is4TWgIOZc9kphhU9A5MW37Pw2q5ORVOnSGPVy-UQcA'
  }
};


  const handleWheel = (e) => {
    e.preventDefault();
    cardsRef.current.scrollLeft += e.deltaY*5;
  };
  
  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${catagory ? catagory :"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setapiData(res.results))
  .catch(err => console.error(err));

    const currentRef = cardsRef.current;
    currentRef.addEventListener("wheel", handleWheel);
    return () => {
      currentRef.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const [apiData,setapiData]=useState([])

  return (
    <div className="Title_card">
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card_list" ref={cardsRef}>
        {apiData.map((card, index) => (
          <Link to={`/Player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w780`+card.backdrop_path} alt={card.name} />
            <p>{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCard;
