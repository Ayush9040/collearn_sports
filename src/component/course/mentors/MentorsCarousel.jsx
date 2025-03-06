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
// import mentor1 from "../../../assets/mentor1.png";
// import mentor2 from "../../../assets/mentor2.png";
// import mentor3 from "../../../assets/mentor3.png";
// import mentor4 from "../../../assets/mentor4.png";
import mentor1 from "../../../assets/mentor1.png";
import mentor2 from "../../../assets/mentor2.png";
import mentor3 from "../../../assets/mentor3.png";
import mentor4 from "../../../assets/mentor4.png";
import leftArrow from "../../../assets/left_arrow.svg";
import rightArrow from "../../../assets/right_arrow.svg";
import abhay_mentor from "../../../assets/abhay_mentor.png";
import sarandeep_mentor from "../../../assets/sarandeep_mentor.png";
import sirsha_mentor from "../../../assets/Srisha Bhalle.jpg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import LinkedinPicture from "../../../assets/linkedin_logo.png"
import WikipediaPicture from "../../../assets/wikipedia_logo.svg"
// Gaurav Sundararaman        https://www.linkedin.com/in/gaurav-sundararaman-81b3295/
// Susan D'Silva        linkedin.com/in/susandsilva

const mentorsData = [
  {
    name: "Gaurav Sundararaman",
    title:
      "Performance Analyst, SRH, ex-ESPN Cricinfo",
    image: mentor1, // Replace with actual image path
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/gaurav-sundararaman-81b3295/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Madan Rajgopal",
    title:
      "Founder & CEO @ Ludimos | AI-powered cricket coaching platform",
    image: mentor2,
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/madanraj",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Susan D'Silva",
    title: "Ex HR head of Upgrad",
    image: mentor3,
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/susandsilva",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Zoshua Colah",
    title: "Sr. Product Designer @ Zesty.io | Founder of UX Library",
    image: mentor4,
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/zoshuacolah",
    linkedinPic: LinkedinPicture,
  },
  // {
  //   name: "Susan Dsilva",
  //   title: "Ex HR head of Upgrad",
  //   image: mentor3,
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/in/susandsilva/",
  //   linkedinPic: LinkedinPicture,
  // },
 
  // {
  //   name: "Zoshua Colah",
  //   title: "Sr. Product Designer @ Zesty.io | Founder of UX Library",
  //   image: mentor4,
  // },
];

const MentorsCarousel = () => {
  const [startIndex, setStartIndex] = useState(0);
  const cardsToShow = 4;

  const handleNext = () => {
    setStartIndex((prevIndex) => 
      Math.min(prevIndex + 1, mentorsData.length - cardsToShow)
    );
  };

  const handlePrev = () => {
    setStartIndex((prevIndex) => Math.max(0, prevIndex - 1));
  };

  const visibleMentors = mentorsData.slice(startIndex, startIndex + cardsToShow);

  return(
    <div id="mentors-carousel" className={styles.carousel}>
  <div className={styles.MentorsCarouselHeader}>
    <div>
      <p className={styles.subtitle}>Guiding you with Real-World Insights</p>
      <h2 className={styles.titles}>Meet Your Expert Mentors</h2>
    </div>
    <div className={styles.controls}>
      <button 
        onClick={handlePrev} 
        className={styles.arrow}
        disabled={startIndex === 0}
      >
        <img src={leftArrow} alt="Left Arrow" className={styles.icon} />
      </button>
      <button 
        onClick={handleNext} 
        className={styles.arrow}
        disabled={startIndex >= mentorsData.length - cardsToShow}
      >
        <img src={rightArrow} alt="Right Arrow" className={styles.icon} />
      </button>
    </div>
  </div>

  <div className={styles.mentorsWrapperScroll}>
    <div 
      className={styles.mentorsWrapper}
      style={{
        transform: `translateX(-${startIndex * (100 / cardsToShow)}%)`,
      }}
    >
      {mentorsData.map((mentor, index) => (
        <div
          key={index}
          className={styles.card}
        >
          <div className={styles.imageWrapper}>
            <img
              src={mentor.image}
              alt={mentor.name}
              className={styles.image}
            />
          </div>
          <div className={styles.MentorsCarouselContent}>
            <p className={styles.name}>{mentor.name}</p>
            <p className={styles.title}>{mentor.title}</p>
          </div>
          <div className={styles.linkedinbox}>
                         {mentor.linkedin ? (
                           <>
                             <img
                               src={mentor.linkedinPic}
                               alt="LinkedIn Logo"
                               className={styles.linkedinPic}
                             />
                             <a
                               href={mentor.linkedinURL}
                               className={styles.linkedin}
                               target="_blank"
                               rel="noopener noreferrer"
                             >
                               {mentor.linkedin}
                             </a>
                           </>
                         ) : (
                           <>
                             <img
                               src={mentor.wikipediaPic}
                               alt="Wikipedia Logo"
                               className={styles.wikipediaPic}
                             />
                             <a
                               href={mentor.wikipediaURL}
                               className={styles.wikipedia}
                               target="_blank"
                               rel="noopener noreferrer"
                             >
                               {mentor.wikipedia}
                             </a>
                           </>
                         )}
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
             </div>
           );
         };
         
         export default MentorsCarousel;