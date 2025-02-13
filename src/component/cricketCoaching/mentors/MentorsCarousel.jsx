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
import abhay_mentor from "../../../assets/abhay_mentor.png";
import sarandeep_mentor from "../../../assets/sarandeep_mentor.png";
import sirsha_mentor from "../../../assets/Srisha Bhalle.jpg";
import LinkedinPicture from "../../../assets/linkedin_logo.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
// Gaurav Sundararaman        https://www.linkedin.com/in/gaurav-sundararaman-81b3295/
// Susan D'Silva        linkedin.com/in/susandsilva

const mentorsData = [
  {
    name: "Abhay Sharma",
    title:
      "India U19 World Cup winning coach (2018), and a renowned coach for batting and fielding with National Cricket Academy.",
    image: abhay_mentor, // Replace with actual image path
    linkedin: "LinkedIn",
    linkedinURL: "https://en.wikipedia.org/wiki/Abhay_Sharma",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sarandeep Singh",
    title:
      "Former Indian cricketer, Team Director - South Delhi Superstarz in Delhi Premier league and Chief Mentor - Delhi Senior Men’s team.",
    image: sarandeep_mentor,
    linkedin: "LinkedIn",
    linkedinURL: "https://en.wikipedia.org/wiki/Sarandeep_Singh",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Gaurav Sundararaman",
    title: "Performance Analyst, SRH, ex-ESPN Cricinfo",
    image: mentor1,
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/gaurav-sundararaman-81b3295/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Susan Dsilva",
    title: "Ex HR head of Upgrad",
    image: mentor3,
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/susandsilva/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Srisha Bhalle",
    // title: "ICC Level 2 Coach and Director at Da One Sports, former Bangalore Zone U17 and U19 player, and Jain University cricketer (2011-14). Holds a Master’s in Sports Management and KSCA Level 0 certification, with coaching experience since 2019.",
    image: sirsha_mentor,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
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
  const prevRef = useRef(null);
  const nextRef = useRef(null);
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
              <div className={styles.linkedinbox}>
                <img
                  src={mentor.linkedinPic}
                  alt="LinkedIn Logo"
                  className={styles.linkedinPic}
                />
                <a
                  href={mentor?.linkedinURL}
                  className={styles.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {mentor.linkedin}
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default MentorsCarousel;
