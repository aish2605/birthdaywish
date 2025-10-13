import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/wish.css";

function Wish() {
  const navigate = useNavigate();

  const cutCake = () => {
    navigate("/gallary");
  };

  return (
    <div className="main">
      <div className="ballon">
        {[...Array(6)].map((_, i) => (
          <img key={i} src="/ballon.png" height="100px" width="100px" alt="balloon" />
        ))}
      </div>

      <div className="parent">
        <div className="child1">
          <img src="/cake.jpg" alt="cake" />
        </div>

        <div className="child2">
          <h1>🎉🎈 HAPPY BIRTHDAY 🎉🎈</h1>
          <h3>A wish for you on your birthday, whatever you ask may you receive,</h3>
          <h3>whatever you seek may you find,</h3>
          <h3>whatever you wish may it be fulfilled today and always...</h3>
          <img src="/ballon.png" height="100px" width="100px" alt="balloon" />
          <button onClick={cutCake}>Cut Your Cake 🎂</button>
        </div>
      </div>
    </div>
  );
}

export default Wish;
