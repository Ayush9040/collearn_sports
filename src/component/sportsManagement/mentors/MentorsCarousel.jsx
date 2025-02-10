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
import Sriharsha_Finland_2 from '../../../assets/Sriharsha_Finland_2.jpg'
import AAnand_SM_1 from '../../../assets/AAnand_SM_1.png'
import Karthik_2 from '../../../assets/Karthik_2.jpeg'
import Gaurav_Sundararaman from '../../../assets/Gaurav_Sundararaman.png'
import Ujjwal_4 from '../../../assets/Ujjwal_4.jpg'
import SayantaSengupta1 from "../../../assets/SayantaSengupta1.jpg"
import Navatejareddy from "../../../assets/Navateja reddy.jpg"
import AmitSinha from "../../../assets/Amit Sinha.jpg"

const mentorsData = [
  {
    name: "Anand Balakrishnan",
    title: "Senior Athlete Manager",
    image: AAnand_SM_1, // Replace with actual image path
  },
  {
    name: "Gaurav Sundararaman",
    title: "Performance Analyst",
    image: Gaurav_Sundararaman, // Replace with actual image path
  },
  {
    name: "Karthik Shenoy",
    title: "Indian Sports Industry Worker",
    image: Karthik_2,
  },
  {
    name: "Ujjwal Bhalla",
    title: "Sports Management Consultant",
    image: Ujjwal_4,
  },
  {
    name: "Sayanta Sengupta",
    title: "TV Presenter & Commentator",
    image: SayantaSengupta1, // Replace with actual image path
  },
  {
    name: "Navateja Reddy",
    title: "Sports Analyst",
    image: Navatejareddy, // Replace with actual image path
  },
  {
    name: "Amit Sinha",
    title: "Social Media Manager",
    image: AmitSinha, // Replace with actual image path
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
//                 <div className={styles.img_mentor_wrapper}>
//                 <img
//                   src={mentor.image}
//                   alt={mentor.name}
//                   className={styles.image}
//                 />
//                 </div>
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
  const [showFirst, setShowFirst] = useState(true);

  const handleNext = () => {
    setShowFirst(false);
  };

  const handlePrev = () => {
    setShowFirst(true);
  };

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
                  (showFirst && index < 4) || (!showFirst && index >= 4) ? styles.active : styles.inactive
                }`}
              >
                <div className={styles.img_mentor_wrapper}>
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
              </div>
            ))}
          </div>
      </div>
    </div>
  );
};

export default MentorsCarousel;
