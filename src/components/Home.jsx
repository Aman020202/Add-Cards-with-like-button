import React, { useState } from 'react';
import Cards from './Cards';
import './Home.css';

const Home = () => {
  // CamelCase convention use karna behtar hai (setName instead of setname)
  const [name, setName] = useState("");
  const [img, setImg] = useState("");
  const [likes, setLikes] = useState([]);
  const [cards, setCards] = useState([]);

  const addCard = () => {
    // Check karein ki fields khali na hon
    if (!name || !img) {
      alert("Please fill all fields");
      return;
    }

    setCards([...cards, { name, img }]);
    setLikes([...likes, 0]);

    // Inputs reset karein
    setName("");
    setImg("");
  };

  const handleLike = (index) => {
    setLikes(prev => 
      prev.map((val, i) => (i === index ? val + 1 : val))
    );
  };

  return (
  <div className="MainWrapper">
    {/* Input Section */}
    <div className="FormSection">
      <h2>Create New Card</h2>
      <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input type="text" placeholder="Image URL" value={img} onChange={(e) => setImg(e.target.value)} />
      <button onClick={addCard}>Add Card</button>
    </div>

    <hr />

    {/* Cards Display Section */}
    <div className="CardsContainer">
      {cards.map((value, index) => (
        <Cards
          key={index}
          name={value.name}
          img={value.img}
          likes={likes[index]}
          onlike={() => handleLike(index)}
        />
      ))}
    </div>
  </div>
);
};

export default Home;