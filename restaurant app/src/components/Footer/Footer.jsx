import React from "react";
import "./Footer.css";
import twiImage from "../../assets/image28.png"
import faceImage from "../../assets/image27.png"
import instaImage from "../../assets/image30.png"
function Footer() {
  return (
    <div>
      <div className="footer-section ">
        <div className="footer-link fade-in-bottom">
          <div>
            <h4>ABOUT US</h4>
            <p>
              Lorem ipsum dolor sit amet, consectetur <br />
              adipisicing elit. Cumque, similique, delectus <br />
              blanditiis odit expedita amet. Sed labore ipsum <br />
              vel dolore, quis, culpa et magni autem sequi <br />
              facere eos tenetur, ex?
            </p>
          </div>
          <div>
            <h4>THE RESTAURANT</h4>
            <ul>
              <li>
                <a href="#"> About Us</a>
              </li>
              <li>
                <a href="#">Chefs </a>
              </li>
              <li>
                <a href="#">Events </a>
              </li>
              <li>
                <a href="#"> Contact</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>USEFUL LINKS</h4>
            <ul>
              <li>
                <a href="#">Foods </a>
              </li>
              <li>
                <a href="#"> Drinks</a>
              </li>
              <li>
                <a href="#">Breakfast </a>
              </li>
              <li>
                <a href="#">Brunch</a>
              </li>
              <li>
                <a href="#">Dinner</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>USEFUL LINKS</h4>
            <ul>
              <li>
                <a href="#">Foods </a>
              </li>
              <li>
                <a href="#"> Drinks</a>
              </li>
              <li>
                <a href="#">Breakfast </a>
              </li>
              <li>
                <a href="#">Brunch</a>
              </li>
              <li>
                <a href="#">Dinner</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-img fade-in-bottom">
            <div>
                <img src={twiImage} alt="" width='30px'/>
                <img src={faceImage} alt="" width='30px'/>
                <img src={instaImage} alt="" width='30px'/>
            </div>
            <div>
              <p> © Copyright ©2025 All rights reserved | This website is made ❤🧡 for you</p> 
            </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
