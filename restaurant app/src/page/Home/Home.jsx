import React from "react";
import image2 from "../../assets/image4.png";
import "./Home.css"
function Home() {
  return (
    <div>
      <div
      id="home"
        className="home-feature "
        style={{ backgroundImage: `url(${image2})` }}
      >
        
        <div className="fade-in-bottom">
          <h1>Welcome To Maison de Taste</h1>
        <p>Come and eat well with our delicious & healthy foods.</p>
        <div className="btn">
          <button>Reservation</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
