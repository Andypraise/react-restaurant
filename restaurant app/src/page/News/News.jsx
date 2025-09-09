import React from "react";
import SliderCard from "../../components/SliderCard/SliderCard";
import "./News.css"
import beefImage from "../../assets/image6.png";
import freshImage from "../../assets/image7.png";
import bibImage from "../../assets/image8.png";

function News() {
  const newsData = [
    {
      img: beefImage,
      title: "We Have Delicious \nFood",
      desc: `Far far away, behind the word  \nmountains, far from the countries \nVokalia and Consonantia, there \n live the blind texts.`,
      
    },
    {
      img: freshImage,
      title: " Chef Special Menu",
      desc: `Far far away, behind the word \nmountains, far from the countries \nVokalia and Consonantia, there\n live the blind texts.`,
      
    },
    {
      img: bibImage,
      title: "Marriage Celebrations",
      desc: `Far far away, behind the word \n mountains, far from the countries\n Vokalia and Consonantia, there \nlive the blind texts.`,
      
    },
  ];

  return (
    <div className="news-section" id="new">
      <div className="news-header ">
        <h2>News</h2>
        <p>
          Far far away, behind the word mountains, far from the countries
          <br />
          Vokalia and Consonantia, there live the blind texts.
        </p>
      </div>

      
      <div className="news-cards  fade-in-bottom">
        {newsData.map((item, i) => (
          <SliderCard
            key={i}
            url={item.img}       
            name={item.title}     
            graph={item.desc}   
            ButtonText={item.button|| "Read More"}  
            
          />
        ))}
      </div>
    </div>
  );
}

export default News;
