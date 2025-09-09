import React from "react";
import "./SliderCard.css";
function SliderCard(props) {
  return (
    <div>
      <div className="card">
        <img src={props.url} />
        <h3 style={{ whiteSpace: "pre-line" }}>{props.text}</h3>
        <h2>{props.name}</h2>
        <p>
          {props.graph.split("\n").map((line, index) => (
            <span key={index}>
              {line}
              <br />
            </span>
          ))}
        </p>
        <div>
          <button>{props.ButtonText}</button>
        </div>
      </div>
    </div>
  );
}

export default SliderCard;
