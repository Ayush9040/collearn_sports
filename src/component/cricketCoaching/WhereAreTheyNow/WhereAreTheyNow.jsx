import { useState } from "react";
import styles from "./index.module.css";
import arrowline from "../../../assets/arrow_line.svg";
import background1 from "../../../assets/background_Ellipse1.svg";
import background2 from "../../../assets/background_Elipse2.svg";

import erfanullah from "../../../assets/cricketcoaching where are they/Erfanullah Syed.jpg";
import Australia from "../../../assets/cricketcoaching where are they/Cricket Australia.webp";
import Manonmayee from "../../../assets/Manonmayee.jpg";
import alumini3 from "../../../assets/alumini3.png";
import company3 from "../../../assets/company3.png";
import sportsauthorityofgujrat from "../../../assets/sportsauthorityofgujrat.png";
import Vigneshram from "../../../assets/Vigneshram.jpg";
import spoda_logo from "../../../assets/spoda_logo.svg";
import Sujayshetty from "../../../assets/Sujay Shetty.jpg";
import groupmworldwide_logo from "../../../assets/groupmworldwide_logo.jpg";
import HardikMehta from "../../../assets/Hardik Mehta.jpg";
import fancode_logo from "../../../assets/fancode_logo.jpg";
import company7 from "../../../assets/company7.png";
import alumini7 from "../../../assets/alumini7.png";
import SFA from "../../../assets/SFA.png";
import anusha from "../../../assets/anusha.jpeg";
import Ashish from '../../../assets/Ashish.jpg'
import SportsAuthority  from '../../../assets/Sports Authority.jpg'

import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const sliderData = [
  {
    name: "Erfanullah Syedd",
    course: "Cricket Coach Education",
    role: "Cricket Australia Level 2 Coach.",
    logo: Australia,
    image: erfanullah,
  },
  {
    name: "Manonmayee",
    course: "Cricket Coach Education",
    role: "sports analyst",
    logo: sportsauthorityofgujrat,
    image: Manonmayee,
  },
  {
    name: "Aakash D K",
    course: "Cricket Coach Education",
    role: "COO Desk - Founder's Office",
    logo: company3,
    image: alumini3,
  },
  {
    name: "Vigneshram",
    course: "Cricket Coach Education",
    role: "Intern",
    logo: spoda_logo,
    image: Vigneshram,
  },
  {
    name: "Sujay Shetty",
    course: "Cricket Coach Education",
    role: "Business Director",
    logo: groupmworldwide_logo,
    image: Sujayshetty,
  },
  {
    name: "Hardik Mehta",
    course: "Cricket Coach Education",
    role: "Sports Operation",
    logo: fancode_logo,
    image: HardikMehta,
  },
  {
    name: "Shrikar Mehrotra",
    course: "Cricket Coach Education",
    role: "Graphic Designer",
    logo: company7,
    image: alumini7,
  },
  {
    name: "Anusha Ramchandran",
    course: "Cricket Coach Education",
    role: "Ex Head of Customer Experience",
    logo: SFA,
    image: anusha,
  },
  {
    name: "Ashish Jadhav",
    course: "Cricket Coach Education",
    role: "Operations",
    logo: SportsAuthority,
    image: Ashish,
  },
];

const WhereAreTheyNow = () => {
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
        <h3 className={styles.subheading}>Overall CoLLearn Alumni</h3>
        <div className={styles.headerwithArrow}>
          <h2 className={styles.heading}>Where are they Now?</h2>
        </div>
      </div>

      <Swiper
        modules={[A11y]}
        loop={true}
        spaceBetween={19}
        slidesPerView={1}
        speed={1000}
        navigation={{
          nextEl: `.${styles.swiperButtonNext}`,
          prevEl: `.${styles.swiperButtonPrev}`,
        }}
        pagination={{
          clickable: true,
          el: `.${styles.customPagination}`,
          type: "bullets",
        }}
        scrollbar={{ draggable: true }}
        style={{ "--swiper-scrollbar-size": "0px", display: "none !important" }}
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
                  <img
                    src={arrowline}
                    alt="Arrow"
                    className={styles.arrow_line}
                  />
                </div>

                <div className={styles.rightSection}>
                  <p className={styles.placedText}>Now Placed In:</p>
                  <hr className={styles.divider} />
                  <img
                    src={data.logo}
                    alt="Company Logo"
                    className={styles.logo}
                  />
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
          <div
            className={`swiper-button-prev ${styles.swiperButtonPrev}`}
          ></div>
          <div
            className={`swiper-button-next ${styles.swiperButtonNext}`}
          ></div>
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

export default WhereAreTheyNow;
