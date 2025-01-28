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
import aakash_em from '../../../../src/assets/aakash_em.jpeg'
import nimesh_em from '../../../assets/nimesh_em.jpg'
import Karthik_2 from '../../../assets/Karthik_2.jpeg'
import Anand_3 from '../../../assets/Anand_3.jpg'
import Ujjwal_4 from '../../../assets/Ujjwal_4.jpg'
import Anand_1 from '../../../assets/Anand_1.png'

const mentorsData = [
  // {
  //   name: "Aakash D K",
  //   title: "Founder's Office - Stupa Sports Analytics ",
  //   image: aakash_em, // Replace with actual image path
  // },
  {
    name: "Karthik Shenoy",
    title: "Sports Authority of India, Hockey & Cricket World Cups, London 2012 Olympics",
    image: Karthik_2,
  },
  {
    name: "Anand Balakrishnan",
    title: "Senior Athlete Manager | Go Sports, ex-Vedanta Limited, Kalam Sports",
    image: Anand_1,
  },
  {
    name: "Ujjwal Bhalla",
    title: "Sports Management Consultant| Paris Olympics & Paralympics 2024, Tokyo Olympics & Paralympics 2020, Winter Youth Olympic Games Lausanne 2020 ",
    image: Ujjwal_4,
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
