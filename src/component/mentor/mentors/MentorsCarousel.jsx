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
import mentor_7 from "../../../assets/mentor_7.svg";
import mentor_8 from "../../../assets/mentor_8.svg";
import mentor_9 from "../../../assets/mentor_9.svg";
import mentor_10 from "../../../assets/mentor_10.svg";
import mentor_11 from "../../../assets/mentor_11.svg";
import mentor_12 from "../../../assets/mentor_12.svg";
import mentor_13 from "../../../assets/mentor_13.svg";
import mentor_14 from "../../../assets/mentor_14.svg";
import mentor_15 from "../../../assets/mentor_15.svg";
import mentor_16 from "../../../assets/mentor_16.svg";
import mentor_17 from "../../../assets/mentor_17.svg";
import mentor_18 from "../../../assets/mentor_18.svg";
import mentor_19 from "../../../assets/mentor_19.svg";

import mentor_20 from "../../../assets/mentor_19.svg";

//import mentor_20 from "../../../assets/mentor_20.svg";

import mentor_21 from "../../../assets/mentor_21.svg";
import mentor_22 from "../../../assets/mentor_22.svg";
import mentor_23 from "../../../assets/mentor_23.svg";
import mentor_24 from "../../../assets/mentor_24.svg";
import mentor_25 from "../../../assets/mentor_25.svg";
import mentor_26 from "../../../assets/mentor_26.svg";
import mentor_27 from "../../../assets/mentor_27.svg";

import leftArrow from "../../../assets/left_arrow.svg";
import rightArrow from "../../../assets/right_arrow.svg";
import abhay_mentor from '../../../assets/abhay_mentor.png'
import sarandeep_mentor from '../../../assets/sarandeep_mentor.png'
import sirsha_mentor from '../../../assets/sirsha_mentor.png'
import LinkedinPicture   from '../../../assets/linkedin_logo.png'
import WikipediaPicture from '../../../assets/wikipedia_logo.svg'

const mentorsData = [
  {
    name: "Gaurav Sundararaman",
    title: "Performance Analyst, SRH, ex-ESPN Cricinfo",
    image: mentor_1, // Replace with actual image path
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/gaurav-sundaraman-81b3295/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sarandeep Singh",
    title: "Former Indian cricketer | Team Director - South Delhi Superstarz",
    image: mentor_2,
    wikipedia: "Wikipedia",
    wikipediaURL: "https://www.wikipedia.org/wiki/Sarandeep_Singh",
    wikipediaPic: WikipediaPicture,
  },
  {
    name: "Karthik Shenoy",
    title: "Sports Authority of India, Hockey & Cricket World Cups, London 2012 Olympics",
    image: mentor_3, // Replace with actual image path
    linkedin: "LinkedIn",
    linkedinURL: "linkedin.com/in/karthikshenoy",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Madan Rajagopal",
    title: "Founder & CEO @ Ludimos | AI-powered cricket coaching platform",
    image: mentor_4,
    linkedin: "LinkedIn",
    linkedinURL: "linkedin.com/in/madanraj",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Varun Athreya",
    title: "Cricket Performance Analyst - BCCI",
    image: mentor_5,
    linkedin: "LinkedIn",
    linkedinURL: "linkedin.com/in/varun-a threya-s",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Bharath Ganesh",
    title: "Head of Digital and Social Media| SunRisers Hyderabad and SunRisers Eastern Cape | ex-Chennai Super King",
    image: mentor_6, // Replace with actual image path
    linkedin: "LinkedIn",
    linkedinURL: "linkedin.com/in/bharathgan",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sriharsha K",
    title: "T20 International Cricket Umpire",
    image: mentor_7,
    linkedin: "LinkedIn",
    linkedinURL: "linkedin.com/in/aaltosriharsha",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Amit Sinha",
    title: "Social Media Manager | Meraki Sport and Entertainment, Koninklijke Nederlandse Cricket Bond (KNCB), SunRisers Hyderabad",
    image: mentor_8,
    linkedin: "LinkedIn",
    linkedinURL: "linkedin.com/in/amit-sinha-6138a164",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Roshan Shetty",
    title: "International Sports Commentator & TV Presenter | Founder & Director : Sportytude",
    image: mentor_9, // Replace with actual image path
    linkedin: "LinkedIn",
    linkedinURL: "linkedin.com/in/roshan-shetty-6a269a9",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Srisha Bhalle",
    title: "ICC Level II Coach | Director - Da One Sports",
    image: mentor_10, // Replace with actual image path
    linkedin: "LinkedIn",
    linkedinURL: "linkedin.com/in/srisha-bhalle-raghavendra-4414a6b9",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Abhay Sharma",
    title: "India U19 World Cup Winners Coach (2018)",
    image: mentor_11, // Replace with actual image path
    wikipedia: "Wikipedia",
    wikipediaURL: "https://en.wikipedia.org/wiki/Abhay_Sharma",
    wikipediaPic: WikipediaPicture,
  },
  {
    name: "Gaurav Sharma",
    title: "Group Head - Social Media, Ting, SportsPundit, Santosh Trophy, Ericsson, T-Mobile",
    image: mentor_12, // Replace with actual image path
    linkedin: "LinkedIn",
    linkedinURL: "linkedin.com/in/gaurav-sharma-20b368a4",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Aakash D K",
    title: "Founder's Office - COO's Desk",
    image: mentor_13,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Anand Balakrishnan",
    title: "Senior Athlete Manager | Go Sports, ex-Vedanta Limited, Kalam Sports",
    image: mentor_14,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Sayanta Sengupta",
    title: "TV Presenter & Commentator | Worked with Star Sports, Kolkata Knight Riders, Times Now & East Bengal FC",
    image: mentor_15,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Debayan Sen",
    title: "ex-ESPN, Zee, ESPN STAR",
    image: mentor_16,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Susan D'silva",
    title: "Ex HR head of Upgrad",
    image: mentor_17,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Zoshua Colah",
    title: "Sr. Product Designer @ Zesty.io | Founder of UX Library",
    image: mentor_18, // Replace with actual image path
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Saravana Sabari Rajan",
    title: "Co-Founder, Fisto Sports",
    image: mentor_19, // Replace with actual image path
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  // {
  //   name: "Nikhil Gupta",
  //   title: "Performance Analysis | Football Analytics Consultant | Footyanalytica",
  //   image: mentor_20, // Replace with actual image path
  //   linkedin: "LinkedIn",
  //   linkedinURL: "https://www.linkedin.com/in/nikhil-gupta-145734176/",
  //   linkedinPic: LinkedinPicture,
  // },
  {
    name: "Liam Bain - Guest Lecture ",
    title: "Commentator | Presenter | Content Writer",
    image: mentor_21,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Pranav Khandale ",
    title: "Team Manager | Raigad Royals, Spolto",
    image: mentor_22,
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/pranav-khandale-22167213/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "A Navateja Reddy ",
    title: "Sports Analyst | Kadamba Technologies",
    image: mentor_23,
    linkedin: "LinkedIn",
    linkedinURL: "https://www.linkedin.com/in/a-navateja-reddy-1644b2178/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Ujjwal Bhalla ",
    title: "Sports Management Consultant | Paris Olympics & Paralympics 2024, Tokyo Olympics & Paralympics 2020, Winter Youth Olympic Games ",
    image: mentor_24,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Rohan Cariappa ",
    title: "Commentator, Actor, Social Media influencer",
    image: mentor_25,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Vaswar Gosh ",
    title: "IFTWC, SportsCast India, All India Federation",
    image: mentor_26,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  {
    name: "Nikhil Kulkarni ",
    title: "Voice commentator, Sports anchor, Text commentator",
    image: mentor_27,
    linkedin: "LinkedIn",
    // linkedinURL: "https://www.linkedin.com/in/anavatejareddy/",
    linkedinPic: LinkedinPicture,
  },
  
 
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
            {}
            {mentorsData?.map((mentor, index) => (
           
              
              <div
                key={index}
                className={`${styles.card} ${
                  index === currentIndex ? styles.active : styles.inactive
                }`}
              >
                   
                <img
                  src={mentor?.image}
                  alt={mentor.name}
                  className={styles.image}
                />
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