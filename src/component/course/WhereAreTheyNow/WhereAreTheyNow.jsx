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
import DeepGadhiaLogo from "../../../assets/coachingWTN/ESPN (1).png"
// import company6 from "../../../assets/company6.png";
import company7 from "../../../assets/company7.png";
import company8 from "../../../assets/company8.png";
import SayemHossen from '../../../assets/Sayem Hossen.jpg'
import Bangladesh_Cricket_Board_Logo from '../../../assets/Bangladesh_Cricket_Board_Logo.png'
import Manonmayee from '../../../assets/Manonmayee.svg'
import sportsauthorityofgujrat from '../../../assets/sportsauthorityofgujrat.svg'
import Ajay from '../../../assets/Ajay.jpg'
//import sportsauthorityofgujrat from '../../../assets/sportsauthorityofgujrat.png'
import Sujayshetty from '../../../assets/Sujay Shetty.jpg'
import groupmworldwide_logo from '../../../assets/groupmworldwide_logo.jpg'
import seethapathirao from '../../../assets/seethapathirao.jpg';
import  SportsVillage from '../../../assets/SportsVillage.png';
import Shivang from '../../../assets/Shivang.jpg'
import cricbuzzcom_logo from '../../../assets/cricbuzzcom_logo.jpg'
import Sudharshan from '../../../assets/Sudharshan.jpg'
import RealTiger from '../../../assets/RealTiger.jpg'
import tanvi_takane from '../../../assets/tanvi_takane.png'
import Kolhapur_tuskers from '../../../assets/Kolhapur_tuskers.svg'
import anusha from '../../../assets/anusha.jpeg'
import SFA from '../../../assets/SFA.png'
import Madhu from '../../../assets/Madhu.jpg'
import kadamba1 from '../../../assets/kadamba1.jpeg'
import ajay1 from '../../../assets/ajay1.jpg'
import kevin from '../../../assets/kevin.jpeg'
import SURYANARAYANANS from '../../../assets/SURYANARAYANAN S.jpg'
import cricketcom_logo from '../../../assets/cricketcom_logo.jpg'
import ANMOLJAIN from '../../../assets/ANMOLJAIN.jpg'
import Crictracker from '../../../assets/Crictracker.jpg'
import TANISHQ from '../../../assets/TANISHQ.jpg'
import indianexpress from '../../../assets/indianexpress.png'
import BISWAJIT from '../../../assets/BISWAJIT.jpg'
import Telangana from '../../../assets/Telangana.jpg'
import Roop from '../../../assets/Roop.jpg'
import Aromal from '../../../assets/Aromal.jpg'
import {  A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import spa_logo from '../../../assets/spa_logo.png'

const sliderData = [
  {
    name: "Apurva Popat",
    course: "Sports Analytics Course",
    company: "Inspire Institute of Sport",
    role: "Data Consultant",
    logo: company1,
    image: alumini1,
  },
  {
    name: "Gaurav Shinkar",
    course: "Sports Analytics Course",
    company: "Reliance Foundation",
    role: "Senior Data Analyst",
    logo: company2,
    image: alumini2,
  },
  {
    name: "Aakash D K",
    course: "Sports Analytics Course",
    company: "Stupa Sports Analytics",
    role: "COO Desk - Founder's Office",
    logo: company3,
    image: alumini3,
  },
  {
    name: "Pranav Khandale",
    course: " Sports Analytics Course",
    company: "Raigad Royals",
    role: "Team Manager",
    logo: company4,
    image: alumini4,
  },
  {
    name: "Krishna Reddy",
    course: "Sports Analytics Course",
    company: "Hyderabad Cricket Association",
    role: "Performance Analyst",
    logo: company5,
    image: alumini5,
  },
  {
    name: "Deep Gadhia",
    course: "Sports Analytics Course",
    company: "Disney Star and ESPN Cricinfo",
    role: "Editorial Analyst",
    logo: DeepGadhiaLogo,
    image: alumini6,
  },
  {
    name: "Shikar Mehrotra",
    course: "Sports Analytics Course",
    company: "Nodwin Games",
    role: "Executive Producer",
    logo: company7,
    image: alumini7,
  },
  {
    name: "Okechukwu Jamal",
    course: "Sports Analytics Course",
    company: "Nigeria Cricket Association",
    role: "Team Performance Analyst",
    logo: company8,
    image: alumini8,
  },
  {
            name: "Sayem Hosen",
            //course: "Sports Commentary",
            //company: "All India Football federation",
            course: "Sports Analytics Course",
            company: "Bangladesh Cricket Board",
            role: "Performance Analyst",
            logo: Bangladesh_Cricket_Board_Logo,
            image: SayemHossen,
  },
  {
          name: "Manonmayee Padubidri",
          course: "Sports Analytics Course",
          company: "Sports Authority of Gujarat",
          //company: "Indian deaf cricket",
          // role: "Sports Analytics Course",
          logo: sportsauthorityofgujrat,
          image: Manonmayee,
  },
  // {
  //   name: "Ajay Santhanam",
  //   //course: "Sports Analytics Course",
  //   role: "Performance Analyst",
  //   logo: spa_logo,
  //   image: Ajay,
  // },
  {
          name: "Sujay Shetty",
          //course: "Sports Journalism",
          course: "Sports Analytics Course",
          company: "Group M",
          role: "Business Director",
          logo: groupmworldwide_logo,
          image: Sujayshetty,
  },
  {
    name: "Seethapathi Rao Voolapalli",
    course: "Sports Analytics Course",
    role: "Data Science Consultant",
    logo: SportsVillage,
    image: seethapathirao,
  },
  {
    name: "Shivang Gaba",
  course: "Sports Analytics Course",
    role: "Content Specialist",
    logo: cricbuzzcom_logo,
    image: Shivang,
  },
  {
    name: "Sudharshan Sridharan",
    course: "Sports Analytics Course",
    role: "Cricket Statistician",
    logo: RealTiger,
    image: Sudharshan,
  },
  {
    name: "Tanvi Takane",
    course: "Sports Analytics Course",
    role: "Performance Analyst",
    logo: Kolhapur_tuskers,
    image: tanvi_takane,
  },
  {
    name: "Madhusoodhanan",
    course: "Sports Analytics Course",
    role: "Cricket Analyst",
    logo: kadamba1,
    image: Madhu,
  },
  {
    name: "Ajay Santhanam",
    course: "Sports Analytics Course",
    role: "Cricket Analyst",
    logo: kadamba1,
    image: ajay1,
  },
  {
    name: "Kevin Xaviour",
    course: "Sports Analytics Course",
    role: "Data Analyst",
    logo: kadamba1,
    image: kevin,
  },
  {
           name: "Anusha Ramchandran",
           //course: "Sports Commentary",
           //company: "All India Football federation",
           course: "Sports Analytics Course",
           company: "Sports For All",
           role: "Ex Head of Customer Experience",
           logo: SFA,
           image: anusha,
  },
  {
    name: "SURYANARAYANAN S",
    course: "Sports Analytics Course",
    role: "Senior Data Scientist",
    logo: cricketcom_logo,
    image: SURYANARAYANANS,
  },
  {
    name: "ANMOL JAIN",
    course: "Sports Analytics Course",
    role: "Social Media Executive",
    logo: Crictracker,
    image: ANMOLJAIN,
  },
  {
    name: "TANISHQ VADDI",
    course: "Sports Analytics Course",
    role: "Journalist, Researcher",
    logo: indianexpress,
    image: TANISHQ,
  },
  {
    name: "BISWAJIT Talukdar",
    course: "Sports Analytics Course",
    role: "Journalist",
    logo: Telangana,
    image: BISWAJIT,
  },
  {
    name: "Roop Ashwin",
    course: "Sports Analytics Course",
    role: "Sports Analytics Course",
    logo: kadamba1,
    image: Roop,
  },
  {
    name: "Aromal Sen",
    course: "Sports Analytics Course",
    role: "Sports Analytics Course",
    logo: kadamba1,
    image: Aromal,
  },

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
            <div className={styles.logo_parent}>
            <div className={styles.logo_actual}>
            <img
              src={data.logo}
              alt="Company Logo"
              className={styles.logo}
            />
            </div>
            </div>
            <div className={styles.container_wtn_desc}>
            <p className={styles.company}>{data.company}</p>
            <p className={styles.role}>{data.role}</p>
            </div>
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
