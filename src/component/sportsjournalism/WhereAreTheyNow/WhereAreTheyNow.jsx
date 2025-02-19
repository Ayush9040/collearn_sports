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
import Swati_bhatia_3 from '../../../assets/Swati.jpg'
import company9 from '../../../assets/The Playoffs.jpg'
import krithika_2 from '../../../assets/Krithika P.png'
import company10 from '../../../assets/company10.jpg'
import samarth_joshi from '../../../assets/SamarthJoshi_2.jpg'
import career_io_logo from '../../../assets/42 TV.jpg'
import Neha_Shenoy from "../../../assets/Neha Shenoy.jpg"
import Neha_Shenoy_logo from "../../../assets/Bengaluru Torpedoes.jpg"
import Mohit from "../../../assets/Mohit Raghav 2.jpg"

const sliderData = [
  {
    name: "Swati Bhatia",
    course: "Sports Journalism",
    company: "Inside Sports",
    role: "Content Strategist(The Playoffs ) Sports Senior Sub-Editor (sports tiger)",
    logo: company9,
    image: Swati_bhatia_3,
  },
  {
    name: "P Kruthika",
    course: "Sports Journalism",
    company: "Yuva Kabbadi Series - Freelance",
    role: "Associate - Content (Sports)",
    logo: company10,
    image: krithika_2,
  },
  {
    name: "Samarth Joshi",
    course: "Sports Journalism",
    role: "Content Writer",
    company:"Fortytwo(TV 42)Content Producer",
    logo: career_io_logo,
    image: samarth_joshi,
  },
  {
    name: "Neha Shenoy",
    course: "Sports Journalism",
    role: "Content Writer",
    company:"bangalore torpedoes volleyball Volunteering namma Bengaluru league Media",
    logo: Neha_Shenoy_logo,
    image: Neha_Shenoy,
  },
  {
    name: "Mohit Raghav",
    course: "Sports Journalism",
    role: "Content Writer",
    company:"TV 42",
    logo: career_io_logo,
    image: Mohit,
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



// const WhereAreTheyNow = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [sliding, setSliding] = useState(false);
//   const [slideDirection, setSlideDirection] = useState('');
  
//   // Animation duration in milliseconds
//   const animationDuration = 1200;
  
//   const handlePrev = () => {
//     if (sliding) return;
    
//     setSliding(true);
//     setSlideDirection('left');
//     setCurrentIndex((prevIndex) =>
//       prevIndex === 0 ? sliderData.length - 1 : prevIndex - 1
//     );
//   };

//   const handleNext = () => {
//     if (sliding) return;
    
//     setSliding(true);
//     setSlideDirection('right');
//     setCurrentIndex((prevIndex) =>
//       prevIndex === sliderData.length - 1 ? 0 : prevIndex + 1
//     );
//   };
  
//   // Reset sliding state after animation completes
//   useEffect(() => {
//     if (sliding) {
//       const timer = setTimeout(() => {
//         setSliding(false);
//       }, animationDuration);
//       return () => clearTimeout(timer);
//     }
//   }, [sliding, animationDuration]);

  
 

//   return (
//     <div className={styles.aluminicontainer}>
//       <div className={styles.headerSection}>
//         <h3 className={styles.subheading}>Overall CoLLearn's Alumni</h3>
//         <div className={styles.headerwithArrow}>
//           <h2 className={styles.heading}>Where are they Now?</h2>
//           <div className={styles.slider}>
//             <button className={styles.arrowButton} onClick={handlePrev}>
//               <img src={leftArrow} alt="Left Arrow" className={styles.icon} />
//             </button>
//             <button className={styles.arrowButton} onClick={handleNext}>
//               <img src={rightArrow} alt="Right Arrow" className={styles.icon} />
//             </button>
//           </div>
//         </div>
//       </div>

//       <div 
//         className={styles.slideContainer} 
//         style={{'--animation-duration': `${animationDuration}ms`}}
//       >
//         <div 
//           className={`${styles.slide} ${sliding ? styles.sliding : ''} ${slideDirection ? styles[slideDirection] : ''}`}
//         >
//           <div className={styles.Details}>
//             <p className={styles.name}>{sliderData[currentIndex].name}</p>
//             <p className={styles.course}>{sliderData[currentIndex].course}</p>
//           </div>

//           <div className={styles.imagecontainer}>
//             <div className={styles.leftSection}>
//               <img
//                 src={sliderData[currentIndex].image}
//                 alt={sliderData[currentIndex].name}
//                 className={styles.image}
//               />
//             </div>

//             <div className={styles.arrow_container}>
//               <img src={arrowline} alt="Arrow" className={styles.arrow_line} />
//             </div>

//             <div className={styles.rightSection}>
//               <p className={styles.placedText}>Now Placed In:</p>
//               <hr className={styles.divider} />
//               <img
//                 src={sliderData[currentIndex].logo}
//                 alt="Company Logo"
//                 className={styles.logo}
//               />
//               <p className={styles.company}>{sliderData[currentIndex].company}</p>
//               <p className={styles.role}>{sliderData[currentIndex].role}</p>
//             </div>
//           </div>
         
//           <img
//             src={background1}
//             alt="background1"
//             className={styles.background1}
//           />
//           <img
//             src={background2}
//             alt="background2"
//             className={styles.background2}
//           />
//         </div>
//       </div>

//       {/* Pagination dots for direct navigation */}
//       <div className={styles.pagination}>
//         {sliderData.map((_, index) => (
//           <span
//             key={index}
//             className={`${styles.paginationDot} ${index === currentIndex ? styles.activeDot : ''}`}
//             onClick={() => {
//               if (!sliding) {
//                 setCurrentIndex(index);
//               }
//             }}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default WhereAreTheyNow;


// const WhereAreTheyNow = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const handlePrev = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === 0 ? sliderData.length - 1 : prevIndex - 1
//     );
//   };

//   const handleNext = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === sliderData.length - 1 ? 0 : prevIndex + 1
//     );
//   };

//   return (
//     <div className={styles.aluminicontainer}>
//       <div className={styles.headerSection}>
//         <h3 className={styles.subheading}>Overall CoLLearn's Alumni</h3>
//         <div className={styles.headerwithArrow}>
//           <h2 className={styles.heading}>Where are they Now?</h2>
//           {/* <div className={styles.slider}>
//             <button className={styles.arrowButton} onClick={handlePrev}>
             
//               <img src={leftArrow} alt="Left Arrow" className={styles.icon} />
//             </button>
//             <button className={styles.arrowButton} onClick={handleNext}>
              
//               <img src={rightArrow} alt="Right Arrow" className={styles.icon} />
//             </button>
//           </div> */}
//         </div>
//       </div>

//       {/* <div className={styles.slide}>
        
//         <div className={styles.Details}>
//           <p className={styles.name}>{sliderData[currentIndex].name}</p>
//           <p className={styles.course}>{sliderData[currentIndex].course}</p>
//         </div>

        
//         <div className={styles.imagecontainer}>
//           <div className={styles.leftSection}>
//             <img
//               src={sliderData[currentIndex].image}
//               alt={sliderData[currentIndex].name}
//               className={styles.image}
//             />
//           </div>

          

//           <div className={styles.arrow_container}>
//             <img src={arrowline} alt="Arrow" className={styles.arrow_line} />
//           </div>

       
//           <div className={styles.rightSection}>
//             <p className={styles.placedText}>Now Placed In:</p>
//             <hr className={styles.divider} />
//             <img
//               src={sliderData[currentIndex].logo}
//               alt="Company Logo"
//               className={styles.logo}
//             />
//             <p className={styles.company}>{sliderData[currentIndex].company}</p>
//             <p className={styles.role}>{sliderData[currentIndex].role}</p>
//           </div>
//         </div>
       
//         <img
//           src={background1}
//           alt="background1"
//           className={styles.background1}
//         />
//         <img
//           src={background2}
//           alt="background2"
//           className={styles.background2}
//         />
//       </div> */}

// <Swiper
//                 modules={[A11y]}
//                 loop={true}
//                 spaceBetween={19}
//                 slidesPerView={1}
//                 speed={1000}
//                 navigation={{
//                     nextEl: `.${styles.swiperButtonNext}`, 
//                     prevEl: `.${styles.swiperButtonPrev}`
//                 }}
//                 pagination={{ 
//                     clickable: true, 
//                     el: `.${styles.customPagination}`,
//                     type: 'bullets' }}
//                 scrollbar={{ draggable: true }}
//                 style={{ '--swiper-scrollbar-size': '0px', display: 'none !important' }} 
//             >
//                 {sliderData.map((data, index) => ( 
//                     <SwiperSlide className={styles.WhatAreTheyNow_Cards} key={index}>
//                        <div className={styles.slide}>
        
//         <div className={styles.Details}>
//           <p className={styles.name}>{data.name}</p>
//           <p className={styles.course}>{data.course}</p>
//         </div>

        
//         <div className={styles.imagecontainer}>
//           <div className={styles.leftSection}>
//             <img
//               src={data.image}
//               alt={data.name}
//               className={styles.image}
//             />
//           </div>

          

//           <div className={styles.arrow_container}>
//             <img src={arrowline} alt="Arrow" className={styles.arrow_line} />
//           </div>

       
//           <div className={styles.rightSection}>
//             <p className={styles.placedText}>Now Placed In:</p>
//             <hr className={styles.divider} />
//             <img
//               src={data.logo}
//               alt="Company Logo"
//               className={styles.logo}
//             />
//             <p className={styles.company}>{data.company}</p>
//             <p className={styles.role}>{data.role}</p>
//           </div>
//         </div>
       
//         <img
//           src={background1}
//           alt="background1"
//           className={styles.background1}
//         />
//         <img
//           src={background2}
//           alt="background2"
//           className={styles.background2}
//         />
//       </div>
//                     </SwiperSlide>
//                 ))}
//             </Swiper>
//             <div className={`${styles.buttonArrangment}`}> 
//                 <div className={`${styles.buttonSwiper}`}> 
//                     <div className={`swiper-button-prev ${styles.swiperButtonPrev}`}></div> 
//                     <div className={`swiper-button-next ${styles.swiperButtonNext}`}></div> 
//                 </div>
//             </div> 
//             <div className={`swiper-pagination ${styles.customPagination}`}></div>

     
//       {/* <div className={styles.dots}>
//         {sliderData.map((_, index) => (
//           <span
//             key={index}
//             className={`${styles.dot} ${
//               currentIndex === index ? styles.activeDot : ""
//             }`}
//             onClick={() => setCurrentIndex(index)}
//           ></span>
//         ))}
//       </div> */}
//     </div>
//   );
// };

// export default WhereAreTheyNow;
