import React, { useState } from "react";
import "./Menu.css";
import beefImage from "../../assets/image6.png";
import freshImage from "../../assets/image7.png";
import bibImage from "../../assets/image8.png";

function Menu() {
  const [activeMeal, setActiveMeal] = useState("BREAKFAST");

  // Menu Data
  const mealsData = {
    BREAKFAST: [
      {
        img: beefImage,
        title: "Beef with Sauce",
        price: "$39.50",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: freshImage,
        title: "Egg & Toast",
        price: "$12.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: freshImage,
        title: "Egg & Toast",
        price: "$12.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: freshImage,
        title: "Egg & Toast",
        price: "$12.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: freshImage,
        title: "Egg & Toast",
        price: "$12.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: freshImage,
        title: "Egg & Toast",
        price: "$12.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
    ],
    LUNCH: [
      {
        img: freshImage,
        title: "Fresh Salmon Fish",
        price: "$22.50",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: bibImage,
        title: "Chicken Pasta",
        price: "$18.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: bibImage,
        title: "Chicken Pasta",
        price: "$18.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: bibImage,
        title: "Chicken Pasta",
        price: "$18.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: bibImage,
        title: "Chicken Pasta",
        price: "$18.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: bibImage,
        title: "Chicken Pasta",
        price: "$18.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
    ],
    DINNER: [
      {
        img: bibImage,
        title: "Beef Bibs",
        price: "$39.50",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: beefImage,
        title: "Grilled Steak",
        price: "$45.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: beefImage,
        title: "Grilled Steak",
        price: "$45.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: beefImage,
        title: "Grilled Steak",
        price: "$45.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: beefImage,
        title: "Grilled Steak",
        price: "$45.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
      {
        img: beefImage,
        title: "Grilled Steak",
        price: "$45.00",
        text: "Far far away, behind the word mountains, far from the\n countries Vokalia and Consonantia, there live the blind texts.",
      },
    ],
  };

  return (
    <div className="menu-section fade-in-bottom" id="menu">
      {/* Title */}
      <div className="menu-feature">
        <h2>Delicious Menu</h2>
        <p>
          Far far away, behind the word mountains, far from the countries
          <br />
          Vokalia and Consonantia, there live the blind texts.
        </p>
      </div>

      {/* Buttons */}
      <div className="btm">
        {["BREAKFAST", "LUNCH", "DINNER"].map((meal) => (
          <button
            key={meal}
            className={activeMeal === meal ? "active" : ""}
            onClick={() => setActiveMeal(meal)}
          >
            {meal}
          </button>
        ))}
      </div>

      {/* Meals Display */}
      <div className="menu-grid ">
        {mealsData[activeMeal].map((item, i) => (
          <div key={i} className="menu-card">
            <div>
              {" "}
              <img src={item.img} alt={item.title} />
            </div>
            <div>
              {" "}
              <h3>{item.title}</h3>
              
              {item.text && <p className="desc">{item.text}</p>}
              <p className="price">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
