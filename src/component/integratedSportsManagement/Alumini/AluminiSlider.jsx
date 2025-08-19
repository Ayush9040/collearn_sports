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
import Swati_bhatia_3 from '../../../assets/Swati_bhatia_3.jpg'
import company9 from '../../../assets/company9.jpg'
import krithika_2 from '../../../assets/krithika_2.jpg'
import company10 from '../../../assets/company10.jpg'
import samarth_joshi from '../../../assets/samarth_joshi.jpg'
import career_io_logo from '../../../assets/career_io_logo.jpg'
import Akshay_1 from '../../../assets/Akshay_1.jpg'
import mca_1 from '../../../assets/mca_1.png'
import csa_1 from '../../../assets/csa_1.jpg'
import Ashish_CU_1 from '../../../assets/Ashish_CU_1.jpg'
import Bhavesh_CU_1 from '../../../assets/Bhavesh_CU_1.jpg'
import Darish_1 from '../../../assets/Darish_1.jpg'
import Datrim_1 from '../../../assets/Datrim_1.jpg'
import Gururaj_1 from '../../../assets/Gururaj_1.jpg'
import mhc_1 from '../../../assets/mhc_1.jpg'
import Kunal_1 from '../../../assets/Kunal_1.jpg'
import hca_1 from '../../../assets/hca_1.jpg'
import Navateja_1 from '../../../assets/Navateja_1.jpg'
import Nithini_hca from '../../../assets/Nithini_hca.jpg'

const sliderData = [
  {
    name: "Akshay Chitre",
    course: "Cricket Umpiring",
    company: "Mumbai Cricket Association",
    // role: "Senior Sub Editor",
    logo: mca_1,
    image: Akshay_1,
  },
  {
    name: "Bhavesh Panjwani",
    course: "Cricket Umpiring",
    company: "Cricket South Africa",
    // role: "Content Writer",
    logo: csa_1,
    image: Bhavesh_CU_1,
  },
  {
    name: "Ashish",
    course: "Cricket Umpiring",
    company: "Cricket South Africa",
    // role: "Content (Sports)",
    logo: csa_1,
    image: Ashish_CU_1,
  },
 
  {
    name: "Darish",
    course: "Cricket Umpiring",
    company: "Cricket South Africa",
    // role: "Team Manager",
    logo: csa_1,
    image: Darish_1,
  },
  {
    name: "Datrim Ray",
    course: "Cricket Umpiring",
    company: "Cricket South Africa",
    // role: "Performance Analyst",
    logo: csa_1,
    image: Datrim_1,
  },
  {
    name: "Gururaj Rao",
    course: "Cricket Umpiring",
    company: "Cricket South Africa",
    // role: "Analyst",
    logo: csa_1,
    image: Gururaj_1,
  },
  {
    name: "Kunal Kalse",
    course: "Cricket Umpiring",
    company: "Maharastra Cricket Association",
    // role: "Executive Producer",
    logo: mhc_1,
    image: Kunal_1,
  },
  {
    name: "Navateja",
    course: "Cricket Umpiring",
    company: "Hyderbad Cricket Association",
    // role: "Team Performance Analyst",
    logo: hca_1,
    image: Navateja_1,
  },
  {
    name: "Nithini",
    course: "Cricket Umpiring",
    company: "Hyderbad Cricket Association",
    // role: "Executive Producer",
    logo: mhc_1,
    image: Nithini_hca,
  },
  
  // {
  //   name: "Navateja",
  //   course: "Cricket Umpiring",
  //   company: "Hyderbad Cricket Association",
  //   // role: "Team Performance Analyst",
  //   logo: hca_1,
  //   image: Navateja_1,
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
