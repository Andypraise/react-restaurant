import React from "react";
import "./Offer.css";
import SliderCard from "../../components/SliderCard/SliderCard";
import beefImage from "../../assets/image6.png";
import freshImage from "../../assets/image7.png";
import bibImage from "../../assets/image8.png";
function Offer() {
  return (
    <div>
      <div className="offer-feature fade-in-top" id="offer">
        <div className="offer-text">
          <h3>OUR OFFER</h3>
          <h2>Our Offer This Summer</h2>
          <p>
            Far far away, behind the word mountains, far from the countries
            <br />
            Vokalia and Consonantia, there live the blind texts.
          </p>
        </div>
        <div className="slide">
          <SliderCard
            url={beefImage}
            text="$39.50"
            name="Beef with Sauce"
            graph={`Far far away, behind the word\n mountains, far from the countries\nVokalia and Consonantia.there live\n the blind texts. `}
            ButtonText={"Order Now!"}
          />
          <SliderCard
            url={freshImage}
            text="$22.50"
            name="Fresh Salmon Fish"
            graph={`Far far away, behind the word\n mountains, far from the countries\nVokalia and Consonantia.there live\n the blind texts. `}
            ButtonText={"Order Now!"}
          />
          <SliderCard
            url={bibImage}
            text="$39.50"
            name="Beef Bibs"
            graph={`Far far away, behind the word\n mountains, far from the countries\nVokalia and Consonantia.there live\n the blind texts. `}
            ButtonText={"Order Now!"}
          />
          <SliderCard
            url={beefImage}
            text="$39.50"
            name="Beef with Sauce"
            graph={`Far far away, behind the word\n mountains, far from the countries\nVokalia and Consonantia.there live\n the blind texts. `}
            ButtonText={"Order Now!"}
          />
          <SliderCard
            url={freshImage}
            text="$22.50"
            name="Fresh Salmon Fish"
            graph={`Far far away, behind the word\n mountains, far from the countries\nVokalia and Consonantia.there live\n the blind texts. `}
            ButtonText={"Order Now!"}
          />
          <SliderCard
            url={bibImage}
            text="$39.50"
            name="Beef Bibs"
            graph={`Far far away, behind the word\n mountains, far from the countries\nVokalia and Consonantia.there live\n the blind texts. `}
            ButtonText={"Order Now!"}
          />
          <SliderCard
            url={beefImage}
            text="$39.50"
            name="Beef Bibs"
            graph={`Far far away, behind the word\n mountains, far from the countries\nVokalia and Consonantia.there live\n the blind texts. `}
            ButtonText={"Order Now!"}
          />
          <SliderCard
            url={bibImage}
            text="$39.50"
            name="Beef with Saugage"
            graph={`Far far away, behind the word\n mountains, far from the countries\nVokalia and Consonantia.there live\n the blind texts. `}
            ButtonText={"Order Now!"}
          />
          <SliderCard
            url={freshImage}
            text="$39.50"
            name="Egg with Garlic"
            graph={`Far far away, behind the word\n mountains, far from the countries\nVokalia and Consonantia.there live\n the blind texts. `}
            ButtonText={"Order Now!"}
          />
        </div>
      </div>
    </div>
  );
}

export default Offer;
