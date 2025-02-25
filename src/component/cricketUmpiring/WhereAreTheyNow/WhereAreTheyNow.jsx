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
import Akshay_1 from '../../../assets/Akshay_1.jpg'
import mca_1 from '../../../assets/mca_1.png'
import csa_1 from '../../../assets/csa_1.jpg'
import Ashish from '../../../assets/Ashish.svg'
import Bhavesh_CU_1 from '../../../assets/Bhavesh_CU_1.jpg'
import Darish_1 from '../../../assets/Darish_1.jpg'
import DatrimRay from '../../../assets/DatrimRay.jpg'
import Gururaj_1 from '../../../assets/Gururaj_1.jpg'
import mhc_1 from '../../../assets/mhc_1.jpg'
import Kunal_1 from '../../../assets/Kunal_1.jpg'
import hca_1 from '../../../assets/hca_1.png'
import Navateja_1 from '../../../assets/Navateja_1.jpg'
import Nithini_hca from '../../../assets/Nithini_hca.jpg'
import RobinLuke from "../../../assets/Dr Robin Luke Varghese - QDCA,CSA.jpg"
import Gururaj from "../../../assets/Gururaj Rao - KSCA,CSA.jpg"
import Santhosh from "../../../assets/Santhosh - CSA.jpg"
import Siddarth from "../../../assets/Siddarth - CSA, Jodhpur Cricket Association.jpg"
import Remesh from "../../../assets/Remesh R Krishnan -  MCA, CSA.jpg"
import Taljeet from "../../../assets/Taljeet - DDCA.jpg"
import TaljeetLogo from "../../../assets/umpireBrandLogo/Delhi district CA.png"
import RohitHande from "../../../assets/Rohit Hande - PDCA.jpg"
import RohitHandeLogo from "../../../assets/pune district CA (2).png"
import RaghavendraLogo from "../../../assets/umpireBrandLogo/COIMBATORE district CA.png"
import Raghavendra from "../../../assets/raghavendra.png"
import RohithMelkoteLogo from "../../../assets/Karnataka State cricket association.png"
import RohithMelkote from "../../../assets/Rohith Melkot - KSCA.jpg"  
import SrinikethRao from "../../../assets/Sriniketh - CSA.jpg"
import RohanJadhav from "../../../assets/Rohan Jadhav3.jpg"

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
    // role: "Operations",
    // role: "Content (Sports)",
    logo: csa_1,
    image: Ashish,
  },
  {
    name: "Datrim Ray",
    course: "Cricket Umpiring",
    company: "KSCA, Cricket South Africa",
    // role: "Performance Analyst",
    logo: csa_1,
    image: DatrimRay,
  },
  {
    name: "Gururaj Rao",
    course: "Cricket Umpiring",
    company: "KSCA, Cricket South Africa",
    // role: "Analyst",
    logo: csa_1,
    image: Gururaj_1,
  },
  {
    name: "Kunal Kalse",
    course: "Cricket Umpiring",
    company: "Maharashtra Cricket Association",
    // role: "Executive Producer",
    logo: mhc_1,
    image: Kunal_1,
  },
  {
    name: "A Navateja Reddy",
    course: "Cricket Umpiring",
    company: "Hyderabad Cricket Association",
    // role: "Team Performance Analyst",
    logo: hca_1,
    image: Navateja_1,
  },

  {
    name: "Dr. Robin Luke Varghese",
    course: "Cricket Umpiring",
    company: "CDCA, Cricket South Africa",
    // role: "Senior Sub Editor",
    logo: csa_1,
    image: RobinLuke,
  },

  {
    name: "Santhosh Srinivasan",
    course: "Cricket Umpiring",
    company: "Cricket South Africa",
    // role: "Senior Sub Editor",
    logo: csa_1,
    image: Santhosh,
  },
  {
    name: "Siddharth Panwar",
    course: "Cricket Umpiring",
    company: "Cricket South Africa",
    // role: "Senior Sub Editor",
    logo: csa_1,
    image: Siddarth,
  },
  {
    name: "Remesh R Krishnan",
    course: "Cricket Umpiring",
    company: "MCA, Cricket South Africa",
    // role: "Senior Sub Editor",
    logo: csa_1,
    image: Remesh,
  },
  {
    name: "Taljeet Singh",
    course: "Cricket Umpiring",
    company: "DDCA",
    // role: "Senior Sub Editor",
    logo: TaljeetLogo,
    image: Taljeet,
  },
  {
    name: "Rohit Hande",
    course: "Cricket Umpiring",
    company: "PDCA",
    // role: "Senior Sub Editor",
    logo: RohitHandeLogo,
    image: RohitHande,
  },
  {
    name: "Darish Antony",
    course: "Cricket Umpiring",
    company: "Cricket South Africa",
    // role: "Team Manager",
    logo: csa_1,
    image: Darish_1,
  },
  {
    name: "Nitin Murage",
    course: "Cricket Umpiring",
    company: "Maharashtra Cricket Association",
    // role: "Senior Sub Editor",
    logo: mca_1,
    image: Nithini_hca,
  },
  {
    name: "Raghavendra C",
    course: "Cricket Umpiring",
    company: "CDCA",
    // role: "Senior Sub Editor",
    logo: RaghavendraLogo,
    image: Raghavendra,
  },
  {
    name: "Rohith Melkote",
    course: "Cricket Umpiring",
    company: "KSCA",
    // role: "Senior Sub Editor",
    logo: RohithMelkoteLogo,
    image: RohithMelkote,
  },
  {
    name: "Sriniketh Rao",
    course: "Cricket Umpiring",
    company: "KSCA",
    // role: "Senior Sub Editor",
    logo: csa_1,
    image: SrinikethRao,
  },
  {
    name: "Rohan Jadhav",
    course: "Cricket Umpiring",
    company: "Cricket South Africa",
    // role: "Senior Sub Editor",
    logo: csa_1,
    image: RohanJadhav,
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
            <p className={styles.placedText}>
              {/* Now Placed In: */}
              Cleared Exam at
              </p>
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



