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
//     name: "Madan Rajagopal",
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
import mentor_1 from "../../../assets/mentor_1.png";
import mentor_2 from "../../../assets/mentor_2.svg";
import mentor_3 from "../../../assets/mentor_3.svg";
import mentor_4 from "../../../assets/mentor_4.svg"; 
import mentor_5 from "../../../assets/mentor_5.svg";
import mentor_6 from "../../../assets/mentor_6.svg";
// import mentor_8 from "../../../assets/mentor_8.png";
// import mentor_9 from "../../../assets/mentor_9.png";
// import mentor_10 from "../../../assets/mentor_10.png";
// import mentor_12 from "../../../assets/mentor_12.png";
// import mentor_11 from "../../../assets/mentor_11.png";
// import mentor_13 from "../../../assets/mentor_13.svg";
// import mentor_14 from "../../../assets/mentor_14.png";
// import mentor_15 from "../../../assets/mentor_15.png";
// import mentor_17 from "../../../assets/mentor_17.png";
import leftArrow from "../../../assets/left_arrow.svg";
import rightArrow from "../../../assets/right_arrow.svg";
import abhay_mentor from '../../../assets/abhay_mentor.png'
import sarandeep_mentor from '../../../assets/sarandeep_mentor.png'
import sirsha_mentor from '../../../assets/sirsha_mentor.png'
import LinkedinPicture   from '../../../assets/linkedin_logo.png'

const mentorsData = [
  {
    name: "Gaurav Sundararaman",
    title: "Performance Analyst, SRH, ex-ESPN Cricinfo",
    image: mentor_1, // Replace with actual image path
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sarandeep Singh",
    title: "Former Indian cricketer | Team Director - South Delhi Superstarz",
    image: mentor_2,
    linkedin: "Wikipedia",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Karthik Shenoy",
    title: "Sports Authority of India, Hockey & Cricket World Cups, London 2012 Olympics",
    image: mentor_3, // Replace with actual image path
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Madan Rajagopal",
    title: "Founder & CEO @ Ludimos | AI-powered cricket coaching platform",
    image: mentor_4,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Varun Athreya",
    title: "Cricket Performance Analyst - BCCI",
    image: mentor_5,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Bharath Ganesh",
    title: "Head of Digital and Social Media| SunRisers Hyderabad and SunRisers Eastern Cape | ex-Chennai Super King",
    image: mentor_6, // Replace with actual image path
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Susan Dsilva",
    title: "Ex HR head of Upgrad",
    image: mentor_3,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Zoshua Colah",
    title: "Sr. Product Designer @ Zesty.io | Founder of UX Library",
    image: mentor_4, // Replace with actual image path
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  
  // {
  //   name: "Rajaraman G - Guest Lecture",
  //   title: "Sports Communication Professional, Ex The Hindu",
  //   image: mentor_7,
  //   linkedin: "LinkedIn",
  //   // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Roshan Shetty",
  //   title: "International Sports Commentator & TV Presenter | Founder & Director : Sportytude",
  //   image: mentor_8, // Replace with actual image path
  //   linkedin: "LinkedIn",
  //   // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
  //   linkedinPic: LinkedinPicture,
  // },
  // // {
  // //   name: "Rica Roy - Guest Lecture",
  // //   title: "Sports Editor, NDTV",
  // //   image: mentor_9,
  // //   linkedin: "LinkedIn",
  // //   // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
  // //   linkedinPic: LinkedinPicture,
  // // },
  // {
  //   name: "Liam Bain - Guest Lecture ",
  //   title: "Commentator | Presenter | Content Writer",
  //   image: mentor_10,
  //   linkedin: "LinkedIn",
  //   // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Saravana Sabari Rajan",
  //   title: "Co-Founder, Fisto Sports",
  //   image: mentor_11, // Replace with actual image path
  //   linkedin: "LinkedIn",
  //   // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Sriharsha K",
  //   title: "T20 International Cricket Umpire",
  //   image: mentor_12,
  //   linkedin: "LinkedIn",
  //   // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Sayanta Sengupta ",
  //   title: "TV Presenter & Commentator | Worked with Star Sports, Kolkata Knight Riders, Times Now & East Bengal FC",
  //   image: mentor_13,
  //   linkedin: "LinkedIn",
  //   // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
  //   linkedinPic: LinkedinPicture,
  // },
  
  // {
  //   name: "Aakash D K",
  //   title: "Founder's Office - COO's Desk",
  //   image: mentor_15,
  //   linkedin: "LinkedIn",
  //   // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
  //   linkedinPic: LinkedinPicture,
  // },
  // {
  //   name: "Nimesh Sharma ",
  //   title: "Sports Marketer | Sports Events Curator",
  //   image: mentor_17,
  //   linkedin: "LinkedIn",
  //   // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
  //   linkedinPic: LinkedinPicture,
  // },
  // // {
  // //   name: "Zoshua Colah",
  // //   title: "Sr. Product Designer @ Zesty.io | Founder of UX Library",
  // //   image: mentor4,
  // // },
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
              <h2 className={styles.titles}>Meet Our Mentors</h2>
          </div>
          {/* <div className={styles.controls}>
            <button onClick={handlePrev} className={styles.arrow}>
              <img src={leftArrow} alt="Left Arrow" className={styles.icon} />
            </button>
            <button onClick={handleNext} className={styles.arrow}>
              <img src={rightArrow} alt="Right Arrow" className={styles.icon} />
            </button>
          </div> */}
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
                 <div className={styles.linkedinbox}>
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
                              </div>
              </div>
            ))}
          </div>
      </div>

    </div>
  );
};

export default MentorsCarousel;
