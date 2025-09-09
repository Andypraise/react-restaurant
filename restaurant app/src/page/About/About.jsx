import React from 'react'
import "./About.css"
import aboutImage from "../../assets/image5.png"

function About() {
  return (
    <div>
        <div className='about-section ' id='about' >
            <div className='about-feature fade-in-left'>
                <h3>OUR  STORY </h3>
                <h2>Welcome</h2>
                <p>Far far away, behind the word mountains, far from the <br />
                 countries Vokalia and Consonantia, there live the blind texts.</p>
                 <p>
                    A small river named Duden flows by their place and supplies <br />
                     it with the necessary regelialia. It is a paradisematic country, <br />
                      in which roasted parts of sentences fly into your mouth.
                      <div className='btc'>
                        <button>Learn More About Us</button>
                      </div>
                 </p>
            </div>
            <div className='fade-in-right'>
                <img src={aboutImage} alt="" />
            </div>
        </div>
    </div>
  )
}

export default About