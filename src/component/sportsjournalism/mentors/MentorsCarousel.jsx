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
import { useRef, useState } from "react";
import mentor1 from "../../../assets/mentor1.png";
import mentor2 from "../../../assets/mentor2.png";
import mentor3 from "../../../assets/mentor3.png";
import mentor4 from "../../../assets/mentor4.png";
import leftArrow from "../../../assets/left_arrow.svg";
import rightArrow from "../../../assets/right_arrow.svg";
import { Sayanta_Sengupta } from "../../../images/images";
import Rica_Roy from "../../../assets/Rica Roy.jpg";
import Liam_Bain from "../../../assets/Liam Bain_2.jpg"
import { A11y } from "swiper/modules";
import { Collearn_Short_Logo } from "../../../images/images";
import Vaswar_1 from "../../../assets/Vaswar_1.jpg";
import Debayan_1 from "../../../assets/Debayan_1.jpeg";
import mentor_15 from "../../../assets/mentor_15.svg";
import mentor_16 from "../../../assets/mentor_16.svg";
import mentor_17 from "../../../assets/mentor_17.svg";
import mentor_18 from "../../../assets/mentor_18.svg";
import mentor_19 from "../../../assets/mentor_19.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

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
  {
    name: "Sayanta Sengupta",
    title:
      "National Sports Presenter & Commentator, Worked with Kolkata Knight Riders, Star Sports, East Bengal FC, Sports For All, Times Now.",
    image: mentor_15,
  },
  {
    name: "Susan D'silva",
    title: "Ex HR head of Upgrad",
    image: mentor_17,
  },
  {
    name: "Saravana Sabari Rajan",
    title: "Co-Founder, Fisto Sports",
    image: mentor_19,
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
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % mentorsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + mentorsData.length) % mentorsData.length
    );
  };

  // Swiper if required

  {
    /* <div className={styles.carousel}>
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
</div> */
  }

  return (
    <div className={styles.carousel}>
      <div className={styles.MentorsCarouselHeader}>
        <div>
          <p className={styles.subtitle}>
            Guiding you with Real-World Insights
          </p>
          <h2 className={styles.titles}>Meet Your Expert Mentors</h2>
        </div>
        <div className={styles.controls}>
          <button onClick={handlePrev} className={styles.arrow} ref={prevRef}>
            <img src={leftArrow} alt="Left Arrow" className={styles.icon} />
          </button>
          <button onClick={handleNext} className={styles.arrow} ref={nextRef}>
            <img src={rightArrow} alt="Right Arrow" className={styles.icon} />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        slidesPerView={1}
        spaceBetween={20}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 2 }, // Tablet
          1024: { slidesPerView: 3 }, // Desktop
        }}
        className={` pagination-spacing`}
        style={{ paddingBottom: "2rem" }}
        onSwiper={(swiper) => {
          setTimeout(() => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          });
        }}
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
    </div>
  );
};

export default MentorsCarousel;
