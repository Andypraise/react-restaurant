import React from "react";
import "./Gallery.css";
import gatImage from "../../assets/image12.png";
import gotImage from "../../assets/image10.png";
import statImage from "../../assets/image11.png";
function Gallery() {
  return (
    <div>
      <div className="gallery-section fade-in-left" id="gallery">
        <div className="gallery-feature">
          <h2>Gallery</h2>
          <p>
            Far far away, behind the word mountains, far from the countries
            Vokalia <br />
            and Consonantia, there live the blind texts.
          </p>
        </div>
        <div className="gallery-2">
              <div className="gallery-img">
          <img src={gatImage} />
          <img src={gotImage}  />
          <img src={statImage}  />
        </div>
        <div className="gallery-img">
          <img src={gotImage} />
          <img src={statImage}  />
          <img src={gotImage}  />
        </div>
        </div>
       
      </div>
    </div>
  );
}

export default Gallery;
