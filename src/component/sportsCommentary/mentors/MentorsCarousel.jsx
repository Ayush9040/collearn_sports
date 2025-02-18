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
import Roshan_sc from '../../../assets/Roshan_sc.jpg'
import Anmol_1 from '../../../assets/Anmol_1.jpg'
import Nikhil_1 from '../../../assets/Nikhil_1.jpg'
import Debayan_1 from '../../../assets/Debayan_1.jpeg'
import mentor25 from '../../../assets/mentor_25.svg'

import LinkedinPicture   from '../../../assets/linkedin_logo.png'

const mentorsData = [
  {
    name: "Roshan Shetty",
    title: "International Sports Commentator & TV Presenter | Founder & Director : Sportytude ",
    image: Roshan_sc, // Replace with actual image path
    linkedin: "LinkedIn",
    linkedinURL:"http://linkedin.com/in/roshan-shetty-6a2692a9",
    linkedinPic: LinkedinPicture,
  },
  // {
  //   name: "Anmol",
  //   title: "EssentiallySports, Moto GP",
  //   image: Anmol_1,
  // },
  {
    name: "Nikhil Kulkarni",
    title: "Voice Commentator, Sports Anchor, Text Commentator",
    image: Nikhil_1,
    linkedin: "LinkedIn",
    linkedinURL:"http://linkedin.com/in/nikkulkarni",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Debayan Sen",
    title: "ex-ESPN, Zee, ESPN star",
    image: Debayan_1,
    linkedin: "LinkedIn",
    linkedinURL:"http://linkedin.com/in/debayan-sen-2027532",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Susan D'Silva",
    title: "Ex HR head of Upgrad",
    image: mentor3,
    linkedin: "LinkedIn",
    linkedinURL:"http://linkedin.com/in/susandsilva",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Rohan Cariappa",
    title: "Commentator, Actor, Social Media influencer",
    image: mentor25,
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/in/a-navateja-reddy-1644b2178/",
    linkedinPic: LinkedinPicture,
  },
  // {
  //   name: "Zoshua Colah",
  //   title: "Sr. Product Designer @ Zesty.io | Founder of UX Library",
  //   image: mentor4,
  // },
];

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
//     <div className={styles.carousel}>
//       <div className={styles.MentorsCarouselHeader}>
//           <div>
//               <p className={styles.subtitle}>Guiding you with Real-World Insights</p>
//               <h2 className={styles.titles}>Meet Your Expert Mentors</h2>
//           </div>
//           <div className={styles.controls}>
//             <button onClick={handlePrev} className={styles.arrow}>
//               <img src={leftArrow} alt="Left Arrow" className={styles.icon} />
//             </button>
//             <button onClick={handleNext} className={styles.arrow}>
//               <img src={rightArrow} alt="Right Arrow" className={styles.icon} />
//             </button>
//           </div>
//       </div>
//        <div className={styles.mentorsWrapperScroll}>
//           <div className={styles.mentorsWrapper}>
//             {mentorsData.map((mentor, index) => (
//               <div
//                 key={index}
//                 className={`${styles.card} ${
//                   index === currentIndex ? styles.active : styles.inactive
//                 }`}
//               >
//                 <img
//                   src={mentor.image}
//                   alt={mentor.name}
//                   className={styles.image}
//                 />
//                 <div className={styles.MentorsCarouselContent}>
//                     <p className={styles.name}>{mentor.name}</p>
//                     <p className={styles.title}>{mentor.title}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//       </div>

//     </div>
//   );
// };

// export default MentorsCarousel;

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
            ))}
          </div>
      </div>
        </div>
     
);
};

export default MentorsCarousel;
