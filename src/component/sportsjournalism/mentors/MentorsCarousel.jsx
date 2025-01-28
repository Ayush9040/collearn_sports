// import styles from "./index.module.css"; // CSS Module for styling
// import { useState } from "react";
// import mentor1 from "../../../assets/mentor1.png";
// import mentor2 from "../../../assets/mentor2.png";
// import mentor3 from "../../../assets/mentor3.png";
// import mentor4 from "../../../assets/mentor4.png";
// import leftArrow from "../../../assets/left_arrow.svg";
// import rightArrow from "../../../assets/right_arrow.svg";

// const mentorsData = [
//   {
//     name: "Gaurav Sundararaman",
//     title: "Performance Analyst, SRH, ex-ESPN Cricinfo",
//     image: mentor1, // Replace with actual image path
//   },
//   {
//     name: "Madan Rajgopa",
//     title: "Founder & CEO @ Ludimos | AI-powered cricket coaching platform",
//     image: mentor2,
//   },
//   {
//     name: "Susan Dsilva",
//     title: "Ex HR head of Upgrad",
//     image: mentor3,
//   },
//   {
//     name: "Zoshua Colah",
//     title: "Sr. Product Designer @ Zesty.io | Founder of UX Library",
//     image: mentor4,
//   },
// ];

// const MentorsCarousel = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const handleNext = () => {
//     setCurrentIndex((prevIndex) => (prevIndex + 1) % mentorsData.length);
//   };

//   const handlePrev = () => {
//     setCurrentIndex(
//       (prevIndex) => (prevIndex - 1 + mentorsData.length) % mentorsData.length
//     );
//   };

//   return (
//     <div className={styles.fullcarousel}>
//     <div className={styles.carousel}>
//       <p className={styles.subtitle}>Guiding you with Real-World Insights</p>
//       <h2 className={styles.titles}>Meet Your Expert Mentors</h2>
//       <div className={styles.mentorsWrapper}>
//         {mentorsData.map((mentor, index) => (
//           <div
//             key={index}
//             className={`${styles.card} ${
//               index === currentIndex ? styles.active : styles.inactive
//             }`}
//           >
//             <img
//               src={mentor.image}
//               alt={mentor.name}
//               className={styles.image}
//             />
//             <p className={styles.name}>{mentor.name}</p>
//             <p className={styles.title}>{mentor.title}</p>
//           </div>
//         ))}
//       </div>
//       <div className={styles.controls}>
//         <button onClick={handlePrev} className={styles.arrow}>
//           <img src={leftArrow} alt="Left Arrow" className={styles.icon} />
//         </button>
//         <button onClick={handleNext} className={styles.arrow}>
//           <img src={rightArrow} alt="Right Arrow" className={styles.icon} />
//         </button>
//       </div>
//     </div>
//     </div>
//   );
// };

// export default MentorsCarousel;

import styles from "./index.module.css"; // CSS Module for styling
import { useState } from "react";
import mentor1 from "../../../assets/mentor1.png";
import mentor2 from "../../../assets/mentor2.png";
import mentor3 from "../../../assets/mentor3.png";
import mentor4 from "../../../assets/mentor4.png";
import leftArrow from "../../../assets/left_arrow.svg";
import rightArrow from "../../../assets/right_arrow.svg";
import { Sayanta_Sengupta } from "../../../images/images";
import Rica_Roy from "../../../assets/Rica Roy.jpg"
import Liam_Bain from "../../../assets/Liam Bain.jpg"
import {  A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import {Collearn_Short_Logo} from '../../../images/images';
import Vaswar_1 from '../../../assets/Vaswar_1.jpg'
import Debayan_1 from '../../../assets/Debayan_1.jpeg'

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const mentorsData = [
  {
    name: "Vaswar Gosh",
    title: "IFTWC, SportsCast India, All India Federation",
    image: Vaswar_1, // Replace with actual image path
  },
  {
    name: "Debayan Sen",
    title: "ex-ESPN, Zee, ESPN STAR",
    image: Debayan_1,
  },
  {
    name: "Liam Bain",
    title: "Commentator | Presenter | Content Writer",
    image: Liam_Bain,
  },
  // {
  //   name: "Susan Dsilva",
  //   title: "Ex HR head of Upgrad",
  //   image: mentor3,
  // },
  // {
  //   name: "Zoshua Colah",
  //   title: "Sr. Product Designer @ Zesty.io | Founder of UX Library",
  //   image: mentor4,
  // },
];

const MentorsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % mentorsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + mentorsData.length) % mentorsData.length
    );
  };

  // Swiper if required

  {/* <div className={styles.carousel}>
<div className={styles.MentorsCarouselHeader}>
    <div>
        <p className={styles.subtitle}>Guiding you with Real-World Insights</p>
        <h2 className={styles.titles}>Meet Your Expert Mentors</h2>
    </div>
    
</div>
 <div className={styles.mentorsWrapperScroll}>
   

<Swiper
      modules={[A11y]}
      slidesPerView={4}
      navigation={{ nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev', hideOnClick: true, }}
      scrollbar={{ draggable: true }}
      pagination={{ 
        clickable: false, 
        el: `.${styles.customPagination}`,
        type: 'bullets' 
      }}
      onClick={(swiper) => swiper.slideNext()}
      style={{ '--swiper-scrollbar-size': '0px', display: 'none !important' }} 
      speed={1500}
      className={styles.ProgramsOfExperts_Slider}
    >
       {mentorsData.map((mentor, index) => ( 
        <SwiperSlide key={index}> 
             <div
          key={index}
          className={`${styles.card} ${
            index === currentIndex ? styles.active : styles.inactive
          }`}
        >
          <img
            src={mentor.image}
            alt={mentor.name}
            className={styles.image}
          />
          <div className={styles.MentorsCarouselContent}>
              <p className={styles.name}>{mentor.name}</p>
              <p className={styles.title}>{mentor.title}</p>
          </div>
        </div>
        </SwiperSlide>
     ))}
    </Swiper>  
    <div style={{display: 'none'}} className={`swiper-pagination ${styles.customPagination}`}></div> 
            <div className={`${styles.buttonArrangment}`}> 
                <div className={`${styles.buttonSwiper}`}> 
                    <div className={`swiper-button-prev ${styles.swiperButtonPrev}`}></div> 
                    <div className={`swiper-button-next ${styles.swiperButtonNext}`}></div> 
                </div>
            </div> 


</div>
</div> */}

  return (


<div className={styles.carousel}>
      <div className={styles.MentorsCarouselHeader}>
          <div>
              <p className={styles.subtitle}>Guiding you with Real-World Insights</p>
              <h2 className={styles.titles}>Meet Your Expert Mentors</h2>
          </div>
          <div className={styles.controls}>
            <button onClick={handlePrev} className={styles.arrow}>
              <img src={leftArrow} alt="Left Arrow" className={styles.icon} />
            </button>
            <button onClick={handleNext} className={styles.arrow}>
              <img src={rightArrow} alt="Right Arrow" className={styles.icon} />
            </button>
          </div>
      </div>
       <div className={styles.mentorsWrapperScroll}>
          <div className={styles.mentorsWrapper}>
            {mentorsData.map((mentor, index) => (
              <div
                key={index}
                className={`${styles.card} ${
                  index === currentIndex ? styles.active : styles.inactive
                }`}
              >
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  className={styles.image}
                />
                <div className={styles.MentorsCarouselContent}>
                    <p className={styles.name}>{mentor.name}</p>
                    <p className={styles.title}>{mentor.title}</p>
                </div>
              </div>
            ))}
          </div>
      </div>

    </div>
   
  );
};

export default MentorsCarousel;
