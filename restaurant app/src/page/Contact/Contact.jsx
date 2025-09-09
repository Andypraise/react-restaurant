import React from "react";
import "./Contact.css";
import aboutImage from "../../assets/image5.png";
function Contact() {
  return (
    <div>
      <div className="contact-section">
        <div className="contact-feature fade-in-top">
          <h2>Get In Touch</h2>
          <p>
            Far far away, behind the word mountains, far from the countries
            <br />
            Vokalia and Consonantia, there live the blind texts.
          </p>
        </div>
        <div className="detail">
          <div className="input-detail fade-in-right">
            <form action="">
              <input type="text" placeholder="Name" required />
              <br />
              <input type="email" placeholder="Email" required />
              <br />
              <textarea
                name=""
                id="input"
                placeholder="Write your message"
              ></textarea>
              <br />
              <button>Send Message</button>
            </form>
          </div>
          <div className="detail-img fade-in-left">
            <img src={aboutImage} alt="" />
            <p>
              Address: <br />
              121 Street,Melbourne Victoria <br />
              3000 Australia
            </p>
            <p>
              Phone: <br />
              90 987 65 44
            </p>
            <p>Email: <br />
             <span>andypraise890@gmail.com</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
