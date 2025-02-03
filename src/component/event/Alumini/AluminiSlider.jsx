import { useState } from "react";
import styles from "./index.module.css";
import leftArrow from "../../../assets/left_arrow.svg";
import rightArrow from "../../../assets/right_arrow.svg";
import arrowline from "../../../assets/arrow_line.svg";
import background1 from "../../../assets/background_Ellipse1.svg";
import background2 from "../../../assets/background_Elipse2.svg";
import alumini1 from "../../../assets/alumini1.svg";
import alumini2 from "../../../assets/alumini2.png";
import alumini3 from "../../../assets/alumini3.svg";
import alumini4 from "../../../assets/alumini4.svg";
import alumini5 from "../../../assets/alumini5.svg";
import alumini6 from "../../../assets/alumini6.svg";
import alumini7 from "../../../assets/alumini7.svg";
import alumini8 from "../../../assets/alumini8.png";
import company1 from "../../../assets/company1.png";
import company2 from "../../../assets/company2.png";
import company3 from "../../../assets/company3.png";
import company4 from "../../../assets/company4.png";
import company5 from "../../../assets/company5.png";
import company6 from "../../../assets/company6.png";
import company7 from "../../../assets/company7.png";
import company8 from "../../../assets/company8.png";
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
import manoj_wtn from '../../../assets/manoj_wtn.jpg'
import dna_logo from '../../../assets/dna_logo.png'

const sliderData = [
  {
    name: "Manoj B",
    course: "Event Management",
    company: "DNA Network",
    // role: "All India Football federation, I league, Hockey India, Sikkim womens super league",
    logo: dna_logo,
    image: manoj_wtn,
  },
  // {
  //   name: "Joy Roy",
  //   course: "Sports Commentary",
  //   company: "Indian deaf cricket",
  //   // role: "Content (Sports)",
  //   logo: logo_2_sc,
  //   image: joy_sc,
  // },
  // {
  //   name: "Samarth Joshi",
  //   course: "Sports Journalism",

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
        <h3 className={styles.subheading}>CoLLearn Alumni</h3>
        <div className={styles.headerwithArrow}>
          <h2 className={styles.heading}>Where are they Now?</h2>
          <div className={styles.slider}>
            <button className={styles.arrowButton} onClick={handlePrev}>
              {/* Left Arrow    &#8592;  */}
              <img src={leftArrow} alt="Left Arrow" className={styles.icon} />
            </button>
            <button className={styles.arrowButton} onClick={handleNext}>
              {/*   &#8594; Right Arrow */}
              <img src={rightArrow} alt="Right Arrow" className={styles.icon} />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.slide}>
        {/* Details section*/}
        <div className={styles.Details}>
          <p className={styles.name}>{sliderData[currentIndex].name}</p>
          <p className={styles.course}>{sliderData[currentIndex].course}</p>
        </div>

        {/* left section*/}
        <div className={styles.imagecontainer}>
          <div className={styles.leftSection}>
            <img
              src={sliderData[currentIndex].image}
              alt={sliderData[currentIndex].name}
              className={styles.image}
            />
          </div>

          {/* arrow section*/}

          <div className={styles.arrow_container}>
            <img src={arrowline} alt="Arrow" className={styles.arrow_line} />
          </div>

          {/* right section*/}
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
        {/* background image section*/}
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

      {/* dots section*/}
      <div className={styles.dots}>
        {sliderData.map((_, index) => (
          <span
            key={index}
            className={`${styles.dot} ${
              currentIndex === index ? styles.activeDot : ""
            }`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default AluminiSlider1;
