import React from "react";
import "./Cards.css";

const Cards = ({ name, img, likes, onlike }) => {
  return (
    <div className="Cards">
      <p>{name}</p>

      <img
        src={img}
        alt={name}
        style={{ width: "200px" }}
      />

      <button onClick={onlike}>Like</button>

      <p>Total Likes: {likes}</p>
    </div>
  );
};

export default Cards;
