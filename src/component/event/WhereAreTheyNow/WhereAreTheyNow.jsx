import { useState } from "react";
import styles from "./index.module.css";
import arrowline from "../../../assets/arrow_line.svg";
import background1 from "../../../assets/background_Ellipse1.svg";
import background2 from "../../../assets/background_Elipse2.svg";
import leftArrow from "../../../assets/left_arrow.svg";
import rightArrow from "../../../assets/right_arrow.svg";
import erfanullah from "../../../assets/cricketcoaching where are they/Erfanullah Syed.jpg";
import Australia from "../../../assets/cricketcoaching where are they/Cricket Australia.webp";
import Manonmayee from "../../../assets/Manonmayee.svg";
import alumini3 from "../../../assets/alumini3.png";
import company3 from "../../../assets/company3.png";
import sportsauthorityofgujrat from "../../../assets/sportsauthorityofgujrat.svg";
import Vigneshram from "../../../assets/Vigneshram.jpg";
import spoda_logo from "../../../assets/spoda_logo.svg";
import Sujayshetty from "../../../assets/Sujay Shetty.jpg";
import groupmworldwide_logo from "../../../assets/groupmworldwide_logo.jpg";
import HardikMehta from "../../../assets/Hardik Mehta.jpg";
import fancode_logo from "../../../assets/fancode_logo.jpg";
import company7 from "../../../assets/company7.png";
import alumini7 from "../../../assets/alumini7.png";
import SFA from "../../../assets/SFA.svg";
import anusha from "../../../assets/anusha.jpeg";
import Ashish from "../../../assets/Ashish.svg";
import SportsAuthority from "../../../assets/Sports Authority.jpg";
import Vasanth from "../../../assets/coachingWTN/Bengaluru Torpedoes.jpg";
import VasanthLogo from "../../../assets/coachingWTN/Vasanth Manoharan.jpg";
import Pranav from "../../../assets/coachingWTN/Pranav.svg";
import PranavLogo from "../../../assets/coachingWTN/raigadroyals (1).png";
import Krishna from "../../../assets/coachingWTN/Krishna Reddy.jpeg";
import KrishnaLogo from "../../../assets/coachingWTN/stupalogo.png";
import DeepG from "../../../assets/coachingWTN/DeepG.svg";
import DeepGadhiaLogo from "../../../assets/coachingWTN/ESPN (1).png";
import Sayem from "../../../assets/coachingWTN/SAYEM hossen.jpg";
import SayemLogo from "../../../assets/coachingWTN/Bangladesh_Cricket_Board_Logo.svg.png";
import Okechukwu from "../../../assets/OkechukwuJamal.png";
import OkechukwuLogo from "../../../assets/coachingWTN/nigeria cricekt association logo (1).png";
import Anurag from "../../../assets/coachingWTN/Anurag Banerjee -  AIFF.jpg";
import AnuragLogo from "../../../assets/coachingWTN/Copy of Calcutta_Football_League.png";
import JunaidAhmed from "../../../assets/coachingWTN/Junaid Ahmed.jpg";
import JunaidAhmedLogo from "../../../assets/coachingWTN/santhosh trophy.png";
import NeeravWadhwani from "../../../assets/coachingWTN/Neerav Wadhwani.jpg";
import NeeravWadhwaniLogo from "../../../assets/coachingWTN/Squashworldcup.png";
import logo_SM_WTN from '../../../assets/logo_SM_WTN.png'
import AllenJames from "../../../assets/coachingWTN/Allen James.jpg";
import hca_logo from '../../../assets/hca_logo.png'
import AllenJamesLogo from "../../../assets/coachingWTN/IDCA.png";

import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Anmol } from "../../../images/images";
import AnmolLogo from "../../../assets/FMSCI.png"

const sliderData = [
  {
    name: "Manonmayee Padubidri",
    // course: "Sports Event Management Course",
    company: "Sports Authority of Gujarat",
    role: "Sports Analyst",
    logo: sportsauthorityofgujrat,
    image: Manonmayee,
  },
  // {
  //   name: "Aakash D K",
  //   course: "Sports Event Management Course",
  //   company: "Stupa Sports Analytics",
  //   role: "Founder's Office - COO Desk",
  //   logo: company3,
  //   image: alumini3,
  // },
  {
    name: "Vasanth Manoharan",
    // course: "Sports Event Management Course",
    company: "Bengaluru Torpedoes",
    role: "Operation Management",
    logo: Vasanth,
    image: VasanthLogo,
  },
  {
    name: "Vigneshram S",
    // course: "Sports Event Management Course",
    company: "Spoda ",
    role: "Intern",
    logo: spoda_logo,
    image: Vigneshram,
  },
  {
    name: "Sujay Shetty",
    // course: "Sports Event Management Course",
    company: "Group M",
    role: "Business Director",
    logo: groupmworldwide_logo,
    image: Sujayshetty,
  },
  {
    name: "Hardik Mehta",
    // course: "Sports Event Management Course",
    company: "Fancode",
    role: "Sports Operation",
    logo: fancode_logo,
    image: HardikMehta,
  },
  {
    name: "Shrikar Mehrotra",
    // course: "Sports Event Management Course",
    company: "Nodwin Games",
    role: "Graphic Designer",
    logo: company7,
    image: alumini7,
  },
  {
    name: "Anusha Ramchandran",
    // course: "Sports Journalism Course",
    company: "Sports For All",
    role: "Ex Head of Customer Experience",
    logo: SFA,
    image: anusha,
  },
  {
    name: "Ashish Jadhav",
    // course: "Sports Event Management Course",
    company: "Sports Authority of Goa",
    role: "Operations",
    logo: SportsAuthority,
    image: Ashish,
  },
  {
    name: "Pranav Khandale",
    // course: "Sports Event Management Course",
    company: "Raigad Royals",
    role: "Team Manager",
    logo: PranavLogo,
    image: Pranav,
  },
  {
    name: "Krishna Reddy",
    // course: "Sports Event Management Course",
    company: "Hyderabad Cricket Association",
    role: "Performance Analyst",
    logo: hca_logo,
    image: Krishna,
  },
  {
    name: "Deep Gadhia",
    // course: "Sports Event Management Course",
    company: "Disney Star and ESPN Cricinfo",
    role: "Editorial Analyst",
    logo: DeepGadhiaLogo,
    image: DeepG,
  },
  {
    name: "Sayem Hossen",
    // course: "Sports Event Management Course",
    company: "Bangladesh Cricket Board",
    role: "Performance Analyst",
    logo: SayemLogo,
    image: Sayem,
  },
  {
    name: "Okechukwu Jamal",
    // course: "Sports Event Management Course",
    company: "Nigeria Cricket Association",
    role: "Team Performance Analyst",
    logo: OkechukwuLogo,
    image: Okechukwu,
  },
  {
    name: "Anmol",
    // course: "Sports Event Management Course",
    role: "Sports Commentator",
    logo: AnmolLogo,
    image: Anmol,
  },
  {
    name: "Anurag Banerjee",
    // course: "Sports Commentary Course",
    company: "All India Football federation",
    role: "Commentator",
    logo: AnuragLogo,
    image: Anurag,
  },
  {
    name: "Junaid Ahmed",
    // course: "Sports Commentary Course",
    company: "Santhosh Trophy",
    role: "Commentator",
    logo: JunaidAhmedLogo,
    image: JunaidAhmed,
  },
  {
    name: "Nirav Wadhwani",
    // course: "Sports Commentary Course",
    company: "Squash World Cup",
    role: "Commentator",
    logo: logo_SM_WTN,
    image: NeeravWadhwani,
  },
  {
    name: "Allen James",
    // course: "Sports Commentary Course",
    company: "Indian Deaf Cricket Association",
    role: "Commentator",
    logo: AllenJamesLogo,
    image: AllenJames,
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
