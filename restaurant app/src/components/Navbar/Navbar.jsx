import React,{useState} from "react";

import "./Navbar.css";
import menuImage from "../../assets/image31.png"

function Navbar() {
   const [isOpen, setIsOpen] = useState(false);
 
  return (
    <div className="select-all">
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <h1>Maison de Taste</h1>
          </div>
          <ul className="nav-menu">
            <li>
              <a href="#home">HOME</a>
            </li>
            <li>
              <a href="#about">ABOUT</a>
            </li>
            <li>
              <a href="#offer">OFFER</a>
            </li>
            <li>
              <a href="#menu">MENU</a>
            </li>
            <li>
              <a href="#new">NEWS</a>
            </li>
            <li>
              <a href="#gallery">GALLERY</a>
            </li>
            <li>
              <a href="#contact">CONTACT</a>
            </li>
          </ul>
          <div className="menu" onClick={() => setIsOpen(!isOpen)}>
            <img src={menuImage} alt="" />
          </div>
        </div>
          <div className={`mobile-menu ${isOpen ? "active" : ""}`}>
          <a href="#home" onClick={() => setIsOpen(false)}>HOME</a>
          <a href="#about" onClick={() => setIsOpen(false)}>ABOUT</a>
          <a href="#offer" onClick={() => setIsOpen(false)}>OFFER</a>
          <a href="#menu" onClick={() => setIsOpen(false)}>MENU</a>
          <a href="#new" onClick={() => setIsOpen(false)}>NEWS</a>
          <a href="#gallery" onClick={() => setIsOpen(false)}>GALLERY</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>CONTACT</a>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
