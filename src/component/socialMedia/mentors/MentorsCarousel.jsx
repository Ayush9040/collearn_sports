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
//import mentor1 from "../../../assets/mentor1.png";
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
import mentor1 from '../../../assets/mentor1.png'
import Ujjwal_4 from '../../../assets/Ujjwal_4.jpg'
import SayantaSengupta1 from "../../../assets/SayantaSengupta1.jpg"
import Navatejareddy from "../../../assets/Navateja reddy.jpg"
import AmitSinha from "../../../assets/Amit Sinha.jpg"
import LinkedinPicture   from '../../../assets/linkedin_logo.png'
import Bharath_Ganesh from '../../../assets/Bharath_Ganesh.jpg'
import Gaurav_Sharma from '../../../assets/Gaurav_Sharma.jpg'

const mentorsData = [
  {
    name: "Bharath Ganesh",
    title: "Head of Digital and Social Media| SunRisers Hyderabad and SunRisers Eastern Cape | ex-Chennai Super King",
    image: Bharath_Ganesh, // Replace with actual image path
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/in/bharathgan",
    linkedinPic: LinkedinPicture,
  },
  {
  name: "Amit Sinha",
    title: "Social Media Manager | Meraki Sport and Entertainment, Koninklijke Nederlandse Cricket Bond (KNCB), SunRisers Hyderabad",
    image: AmitSinha, // Replace with actual image path
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/in/amit-sinha-61368a164/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Gaurav Sharma",
      title: "Group Head - Social Media, Ting, SportsPundit, Santosh Trophy, Ericsson, T-Mobile",
      image: Gaurav_Sharma, // Replace with actual image path
      linkedin: "LinkedIn",
      linkedinURL:"https://www.linkedin.com/in/gaurav-sharma-20b368a4",
      linkedinPic: LinkedinPicture,
    },
  {
    name: "Susan D'Silva",
    title: "Ex HR head of Upgrad",
    image: mentor3,
    linkedin: "LinkedIn",
    linkedinURL:"https://www.linkedin.com/in/susandsilva/",
    linkedinPic: LinkedinPicture,
  },
  // {
  //   name: "Gaurav Sundararaman",
  //   title: "Performance Analyst",
  //   image: mentor1, // Replace with actual image path
  //   linkedin: "LinkedIn",
  //   linkedinURL:"https://www.linkedin.com/in/gaurav-sundararaman-81b3295/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Karthik Shenoy",
  //   title: "Indian Sports Industry Worker",
  //   image: Karthik_2,
  //   linkedin: "LinkedIn",
  //   linkedinURL:"https://www.linkedin.com/in/karthikshenoy",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Ujjwal Bhalla",
  //   title: "Sports Management Consultant",
  //   image: Ujjwal_4,
  //   linkedin: "LinkedIn",
  //   linkedinURL:"https://www.linkedin.com/in/ujjwal-bhalla-73a8418",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Sayanta Sengupta",
  //   title: "TV Presenter & Commentator",
  //   image: SayantaSengupta1, // Replace with actual image path
  //   linkedin: "LinkedIn",
  //   linkedinURL:"https://www.linkedin.com/in/sayanta-sengupta-0970791b1/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Navateja Reddy",
  //   title: "Sports Analyst",
  //   image: Navatejareddy, // Replace with actual image path
  //   linkedin: "LinkedIn",
  //   linkedinURL:"https://www.linkedin.com/in/a-navateja-reddy-1644b2178/",
  //   linkedinPic: LinkedinPicture,
  // },

  // {
  //   name: "Susan Dsilva",
  //   title: "Ex HR head of Upgrad",
  //   image: mentor3,
  //   linkedin: "LinkedIn",
  //   linkedinURL:"https://www.linkedin.com/in/a-navateja-reddy-1644b2178/",
  //   linkedinPic: LinkedinPicture,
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
  <div className={styles.carousel}>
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

