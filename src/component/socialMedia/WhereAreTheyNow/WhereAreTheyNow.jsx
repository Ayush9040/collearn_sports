import { useState } from "react";
import styles from "./index.module.css";
import leftArrow from "../../../assets/left_arrow.svg";
import rightArrow from "../../../assets/right_arrow.svg";
import arrowline from "../../../assets/arrow_line.svg";
import background1 from "../../../assets/background_Ellipse1.svg";
import background2 from "../../../assets/background_Elipse2.svg";
import alumini1 from "../../../assets/alumini1.png";
import alumini2 from "../../../assets/alumini2.png";
import alumini3 from "../../../assets/alumini3.png";
import alumini4 from "../../../assets/alumini4.png";
import alumini5 from "../../../assets/alumini5.png";
import alumini6 from "../../../assets/alumini6.png";
import alumini7 from "../../../assets/alumini7.png";
import alumini8 from "../../../assets/alumini8.png";
import company1 from "../../../assets/company1.png";
import company2 from "../../../assets/company2.png";
import company3 from "../../../assets/company3.png";
import company4 from "../../../assets/company4.png";
import company5 from "../../../assets/company5.png";
import company6 from "../../../assets/company6.png";
import company7 from "../../../assets/company7.png";
import company8 from "../../../assets/company8.png";
import {  A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Swati_bhatia_3 from '../../../assets/Swati_bhatia_3.jpg'
import company9 from '../../../assets/company9.jpg'
import krithika_2 from '../../../assets/krithika_2.jpg'
import company10 from '../../../assets/company10.jpg'
import samarth_joshi from '../../../assets/samarth_joshi.jpg'
import career_io_logo from '../../../assets/career_io_logo.jpg'
import Anurag_Banerjee from '../../../assets/Anurag Banerjee -  AIFF.jpg'
import logo_1_sc from '../../../assets/logo_1_sc.png'
import logo_2_sc from '../../../assets/logo_2_sc.png'
import joy_sc from '../../../assets/joy_sc.jpg'
import Neha_1 from '../../../assets/Neha_1.jpg'
import Kadamba_tech from '../../../assets/Kadamba_tech.png';
import Vishwaa from '../../../assets/Vishwaa.jpg'
import sportwalk_logo from '../../../assets/sportwalk_logo.jpg'
import Rakshith from '../../../assets/Rakshith.jpg'
import Bharat_a_22 from '../../../assets/Bharat_a_22.jpg'

const sliderData = [
  {
    name: "Neha Shetty",
    course: "Sports Social Media Management",
    // company: "All India Football federation",
     role: "Expert, Panellist & Consultant- The Women's Cricket Podcast (TWCP)",
    logo: Kadamba_tech,
    image: Neha_1,
  },
  {
    name: "Vishwaa Rajesh",
    course: "Sports Social Media Management",
    // company: "Indian deaf cricket",
    role: "Social Media Manager",
    logo: sportwalk_logo,
    image: Vishwaa,
  },
  {
    name: "Kandukuri Dharma Rakshith ",
    course: "Sports Social Media Management",
    // company: "Indian deaf cricket",
    role: "Operation & Community Head",
    logo: Bharat_a_22,
    image: Rakshith,
  },
  // {
  //   name: "Samarth Joshi",
  //   course: "Sports Social Media Management",

  //   role: "Content Writer",
  //   logo: career_io_logo,
  //   image: samarth_joshi,
  // },
  // {
  //   name: "Pranav Khandale",
  //   course: " Sports Analytics Course",
  //   role: "Team Manager",
  //   logo: company4,
  //   image: alumini4,
  // },
  // {
  //   name: "Krishna Reddy",
  //   course: "Sports Analytics Course",
  //   role: "Performance Analyst",
  //   logo: company5,
  //   image: alumini5,
  // },
  // {
  //   name: "Deep Gadhia",
  //   course: "Sports Analytics Course",
  //   role: "Analyst",
  //   logo: company6,
  //   image: alumini6,
  // },
  // {
  //   name: "Shikar Mehrotra",
  //   course: "Sports Analytics Course",
  //   role: "Executive Producer",
  //   logo: company7,
  //   image: alumini7,
  // },
  // {
  //   name: "Okechukwu Jamal",
  //   course: "Sports Analytics Course",
  //   role: "Team Performance Analyst",
  //   logo: company8,
  //   image: alumini8,
  // },
];

const AluminiSlider1 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? sliderData.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === sliderData.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className={styles.aluminicontainer}>
      <div className={styles.headerSection}>
        <h3 className={styles.subheading}>Overall CoLLearn's Alumni</h3>
        <div className={styles.headerwithArrow}>
          <h2 className={styles.heading}>Where are they Now?</h2>
          {/* <div className={styles.slider}>
            <button className={styles.arrowButton} onClick={handlePrev}>
             
              <img src={leftArrow} alt="Left Arrow" className={styles.icon} />
            </button>
            <button className={styles.arrowButton} onClick={handleNext}>
              
              <img src={rightArrow} alt="Right Arrow" className={styles.icon} />
            </button>
          </div> */}
        </div>
      </div>

      {/* <div className={styles.slide}>
        
        <div className={styles.Details}>
          <p className={styles.name}>{sliderData[currentIndex].name}</p>
          <p className={styles.course}>{sliderData[currentIndex].course}</p>
        </div>

        
        <div className={styles.imagecontainer}>
          <div className={styles.leftSection}>
            <img
              src={sliderData[currentIndex].image}
              alt={sliderData[currentIndex].name}
              className={styles.image}
            />
          </div>

          

          <div className={styles.arrow_container}>
            <img src={arrowline} alt="Arrow" className={styles.arrow_line} />
          </div>

       
          <div className={styles.rightSection}>
            <p className={styles.placedText}>Now Placed In:</p>
            <hr className={styles.divider} />
            <img
              src={sliderData[currentIndex].logo}
              alt="Company Logo"
              className={styles.logo}
            />
            <p className={styles.company}>{sliderData[currentIndex].company}</p>
            <p className={styles.role}>{sliderData[currentIndex].role}</p>
          </div>
        </div>
       
        <img
          src={background1}
          alt="background1"
          className={styles.background1}
        />
        <img
          src={background2}
          alt="background2"
          className={styles.background2}
        />
      </div> */}

<Swiper
                modules={[A11y]}
                loop={true}
                spaceBetween={19}
                slidesPerView={1}
                speed={1000}
                navigation={{
                    nextEl: `.${styles.swiperButtonNext}`, 
                    prevEl: `.${styles.swiperButtonPrev}`
                }}
                pagination={{ 
                    clickable: true, 
                    el: `.${styles.customPagination}`,
                    type: 'bullets' }}
                scrollbar={{ draggable: true }}
                style={{ '--swiper-scrollbar-size': '0px', display: 'none !important' }} 
            >
                {sliderData.map((data, index) => ( 
                    <SwiperSlide className={styles.WhatAreTheyNow_Cards} key={index}>
                       <div className={styles.slide}>
        
        <div className={styles.Details}>
          <p className={styles.name}>{data.name}</p>
          <p className={styles.course}>{data.course}</p>
        </div>

        
        <div className={styles.imagecontainer}>
          <div className={styles.leftSection}>
            <img
              src={data.image}
              alt={data.name}
              className={styles.image}
            />
          </div>

          

          <div className={styles.arrow_container}>
            <img src={arrowline} alt="Arrow" className={styles.arrow_line} />
          </div>

       
          <div className={styles.rightSection}>
            <p className={styles.placedText}>Now Placed In:</p>
            <hr className={styles.divider} />
            {/* <img
              src={data.logo}
              alt="Company Logo"
              className={styles.logo}
            /> */}

            <div className={styles.logo_parent}>
                                                            <div className={styles.logo_actual}>
                                                            <img
                                                              src={data.logo}
                                                              alt="Company Logo"
                                                              className={styles.logo}
                                                            />
                                                            </div>
                                                            </div>
            <p className={styles.company}>{data.company}</p>
            <p className={styles.role}>{data.role}</p>
          </div>
        </div>
       
        <img
          src={background1}
          alt="background1"
          className={styles.background1}
        />
        <img
          src={background2}
          alt="background2"
          className={styles.background2}
        />
      </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            <div className={`${styles.buttonArrangment}`}> 
                <div className={`${styles.buttonSwiper}`}> 
                    <div className={`swiper-button-prev ${styles.swiperButtonPrev}`}></div> 
                    <div className={`swiper-button-next ${styles.swiperButtonNext}`}></div> 
                </div>
            </div> 
            <div className={`swiper-pagination ${styles.customPagination}`}></div>

     
      {/* <div className={styles.dots}>
        {sliderData.map((_, index) => (
          <span
            key={index}
            className={`${styles.dot} ${
              currentIndex === index ? styles.activeDot : ""
            }`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div> */}
    </div>
  );
};

export default AluminiSlider1;
